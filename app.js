(function(){
  const D = window.WORKSHOP_DATA;
  const S = window.WORKSHOP_SCENES;
  const C = window.CARD_ENGINE;
  const CHOSEN = window.CHOSEN_ART || {};
  const AV2 = window.ART_V2;
  const CP = window.CHOSEN_PAGES || {};
  const app = document.getElementById("app");
  const stage = document.getElementById("stage");
  const curtain = document.getElementById("curtain");
  const progress = document.getElementById("progress");
  const skipBtn = document.getElementById("skipBtn");
  const dust = document.getElementById("dust");
  const stageEls = { stage, curtain, progress, skipBtn };

  const wait = (ms) => new Promise(r=>setTimeout(r,ms));
  const $ = (sel, root=document) => root.querySelector(sel);
  const nums = (n) => Number(n).toLocaleString("en-US");
  const shortNum = (n) => { n=Number(n); if(n>=1e9) return (n/1e9).toFixed(2)+"B"; if(n>=1e6) return (n/1e6).toFixed(1)+"M"; if(n>=1e3) return Math.round(n/1e3)+"K"; return String(n); };
  const longDay = (d) => new Date(d+"T12:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"long",timeZone:"UTC"});
  const shortDay = (d) => new Date(d+"T12:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"UTC"});
  const total = Number(D.tokens.totalProcessed) || 0;
  const input = Number(D.tokens.input) || 0, output = Number(D.tokens.output) || 0, cacheRead = Number(D.tokens.cacheRead) || 0, cacheWrite = Number(D.tokens.cacheWrite) || 0, cache = cacheRead, reasoning = Number(D.tokens.reasoning) || 0;
  const top = D.models[0], second = D.models[1], third = D.models[2];
  const ACRONYMS = { gpt:"GPT", glm:"GLM", ai:"AI", api:"API", mcp:"MCP", llm:"LLM", oss:"OSS", vl:"VL" };
  const titleCase = (s) => String(s == null ? "" : s).replace(/[-_]+/g," ").replace(/\s+/g," ").trim().split(" ").filter(Boolean).map(w => ACRONYMS[w.toLowerCase()] || (w.toLowerCase() === "deepseek" ? "DeepSeek" : w.replace(/^\w/, c=>c.toUpperCase()))).join(" ");
  const modelName = (id) => titleCase(id);
  const TOOL_NAMES = { shell:"Shell", execute:"Execute", read:"Read", edit:"Edit", write:"Write", grep:"Grep", glob:"Glob", task:"Task", todowrite:"Todo Write", webfetch:"Web Fetch", websearch:"Web Search", patch:"Patch", bash:"Bash", list:"List", skill:"Skill", question:"Question", lsp:"LSP", mcp:"MCP" };
  const toolName = (name) => { const key = String(name == null ? "" : name).trim(); if(!key) return "Unused"; return TOOL_NAMES[key.toLowerCase()] || titleCase(key); };
  const toolAt = (i) => { const t = (D.tools || [])[i]; return t ? { key:t[0], name:toolName(t[0]), count:Number(t[1]) || 0 } : { key:"", name:"Unused", count:0 }; };
  const t1 = toolAt(0), t2 = toolAt(1), t3 = toolAt(2);
  const sharePct = (v) => total > 0 ? (Number(v) / total * 100).toFixed(1) : "0.0";
  const topShare = sharePct(top ? top.tokens : 0);
  const cacheTotal = cacheRead + cacheWrite;
  const cacheShare = sharePct(cacheTotal);
  const reasoningVsOutput = output > 0 ? (reasoning / output * 100).toFixed(0) : "0";
  const topFourShare = D.toolCalls > 0 ? ((D.tools || []).slice(0,4).reduce((s,t)=>s + (Number(t[1]) || 0), 0) / D.toolCalls * 100).toFixed(0) : "0";
  const stepsPerActiveDay = D.activeDays > 0 ? Math.round(D.steps / D.activeDays) : 0;
  const peakPct = D.steps > 0 ? (D.peakStepsDay.steps / D.steps * 100).toFixed(1) : "0.0";
  const heartbeats = Math.round(total / (70*60*24*365));
  const paperbacks = Math.round((total / 1.33 / 90000)/10000)*10000;
  const year = String(D.dateRange && D.dateRange.toDay || D.generatedAt || new Date().toISOString()).slice(0,4);
  const ROMAN = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
  const toRoman = (n) => { let x = Number(n); if(!Number.isFinite(x) || x < 1 || x > 3999) return String(n); let out = ""; for(const [v,s] of ROMAN){ while(x >= v){ out += s; x -= v; } } return out; };
  const streakRange = (() => {
    const given = D.longestStreakRange;
    if(given && given.fromDay && given.toDay) return given;
    const days = (D.activity || []).map(a=>a.day).sort();
    if(!days.length) return { fromDay:"", toDay:"" };
    let best = { fromDay:days[0], toDay:days[0] }, bestLen = 1, runLen = 1, runStart = days[0], prev = days[0];
    for(let i=1;i<days.length;i++){
      const day = days[i];
      const gap = (Date.parse(day+"T00:00:00Z") - Date.parse(prev+"T00:00:00Z")) / 86400000;
      if(gap === 1) runLen++; else { runLen = 1; runStart = day; }
      if(runLen > bestLen){ bestLen = runLen; best = { fromDay:runStart, toDay:day }; }
      prev = day;
    }
    return best;
  })();

  const PALETTES = {
    cover: { bg:"#140908", accent:"#ff8a57", accent2:"#d3934d", glow:"#ff8a57", dust:[255,174,116] },
    furnace: { bg:"#160a07", accent:"#ff8a57", accent2:"#ffd68c", glow:"#e24a2d", dust:[255,166,102] },
    workbench: { bg:"#160c08", accent:"#e5ad6a", accent2:"#9ccba5", glow:"#d3934d", dust:[248,196,132] },
    library: { bg:"#170b0a", accent:"#e8b67a", accent2:"#d64a33", glow:"#d47a4e", dust:[250,190,150] },
    clock: { bg:"#140b0c", accent:"#f5d09a", accent2:"#d3934d", glow:"#e08a52", dust:[248,204,150] },
    tarot: { bg:"#140908", accent:"#ffcf8f", accent2:"#d3934d", glow:"#ff8a57", dust:[255,200,150] }
  };

  const ROOMS = [
    {
      id:"furnace", numeral:"I", name:"The Furnace", palette:"furnace",
      intro: {
        overline:"Room I  ·  The Furnace",
        title:"Where the work <em>burns.</em>",
        lead:`${shortNum(total)} tokens through the machinery. ${D.modelCount} models, ${D.providerCount} providers, one glowing core.`,
        sub:`${modelName(top.id)} took ${topShare}% of it. The rest came from a rotating cast of engines, each with its own temperament.`,
        scene:CHOSEN.F23 || S.furnace(0)
      },
      pages: [
        { overline:"Room I  ·  Engine No. 1", title:modelName(top.id), titleClass:"medium", metric:`${shortNum(top.tokens)} tokens`, metricSub:`${topShare}% of the year`, lead:"The main boiler.", sub:`${nums(top.steps)} steps. The engine that carried the largest share of the year.`, scene:CP.furnace ? CP.furnace(0) : (CHOSEN.F23 || S.furnace(3)) },
        { overline:"Room I  ·  Engine No. 2", title:modelName(second.id), titleClass:"medium", metric:`${shortNum(second.tokens)} tokens`, metricSub:`${sharePct(second.tokens)}% of the year`, lead:"The second boiler.", sub:`${nums(second.steps)} steps. The second engine in the rotation kept the lights on.`, scene:CP.furnace ? CP.furnace(1) : (CHOSEN.F23 || S.furnace(1)) },
        { overline:"Room I  ·  Engine No. 3", title:modelName(third.id), titleClass:"small", metric:`${shortNum(third.tokens)} tokens`, metricSub:"the bright condenser", lead:"The quick little engine.", sub:`${nums(third.steps)} steps and ${sharePct(third.tokens)}% of the year. A smaller boiler, never far from the bench.`, scene:CP.furnace ? CP.furnace(2) : (CHOSEN.F23 || S.furnace(2)) }
      ],
      plate: {
        seal:"I", kicker:"Room I  ·  The Furnace", title:"The Engine", desc:"The fuel that kept the workshop moving.", icon:S.plateIcon("furnace"),
        rows:[["No. 1 model", modelName(top.id)],["Share of tokens", `${topShare}%`],["Models in the year", String(D.modelCount)],["Providers", String(D.providerCount)]],
        footLeft:`${shortNum(total)} TOKENS`, footRight:"PLATE I / IV"
      },
      schematicCopy:`Fresh input, cached context, private reasoning and written output: four flows through one furnace. Cached context carried ${cacheShare}% of the processed tokens.`,
      summaryLead:"The furnace burned all year."
    },
    {
      id:"workbench", numeral:"II", name:"The Workbench", palette:"workbench",
      intro: {
        overline:"Room II  ·  The Workbench",
        title:"Where the work gets <em>made.</em>",
        lead:`${nums(D.toolCalls)} tool calls across ${nums(D.sessions)} sessions. ${nums(D.prompts)} prompts and ${nums(D.steps)} steps moved across the bench.`,
        sub:"Every command, edit and glance is a movement of a tool. These are the ones your hand reached for most.",
        scene:CHOSEN.W23 || S.workbench("intro")
      },
      pages: [
        { overline:"Room II  ·  Tool No. 1", title:t1.name, titleClass:"medium", metric:`${nums(t1.count)} calls`, metricSub:"the most reached for", lead:"The first hand on the rail.", sub:`${nums(t1.count)} calls. The tool that did the most work on the bench this year.`, scene:CP.workbench ? CP.workbench(0) : (CHOSEN.W23 || S.workbench("shell")) },
        { overline:"Room II  ·  Tool No. 2", title:t2.name, titleClass:"medium", metric:`${nums(t2.count)} calls`, metricSub:"the second hand", lead:"The next tool in reach.", sub:`${nums(t2.count)} calls. The second most used tool across the year.`, scene:CP.workbench ? CP.workbench(1) : (CHOSEN.W23 || S.workbench("execute")) },
        { overline:"Room II  ·  Tool No. 3", title:t3.name, titleClass:"medium", metric:`${nums(t3.count)} calls`, metricSub:"the third hand", lead:"The third tool on the rail.", sub:`${nums(t3.count)} calls. The third most used tool across the year.`, scene:CP.workbench ? CP.workbench(2) : (CHOSEN.W23 || S.workbench("read")) }
      ],
      plate: {
        seal:"II", kicker:"Room II  ·  The Workbench", title:"The Hand", desc:"What the year made, one movement at a time.", icon:S.plateIcon("workbench"),
        rows:[["Tool calls", nums(D.toolCalls)],["Sessions", nums(D.sessions)],["Prompts", nums(D.prompts)],["Steps", nums(D.steps)]],
        footLeft:`${nums(D.toolCalls)} TOOL CALLS`, footRight:"PLATE II / IV"
      },
      schematicCopy:`The four busiest tools carried ${topFourShare}% of every movement made this year. ${t1.name} led the rail with ${nums(t1.count)} calls.`,
      summaryLead:"The bench was rarely empty."
    },
    {
      id:"library", numeral:"III", name:"The Library", palette:"library",
      intro: {
        overline:"Room III  ·  The Library",
        title:"The long <em>record.</em>",
        lead:`${shortNum(reasoning)} reasoning tokens thought in the quiet. ${shortNum(output)} output tokens written down. ${shortNum(cacheRead)} cache tokens read back.`,
        sub:"Some work is done in the open. Some happens in the hush before an answer.",
        scene:CHOSEN.L1 || S.library("intro")
      },
      pages: [
        { overline:"Room III  ·  The Deep Room", title:"Reasoning", titleClass:"medium", metric:`${shortNum(reasoning)} tokens`, metricSub:"thought before the answer", lead:"The room behind every answer.", sub:`${shortNum(reasoning)} reasoning tokens spent thinking before the first word went out. The dark water is where the work happens.`, scene:CP.library ? CP.library(0) : (CHOSEN.L1 || S.library("reasoning")) },
        { overline:"Room III  ·  The Archive", title:"Context", titleClass:"medium", metric:`${shortNum(cacheRead)} tokens read`, metricSub:`${shortNum(cacheWrite)} written to cache`, lead:"What the context held, it could hold again.", sub:`${shortNum(cacheRead)} tokens came back from cache and ${shortNum(cacheWrite)} were written into it. The shelves kept the context warm.`, scene:CP.library ? CP.library(1) : (CHOSEN.L1 || S.library("archive")) },
        { overline:"Room III  ·  The Press", title:"The Press", titleClass:"medium", metric:`${shortNum(output)} tokens out`, metricSub:"written into the world", lead:"The press never cooled.", sub:`Replies, code, notes and small corrections. ${shortNum(output)} output tokens from ${nums(D.steps)} steps came off the same press.`, scene:CP.library ? CP.library(2) : (CHOSEN.L1 || S.library("press")) }
      ],
      plate: {
        seal:"III", kicker:"Room III  ·  The Library", title:"The Mind", desc:"The quiet room where the work was thought through.", icon:S.plateIcon("library"),
        rows:[["Reasoning tokens", shortNum(reasoning)],["Output tokens", shortNum(output)],["Cache read", shortNum(cacheRead)],["Cache write", shortNum(cacheWrite)]],
        footLeft:`${shortNum(cacheTotal)} CACHED TOKENS`, footRight:"PLATE III / IV"
      },
      schematicCopy:`Reasoning ran at ${reasoningVsOutput}% of the written output. The archive held ${shortNum(cacheTotal)} cached tokens: ${shortNum(cacheRead)} read back, ${shortNum(cacheWrite)} written.`,
      summaryLead:"The library kept every leaf."
    },
    {
      id:"clock", numeral:"IV", name:"The Clock", palette:"clock",
      intro: {
        overline:"Room IV  ·  The Clock",
        title:"The hours <em>kept.</em>",
        lead:`${D.activeDays} days at the bench out of ${D.dayRange.days}. A ${D.longestStreak}-day run with no gap. One day burned brighter than the rest.`,
        sub:"Time is the only material you cannot order more of. Here is where it went.",
        scene:AV2 ? AV2.render("clock") : S.clock("intro")
      },
      pages: [
        { overline:"Room IV  ·  The Days", title:"The lamp stayed on.", titleClass:"medium", metric:`${D.activeDays} of ${D.dayRange.days} days`, metricSub:"at the bench", lead:`${D.activeDays} of ${D.dayRange.days} days left a mark.`, sub:`From ${longDay(D.dateRange.fromDay)} to ${longDay(D.dateRange.toDay)}, only ${D.dayRange.days-D.activeDays} days woke without one.`, scene:S.clock("days") },
        { overline:"Room IV  ·  The Streak", title:"The long run.", titleClass:"medium", metric:`${D.longestStreak} days unbroken`, metricSub:`${shortDay(streakRange.fromDay)} — ${shortDay(streakRange.toDay)}`, lead:"The longest unbroken run of the year.", sub:`From ${longDay(streakRange.fromDay)} to ${longDay(streakRange.toDay)}, the bench saw ${D.longestStreak} days of work without a gap.`, scene:S.clock("streak") },
        { overline:"Room IV  ·  The Peak", title:"The day it ran hot.", titleClass:"medium", metric:`${nums(D.peakStepsDay.steps)} steps`, metricSub:`${longDay(D.peakStepsDay.day)}`, lead:"One day ran hotter than the rest.", sub:`${nums(D.peakStepsDay.steps)} steps in a single day, ${peakPct}% of all the steps taken this year. The gauge pegged and the workshop kept going.`, scene:S.clock("peak") }
      ],
      plate: {
        seal:"IV", kicker:"Room IV  ·  The Clock", title:"The Clock", desc:"The time it took, and the days that showed up.", icon:S.plateIcon("clock"),
        rows:[["Active days", `${D.activeDays} of ${D.dayRange.days}`],["Longest streak", `${D.longestStreak} days`],["Peak day", `${shortDay(D.peakStepsDay.day)} · ${shortNum(D.peakStepsDay.steps)} steps`],["Steps per active day", nums(stepsPerActiveDay)]],
        footLeft:`${D.activeDays} DAYS AT THE BENCH`, footRight:"PLATE IV / IV"
      },
      schematicCopy:`${D.activeDays} active days out of ${D.dayRange.days}, with a longest unbroken run of ${D.longestStreak} days from ${shortDay(streakRange.fromDay)} to ${shortDay(streakRange.toDay)}. The peak day was ${shortDay(D.peakStepsDay.day)} at ${nums(D.peakStepsDay.steps)} steps; the bench averaged ${nums(stepsPerActiveDay)} steps per active day.`,
      summaryLead:"The clock kept honest time."
    }
  ];

  const STEPS = [{type:"cover"},{type:"ledger"},{type:"arrival"}];
  ROOMS.forEach((room,ri)=>{
    STEPS.push({type:"room-intro",room:ri});
    room.pages.forEach((_,pi)=>STEPS.push({type:"room-page",room:ri,page:pi}));
    STEPS.push({type:"room-summary",room:ri});
  });
  STEPS.push({type:"cabinet-intro"},{type:"pack"},{type:"collection"});

  const state = { step:0, busy:false, cardIndex:0, cleanups:[], coverHandler:null, palette:PALETTES.cover };

  function paletteForStep(step){
    if(step.type==="room-intro"||step.type==="room-page"||step.type==="room-summary") return PALETTES[ROOMS[step.room].palette];
    if(step.type==="cabinet-intro"||step.type==="pack"||step.type==="collection") return PALETTES.tarot;
    return PALETTES.cover;
  }
  function applyPalette(p){
    state.palette = p;
    app.style.setProperty("--bg", p.bg);
    app.style.setProperty("--accent", p.accent);
    app.style.setProperty("--accent2", p.accent2);
    app.style.setProperty("--glow", p.glow);
  }

  function coverHTML(){
    return `<div class="screen cover enter">
      <div class="cover-bg">${CHOSEN.P2 || S.cover()}</div>
      <div class="cover-inner">
        <div class="cover-kicker anim" style="--d:0">OpenCode  ·  The ${year} Annual</div>
        <h1 class="cover-title gilt anim" style="--d:1"><span class="gilt-layers"><span class="gilt-shadow" aria-hidden="true">The Lamplit<br>Workshop</span><span class="gilt-face">The Lamplit<br>Workshop</span><span class="gilt-shine" aria-hidden="true">The Lamplit<br>Workshop</span></span></h1>
        <p class="cover-sub anim" style="--d:2">A year in small machines. Your OpenCode workshop ledger, ${year}.</p>
        <div class="cover-stats anim" style="--d:3"><span>${shortNum(total)} tokens</span><span>${nums(D.toolCalls)} tool calls</span><span>${D.activeDays} days at the bench</span></div>
        <div class="anim" style="--d:4"><button class="btn" data-action="next">Enter the workshop <span class="arrow">→</span></button></div>
        <div class="cover-hint hint anim" style="--d:5">or press <kbd>Return</kbd></div>
      </div>
    </div>`;
  }

  function overviewHTML(){
    const cards = [
      { key:"furnace", num:"I", name:"The Furnace", hero:shortNum(total), unit:"tokens through the fire", cols:"c2",
        cells:[["Models", D.modelCount],["Providers", D.providerCount],["Top engine", modelName(top.id)],["Top share", topShare+"%"]] },
      { key:"clock", num:"IV", name:"The Clock", hero:`${D.activeDays} / ${D.dayRange.days}`, unit:"days at the bench", cols:"c2",
        cells:[["Longest streak", `${D.longestStreak} days`],["Peak day", `${shortDay(D.peakStepsDay.day)} · ${shortNum(D.peakStepsDay.steps)} steps`],["Steps / active day", nums(stepsPerActiveDay)],["Prompts", nums(D.prompts)]] },
      { key:"workbench", num:"II", name:"The Workbench", hero:nums(D.toolCalls), unit:"tool calls on the bench", cols:"c2",
        cells:[["Sessions", nums(D.sessions)],["Prompts", nums(D.prompts)],["Top tool", `${t1.name} · ${nums(t1.count)}`],["Next up", `${t2.name} · ${nums(t2.count)}`]] },
      { key:"library", num:"III", name:"The Library", hero:shortNum(cacheTotal), unit:"cached tokens kept", cols:"c3",
        cells:[["Reasoning", shortNum(reasoning)],["Output", shortNum(output)],["Cache read", shortNum(cacheRead)],["Cache write", shortNum(cacheWrite)],["Tool calls", nums(D.toolCalls)],["Models", String(D.modelCount)]] }
    ];
    const roomIdx = { furnace:0, workbench:1, library:2, clock:3 };
    return `<div class="screen overview-screen">
      <div class="overview-head">
        <div class="overview-head-copy">
          <div class="overline anim" style="--d:0">The Lamplit Workshop  ·  ${year} Overview</div>
          <h1 class="overview-title anim" style="--d:1">Your year at the <em>bench</em> is ready.</h1>
          <p class="overview-sub anim" style="--d:2">One room, four stations, every light still burning. Click a station to step into its room.</p>
        </div>
        <div class="overview-head-right anim" style="--d:2">
          <button class="btn" data-action="next">Step inside <span class="arrow">→</span></button>
          <span class="hint">or press <kbd>→</kbd></span>
        </div>
      </div>
      <div class="overview-stage">
        <div class="overview-bg">${AV2 ? AV2.render("overview") : S.interior()}</div>
        <div class="overview-shade"></div>
        ${cards.map((c,i)=>`<button class="ov-card ov-${c.key}" style="--d:${i}" data-action="room" data-room="${roomIdx[c.key]}" type="button">
          <span class="ov-top"><span class="ov-num">${c.num}</span><span class="ov-name">${c.name}</span><span class="ov-go">→</span></span>
          <span class="ov-hero-row"><span class="ov-hero">${c.hero}</span><span class="ov-unit">${c.unit}</span></span>
          <span class="ov-grid ${c.cols}">${c.cells.map(([k,v])=>`<span class="ov-cell"><span class="k">${k}</span><span class="v">${v}</span></span>`).join("")}</span>
        </button>`).join("")}
      </div>
    </div>`;
  }

  function arrivalHTML(){
    return `<div class="screen">
      <div class="page-grid">
        <div class="copy">
          <div class="overline anim" style="--d:0">OpenCode  ·  ${year} Annual</div>
          <h1 class="display anim" style="--d:1">The workshop is <em>open.</em></h1>
          <p class="lead anim" style="--d:2">You ran <strong>${shortNum(total)} tokens</strong> through the machinery this year. ${shortNum(input)} fresh input, ${shortNum(cache)} recalled from cache, ${shortNum(output)} written back out.</p>
          <p class="sub anim" style="--d:3">That is about ${heartbeats} years of heartbeats at rest, or ${nums(paperbacks)} paperbacks. And it is only the fuel.</p>
          <div class="actions anim" style="--d:4"><button class="btn" data-action="next">Start the tour <span class="arrow">→</span></button><span class="hint">or press <kbd>→</kbd></span></div>
        </div>
        <div class="art-wrap"><div class="art-glow"></div><div class="art-enter"><div class="art-scene">${S.door()}</div></div></div>
      </div>
    </div>`;
  }

  function roomIntroHTML(step){
    const room = ROOMS[step.room], p=room.intro;
    return `<div class="screen">
      <div class="page-grid">
        <div class="copy">
          <div class="overline anim" style="--d:0">${p.overline}</div>
          <h1 class="display anim" style="--d:1">${p.title}</h1>
          <p class="lead anim" style="--d:2">${p.lead}</p>
          <p class="sub anim" style="--d:3">${p.sub}</p>
          <div class="actions anim" style="--d:4"><button class="btn" data-action="next">Next <span class="arrow">→</span></button><span class="hint">or press <kbd>→</kbd></span></div>
        </div>
        <div class="art-wrap"><div class="art-glow"></div><div class="art-enter"><div class="art-scene">${p.scene}</div></div></div>
      </div>
    </div>`;
  }

  function roomPageHTML(step){
    const room = ROOMS[step.room], p=room.pages[step.page];
    return `<div class="screen">
      <div class="page-grid">
        <div class="copy">
          <div class="overline anim" style="--d:0">${p.overline}</div>
          <h1 class="display ${p.titleClass||""} anim" style="--d:1">${p.title}</h1>
          <div class="metric-big anim" style="--d:2">${p.metric}<small>${p.metricSub}</small></div>
          <p class="lead anim" style="--d:3">${p.lead}</p>
          <p class="sub anim" style="--d:4">${p.sub}</p>
          <div class="actions anim" style="--d:5"><button class="btn" data-action="next">Next <span class="arrow">→</span></button><span class="hint">or press <kbd>→</kbd></span></div>
        </div>
        <div class="art-wrap"><div class="art-glow"></div><div class="art-enter"><div class="art-scene">${p.scene}</div></div></div>
      </div>
    </div>`;
  }

  function roomSummaryHTML(step){
    const room = ROOMS[step.room], pl=room.plate;
    const nextLabel = step.room === ROOMS.length-1 ? "Open the cabinet" : "Next room";
    return `<div class="screen">
      <div class="summary-grid">
        <div class="plate anim" style="--d:0">
          <div class="plate-inner">
            <div class="plate-top"><span>The Lamplit Workshop  ·  ${toRoman(year)}</span><span class="plate-seal">${pl.seal}</span></div>
            <div class="plate-art">${pl.icon}</div>
            <div class="plate-kicker">${pl.kicker}</div>
            <h2 class="plate-title">${pl.title}</h2>
            <p class="plate-desc">${pl.desc}</p>
            <div class="plate-rows">${pl.rows.map(r=>`<div class="plate-row"><span>${r[0]}</span><span>${r[1]}</span></div>`).join("")}</div>
            <div class="plate-foot"><span>${pl.footLeft}</span><span>${pl.footRight}</span></div>
          </div>
        </div>
        <div class="schematic-wrap anim" style="--d:1">
          <div class="schematic-head"><span class="label">Field notes  ·  ${room.name}</span><span class="title">Blueprint 0${step.room+1}</span></div>
          <div class="schematic-art">${S.schematic(room.id)}</div>
          <p class="schematic-copy">${room.schematicCopy}</p>
          <div class="actions"><button class="btn" data-action="next">${nextLabel} <span class="arrow">→</span></button><span class="hint">or press <kbd>→</kbd></span></div>
        </div>
      </div>
    </div>`;
  }

  function cabinetIntroHTML(){
    return `<div class="screen cabinet-intro">
      <div class="cabinet-art art-enter">${S.cabinet()}</div>
      <div class="overline anim" style="--d:1">The Cabinet  ·  Seven cards</div>
      <h1 class="display anim" style="--d:2">There's one last <em>reading.</em></h1>
      <p class="lead anim" style="--d:3">Seven cards came out of the year. The workshop keeps them as a tarot: the roles you played without naming them.</p>
      <div class="actions anim" style="--d:4"><button class="btn" data-action="next">Open the cabinet <span class="arrow">→</span></button><span class="hint">or press <kbd>→</kbd></span></div>
    </div>`;
  }

  function packHTML(){
    const i=state.cardIndex, def=C.defs[i];
    const label = i < C.defs.length-1 ? "Next card" : "Open the spread";
    return `<div class="screen pack-screen">
      <div class="pack-stage">
        <div class="pack-count anim" style="--d:0">${def.numeral}  ·  ${def.rarity}  ·  ${i+1} / ${C.defs.length}</div>
        <div class="pack-card-area reveal anim" style="--d:1" data-action="next" role="button" tabindex="0" aria-label="Reveal next tarot card">
          <div class="pack-deck-stack"><span></span><span></span></div>
          <div class="pack-shadow"></div>
          <div class="card3d"><canvas id="packCanvas"></canvas></div>
        </div>
        <div class="pack-actions anim" style="--d:2"><button class="btn" data-action="next">${label} <span class="arrow">→</span></button><span class="pack-hint">click the card or press <kbd>→</kbd></span></div>
      </div>
    </div>`;
  }

  function collectionHTML(){
    const cards = C.defs.map((d,i)=>`<div class="fan-card" style="--i:${i}" tabindex="0" aria-label="${d.title}"><div class="card3d"><canvas class="fan-canvas" data-card="${i}"></canvas></div></div>`).join("");
    return `<div class="screen collection-screen">
      <div class="collection-head anim" style="--d:0">
        <div class="overline" style="justify-content:center">The Lamplit Tarot  ·  ${year} Spread</div>
        <h1 class="display">Your year in <em>seven cards.</em></h1>
        <p class="lead">Your rarest card: Keeper of the Lamp, the foil legendary.</p>
      </div>
      <div class="fan">${cards}</div>
      <div class="collection-actions anim" style="--d:8">
        <button class="btn" data-action="replay">Replay the year <span class="arrow">↺</span></button>
        <button class="btn ghost" data-action="pack">Draw the cards again</button>
      </div>
    </div>`;
  }

  function screenFor(step){
    if(step.type==="cover") return coverHTML();
    if(step.type==="ledger") return overviewHTML();
    if(step.type==="arrival") return arrivalHTML();
    if(step.type==="room-intro") return roomIntroHTML(step);
    if(step.type==="room-page") return roomPageHTML(step);
    if(step.type==="room-summary") return roomSummaryHTML(step);
    if(step.type==="cabinet-intro") return cabinetIntroHTML();
    if(step.type==="pack") return packHTML();
    return collectionHTML();
  }

  function disposeCards(){
    for(const c of state.cleanups){ try{ c.dispose(); }catch(e){} }
    state.cleanups=[];
  }

  async function mountCards(step){
    if(step.type==="pack"){
      const canvas=$("#packCanvas");
      if(!canvas) return;
      try { const handle=await C.mount(canvas, state.cardIndex, {width:720,height:1008}); state.cleanups.push(handle); }
      catch(e){ canvas.closest(".card3d").classList.add("no-webgl"); canvas.replaceWith(Object.assign(document.createElement("div"),{className:"card-fallback",textContent:"WebGL unavailable"})); }
    } else if(step.type==="collection"){
      const canvases=[...stage.querySelectorAll(".fan-canvas")];
      await Promise.all(canvases.map(async (canvas)=>{
        const idx=Number(canvas.dataset.card);
        try { const handle=await C.mount(canvas, idx, {width:360,height:504,fan:true}); state.cleanups.push(handle); }
        catch(e){ canvas.replaceWith(Object.assign(document.createElement("div"),{className:"card-fallback",textContent:"WebGL unavailable"})); }
      }));
    }
  }

  function bindCoverTilt(step){
    if(step.type!=="cover") return;
    const layers=$(".gilt-layers"); if(!layers) return;
    state.coverHandler=(e)=>{ const nx=(e.clientX/innerWidth-.5)*2, ny=(e.clientY/innerHeight-.5)*2; layers.style.setProperty("--ry",(nx*8).toFixed(2)+"deg"); layers.style.setProperty("--rx",(-ny*6).toFixed(2)+"deg"); };
    window.addEventListener("pointermove",state.coverHandler,{passive:true});
  }

  function updateHud(step){
    const inRoom = step.type==="room-intro"||step.type==="room-page"||step.type==="room-summary";
    progress.classList.toggle("visible", inRoom);
    if(inRoom){ [...progress.querySelectorAll(".progress-step")].forEach((el,i)=>{ el.classList.toggle("active", i===step.room); el.classList.toggle("done", i<step.room); el.setAttribute("aria-current", i===step.room ? "step" : "false"); }); }
    const hideSkip = step.type==="cover"||step.type==="ledger"||step.type==="collection";
    skipBtn.classList.toggle("hidden", hideSkip);
  }

  function fitSvgText(root){
    for(const svg of root.querySelectorAll("svg")){
      for(const t of svg.querySelectorAll("text")){
        let g = t.parentElement, box = null;
        while(g && g !== svg){
          if(g.tagName === "g"){ const rect = [...g.children].find(c => c.tagName === "rect"); if(rect){ box = rect; break; } }
          g = g.parentElement;
        }
        if(!box) continue;
        const bx = Number(box.getAttribute("x")) || 0, by = Number(box.getAttribute("y")) || 0;
        const bw = Number(box.getAttribute("width")) || 0, bh = Number(box.getAttribute("height")) || 0;
        if(bw < 20 || bh < 10) continue;
        let size = parseFloat(t.getAttribute("font-size") || getComputedStyle(t).fontSize);
        if(!size) continue;
        for(let i = 0; i < 30 && size > 12; i++){
          const bb = t.getBBox();
          const overlaps = bb.x < bx + bw && bb.x + bb.width > bx && bb.y < by + bh && bb.y + bb.height > by;
          const inside = bb.x >= bx - 1 && bb.y >= by - 1 && bb.x + bb.width <= bx + bw + 1 && bb.y + bb.height <= by + bh + 1;
          if(!overlaps || inside) break;
          size -= 1;
          t.setAttribute("font-size", size + "px");
        }
      }
    }
  }

  async function renderCurrent(){
    const step=STEPS[state.step];
    disposeCards();
    if(state.coverHandler){ window.removeEventListener("pointermove",state.coverHandler); state.coverHandler=null; }
    applyPalette(paletteForStep(step));
    stage.innerHTML=screenFor(step);
    fitSvgText(stage);
    updateHud(step);
    bindCoverTilt(step);
    await mountCards(step);
  }

  function initProgress(){
    progress.innerHTML = ROOMS.map((r,i)=>`<button class="progress-step" data-action="room" data-room="${i}" title="Jump to ${r.name}"><span class="dot"></span><span>${r.numeral} · ${r.name}</span></button>`).join("");
  }

  function isMajor(from,to){
    return ["ledger","arrival","room-intro","cabinet-intro","collection"].includes(to.type);
  }

  async function withWipe(fn, palette){
    curtain.style.setProperty("--curtain-a", palette.accent);
    curtain.classList.remove("wipe-in","wipe-out"); void curtain.offsetWidth; curtain.classList.add("wipe-in");
    await wait(570);
    await fn();
    await wait(130);
    curtain.classList.remove("wipe-in"); void curtain.offsetWidth; curtain.classList.add("wipe-out");
    await wait(760);
    curtain.classList.remove("wipe-out");
  }

  async function withPage(fn){
    const old=$(".screen",stage);
    if(old){ old.classList.remove("enter"); old.classList.add("leave"); await wait(300); }
    await fn();
    await wait(60);
  }

  async function advance(){
    if(state.busy) return;
    const current=STEPS[state.step];
    if(current.type==="pack"){ await advancePack(); return; }
    if(state.step>=STEPS.length-1) return;
    state.busy=true;
    try {
      const next=state.step+1, to=STEPS[next], run=async()=>{ state.step=next; await renderCurrent(); };
      if(isMajor(current,to)) await withWipe(run, paletteForStep(to)); else await withPage(run);
    } finally { state.busy=false; }
  }

  async function advancePack(){
    if(state.busy) return;
    state.busy=true;
    try {
      if(state.cardIndex < C.defs.length-1){
        const area=$(".pack-card-area",stage);
        if(area){ area.classList.remove("reveal"); area.classList.add("discard"); await wait(400); }
        disposeCards();
        state.cardIndex++;
        await renderCurrent();
      } else {
        state.step++;
        await withWipe(async()=>{ await renderCurrent(); }, paletteForStep(STEPS[state.step]));
      }
    } finally { state.busy=false; }
  }

  async function wipeToStep(index, cardIndex){
    if(state.busy) return; state.busy=true;
    try {
      const to=STEPS[index];
      await withWipe(async()=>{ state.step=index; if(typeof cardIndex==="number") state.cardIndex=cardIndex; await renderCurrent(); }, paletteForStep(to));
    } finally { state.busy=false; }
  }

  function roomStepIndex(roomIdx){ return STEPS.findIndex(s=>s.type==="room-intro"&&s.room===roomIdx); }
  function packStepIndex(){ return STEPS.findIndex(s=>s.type==="pack"); }
  function collectionStepIndex(){ return STEPS.findIndex(s=>s.type==="collection"); }

  document.addEventListener("click",(e)=>{
    const el=e.target.closest("[data-action]"); if(!el) return;
    const action=el.dataset.action;
    if(action==="next"){ e.preventDefault(); advance(); }
    else if(action==="replay"){ e.preventDefault(); wipeToStep(0,0); }
    else if(action==="skip"){ e.preventDefault(); wipeToStep(collectionStepIndex()); }
    else if(action==="room"){ e.preventDefault(); wipeToStep(roomStepIndex(Number(el.dataset.room))); }
    else if(action==="pack"){ e.preventDefault(); wipeToStep(packStepIndex(),0); }
  });

  window.addEventListener("keydown",(e)=>{
    if(e.key==="ArrowRight"){ e.preventDefault(); advance(); return; }
    const activeTag=(document.activeElement && document.activeElement.tagName) || "";
    if((e.key==="Enter"||e.key===" ") && activeTag!=="BUTTON" && !e.repeat){ e.preventDefault(); advance(); }
  });

  skipBtn.addEventListener("click",()=>{ if(!state.busy) wipeToStep(collectionStepIndex()); });

  let dustCtx=null, dustW=0, dustH=0, dustParts=[], dustRaf=0;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function initDust(){
    const ctx=dust.getContext("2d"); if(!ctx) return; dustCtx=ctx;
    const resize=()=>{ const dpr=Math.min(window.devicePixelRatio||1,2); dustW=window.innerWidth; dustH=window.innerHeight; dust.width=Math.floor(dustW*dpr); dust.height=Math.floor(dustH*dpr); dust.style.width=dustW+"px"; dust.style.height=dustH+"px"; ctx.setTransform(dpr,0,0,dpr,0,0); };
    resize(); window.addEventListener("resize",resize);
    dustParts=Array.from({length:64},(_,i)=>({ x:Math.random()*dustW, y:Math.random()*dustH, r:0.8+Math.random()*2.6, vy:0.08+Math.random()*0.26, vx:(Math.random()-.5)*0.16, a:0.12+Math.random()*0.42, ph:Math.random()*Math.PI*2, big:i%11===0 }));
    const draw=(now)=>{
      if(!dustCtx) return;
      ctx.clearRect(0,0,dustW,dustH);
      const c=state.palette.dust;
      for(const p of dustParts){
        if(!reduced){ p.y -= p.vy; p.x += p.vx + Math.sin(now/3200+p.ph)*0.08; if(p.y < -10){ p.y=dustH+10; p.x=Math.random()*dustW; } if(p.x<-10) p.x=dustW+10; if(p.x>dustW+10) p.x=-10; }
        const tw=0.65+0.35*Math.sin(now/900+p.ph);
        const alpha=p.a*tw*(p.big?0.65:1);
        if(p.big){ const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*7); g.addColorStop(0,`rgba(${c[0]},${c[1]},${c[2]},${alpha*0.55})`); g.addColorStop(1,`rgba(${c[0]},${c[1]},${c[2]},0)`); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(p.x,p.y,p.r*7,0,Math.PI*2); ctx.fill(); }
        else { ctx.fillStyle=`rgba(${c[0]},${c[1]},${c[2]},${alpha})`; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill(); }
      }
      if(!reduced) dustRaf=requestAnimationFrame(draw);
    };
    if(reduced) draw(0); else dustRaf=requestAnimationFrame(draw);
  }

  async function boot(){
    initProgress();
    initDust();
    try { await document.fonts.ready; await Promise.all([document.fonts.load('800 68px "Fraunces"'),document.fonts.load('italic 500 25px "Fraunces"'),document.fonts.load('600 14px "JetBrains Mono"'),document.fonts.load('500 22px "Manrope"')]); } catch(e){}
    const params=new URLSearchParams(location.search);
    const jump=params.get("scene");
    if(jump==="cover"||!jump){
      state.step=0;
    } else if(jump==="ledger"){ state.step=1; }
    else if(jump==="arrival"){ state.step=2; }
    else if(jump==="collection"){ state.step=collectionStepIndex(); }
    else if(jump==="pack"){ state.step=packStepIndex(); state.cardIndex=Number(params.get("card")||0); }
    else if(jump==="room"){
      const r=Math.max(0,Math.min(ROOMS.length-1,Number(params.get("r")||0)));
      const idx=roomStepIndex(r); const page=Number(params.get("p")||-1);
      state.step = page>=0 ? idx+1+Math.min(page,ROOMS[r].pages.length-1) : idx;
    }
    await renderCurrent();
  }

  window.addEventListener("pagehide",()=>{ disposeCards(); if(dustRaf) cancelAnimationFrame(dustRaf); });
  boot();
})();