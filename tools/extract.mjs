import { DatabaseSync } from "node:sqlite";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (!token.startsWith("--")) continue;
    const key = token.slice(2);
    const next = argv[i + 1];
    if (next === undefined || next.startsWith("--")) {
      out[key] = true;
      continue;
    }
    out[key] = next;
    i++;
  }
  return out;
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

const args = parseArgs(process.argv.slice(2));

function argValue(key) {
  const value = args[key];
  if (value === undefined) return undefined;
  if (value === true) fail(`Missing value for --${key}`);
  return value;
}

const dbPath = path.resolve(argValue("db") || process.env.OPENCODE_DB || path.join(os.homedir(), ".local/share/opencode/opencode.db"));
const outPath = path.resolve(argValue("out") || path.join(projectRoot, "data.js"));
const statsArg = argValue("stats");
const statsPath = statsArg ? path.resolve(statsArg) : null;
const tz = argValue("tz") || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";

if (!existsSync(dbPath)) {
  fail(`OpenCode database not found at ${dbPath}. Pass --db <path> or set OPENCODE_DB.`);
}

let dayFmt;
let hourFmt;
try {
  dayFmt = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" });
  hourFmt = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", hour12: false });
} catch (err) {
  fail(`Invalid timezone "${tz}": ${err.message}`);
}

let db;
try {
  db = new DatabaseSync(dbPath, { readOnly: true });
} catch (err) {
  fail(`Could not open OpenCode database at ${dbPath}: ${err.message}`);
}

const dayOf = (ms) => dayFmt.format(new Date(ms));
const hourOf = (ms) => Number(hourFmt.format(new Date(ms))) % 24;

let out;
try {
  const sessions = db.prepare("SELECT id,title,time_created,time_updated,tokens_input,tokens_output,tokens_reasoning,tokens_cache_read,tokens_cache_write,model,agent,directory FROM session_v2").all();
  const byDay = new Map();
  const byHour = new Array(24).fill(0);
  const byModel = new Map();
  const byProvider = new Map();
  const byTool = new Map();
  let msgCount = 0, userCount = 0, assistantCount = 0;
  let input = 0, output = 0, reasoning = 0, cacheRead = 0, cacheWrite = 0, cost = 0;
  let first = Infinity, last = 0;

  for (const m of db.prepare("SELECT type, time_created, data FROM session_message").iterate()) {
    const ms = Number(m.time_created);
    if (!ms) continue;
    if (m.type !== "user" && m.type !== "assistant") continue;
    if (ms < first) first = ms;
    if (ms > last) last = ms;
    const day = dayOf(ms);
    if (!byDay.has(day)) byDay.set(day, { day, msgs: 0, tokens: 0, input: 0, output: 0, cache: 0, reasoning: 0 });
    const d = byDay.get(day);
    d.msgs++;
    byHour[hourOf(ms)]++;
    if (m.type === "user") {
      userCount++;
      continue;
    }
    assistantCount++;
    let payload;
    try { payload = JSON.parse(m.data); } catch { continue; }
    const t = payload.tokens || {};
    const cr = Number(t.cache?.read || 0), cw = Number(t.cache?.write || 0);
    const ti = Number(t.input || 0), to = Number(t.output || 0), tr = Number(t.reasoning || 0);
    input += ti;
    output += to;
    reasoning += tr;
    cacheRead += cr;
    cacheWrite += cw;
    cost += Number(payload.cost || 0);
    d.input += ti;
    d.output += to;
    d.cache += cr + cw;
    d.tokens += ti + to + cr + cw;
    d.reasoning += tr;
    const model = payload.model || {};
    const mid = model.id || "unknown";
    const prov = model.providerID || "unknown";
    const mm = byModel.get(mid) || { id: mid, provider: prov, msgs: 0, tokens: 0, output: 0, input: 0, cache: 0, reasoning: 0 };
    mm.msgs++;
    mm.tokens += ti + to + cr + cw;
    mm.output += to;
    mm.input += ti;
    mm.cache += cr + cw;
    mm.reasoning += tr;
    byModel.set(mid, mm);
    byProvider.set(prov, (byProvider.get(prov) || 0) + ti + to + cr + cw);
  }

  for (const p of db.prepare("SELECT data FROM session_part WHERE type = ?").iterate("tool")) {
    let data;
    try { data = JSON.parse(p.data); } catch { continue; }
    const name = data?.name || "unknown";
    byTool.set(name, (byTool.get(name) || 0) + 1);
  }

  const dayArr = [...byDay.values()].sort((a, b) => a.day.localeCompare(b.day));
  if (!dayArr.length) fail("No user or assistant messages found in the OpenCode database.");

  let longest = 0, run = 0, prev = "", runStart = "";
  let longestStreakRange = { fromDay: dayArr[0].day, toDay: dayArr[0].day };
  for (const d of dayArr) {
    if (!prev) {
      run = 1;
      runStart = d.day;
    } else {
      const dt = (Date.parse(d.day + "T00:00:00Z") - Date.parse(prev + "T00:00:00Z")) / 86400000;
      if (dt === 1) run++;
      else { run = 1; runStart = d.day; }
    }
    if (run > longest) {
      longest = run;
      longestStreakRange = { fromDay: runStart, toDay: d.day };
    }
    prev = d.day;
  }

  const peakTokens = [...dayArr].sort((a, b) => b.tokens - a.tokens)[0];
  const peakMsgs = [...dayArr].sort((a, b) => b.msgs - a.msgs)[0];
  const models = [...byModel.values()].sort((a, b) => b.tokens - a.tokens);
  const tools = [...byTool.entries()].sort((a, b) => b[1] - a[1]);
  const providers = [...byProvider.entries()].filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);

  out = {
    generatedAt: new Date().toISOString(),
    dateRange: { from: new Date(first).toISOString(), to: new Date(last).toISOString(), fromDay: dayOf(first), toDay: dayOf(last) },
    sessions: sessions.length,
    modelCount: byModel.size,
    dirs: new Set(sessions.map(s => s.directory).filter(Boolean)).size,
    messages: userCount + assistantCount,
    userMessages: userCount,
    assistantMessages: assistantCount,
    tokens: { input, output, reasoning, cacheRead, cacheWrite, totalProcessed: input + output + cacheRead + cacheWrite, cost },
    activeDays: dayArr.length,
    longestStreak: longest,
    longestStreakRange,
    dayRange: { days: ((Date.parse(dayArr.at(-1).day) - Date.parse(dayArr[0].day)) / 86400000) + 1 },
    peakTokensDay: { day: peakTokens.day, tokens: peakTokens.tokens, msgs: peakTokens.msgs },
    peakMsgsDay: { day: peakMsgs.day, msgs: peakMsgs.msgs },
    byHour,
    models: models.slice(0, 12),
    providers,
    providerCount: providers.length,
    tools: tools.slice(0, 18),
    toolCalls: tools.reduce((sum, item) => sum + item[1], 0),
    days: dayArr.map(d => ({ day: d.day, tokens: d.tokens, msgs: d.msgs, input: d.input, output: d.output, cache: d.cache, reasoning: d.reasoning })),
  };
} catch (err) {
  try { db.close(); } catch {}
  fail(`Failed to read OpenCode database at ${dbPath}: ${err.message}`);
}

try { db.close(); } catch {}

mkdirSync(path.dirname(outPath), { recursive: true });
writeFileSync(outPath, "window.WORKSHOP_DATA = " + JSON.stringify(out) + ";\n");
if (statsPath) {
  mkdirSync(path.dirname(statsPath), { recursive: true });
  writeFileSync(statsPath, JSON.stringify(out, null, 2) + "\n");
}

console.log(`OpenCode year in review data written to ${outPath}`);
console.log(`${out.sessions} sessions · ${out.messages} messages · ${out.toolCalls} tool calls · ${out.activeDays} active days · longest streak ${out.longestStreak} (${out.longestStreakRange.fromDay} to ${out.longestStreakRange.toDay})`);
if (statsPath) console.log(`Stats written to ${statsPath}`);
