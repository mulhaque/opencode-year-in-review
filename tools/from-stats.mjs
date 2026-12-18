import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const USAGE = "Usage: node tools/from-stats.mjs <stats.json> [--out <data.js>] [--tz <IANA timezone>] [--year <YYYY>]\n\n" +
  "Input may also be passed with --input <path>. Defaults: --out <projectRoot>/data.js, --tz system timezone, --year inferred from range.to.";
const DAY_MS = 86400000;
const DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function fail(message) {
  console.error(message);
  process.exit(1);
}

function parseArgs(argv) {
  const args = { input: null, out: null, tz: null, year: null, help: false };
  const positional = [];
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === "-h" || token === "--help") {
      args.help = true;
      continue;
    }
    if (!token.startsWith("--")) {
      positional.push(token);
      continue;
    }
    const equals = token.indexOf("=");
    const key = equals === -1 ? token.slice(2) : token.slice(2, equals);
    if (!["input", "out", "tz", "year"].includes(key)) fail(`Unknown option --${key}\n${USAGE}`);
    let value;
    if (equals !== -1) {
      value = token.slice(equals + 1);
    } else {
      value = argv[++i];
      if (value === undefined || value.startsWith("--")) fail(`Missing value for --${key}`);
    }
    if (!value) fail(`Missing value for --${key}`);
    if (args[key] !== null) fail(`Option --${key} was provided more than once`);
    args[key] = value;
  }
  if (positional.length > 1) fail(`Unexpected positional arguments: ${positional.slice(1).join(" ")}\n${USAGE}`);
  if (positional.length === 1 && args.input) fail("Provide the stats JSON path once, either positionally or with --input.");
  args.input = args.input || positional[0] || null;
  return args;
}

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function requireObject(value, label) {
  if (!isObject(value)) fail(`Invalid stats JSON: ${label} must be an object.`);
  return value;
}

function requireString(value, label) {
  if (typeof value !== "string" || !value.trim()) fail(`Invalid stats JSON: ${label} must be a non-empty string.`);
  return value;
}

function requireNumber(value, label, options = {}) {
  const integer = options.integer === true;
  const number = Number(value);
  if (value === null || value === undefined || value === "" || !Number.isFinite(number) || number < 0 || (integer && !Number.isInteger(number))) {
    fail(`Invalid stats JSON: ${label} must be a ${integer ? "non-negative integer" : "non-negative number"}.`);
  }
  return number;
}

function optionalNumber(value, label, fallback, options = {}) {
  if (value === undefined || value === null || value === "") return fallback;
  return requireNumber(value, label, options);
}

function isCalendarDay(value) {
  if (typeof value !== "string" || !DAY_PATTERN.test(value)) return false;
  const ms = Date.parse(`${value}T00:00:00Z`);
  if (!Number.isFinite(ms)) return false;
  return new Date(ms).toISOString().slice(0, 10) === value;
}

function requireCalendarDay(value, label) {
  if (!isCalendarDay(value)) fail(`Invalid stats JSON: ${label} must be a calendar day in YYYY-MM-DD form.`);
  return value;
}

function dayNumber(day) {
  return Math.round(Date.parse(`${day}T00:00:00Z`) / DAY_MS);
}

function makeDayFormatter(timeZone) {
  let formatter;
  try {
    formatter = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
  } catch (err) {
    fail(`Invalid timezone "${timeZone}": ${err.message}`);
  }
  return (ms) => {
    const parts = Object.fromEntries(formatter.formatToParts(new Date(ms)).map((part) => [part.type, part.value]));
    return `${parts.year}-${parts.month}-${parts.day}`;
  };
}

function longestStreakOf(days) {
  if (!days.length) return { length: 0, fromDay: "", toDay: "" };
  let best = { length: 1, fromDay: days[0], toDay: days[0] };
  let runLength = 1;
  let runStart = days[0];
  let previous = days[0];
  for (let i = 1; i < days.length; i++) {
    const day = days[i];
    if (dayNumber(day) - dayNumber(previous) === 1) {
      runLength += 1;
    } else {
      runLength = 1;
      runStart = day;
    }
    if (runLength > best.length) best = { length: runLength, fromDay: runStart, toDay: day };
    previous = day;
  }
  return best;
}

function loadStats(inputPath) {
  if (!existsSync(inputPath)) fail(`Stats JSON not found at ${inputPath}.`);
  let text;
  try {
    text = readFileSync(inputPath, "utf8").replace(/^\uFEFF/, "");
  } catch (err) {
    fail(`Could not read stats JSON at ${inputPath}: ${err.message}`);
  }
  if (!text.trim()) fail(`Stats JSON at ${inputPath} is empty.`);
  let raw;
  try {
    raw = JSON.parse(text);
  } catch (err) {
    fail(`Stats JSON at ${inputPath} is not valid JSON: ${err.message}`);
  }
  return requireObject(raw, "the top-level value");
}

function parseTools(rawTools) {
  const tools = requireObject(rawTools, "tools");
  if (!Array.isArray(tools.usage)) fail("Invalid stats JSON: tools.usage must be an array.");
  const usage = tools.usage.map((entry, index) => {
    const item = requireObject(entry, `tools.usage[${index}]`);
    return {
      name: requireString(item.name, `tools.usage[${index}].name`),
      calls: requireNumber(item.calls, `tools.usage[${index}].calls`, { integer: true }),
      succeeded: optionalNumber(item.succeeded, `tools.usage[${index}].succeeded`, 0, { integer: true }),
      failed: optionalNumber(item.failed, `tools.usage[${index}].failed`, 0, { integer: true }),
      unfinished: optionalNumber(item.unfinished, `tools.usage[${index}].unfinished`, 0, { integer: true })
    };
  });
  const totals = tools.totals === undefined ? {} : requireObject(tools.totals, "tools.totals");
  const sum = (field) => usage.reduce((total, item) => total + item[field], 0);
  const calls = optionalNumber(totals.calls, "tools.totals.calls", sum("calls"), { integer: true });
  const toolTotals = {
    calls,
    succeeded: optionalNumber(totals.succeeded, "tools.totals.succeeded", sum("succeeded"), { integer: true }),
    failed: optionalNumber(totals.failed, "tools.totals.failed", sum("failed"), { integer: true }),
    unfinished: optionalNumber(totals.unfinished, "tools.totals.unfinished", sum("unfinished"), { integer: true })
  };
  const topTools = [...usage]
    .sort((a, b) => b.calls - a.calls)
    .slice(0, 18)
    .map((item) => [item.name, item.calls]);
  return { usage, topTools, toolCalls: calls, toolTotals };
}

function parseActivity(rawActivity) {
  if (!Array.isArray(rawActivity)) fail("Invalid stats JSON: activity must be an array.");
  const byDay = new Map();
  rawActivity.forEach((entry, index) => {
    const item = requireObject(entry, `activity[${index}]`);
    const day = requireCalendarDay(item.date, `activity[${index}].date`);
    const steps = requireNumber(item.steps, `activity[${index}].steps`, { integer: true });
    byDay.set(day, (byDay.get(day) || 0) + steps);
  });
  const activity = [...byDay.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([day, steps]) => ({ day, steps }));
  if (!activity.length) fail("Invalid stats JSON: activity must contain at least one day.");
  return activity;
}

function parseModels(rawModels) {
  if (!Array.isArray(rawModels)) fail("Invalid stats JSON: models must be an array.");
  const byModel = new Map();
  rawModels.forEach((entry, index) => {
    const item = requireObject(entry, `models[${index}]`);
    const model = requireObject(item.model, `models[${index}].model`);
    const id = requireString(model.id, `models[${index}].model.id`);
    const provider = requireString(model.providerID, `models[${index}].model.providerID`);
    const steps = requireNumber(item.steps, `models[${index}].steps`, { integer: true });
    const tokens = requireObject(item.tokens, `models[${index}].tokens`);
    const cache = requireObject(tokens.cache, `models[${index}].tokens.cache`);
    const input = requireNumber(tokens.input, `models[${index}].tokens.input`);
    const output = requireNumber(tokens.output, `models[${index}].tokens.output`);
    const reasoning = requireNumber(tokens.reasoning, `models[${index}].tokens.reasoning`);
    const cacheRead = requireNumber(cache.read, `models[${index}].tokens.cache.read`);
    const cacheWrite = requireNumber(cache.write, `models[${index}].tokens.cache.write`);
    const cost = requireNumber(item.cost, `models[${index}].cost`);
    const key = `${id}\u0000${provider}`;
    const aggregate = byModel.get(key) || {
      id,
      provider,
      steps: 0,
      input: 0,
      output: 0,
      reasoning: 0,
      cacheRead: 0,
      cacheWrite: 0,
      cost: 0
    };
    aggregate.steps += steps;
    aggregate.input += input;
    aggregate.output += output;
    aggregate.reasoning += reasoning;
    aggregate.cacheRead += cacheRead;
    aggregate.cacheWrite += cacheWrite;
    aggregate.cost += cost;
    byModel.set(key, aggregate);
  });
  if (!byModel.size) fail("Invalid stats JSON: models must contain at least one row.");
  const models = [...byModel.values()]
    .map((model) => ({
      id: model.id,
      provider: model.provider,
      steps: model.steps,
      tokens: model.input + model.output + model.cacheRead + model.cacheWrite,
      input: model.input,
      output: model.output,
      reasoning: model.reasoning,
      cacheRead: model.cacheRead,
      cacheWrite: model.cacheWrite,
      cost: model.cost
    }))
    .sort((a, b) => b.tokens - a.tokens);
  const providerTotals = new Map();
  for (const model of models) {
    providerTotals.set(model.provider, (providerTotals.get(model.provider) || 0) + model.tokens);
  }
  const providers = [...providerTotals.entries()].sort((a, b) => b[1] - a[1]);
  return { models, modelCount: models.length, providers };
}

function normalizeStats(raw, options) {
  const range = requireObject(raw.range, "range");
  const fromMs = requireNumber(range.from, "range.from");
  const toMs = requireNumber(range.to, "range.to");
  const fromDate = new Date(fromMs);
  const toDate = new Date(toMs);
  if (!Number.isFinite(fromDate.getTime()) || !Number.isFinite(toDate.getTime())) fail("Invalid stats JSON: range.from and range.to must be valid epoch timestamps.");
  if (toMs < fromMs) fail("Invalid stats JSON: range.to must not be earlier than range.from.");
  const dayOf = makeDayFormatter(options.tz);
  const fromDay = dayOf(fromMs);
  const toDay = dayOf(toMs);
  const days = dayNumber(toDay) - dayNumber(fromDay) + 1;
  if (days < 1) fail("Invalid stats JSON: local date range ends before it starts.");
  const year = options.year === null ? Number(toDay.slice(0, 4)) : options.year;
  if (!Number.isInteger(year) || year < 1 || year > 9999) fail("Invalid year: expected a four-digit year.");
  const sessions = requireNumber(raw.sessions, "sessions", { integer: true });
  const subagents = requireNumber(raw.subagents, "subagents", { integer: true });
  const prompts = requireNumber(raw.prompts, "prompts", { integer: true });
  const steps = requireNumber(raw.steps, "steps", { integer: true });
  const tokenRaw = requireObject(raw.tokens, "tokens");
  const cacheRaw = requireObject(tokenRaw.cache, "tokens.cache");
  const input = requireNumber(tokenRaw.input, "tokens.input");
  const output = requireNumber(tokenRaw.output, "tokens.output");
  const reasoning = requireNumber(tokenRaw.reasoning, "tokens.reasoning");
  const cacheRead = requireNumber(cacheRaw.read, "tokens.cache.read");
  const cacheWrite = requireNumber(cacheRaw.write, "tokens.cache.write");
  const cost = requireNumber(raw.cost, "cost");
  const activeDays = requireNumber(raw.activeDays, "activeDays", { integer: true });
  requireNumber(raw.streak, "streak", { integer: true });
  const activity = parseActivity(raw.activity);
  const longest = longestStreakOf(activity.map((entry) => entry.day));
  const peak = activity.reduce((best, entry) => entry.steps > best.steps ? entry : best, activity[0]);
  const parsedTools = parseTools(raw.tools);
  const parsedModels = parseModels(raw.models);
  return {
    schema: "opencode-stats-year-v1",
    generatedAt: new Date().toISOString(),
    source: { command: `opencode stats --year ${year} --full --json`, year },
    year: String(year),
    dateRange: { from: fromDate.toISOString(), to: toDate.toISOString(), fromDay, toDay },
    sessions,
    subagents,
    prompts,
    steps,
    tokens: { input, output, reasoning, cacheRead, cacheWrite, totalProcessed: input + output + cacheRead + cacheWrite },
    cost,
    activeDays,
    longestStreak: longest.length,
    longestStreakRange: { fromDay: longest.fromDay, toDay: longest.toDay },
    dayRange: { days },
    activity,
    peakStepsDay: { day: peak.day, steps: peak.steps },
    modelCount: parsedModels.modelCount,
    providers: parsedModels.providers,
    providerCount: parsedModels.providers.length,
    models: parsedModels.models.slice(0, 24),
    tools: parsedTools.topTools,
    toolCalls: parsedTools.toolCalls,
    toolTotals: parsedTools.toolTotals
  };
}

const args = parseArgs(process.argv.slice(2));
if (args.help) {
  console.log(USAGE);
  process.exit(0);
}
if (!args.input) fail(`Missing stats JSON path.\n${USAGE}`);
let year = null;
if (args.year !== null) {
  if (!/^\d{4}$/.test(args.year)) fail(`Invalid --year "${args.year}": expected a four-digit year such as 2026.`);
  year = Number(args.year);
  if (year < 1) fail(`Invalid --year "${args.year}": expected a four-digit year such as 2026.`);
}
const tz = args.tz || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
const inputPath = path.resolve(args.input);
const outPath = path.resolve(args.out || path.join(projectRoot, "data.js"));
const raw = loadStats(inputPath);
const out = normalizeStats(raw, { tz, year });
try {
  mkdirSync(path.dirname(outPath), { recursive: true });
  writeFileSync(outPath, "window.WORKSHOP_DATA = " + JSON.stringify(out) + ";\n");
} catch (err) {
  fail(`Could not write ${outPath}: ${err.message}`);
}
console.log(`OpenCode workshop data written to ${outPath}`);
console.log(`${out.sessions} sessions · ${out.steps} steps · ${out.toolCalls} tool calls · ${out.activeDays} active days · longest streak ${out.longestStreak} (${out.longestStreakRange.fromDay} to ${out.longestStreakRange.toDay})`);
