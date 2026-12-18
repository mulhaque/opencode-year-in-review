(function(){
  const S = {};
  const svg = (inner, vb="0 0 800 800", cls="scene-svg") => `<svg class="${cls}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
  const gearPath = (cx, cy, rOuter, rInner, teeth) => {
    const pts = [];
    for (let i=0;i<teeth;i++) {
      const a0 = (i/teeth)*Math.PI*2;
      const step = Math.PI*2/teeth;
      const a1 = a0 + step*0.20, a2 = a0 + step*0.34, a3 = a0 + step*0.62, a4 = a0 + step*0.76;
      pts.push([cx+Math.cos(a0)*rInner, cy+Math.sin(a0)*rInner]);
      pts.push([cx+Math.cos(a1)*rOuter, cy+Math.sin(a1)*rOuter]);
      pts.push([cx+Math.cos(a2)*rOuter, cy+Math.sin(a2)*rOuter]);
      pts.push([cx+Math.cos(a3)*rInner, cy+Math.sin(a3)*rInner]);
      pts.push([cx+Math.cos(a4)*rInner, cy+Math.sin(a4)*rInner]);
    }
    return "M" + pts.map(p=>p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" L ") + " Z";
  };
  const gear = (cx, cy, rOuter, rInner, teeth, fill, stroke, sw=2, extra="") => `<g class="${extra}"><path d="${gearPath(cx,cy,rOuter,rInner,teeth)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/><circle cx="${cx}" cy="${cy}" r="${rInner*0.42}" fill="none" stroke="${stroke}" stroke-width="${sw}"/><circle cx="${cx}" cy="${cy}" r="${rInner*0.16}" fill="${stroke}"/></g>`;
  const titleCase = (s) => String(s == null ? "" : s).replace(/[-_]+/g," ").replace(/\s+/g," ").trim().replace(/\b\w/g, c=>c.toUpperCase());
  const TOOL_NAMES = { shell:"Shell", execute:"Execute", read:"Read", edit:"Edit", write:"Write", grep:"Grep", glob:"Glob", task:"Task", todowrite:"Todo Write", webfetch:"Web Fetch", websearch:"Web Search", patch:"Patch", bash:"Bash", list:"List", skill:"Skill", question:"Question", lsp:"LSP", mcp:"MCP" };
  const toolName = (name) => { const key = String(name == null ? "" : name).trim(); if(!key) return "Unused"; return TOOL_NAMES[key.toLowerCase()] || titleCase(key); };
  const shortDate = (day) => { if(!day) return ""; return new Date(day+"T12:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"UTC"}).toUpperCase(); };
  const yearOf = (D) => String((D.dateRange && D.dateRange.toDay) || D.generatedAt || new Date().toISOString()).slice(0,4);
  const ROMAN = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
  const toRoman = (n) => { let x = Number(n); if(!Number.isFinite(x) || x < 1 || x > 3999) return String(n); let out = ""; for(const [v,s] of ROMAN){ while(x >= v){ out += s; x -= v; } } return out; };
  const streakRange = (D) => {
    const given = D.longestStreakRange;
    if(given && given.fromDay && given.toDay) return given;
    const days = (D.days || []).map(d=>d.day).sort();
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
  };

  S.cover = () => {
    const inner = `
    <defs>
      <radialGradient id="cvLamp" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffe9b0" stop-opacity=".95"/><stop offset="45%" stop-color="#f2a255" stop-opacity=".38"/><stop offset="100%" stop-color="#f2a255" stop-opacity="0"/></radialGradient>
      <linearGradient id="cvBrass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe6b0"/><stop offset="35%" stop-color="#d99a4e"/><stop offset="70%" stop-color="#8a5524"/><stop offset="100%" stop-color="#f0c279"/></linearGradient>
      <linearGradient id="cvCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffd99a" stop-opacity=".42"/><stop offset="100%" stop-color="#ffd99a" stop-opacity="0"/></linearGradient>
    </defs>
    <g opacity=".55">
      <g class="spin" style="animation-duration:60s">${gear(600,360,272,226,40,"none","rgba(232,164,92,.30)",1.5)}</g>
      <g class="spin-rev" style="animation-duration:50s">${gear(600,360,196,176,24,"none","rgba(232,164,92,.22)",1.2)}</g>
      <circle cx="600" cy="360" r="310" fill="none" stroke="rgba(245,234,213,.08)" stroke-width="1" stroke-dasharray="2 14"/>
      <circle cx="600" cy="360" r="140" fill="none" stroke="rgba(245,234,213,.09)" stroke-width="1"/>
      <path d="M120 400 H1080 M600 80 V690" stroke="rgba(245,234,213,.055)" stroke-width="1"/>
    </g>
    <g opacity=".92">
      <ellipse cx="1030" cy="720" rx="190" ry="20" fill="#000" opacity=".5"/>
      <path d="M918 708 H1142" stroke="url(#cvBrass)" stroke-width="18" stroke-linecap="round"/>
      <path d="M1000 692 C910 570 940 420 1060 270" fill="none" stroke="url(#cvBrass)" stroke-width="14" stroke-linecap="round"/>
      <path d="M1060 270 C1095 228 1132 240 1150 284" fill="none" stroke="url(#cvBrass)" stroke-width="12" stroke-linecap="round"/>
      <circle cx="952" cy="466" r="17" fill="#2a1a0d" stroke="#e7b568" stroke-width="5"/>
      <circle cx="1040" cy="302" r="15" fill="#2a1a0d" stroke="#e7b568" stroke-width="5"/>
      <g transform="translate(1112 286) rotate(32)">
        <path d="M-112 -24 L88 -72 L148 44 L-56 96 Z" fill="#2a1a0e" stroke="url(#cvBrass)" stroke-width="6" stroke-linejoin="round"/>
        <path d="M-112 -24 L148 44" stroke="#f2c279" stroke-width="3" opacity=".5"/>
        <ellipse cx="42" cy="16" rx="32" ry="56" fill="url(#cvLamp)" class="pulse-fast"/>
        <circle cx="42" cy="16" r="20" fill="#fff0bd" class="flicker"/>
      </g>
      <path d="M1045 340 L662 672 L786 760 L1082 405 Z" fill="url(#cvCone)" opacity=".55"/>
      <g fill="#ffd893">
        <circle cx="700" cy="560" r="3" opacity=".8" class="bob"/><circle cx="760" cy="480" r="2" opacity=".6" class="bob2"/><circle cx="850" cy="600" r="2.6" opacity=".7" class="bob"/><circle cx="790" cy="650" r="2" opacity=".55" class="bob2"/><circle cx="660" cy="620" r="1.8" opacity=".65" class="bob"/>
      </g>
    </g>
    <g opacity=".35">
      <g class="spin-rev" style="animation-duration:38s">${gear(168,660,92,72,18,"none","#d99a4e",2)}</g>
      <g class="spin" style="animation-duration:22s">${gear(250,606,54,41,12,"none","#d99a4e",1.5)}</g>
    </g>`;
    return svg(inner,"0 0 1200 760");
  };

  S.door = () => {
    const teeth = Array.from({length:48},(_,i)=>{const a=i*Math.PI*2/48; return `<line x1="${400+Math.cos(a)*288}" y1="${400+Math.sin(a)*288}" x2="${400+Math.cos(a)*312}" y2="${400+Math.sin(a)*312}" stroke="#d9a258" stroke-width="7" stroke-linecap="round" opacity=".6"/>`;}).join("");
    const blades = Array.from({length:16},(_,i)=>{const a=i*Math.PI*2/16; return `<path d="M400 400 L${400+Math.cos(a)*242} ${400+Math.sin(a)*242}" stroke="#f0c27c" stroke-width="2" opacity=".28"/><path d="M${400+Math.cos(a)*112} ${400+Math.sin(a)*112} Q${400+Math.cos(a+.2)*178} ${400+Math.sin(a+.2)*178} ${400+Math.cos(a+.39)*236} ${400+Math.sin(a+.39)*236}" fill="none" stroke="#c58a45" stroke-width="9" opacity=".55" stroke-linecap="round"/>`;}).join("");
    const inner = `
    <defs>
      <radialGradient id="drCore" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff4d0"/><stop offset="24%" stop-color="#ffc267"/><stop offset="54%" stop-color="#c96528" stop-opacity=".65"/><stop offset="100%" stop-color="#0d0b09" stop-opacity="0"/></radialGradient>
      <radialGradient id="drDisk" cx="45%" cy="40%" r="60%"><stop offset="0%" stop-color="#2f2115"/><stop offset="100%" stop-color="#0c0907"/></radialGradient>
      <linearGradient id="drBrass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe5ae"/><stop offset="40%" stop-color="#c68b4a"/><stop offset="100%" stop-color="#6f4521"/></linearGradient>
    </defs>
    <ellipse cx="400" cy="726" rx="245" ry="20" fill="#000" opacity=".55"/>
    <g class="spin" style="animation-duration:52s">${teeth}${gear(400,400,286,258,36,"none","rgba(217,162,88,.35)",2)}</g>
    <g class="spin-rev" style="animation-duration:38s">${gear(400,400,228,206,20,"none","rgba(217,162,88,.28)",1.5)}</g>
    <circle cx="400" cy="400" r="204" fill="url(#drDisk)" stroke="url(#drBrass)" stroke-width="8"/>
    <circle cx="400" cy="400" r="176" fill="#110d09" stroke="#4a331d" stroke-width="2"/>
    <circle cx="400" cy="400" r="176" fill="url(#drCore)" class="pulse" opacity=".95"/>
    <g class="spin-fast" style="animation-duration:18s">${blades}</g>
    <circle cx="400" cy="400" r="86" fill="#120d08" stroke="#d9a258" stroke-width="3" opacity=".85"/>
    <circle cx="400" cy="400" r="52" fill="url(#drCore)" class="pulse-fast"/>
    <g fill="#f7d68e">${Array.from({length:18},(_,i)=>{const a=i*2.4;const r=150+((i*37)%90);return `<circle cx="${(400+Math.cos(a)*r).toFixed(1)}" cy="${(400+Math.sin(a)*r).toFixed(1)}" r="${1.2+(i%3)*.8}" opacity="${.25+(i%5)*.12}" class="${i%2?"bob":"bob2"}"/>`;}).join("")}</g>
    <path d="M226 656 H574" stroke="url(#drBrass)" stroke-width="14" stroke-linecap="round" opacity=".8"/>
    <path d="M268 690 H532" stroke="#4c331c" stroke-width="8" stroke-linecap="round" opacity=".8"/>`;
    return svg(inner);
  };

  S.furnace = (variant) => {
    const steel = "#1c1713", brass = "#d7a05a", hot = "#ff8f3f", yellow = "#ffd884";
    let art = "";
    if (variant === 1) {
      art = `
      <g>
        <ellipse cx="400" cy="694" rx="255" ry="24" fill="#000" opacity=".5"/>
        <rect x="170" y="515" width="460" height="166" rx="26" fill="#241b14" stroke="#6e5035" stroke-width="3"/>
        <rect x="170" y="515" width="460" height="24" fill="#3a2a1e"/>
        <ellipse cx="278" cy="506" rx="102" ry="28" fill="#2c2118" stroke="#9a6e3f" stroke-width="3"/>
        <rect x="176" y="330" width="204" height="190" rx="24" fill="url(#fCopper)" stroke="#e7b36e" stroke-width="4"/>
        <ellipse cx="278" cy="330" rx="102" ry="30" fill="#2a1f16" stroke="#c58b49" stroke-width="4"/>
        <ellipse cx="522" cy="506" rx="102" ry="28" fill="#2c2118" stroke="#9a6e3f" stroke-width="3"/>
        <rect x="420" y="330" width="204" height="190" rx="24" fill="url(#fCopper)" stroke="#e7b36e" stroke-width="4"/>
        <ellipse cx="522" cy="330" rx="102" ry="30" fill="#221913" stroke="#c58b49" stroke-width="4"/>
        <path d="M380 400 H420 M176 438 H166 V530 H176 M624 438 H634 V530 H624" fill="none" stroke="#b9874d" stroke-width="12" stroke-linejoin="round"/>
        <path d="M380 432 C394 395 372 370 386 334 C396 366 418 384 402 432 Z" fill="#c96527"/>
        <path d="M206 410 H350 M206 444 H350 M454 410 H598 M454 444 H598" stroke="#f5c16d" stroke-width="5" opacity=".55"/>
        <circle cx="278" cy="430" r="40" fill="#120c08" stroke="#e9b66c" stroke-width="5"/>
        <circle cx="522" cy="430" r="40" fill="#120c08" stroke="#e9b66c" stroke-width="5"/>
        <path d="M278 430 L296 407 M522 430 L506 410" stroke="#ffb45c" stroke-width="4" stroke-linecap="round"/>
        <path d="M278 590 H522" stroke="#f2b05e" stroke-width="4" stroke-dasharray="10 12" opacity=".55"/>
        <g fill="#f4c78b" opacity=".45"><circle class="steam" cx="278" cy="300" r="16"/><circle class="steam2" cx="522" cy="300" r="20"/><circle class="steam" cx="506" cy="292" r="10"/></g>
      </g>`;
    } else if (variant === 2) {
      art = `
      <g>
        <ellipse cx="400" cy="704" rx="230" ry="22" fill="#000" opacity=".5"/>
        <rect x="210" y="590" width="380" height="90" rx="18" fill="#241b14" stroke="#735438" stroke-width="3"/>
        <path d="M270 590 C270 470 300 368 400 356 C500 368 530 470 530 590 Z" fill="rgba(60,150,145,.22)" stroke="#a7d8d2" stroke-width="5"/>
        <path d="M292 562 C292 476 318 400 400 392 C482 400 508 476 508 562 Z" fill="url(#fCool)"/>
        <path d="M400 356 V292 H345 C316 292 310 262 310 244 H396 C420 244 430 262 430 286 V356" fill="none" stroke="url(#fBrass)" stroke-width="14" stroke-linejoin="round"/>
        <path d="M520 510 H596 V384 H560" fill="none" stroke="url(#fBrass)" stroke-width="12" stroke-linejoin="round"/>
        <circle cx="560" cy="384" r="23" fill="#1a1310" stroke="#e7b66d" stroke-width="5"/>
        <path d="M560 384 L575 366" stroke="#ffcf7a" stroke-width="4" stroke-linecap="round"/>
        <g fill="none" stroke="url(#fBrass)" stroke-width="9" stroke-linecap="round"><path d="M330 514 C300 518 300 548 330 552 C364 556 368 582 334 582"/><path d="M360 522 C340 530 344 552 374 558"/></g>
        <g fill="#8de2d4">${[[340,540,13],[385,500,9],[430,466,12],[462,520,8],[380,568,7],[450,556,11],[350,470,6]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" opacity=".55" class="${i%2?"bob":"bob2"}"/>`).join("")}</g>
        <g opacity=".8"><circle cx="330" cy="670" r="26" fill="none" stroke="#e7b66d" stroke-width="3"/><path d="M330 648 L338 666 L356 672 L338 678 L330 696 L322 678 L304 672 L322 666 Z" fill="#ffb45c" class="pulse"/></g>
        <g fill="#f4c78b" opacity=".45"><circle class="steam" cx="365" cy="278" r="15"/><circle class="steam2" cx="392" cy="260" r="11"/></g>
      </g>`;
    } else if (variant === 3) {
      art = `
      <g>
        <defs>
          <radialGradient id="fHeart" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff3c9"/><stop offset="26%" stop-color="#ffb35a"/><stop offset="60%" stop-color="#d65e21" stop-opacity=".8"/><stop offset="100%" stop-color="#1d0b06"/></radialGradient>
          <linearGradient id="fBrass2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe9b7"/><stop offset="45%" stop-color="#d99a50"/><stop offset="100%" stop-color="#78471f"/></linearGradient>
        </defs>
        <ellipse cx="400" cy="704" rx="245" ry="22" fill="#000" opacity=".52"/>
        <g class="spin" style="animation-duration:44s">${gear(400,400,268,226,32,"#1d1612","url(#fBrass2)",5)}</g>
        <g class="spin-rev" style="animation-duration:30s">${gear(400,400,196,170,20,"#130e0b","#b9824a",3)}</g>
        <circle cx="400" cy="400" r="174" fill="url(#fHeart)"/>
        <circle cx="400" cy="400" r="174" fill="none" stroke="#ffe5ae" stroke-width="4" opacity=".55"/>
        <path d="M330 456 C318 384 354 344 370 286 C392 330 420 352 412 408 C424 392 434 372 436 346 C458 388 474 420 456 464 C440 504 410 522 380 518 C354 516 334 492 330 456 Z" fill="#fff0b3" opacity=".82" class="flicker"/>
        <circle cx="400" cy="400" r="118" fill="none" stroke="#ffe8b7" stroke-width="2" opacity=".45" stroke-dasharray="4 12" class="spin-fast"/>
        <g stroke="url(#fBrass2)" stroke-width="16" fill="none" stroke-linecap="round"><path d="M220 574 C160 580 152 640 214 652 H270"/><path d="M580 574 C640 580 648 640 586 652 H530"/><path d="M330 150 V94 H470 V150"/></g>
        <circle cx="220" cy="652" r="15" fill="#2a1a0f" stroke="#f0c47f" stroke-width="5"/><circle cx="580" cy="652" r="15" fill="#2a1a0f" stroke="#f0c47f" stroke-width="5"/>
        <g fill="#f5cf8f" opacity=".65"><circle class="steam" cx="380" cy="82" r="14"/><circle class="steam2" cx="420" cy="66" r="10"/><circle class="steam" cx="406" cy="48" r="8"/></g>
        <g fill="#ffe0a0"><circle cx="216" cy="300" r="4" class="pulse-fast"/><circle cx="594" cy="454" r="3.4" class="bob"/><circle cx="560" cy="260" r="2.8" class="bob2"/><circle cx="252" cy="498" r="3" class="bob"/></g>
      </g>`;
    } else {
      art = `
      <g>
        <defs>
          <radialGradient id="fFire" cx="50%" cy="62%" r="60%"><stop offset="0%" stop-color="#fff0bc"/><stop offset="28%" stop-color="#ffb14f"/><stop offset="65%" stop-color="#d65a1e"/><stop offset="100%" stop-color="#260d06"/></radialGradient>
          <linearGradient id="fCopper" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#9a5526"/><stop offset="35%" stop-color="#e29a54"/><stop offset="70%" stop-color="#b26732"/><stop offset="100%" stop-color="#552b14"/></linearGradient>
          <linearGradient id="fCool" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8fe1d1" stop-opacity=".7"/><stop offset="100%" stop-color="#2c7f7c" stop-opacity=".9"/></linearGradient>
        </defs>
        <ellipse cx="400" cy="700" rx="235" ry="22" fill="#000" opacity=".52"/>
        <rect x="192" y="590" width="204" height="76" rx="16" fill="#2b2017" stroke="#7f5c3b" stroke-width="3"/>
        <path d="M246 422 C246 228 554 228 554 422 L554 640 C554 660 540 674 520 674 H280 C260 674 246 660 246 640 Z" fill="#231a14" stroke="#855f3b" stroke-width="5"/>
        <path d="M276 428 C276 272 524 272 524 428 L524 630 C524 646 514 654 500 654 H300 C286 654 276 646 276 630 Z" fill="url(#fFire)"/>
        <path d="M294 604 C300 520 326 502 340 452 C352 486 374 504 386 544 C398 512 410 446 438 416 C446 468 492 494 496 574 C500 614 480 640 444 644 H330 C310 640 298 622 294 604 Z" fill="url(#fFire)" opacity=".9" class="pulse"/>
        <path d="M332 612 C332 560 356 546 370 508 C386 542 412 550 418 592 C424 626 404 640 376 640 C350 640 332 630 332 612 Z" fill="#ffe9a8" opacity=".78" class="flicker"/>
        <path d="M300 332 H500" stroke="#b7864d" stroke-width="10" stroke-linecap="round"/>
        <g fill="#d8a15c">${Array.from({length:10},(_,i)=>`<circle cx="${268+(i%2)*264}" cy="${376+i*27}" r="5" opacity=".7"/>`).join("")}</g>
        <g class="spin" style="animation-duration:16s">${gear(172,540,74,55,14,"#2a1e15","#e2aa61",4)}</g>
        <circle cx="172" cy="540" r="13" fill="#e2aa61"/>
        <path d="M120 560 H224 M172 488 V592" stroke="#e2aa61" stroke-width="2" opacity=".35"/>
        <circle cx="622" cy="348" r="58" fill="#17110d" stroke="url(#fBrass)" stroke-width="8"/>
        <g stroke="#f5d391" stroke-width="3" stroke-linecap="round">${Array.from({length:11},(_,i)=>{const a=-220+(i*44); const x=622+Math.cos(a*Math.PI/180)*40, y=348+Math.sin(a*Math.PI/180)*40; return `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(622+Math.cos(a*Math.PI/180)*47).toFixed(1)}" y2="${(348+Math.sin(a*Math.PI/180)*47).toFixed(1)}"/>`;}).join("")}</g>
        <path d="M622 348 L652 318" stroke="#ffb45c" stroke-width="5" stroke-linecap="round" class="bob"/>
        <circle cx="622" cy="348" r="6" fill="#ffdf9b"/>
        <path d="M330 252 C324 228 360 214 400 214 C440 214 476 228 470 252" fill="none" stroke="url(#fBrass)" stroke-width="14" stroke-linecap="round"/>
        <g fill="#f4c78b" opacity=".5"><circle class="steam" cx="384" cy="204" r="18"/><circle class="steam2" cx="424" cy="188" r="14"/><circle class="steam" cx="404" cy="174" r="10"/></g>
      </g>`;
    }
    return svg(`<defs>
      <linearGradient id="fBrass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe2a8"/><stop offset="45%" stop-color="#d39850"/><stop offset="100%" stop-color="#75471e"/></linearGradient>
    </defs>${art}`);
  };

  S.workbench = (kind) => {
    let art = "";
    if (kind === "shell") {
      art = `
      <defs><linearGradient id="wBrass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe4ae"/><stop offset="42%" stop-color="#dc9e50"/><stop offset="100%" stop-color="#7d4b20"/></linearGradient><linearGradient id="wSteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f2eee4"/><stop offset="45%" stop-color="#9aa7a0"/><stop offset="100%" stop-color="#444d49"/></linearGradient></defs>
      <ellipse cx="400" cy="690" rx="220" ry="22" fill="#000" opacity=".5"/>
      <g class="spin" style="animation-duration:30s">${gear(360,410,220,180,28,"#1c1916","#d8a05b",4)}<circle cx="360" cy="410" r="122" fill="none" stroke="#e5b56e" stroke-width="3" opacity=".55"/></g>
      <g transform="translate(400 430) rotate(-38)">
        <path d="M-250 0 C-250 -30 -215 -54 -176 -50 L-128 -38 L-128 -18 H-88 V18 H-128 V38 L-176 50 C-215 54 -250 30 -250 0 Z" fill="url(#wSteel)" stroke="#f8e6c3" stroke-width="3"/>
        <rect x="-128" y="-15" width="390" height="30" rx="15" fill="url(#wSteel)" stroke="#f8e6c3" stroke-width="3"/>
        <path d="M238 -15 C282 -54 332 -48 354 0 C332 48 282 54 238 15 Z" fill="url(#wSteel)" stroke="#f8e6c3" stroke-width="3"/>
      </g>
      <g transform="translate(380 455) rotate(40)" opacity=".9">
        <rect x="-12" y="-270" width="24" height="420" rx="12" fill="url(#wBrass)" stroke="#ffe5b4" stroke-width="3"/>
        <path d="M-54 -270 H54 V-324 H16 V-290 H-16 V-324 H-54 Z" fill="url(#wBrass)" stroke="#ffe5b4" stroke-width="3"/>
        <rect x="-34" y="-176" width="68" height="56" rx="10" fill="#b77a3e" stroke="#ffe5b4" stroke-width="2"/>
      </g>
      <g fill="#ffd27a"><circle cx="582" cy="310" r="5" class="pulse-fast"/><circle cx="616" cy="350" r="3" class="bob"/><circle cx="556" cy="286" r="3" class="bob2"/></g>`;
    } else if (kind === "execute") {
      art = `
      <defs><linearGradient id="wBrass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe4ae"/><stop offset="42%" stop-color="#dc9e50"/><stop offset="100%" stop-color="#7d4b20"/></linearGradient><linearGradient id="wSteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#d8dfd7"/><stop offset="45%" stop-color="#76857c"/><stop offset="100%" stop-color="#26302c"/></linearGradient><radialGradient id="wSpark" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff3c6" stop-opacity=".95"/><stop offset="100%" stop-color="#ff9a42" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="400" cy="720" rx="265" ry="22" fill="#000" opacity=".5"/>
      <rect x="172" y="646" width="456" height="54" rx="14" fill="#2b2118" stroke="#8f6842" stroke-width="4"/>
      <rect x="228" y="222" width="344" height="72" rx="14" fill="#231a14" stroke="#a57a4c" stroke-width="4"/>
      <rect x="252" y="288" width="56" height="360" rx="14" fill="#2a2018" stroke="#8f6842" stroke-width="4"/>
      <rect x="492" y="288" width="56" height="360" rx="14" fill="#2a2018" stroke="#8f6842" stroke-width="4"/>
      <g class="spin" style="animation-duration:8s">${gear(400,206,94,66,16,"#2b1e15","#e3b46d",4)}<path d="M400 152 V260 M346 206 H454" stroke="#e3b46d" stroke-width="6" opacity=".5"/></g>
      <rect x="352" y="302" width="96" height="130" rx="16" fill="url(#wSteel)" stroke="#f1dfbd" stroke-width="3"/>
      <rect x="366" y="424" width="68" height="92" rx="6" fill="url(#wBrass)" stroke="#ffe6b7" stroke-width="3"/>
      <rect x="316" y="562" width="168" height="42" rx="10" fill="#281f17" stroke="#b6824e" stroke-width="4"/>
      <rect x="334" y="538" width="132" height="32" rx="5" fill="#15110d" stroke="#ffb45c" stroke-width="2"/>
      <circle cx="400" cy="612" r="78" fill="url(#wSpark)" class="pulse-fast" opacity=".75"/>
      <g stroke="#ffd88a" stroke-width="3" stroke-linecap="round" class="pulse"><path d="M300 586 L274 556"/><path d="M500 586 L526 556"/><path d="M292 610 L258 610"/><path d="M508 610 L542 610"/></g>
      <g fill="#f5d08d" opacity=".5"><circle class="steam" cx="366" cy="290" r="12"/><circle class="steam2" cx="446" cy="278" r="14"/></g>`;
    } else if (kind === "read") {
      art = `
      <defs><linearGradient id="wPaper" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f7edd5"/><stop offset="100%" stop-color="#cfb58d"/></linearGradient><linearGradient id="wBrass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe8b8"/><stop offset="45%" stop-color="#dc9e50"/><stop offset="100%" stop-color="#78471f"/></linearGradient><radialGradient id="wLens" cx="42%" cy="38%" r="65%"><stop offset="0%" stop-color="#e9f6f1" stop-opacity=".55"/><stop offset="55%" stop-color="#88b8ad" stop-opacity=".16"/><stop offset="100%" stop-color="#0c1512" stop-opacity=".55"/></radialGradient></defs>
      <ellipse cx="400" cy="700" rx="215" ry="22" fill="#000" opacity=".5"/>
      <g transform="rotate(-7 400 500)">
        <rect x="192" y="300" width="396" height="390" rx="8" fill="url(#wPaper)" stroke="#9b7b55" stroke-width="3"/>
        <path d="M230 356 H510 M230 396 H450 M230 436 H530 M230 476 H420 M230 516 H500 M230 556 H400 M230 596 H480" stroke="#6c5944" stroke-width="5" opacity=".38" stroke-linecap="round"/>
        <circle cx="300" cy="600" r="44" fill="none" stroke="#a84e39" stroke-width="3" opacity=".4"/><path d="M258 600 H342 M300 558 V642" stroke="#a84e39" stroke-width="2" opacity=".35"/>
      </g>
      <g transform="translate(460 440) rotate(8)">
        <circle cx="0" cy="-70" r="142" fill="url(#wLens)" stroke="url(#wBrass)" stroke-width="18"/>
        <circle cx="0" cy="-70" r="142" fill="none" stroke="#fff0c9" stroke-width="4" opacity=".55"/>
        <path d="M98 30 L244 184" stroke="url(#wBrass)" stroke-width="34" stroke-linecap="round"/>
        <path d="M112 44 L230 168" stroke="#5b3518" stroke-width="10" stroke-linecap="round" opacity=".65"/>
        <ellipse cx="-40" cy="-110" rx="42" ry="20" fill="#fff" opacity=".28" transform="rotate(-32 -40 -110)"/>
        <circle cx="0" cy="-70" r="88" fill="none" stroke="#ffe6b7" stroke-width="2" opacity=".35" class="pulse"/>
      </g>`;
    } else {
      art = `
      <defs><linearGradient id="wBrass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe4ae"/><stop offset="42%" stop-color="#dc9e50"/><stop offset="100%" stop-color="#7d4b20"/></linearGradient><linearGradient id="wWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5a3b23"/><stop offset="100%" stop-color="#22140c"/></linearGradient><linearGradient id="wGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffe3a8" stop-opacity=".5"/><stop offset="100%" stop-color="#ffe3a8" stop-opacity="0"/></linearGradient><linearGradient id="wCone" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffd58d" stop-opacity=".42"/><stop offset="100%" stop-color="#ffd58d" stop-opacity="0"/></linearGradient></defs>
      <ellipse cx="400" cy="708" rx="280" ry="24" fill="#000" opacity=".55"/>
      <rect x="100" y="266" width="600" height="330" rx="18" fill="#17120d" stroke="#6a4b2f" stroke-width="4"/>
      <g opacity=".55" stroke="#b78a57" stroke-width="4" stroke-linecap="round" fill="none">
        <path d="M154 310 V470 M154 310 H242 M186 342 H238"/><path d="M248 320 L294 424 M272 372 H320"/><path d="M348 316 V410 M334 410 H362"/>
        <path d="M440 316 H500 L508 416 H432 Z"/><path d="M566 316 V430 M552 430 H580"/>
      </g>
      <path d="M100 520 L700 500 L686 586 L114 606 Z" fill="url(#wWood)" stroke="#9c7148" stroke-width="4"/>
      <path d="M128 606 V706 M672 586 V690" stroke="#3a2618" stroke-width="18"/>
      <rect x="570" y="420" width="104" height="72" rx="14" fill="#302319" stroke="#d9a65f" stroke-width="4"/>
      <circle cx="622" cy="482" r="20" fill="#16110d" stroke="#e2b16c" stroke-width="4"/>
      <path d="M596 450 H644" stroke="#e2b16c" stroke-width="4" stroke-linecap="round"/>
      <path d="M170 532 H476 M170 544 H426" stroke="#9e774d" stroke-width="5" opacity=".55" stroke-linecap="round"/>
      <g transform="translate(218 508)">
        <path d="M-58 0 H58 M-28 0 V-36 H28 V0" fill="none" stroke="url(#wBrass)" stroke-width="10" stroke-linecap="round"/>
        <circle cx="0" cy="-44" r="18" fill="#1e1711" stroke="#e7b66d" stroke-width="4"/>
      </g>
      <path d="M552 396 L360 574 L490 652 L654 440 Z" fill="url(#wCone)" opacity=".55"/>
      <g fill="#ffd893"><circle cx="446" cy="538" r="2.6" class="bob"/><circle cx="486" cy="500" r="1.8" class="bob2"/><circle cx="520" cy="568" r="2" class="bob"/></g>`;
    }
    return svg(art);
  };

  S.library = (kind) => {
    let art = "";
    if (kind === "reasoning") {
      art = `
      <defs><linearGradient id="lGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe7b6"/><stop offset="45%" stop-color="#d69a56"/><stop offset="100%" stop-color="#7c4823"/></linearGradient><linearGradient id="lPage" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff4dc"/><stop offset="100%" stop-color="#cdb28a"/></linearGradient><radialGradient id="lGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffdca2"/><stop offset="42%" stop-color="#c87a43" stop-opacity=".45"/><stop offset="100%" stop-color="#120c0d" stop-opacity="0"/></radialGradient></defs>
      <circle cx="400" cy="330" r="250" fill="url(#lGlow)" class="pulse"/>
      <g class="spin" style="animation-duration:46s" opacity=".65">
        <ellipse cx="400" cy="330" rx="242" ry="92" fill="none" stroke="#e7b672" stroke-width="2" transform="rotate(-18 400 330)"/>
        <ellipse cx="400" cy="330" rx="198" ry="70" fill="none" stroke="#e7b672" stroke-width="2" transform="rotate(28 400 330)"/>
        <ellipse cx="400" cy="330" rx="142" ry="142" fill="none" stroke="#e7b672" stroke-width="1.5" stroke-dasharray="4 12"/>
      </g>
      <g class="spin-rev" style="animation-duration:36s" opacity=".4"><ellipse cx="400" cy="330" rx="208" ry="62" fill="none" stroke="#d58a4a" stroke-width="3" transform="rotate(-38 400 330)"/></g>
      <g fill="#f6d59c">${Array.from({length:18},(_,i)=>{const a=i*1.9; const r=90+((i*29)%110); return `<circle cx="${(400+Math.cos(a)*r).toFixed(1)}" cy="${(330+Math.sin(a)*r*.72).toFixed(1)}" r="${1.2+(i%4)*.6}" opacity="${.3+(i%5)*.12}" class="${i%2?"bob":"bob2"}"/>`;}).join("")}</g>
      <ellipse cx="400" cy="662" rx="236" ry="22" fill="#000" opacity=".5"/>
      <path d="M180 606 C260 556 326 560 400 600 C474 560 540 556 620 606 L586 682 C526 640 462 642 400 676 C338 642 274 640 214 682 Z" fill="#3c2c1e" stroke="#c58a4b" stroke-width="4"/>
      <path d="M196 592 C276 550 330 558 400 596 C470 558 524 550 604 592 L570 642 C516 614 452 622 400 652 C348 622 284 614 230 642 Z" fill="url(#lPage)" stroke="#a8845b" stroke-width="3"/>
      <path d="M400 596 V652 M252 588 C300 570 354 580 386 604 M548 588 C500 570 446 580 414 604" fill="none" stroke="#9a7a55" stroke-width="3" opacity=".6"/>
      <path d="M400 320 C388 260 420 220 400 150 C384 212 366 238 382 300 Z" fill="#ffd58e" opacity=".8" class="flicker"/>`;
    } else if (kind === "archive") {
      art = `
      <defs><linearGradient id="lGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe7b6"/><stop offset="45%" stop-color="#d69a56"/><stop offset="100%" stop-color="#7c4823"/></linearGradient><linearGradient id="lWood" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#5e2b24"/><stop offset="100%" stop-color="#24100f"/></linearGradient><linearGradient id="lPage" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff4dc"/><stop offset="100%" stop-color="#c9ad84"/></linearGradient></defs>
      <ellipse cx="400" cy="690" rx="240" ry="22" fill="#000" opacity=".55"/>
      <rect x="152" y="196" width="496" height="448" rx="18" fill="url(#lWood)" stroke="#b98252" stroke-width="5"/>
      <rect x="170" y="214" width="460" height="52" rx="8" fill="#2a1412" stroke="#8c6047" stroke-width="2"/>
      <text x="400" y="247" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="17" letter-spacing="5" fill="#f1c988" opacity=".9">THE ARCHIVE</text>
      ${Array.from({length:20},(_,i)=>{const col=i%5,row=Math.floor(i/5); const x=188+col*86,y=288+row*82; const open=(i===13); if(open) return `<g><rect x="${x-10}" y="${y+8}" width="80" height="66" rx="6" fill="#120c0b" stroke="#e2b06c" stroke-width="3"/><path d="M${x-4} ${y+20} H${x+58} M${x-4} ${y+34} H${x+42}" stroke="#ffcf82" stroke-width="3" opacity=".65"/><g class="bob"><rect x="${x-6}" y="${y-46}" width="64" height="50" rx="4" fill="url(#lPage)" transform="rotate(-9 ${x+26} ${y-20})"/><path d="M${x+2} ${y-32} H${x+46} M${x+2} ${y-20} H${x+34}" stroke="#6d533b" stroke-width="3" transform="rotate(-9 ${x+26} ${y-20})"/></g></g>`; return `<rect x="${x}" y="${y}" width="72" height="64" rx="6" fill="#42201b" stroke="#8f5e46" stroke-width="2"/><rect x="${x+21}" y="${y+17}" width="30" height="12" rx="2" fill="#e8c184" opacity=".75"/><circle cx="${x+36}" cy="${y+46}" r="7" fill="#1a0f0d" stroke="#e2b06c" stroke-width="3"/>`; }).join("")}
      <g transform="translate(578 606)"><path d="M0 0 C50 -96 150 -10 112 64 Z" fill="url(#lPage)" stroke="#e2b06c" stroke-width="2" transform="rotate(-12)"/></g>
      <g fill="#f6d59c"><circle cx="262" cy="380" r="3" class="bob"/><circle cx="336" cy="354" r="2" class="bob2"/><circle cx="482" cy="402" r="2.4" class="bob"/></g>`;
    } else if (kind === "press") {
      art = `
      <defs><linearGradient id="lGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe7b6"/><stop offset="45%" stop-color="#d69a56"/><stop offset="100%" stop-color="#7c4823"/></linearGradient><linearGradient id="lIron" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#48514e"/><stop offset="100%" stop-color="#141a18"/></linearGradient><linearGradient id="lPage" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff7e6"/><stop offset="100%" stop-color="#d9c098"/></linearGradient></defs>
      <ellipse cx="400" cy="692" rx="240" ry="22" fill="#000" opacity=".5"/>
      <rect x="170" y="622" width="460" height="52" rx="12" fill="#241b15" stroke="#8d6543" stroke-width="4"/>
      <path d="M230 622 V314 Q230 250 400 244 Q570 250 570 314 V622" fill="none" stroke="url(#lIron)" stroke-width="38"/>
      <path d="M230 314 Q230 260 400 252 Q570 260 570 314" fill="none" stroke="#c08a50" stroke-width="4" opacity=".5"/>
      <g class="spin" style="animation-duration:10s">${gear(400,290,88,64,14,"#242c28","#e1b16c",5)}<path d="M400 236 V344 M346 290 H454" stroke="#e1b16c" stroke-width="5" opacity=".45"/></g>
      <rect x="338" y="318" width="124" height="158" rx="16" fill="url(#lIron)" stroke="#d9a660" stroke-width="4"/>
      <circle cx="400" cy="398" r="34" fill="#12100d" stroke="#f0c681" stroke-width="5"/>
      <path d="M400 398 L416 380" stroke="#ffd58a" stroke-width="4" stroke-linecap="round"/>
      <rect x="286" y="544" width="228" height="28" rx="8" fill="#2e3430" stroke="#d9a660" stroke-width="3"/>
      <g transform="translate(400 606)">
        <path d="M-160 0 H160 L190 44 H-190 Z" fill="#181510" stroke="#c08a50" stroke-width="3"/>
        <g transform="rotate(3)"><rect x="-136" y="-142" width="272" height="188" rx="3" fill="url(#lPage)" stroke="#9f8158" stroke-width="3"/><path d="M-106 -110 H104 M-106 -78 H80 M-106 -46 H112 M-106 -14 H62" stroke="#5d4a36" stroke-width="6" opacity=".4" stroke-linecap="round"/></g>
        <g class="sweep"><rect x="-120" y="-138" width="84" height="180" fill="#fff" opacity=".18" transform="skewX(-14)"/></g>
      </g>
      <g fill="#f5d08d" opacity=".45"><circle class="steam" cx="310" cy="294" r="12"/><circle class="steam2" cx="490" cy="280" r="15"/></g>`;
    } else {
      art = `
      <defs><linearGradient id="lGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe7b6"/><stop offset="45%" stop-color="#d69a56"/><stop offset="100%" stop-color="#7c4823"/></linearGradient><linearGradient id="lDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e1414"/><stop offset="100%" stop-color="#0e0909"/></linearGradient><linearGradient id="lShelf" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4b2820"/><stop offset="100%" stop-color="#28130f"/></linearGradient><radialGradient id="lArchGlow" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="#ffe3ab" stop-opacity=".8"/><stop offset="100%" stop-color="#c2763d" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="400" cy="708" rx="250" ry="22" fill="#000" opacity=".55"/>
      <path d="M180 690 V322 Q180 158 400 122 Q620 158 620 322 V690 Z" fill="url(#lDark)" stroke="url(#lGold)" stroke-width="8"/>
      <path d="M240 690 V340 Q240 220 400 194 Q560 220 560 340 V690 Z" fill="#140d0d" stroke="#8f6040" stroke-width="3"/>
      <circle cx="400" cy="400" r="190" fill="url(#lArchGlow)" class="pulse" opacity=".55"/>
      <g stroke="#7b4f31" stroke-width="6" fill="none">
        <path d="M204 330 H596 M204 420 H596 M204 510 H596"/>
        <path d="M594 380 V420 M574 380 V420 M554 380 V420"/>
      </g>
      ${Array.from({length:28},(_,i)=>{const side=i<14?0:1; const col=i%14; const x=side? 522+ (col%4)*24 : 250+(col%4)*24; const row=Math.floor(col/4); const y=280+row*90; const h=44+(i*13)%28; return `<rect x="${x}" y="${y-h}" width="13" height="${h}" rx="2" fill="${["#8f4d3e","#c49457","#4f7669","#d0aa76","#5b3d50"][i%5]}" opacity=".72"/>`;}).join("")}
      <path d="M254 606 H546 L512 674 H288 Z" fill="#2b1b14" stroke="#d6a15c" stroke-width="4"/>
      <path d="M270 592 C320 560 358 568 400 592 C442 568 480 560 530 592 L512 626 C476 606 440 612 400 638 C360 612 324 606 288 626 Z" fill="#f7ebd2" stroke="#c7a77e" stroke-width="3"/>
      <path d="M400 592 V638" stroke="#ad8a60" stroke-width="3"/>
      <g fill="#ffda96">${[[300,380,2.5],[470,350,2],[520,440,2.6],[270,470,1.8],[430,300,2]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" class="${i%2?"bob":"bob2"}"/>`).join("")}</g>`;
    }
    return svg(`<defs><linearGradient id="lGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe7b6"/><stop offset="45%" stop-color="#d69a56"/><stop offset="100%" stop-color="#7c4823"/></linearGradient></defs>${art}`);
  };

  S.clock = (kind) => {
    let art = "";
    if (kind === "days") {
      const D = window.WORKSHOP_DATA;
      const days = D.days.map(d=>d.day);
      const start = Date.parse(days[0]);
      const end = Date.parse(days[days.length-1]);
      const set = new Set(days);
      const total = Math.round((end-start)/86400000)+1;
      const ticks = Array.from({length:total},(_,i)=>{
        const d = new Date(start+i*86400000).toISOString().slice(0,10);
        const a = (i/total)*Math.PI*2 - Math.PI/2;
        const on = set.has(d);
        const r1= on?246:238, r2=300;
        const x1=400+Math.cos(a)*r1,y1=400+Math.sin(a)*r1,x2=400+Math.cos(a)*r2,y2=400+Math.sin(a)*r2;
        return on ? `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="url(#cGold)" stroke-width="9" stroke-linecap="round" opacity=".92"/>` : `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#5b2b22" stroke-width="9" stroke-linecap="round" opacity=".75"/>`;
      }).join("");
      art = `
      <defs><linearGradient id="cGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff0c7"/><stop offset="45%" stop-color="#e4ab5d"/><stop offset="100%" stop-color="#9e632c"/></linearGradient><radialGradient id="cCore" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffdf9f" stop-opacity=".9"/><stop offset="100%" stop-color="#c5793a" stop-opacity="0"/></radialGradient></defs>
      <circle cx="400" cy="400" r="310" fill="none" stroke="#5b3a22" stroke-width="2"/>
      <g class="pulse"><circle cx="400" cy="400" r="250" fill="url(#cCore)" opacity=".45"/></g>
      <g class="spin" style="animation-duration:70s">${ticks}</g>
      <circle cx="400" cy="400" r="202" fill="#15100c" stroke="url(#cGold)" stroke-width="7"/>
      <circle cx="400" cy="400" r="170" fill="none" stroke="#7e5934" stroke-width="2" stroke-dasharray="2 10"/>
      <circle cx="400" cy="400" r="104" fill="url(#cCore)" opacity=".7" class="pulse"/>
      <text x="400" y="386" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="800" font-size="112" fill="#f8e2b5">${D.activeDays}</text>
      <text x="400" y="430" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="15" letter-spacing="4" fill="#d7b27c">DAYS LIT</text>
      <text x="400" y="462" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" letter-spacing="3" fill="#9d856a">OF ${D.dayRange.days}</text>
      <g class="spin-rev" style="animation-duration:44s" opacity=".7">${gear(400,400,326,314,32,"none","#7e5934",2)}</g>
      `;
    } else if (kind === "streak") {
      const D = window.WORKSHOP_DATA;
      const streak = Math.max(1, Number(D.longestStreak) || 0);
      const range = streakRange(D);
      const beads = Array.from({length:streak},(_,i)=>{const a=(i/streak)*Math.PI*2 - Math.PI/2; const x=400+Math.cos(a)*232, y=400+Math.sin(a)*232; const deg=i*360/streak+90; return `<rect x="-7" y="-15" width="14" height="30" rx="7" fill="url(#cGold)" stroke="#fff0c7" stroke-width="1.5" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(1)})" opacity="${0.62+0.38*Math.sin(i*0.7)**2}"/>`;}).join("");
      art = `
      <defs><linearGradient id="cGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff1c9"/><stop offset="45%" stop-color="#e2a958"/><stop offset="100%" stop-color="#8e5725"/></linearGradient><radialGradient id="cHalo" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffd892" stop-opacity=".75"/><stop offset="100%" stop-color="#c27a3e" stop-opacity="0"/></radialGradient></defs>
      <circle cx="400" cy="400" r="248" fill="none" stroke="url(#cGold)" stroke-width="2" opacity=".45" stroke-dasharray="3 14" class="spin" style="animation-duration:60s"/>
      <circle cx="400" cy="400" r="232" fill="none" stroke="#6d4a29" stroke-width="2" opacity=".5"/>
      <g>${beads}</g>
      <circle cx="400" cy="400" r="160" fill="url(#cHalo)" class="pulse"/>
      <circle cx="400" cy="400" r="132" fill="#15100c" stroke="url(#cGold)" stroke-width="6"/>
      <text x="400" y="382" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="800" font-size="112" fill="#f8e2b5">${D.longestStreak}</text>
      <text x="400" y="424" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="14" letter-spacing="4" fill="#d7b27c">UNBROKEN</text>
      <text x="400" y="450" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="2" fill="#9d856a">${shortDate(range.fromDay)} — ${shortDate(range.toDay)}</text>
      <g class="bob" fill="#ffe1a2"><circle cx="400" cy="168" r="5"/><circle cx="630" cy="400" r="4"/><circle cx="174" cy="400" r="3"/></g>`;
    } else if (kind === "peak") {
      const D = window.WORKSHOP_DATA;
      const ds = D.days;
      const peakLabel = shortDate(D.peakTokensDay.day);
      const max = Math.max(...ds.map(d=>d.tokens||0));
      const pts = ds.map((d,i)=>{ const x=156+i*(488/(ds.length-1)); const y=668-(d.tokens/max)*190; return `${x.toFixed(1)},${y.toFixed(1)}`;}).join(" ");
      const peakIdx = ds.reduce((best,d,i)=>d.tokens>(ds[best]?.tokens||0)?i:best,0);
      const px=156+peakIdx*(488/(ds.length-1)), py=668-(ds[peakIdx].tokens/max)*190;
      art = `
      <defs><linearGradient id="cGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff1c9"/><stop offset="45%" stop-color="#e2a958"/><stop offset="100%" stop-color="#8e5725"/></linearGradient><radialGradient id="cGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffe0a0" stop-opacity=".8"/><stop offset="100%" stop-color="#c5793a" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="400" cy="698" rx="265" ry="20" fill="#000" opacity=".48"/>
      <circle cx="400" cy="318" r="210" fill="url(#cGlow)" class="pulse" opacity=".55"/>
      <circle cx="400" cy="318" r="156" fill="#15100c" stroke="url(#cGold)" stroke-width="8"/>
      <g stroke="#e8ba73" stroke-width="4" stroke-linecap="round">${Array.from({length:13},(_,i)=>{const a=(-210+i*20)*Math.PI/180; const r1=i%3===0?118:127; return `<line x1="${(400+Math.cos(a)*r1).toFixed(1)}" y1="${(318+Math.sin(a)*r1).toFixed(1)}" x2="${(400+Math.cos(a)*140).toFixed(1)}" y2="${(318+Math.sin(a)*140).toFixed(1)}" opacity=".75"/>`;}).join("")}</g>
      <g class="bob" style="transform-origin:400px 318px"><path d="M400 318 L498 224" stroke="#ffb45c" stroke-width="7" stroke-linecap="round"/><circle cx="400" cy="318" r="15" fill="url(#cGold)" stroke="#fff1c9" stroke-width="3"/></g>
      <path d="M400 318 L352 260" stroke="#fff1c9" stroke-width="4" stroke-linecap="round" opacity=".65"/>
      <text x="400" y="384" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" letter-spacing="3" fill="#c89d67">PEAK PRESSURE</text>
      <rect x="132" y="498" width="536" height="186" rx="14" fill="#120e0a" stroke="#8d6338" stroke-width="3"/>
      <path d="M156 668 H644 M156 668 V526" stroke="#6e5031" stroke-width="2"/>
      <polyline points="${pts}" fill="none" stroke="url(#cGold)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="22" fill="url(#cGlow)" class="pulse-fast"/>
      <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="7" fill="#fff1c9"/>
      <line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${px.toFixed(1)}" y2="668" stroke="#ffd88d" stroke-width="2" stroke-dasharray="4 6"/>
      <text x="${Math.min(px+16,558).toFixed(1)}" y="${Math.max(py-18,522).toFixed(1)}" font-family="JetBrains Mono, monospace" font-size="12" fill="#ffdba1">${peakLabel}</text>
      <g fill="#f5d08d" opacity=".45"><circle class="steam" cx="260" cy="300" r="14"/><circle class="steam2" cx="540" cy="284" r="18"/><circle class="steam" cx="520" cy="270" r="10"/></g>`;
    } else {
      art = `
      <defs><linearGradient id="cGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff1c9"/><stop offset="45%" stop-color="#e2a958"/><stop offset="100%" stop-color="#8e5725"/></linearGradient><linearGradient id="cIron" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#313838"/><stop offset="100%" stop-color="#0d1112"/></linearGradient><radialGradient id="cFace" cx="50%" cy="45%" r="60%"><stop offset="0%" stop-color="#2e2318"/><stop offset="100%" stop-color="#0f0c09"/></radialGradient></defs>
      <ellipse cx="400" cy="706" rx="230" ry="22" fill="#000" opacity=".55"/>
      <g opacity=".65" class="spin" style="animation-duration:50s">${gear(400,360,330,296,34,"none","#8b6239",2)}</g>
      <g opacity=".55" class="spin-rev" style="animation-duration:36s">${gear(176,548,88,68,16,"#1a1511","#b07c49",3)}</g>
      <circle cx="400" cy="360" r="252" fill="url(#cFace)" stroke="url(#cGold)" stroke-width="12"/>
      <circle cx="400" cy="360" r="226" fill="none" stroke="#6f5433" stroke-width="2"/>
      <g stroke="#f0c27c" stroke-linecap="round">${Array.from({length:60},(_,i)=>{const a=i/60*Math.PI*2; const inner=i%5===0?190:206; return `<line x1="${(400+Math.cos(a)*inner).toFixed(1)}" y1="${(360+Math.sin(a)*inner).toFixed(1)}" x2="${(400+Math.cos(a)*222).toFixed(1)}" y2="${(360+Math.sin(a)*222).toFixed(1)}" stroke-width="${i%5===0?4:2}" opacity="${i%5===0?.95:.45}"/>`;}).join("")}</g>
      <g stroke="#ffe5b3" stroke-width="8" stroke-linecap="round"><line x1="400" y1="360" x2="400" y2="194" class="spin" style="animation-duration:24s; animation-timing-function:steps(12);"/></g>
      <line x1="400" y1="360" x2="486" y2="286" stroke="#ffb45c" stroke-width="12" stroke-linecap="round"/>
      <circle cx="400" cy="360" r="16" fill="url(#cGold)" stroke="#fff0c2" stroke-width="3"/>
      <circle cx="400" cy="360" r="4" fill="#1a130d"/>
      <text x="400" y="468" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-style="italic" font-size="30" fill="#e3bf8a">${toRoman(yearOf(window.WORKSHOP_DATA))}</text>
      <g class="bob" style="transform-origin:400px 612px"><line x1="400" y1="612" x2="400" y2="692" stroke="#c58d4b" stroke-width="5"/><circle cx="400" cy="700" r="25" fill="url(#cGold)" stroke="#fff0c2" stroke-width="3"/></g>
      <circle cx="400" cy="612" r="10" fill="#d9a45e"/>`;
    }
    return svg(`<defs><linearGradient id="cGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff1c9"/><stop offset="45%" stop-color="#e2a958"/><stop offset="100%" stop-color="#8e5725"/></linearGradient></defs>${art}`);
  };

  S.schematic = (roomId) => {
    const D = window.WORKSHOP_DATA;
    const n = (v) => Number(v).toLocaleString("en-US");
    const tb = (v) => { v = Number(v) || 0; return v >= 1e9 ? (v/1e9).toFixed(2)+"B" : v >= 1e6 ? (v/1e6).toFixed(1)+"M" : v >= 1e3 ? Math.round(v/1e3)+"K" : n(v); };
    const topTools = (D.tools || []).slice(0,4).map(([name,count])=>[n(count), toolName(name)]);
    while(topTools.length < 4) topTools.push(["0","unused"]);
    const busiestHour = Math.max(0, D.byHour.indexOf(Math.max(...D.byHour)));
    const map = {
      furnace: { center:tb(D.tokens.totalProcessed), sub:"TOKENS THROUGH", accent:"#ff9a4d", nodes:[[tb(D.tokens.input),"fresh input"],[tb(D.tokens.cacheRead),"cache read"],[tb(D.tokens.output),"written out"],[tb(D.tokens.reasoning),"reasoning"]] },
      workbench: { center:n(D.toolCalls), sub:"TOOL CALLS", accent:"#e9b85c", nodes:topTools },
      library: { center:tb(Number(D.tokens.cacheRead) + Number(D.tokens.cacheWrite)), sub:"CACHED TOKENS", accent:"#dfa664", nodes:[[tb(D.tokens.reasoning),"reasoning"],[tb(D.tokens.output),"output"],[tb(D.tokens.cacheRead),"cache read"],[tb(D.tokens.cacheWrite),"cache write"]] },
      clock: { center:n(D.activeDays), sub:"ACTIVE DAYS", accent:"#edc77f", nodes:[[String(D.longestStreak),"day streak"],[new Date(D.peakTokensDay.day+"T12:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"UTC"}),tb(D.peakTokensDay.tokens)+" peak"],[new Date(D.peakMsgsDay.day+"T12:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"UTC"}),n(D.peakMsgsDay.msgs)+" msgs"],[String(busiestHour).padStart(2,"0")+":00","busiest hour"]] },
    }[roomId];
    const pos = [[160,120],[640,120],[640,560],[160,560]];
    const nodes = map.nodes.map(([val,label],i)=>{ const [x,y]=pos[i]; const lines = i===0||i===3 ? `<path d="M${x+14} ${y} H400 V400" fill="none" stroke="${map.accent}" stroke-width="1.5" opacity=".45" class="draw"/>` : `<path d="M${x-14} ${y} H400 V400" fill="none" stroke="${map.accent}" stroke-width="1.5" opacity=".45" class="draw"/>`; return `<g>${lines}<g class="pulse" style="animation-delay:${i*.5}s"><circle cx="${x}" cy="${y}" r="6" fill="${map.accent}"/><circle cx="${x}" cy="${y}" r="18" fill="none" stroke="${map.accent}" stroke-width="1" opacity=".4"/></g><text x="${x}" y="${y+42}" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="700" font-size="34" fill="#f8e7c6">${val}</text><text x="${x}" y="${y+66}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.5" fill="#b9a78a">${label}</text></g>`; }).join("");
    const inner = `
    <defs><radialGradient id="schGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${map.accent}" stop-opacity=".28"/><stop offset="100%" stop-color="${map.accent}" stop-opacity="0"/></radialGradient><pattern id="schGrid" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M34 0 H0 V34" fill="none" stroke="rgba(245,234,213,.06)" stroke-width="1"/></pattern></defs>
    <rect x="40" y="40" width="720" height="640" rx="20" fill="url(#schGrid)" stroke="rgba(245,234,213,.12)" stroke-width="1"/>
    <circle cx="400" cy="360" r="230" fill="url(#schGlow)" class="pulse" opacity=".65"/>
    <circle cx="400" cy="360" r="126" fill="#0e0b08" stroke="${map.accent}" stroke-width="2"/>
    <circle cx="400" cy="360" r="142" fill="none" stroke="${map.accent}" stroke-width="1" stroke-dasharray="3 10" opacity=".45" class="spin" style="animation-duration:40s"/>
    <text x="400" y="362" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="800" font-size="52" fill="#fbe8c3">${map.center}</text>
    <text x="400" y="396" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="2.5" fill="${map.accent}">${map.sub}</text>
    ${nodes}
    <path d="M90 72 H190 M610 648 H710" stroke="${map.accent}" stroke-width="1" opacity=".25"/>`;
    return svg(inner,"0 0 800 720","scene-svg schematic");
  };

  S.plateIcon = (roomId) => {
    const icons = {
      furnace: `<circle cx="100" cy="92" r="52" fill="none" stroke="#e8a45c" stroke-width="1.5" opacity=".4"/><path d="M78 114 C74 86 94 78 92 50 C112 70 118 88 110 104 C124 96 126 80 124 68 C140 90 128 116 100 124 C88 124 80 120 78 114 Z" fill="#e8a45c" opacity=".85" class="pulse"/><path d="M60 132 H140" stroke="#e8a45c" stroke-width="3" stroke-linecap="round"/>`,
      workbench: `<circle cx="100" cy="92" r="52" fill="none" stroke="#e9b85c" stroke-width="1.5" opacity=".4"/><path d="M58 125 L138 60 M122 65 L142 58 L138 78" fill="none" stroke="#f5d694" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M68 58 L134 128 M71 70 L57 62 L67 52" fill="none" stroke="#e9b85c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
      library: `<circle cx="100" cy="92" r="52" fill="none" stroke="#dfa664" stroke-width="1.5" opacity=".4"/><path d="M58 78 C76 70 90 74 100 82 C110 74 124 70 142 78 V122 C122 114 108 118 100 126 C92 118 78 114 58 122 Z" fill="none" stroke="#f5d694" stroke-width="4" stroke-linejoin="round"/><path d="M100 83 V125 M70 88 C80 85 88 88 92 91 M108 91 C114 88 122 85 132 88" fill="none" stroke="#dfa664" stroke-width="2.5" stroke-linecap="round"/>`,
      clock: `<circle cx="100" cy="92" r="52" fill="none" stroke="#edc77f" stroke-width="1.5" opacity=".4"/><circle cx="100" cy="88" r="35" fill="none" stroke="#f5d694" stroke-width="4"/><path d="M100 88 V66 M100 88 L118 100" stroke="#edc77f" stroke-width="4" stroke-linecap="round"/><path d="M84 134 H116" stroke="#edc77f" stroke-width="3" stroke-linecap="round"/>`,
    };
    return `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${icons[roomId]}</svg>`;
  };

  S.interior = () => {
    const palette = ["#b56a4c","#d7a55d","#577f73","#834b57","#c99560","#4f6e7a","#9e6042","#d6b784","#6f8a63","#b55e52"];
    let bx = 1184, books = "";
    const rows = [236, 300, 363, 426];
    for (let r=0; r<rows.length; r++) {
      let x = 1184;
      let i = r*17;
      while (x < 1508) {
        const w = 8 + ((i*7 + r*3) % 11);
        if (x + w > 1512) break;
        const h = 34 + ((i*11 + r*5) % 24);
        const y = rows[r] + 56 - h;
        books += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${palette[(i+r)%palette.length]}" opacity=".82"/><line x1="${x+w-2}" y1="${y+4}" x2="${x+w-2}" y2="${y+h-4}" stroke="rgba(255,235,200,.22)" stroke-width="1"/><rect x="${x+1}" y="${y+7}" width="${Math.max(3,w-4)}" height="3" fill="rgba(15,10,7,.45)"/>`;
        x += w + 1;
        i++;
      }
    }
    const ticks = Array.from({length:12},(_,i)=>{ const a=i*Math.PI/6; const r1=i%3===0?108:116; return `<line x1="${(800+Math.cos(a)*r1).toFixed(1)}" y1="${(330+Math.sin(a)*r1).toFixed(1)}" x2="${(800+Math.cos(a)*130).toFixed(1)}" y2="${(330+Math.sin(a)*130).toFixed(1)}" stroke="#f1d29a" stroke-width="${i%3===0?5:2.5}" stroke-linecap="round" opacity="${i%3===0?.95:.6}"/>`; }).join("");
    const floorLines = [0,160,330,500,660,800,940,1100,1270,1440,1600].map((x,i)=>{ const bx2 = 440 + (x/1600)*720; return `<line x1="${bx2.toFixed(0)}" y1="620" x2="${x}" y2="760" stroke="rgba(245,220,180,.09)" stroke-width="1.2"/>`; }).join("");
    const planks = [648,682,722].map((y,i)=>{ const xl = 440 - (y-620)*2.2, xr = 1160 + (y-620)*2.2; return `<line x1="${xl.toFixed(0)}" y1="${y}" x2="${xr.toFixed(0)}" y2="${y}" stroke="rgba(245,220,180,.08)" stroke-width="1.2"/>`; }).join("");
    const inner = `
    <defs>
      <linearGradient id="inWallB" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#35251b"/><stop offset="100%" stop-color="#1c130e"/></linearGradient>
      <linearGradient id="inFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2b1a11"/><stop offset="100%" stop-color="#100a07"/></linearGradient>
      <linearGradient id="inCopper" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ead09a"/><stop offset="45%" stop-color="#b9783e"/><stop offset="100%" stop-color="#633b1d"/></linearGradient>
      <linearGradient id="inWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#70492b"/><stop offset="100%" stop-color="#2a180f"/></linearGradient>
      <linearGradient id="inSteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#5f5650"/><stop offset="100%" stop-color="#1c1714"/></linearGradient>
      <radialGradient id="inFurnaceGlow" cx="50%" cy="52%" r="50%"><stop offset="0%" stop-color="#ffd27e" stop-opacity=".95"/><stop offset="34%" stop-color="#ff8f3f" stop-opacity=".58"/><stop offset="100%" stop-color="#ff6a1a" stop-opacity="0"/></radialGradient>
      <linearGradient id="inFire" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffe6a6"/><stop offset="45%" stop-color="#ff9c42"/><stop offset="100%" stop-color="#a43b16"/></linearGradient>
      <radialGradient id="inLampGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffe4aa" stop-opacity=".75"/><stop offset="100%" stop-color="#ffb65c" stop-opacity="0"/></radialGradient>
      <linearGradient id="inCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffd995" stop-opacity=".32"/><stop offset="100%" stop-color="#ffd995" stop-opacity="0"/></linearGradient>
      <radialGradient id="inClockGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#f4cb88" stop-opacity=".35"/><stop offset="100%" stop-color="#f4cb88" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="1600" height="760" fill="#0a0806"/>
    <polygon points="0,0 1600,0 1160,150 440,150" fill="#100b08"/>
    <g stroke="#261a12" stroke-width="7" opacity=".8"><line x1="0" y1="0" x2="440" y2="150"/><line x1="1600" y1="0" x2="1160" y2="150"/><line x1="420" y1="0" x2="610" y2="150"/><line x1="1180" y1="0" x2="990" y2="150"/></g>
    <polygon points="0,0 440,150 440,620 0,760" fill="#1b120d"/>
    <polygon points="1600,0 1160,150 1160,620 1600,760" fill="#1e1510"/>
    <rect x="440" y="150" width="720" height="470" fill="url(#inWallB)"/>
    <g opacity=".5" stroke="#1a100b" stroke-width="3"><path d="M440 180 H1160 M440 560 H1160 M500 180 V560 M600 180 V560 M700 180 V560 M900 180 V560 M1000 180 V560 M1100 180 V560"/></g>
    <ellipse cx="800" cy="330" rx="280" ry="230" fill="url(#inClockGlow)" class="pulse" opacity=".8"/>
    <rect x="552" y="240" width="82" height="104" fill="#17110d" stroke="#8f6b45" stroke-width="2.5" transform="rotate(-1.5 593 292)"/>
    <path d="M566 318 L592 282 L608 298 L622 272" fill="none" stroke="#c58a4e" stroke-width="2" opacity=".7"/>
    <rect x="966" y="236" width="82" height="104" fill="#17110d" stroke="#8f6b45" stroke-width="2.5" transform="rotate(1.5 1007 288)"/>
    <path d="M980 290 H1034 M980 304 H1024 M980 318 H1030" stroke="#8a7458" stroke-width="2" opacity=".65"/>
    <g class="spin" style="animation-duration:72s">${gear(800,330,184,164,32,"none","#80603f",2)}</g>
    <circle cx="800" cy="330" r="152" fill="#120d09" stroke="#d2a25f" stroke-width="8"/>
    <circle cx="800" cy="330" r="132" fill="#17110d" stroke="#6e5032" stroke-width="2"/>
    <g>${ticks}</g>
    <g><line x1="800" y1="330" x2="800" y2="208" stroke="#fff2cf" stroke-width="6" stroke-linecap="round"/><animateTransform attributeName="transform" type="rotate" from="0 800 330" to="360 800 330" dur="36s" repeatCount="indefinite"/></g>
    <g><line x1="800" y1="330" x2="862" y2="296" stroke="#e7ae62" stroke-width="9" stroke-linecap="round"/><animateTransform attributeName="transform" type="rotate" from="0 800 330" to="360 800 330" dur="432s" repeatCount="indefinite"/></g>
    <circle cx="800" cy="330" r="13" fill="#d9a35d" stroke="#fff0c7" stroke-width="2.5"/>
    <g class="bob" style="animation-duration:5s"><line x1="800" y1="482" x2="800" y2="520" stroke="#b9874d" stroke-width="3"/><circle cx="800" cy="526" r="11" fill="#d6a05b" stroke="#fff0c7" stroke-width="2"/></g>
    <path d="M290 232 V164 Q290 132 322 132 H640 Q672 132 672 164 V180" fill="none" stroke="url(#inCopper)" stroke-width="11" stroke-linecap="round"/>
    <g fill="#2a1c13" stroke="#9d6e43" stroke-width="3"><circle cx="322" cy="132" r="8"/><circle cx="500" cy="132" r="8"/><circle cx="672" cy="166" r="8"/></g>
    <g class="pulse" opacity=".85"><circle cx="528" cy="220" r="96" fill="url(#inLampGlow)"/><circle cx="1072" cy="220" r="96" fill="url(#inLampGlow)"/></g>
    <g stroke="#8f6b45" stroke-width="2"><line x1="528" y1="92" x2="528" y2="190"/><line x1="1072" y1="92" x2="1072" y2="190"/></g>
    <path d="M494 214 Q528 188 562 214 L550 230 H506 Z" fill="#2c2018" stroke="#c9965a" stroke-width="3"/><path d="M1072 190 L1122 232 H1022 Z" fill="#2c2018" stroke="#c9965a" stroke-width="3" transform="translate(0 -4)"/>
    <path d="M506 230 L454 354 L602 354 L550 230 Z" fill="url(#inCone)" opacity=".55"/><path d="M1022 226 L980 338 L1164 338 L1122 226 Z" fill="url(#inCone)" opacity=".45"/>
    <polygon points="0,760 440,620 1160,620 1600,760" fill="url(#inFloor)"/>
    <g>${floorLines}${planks}</g>
    <ellipse cx="800" cy="692" rx="390" ry="52" fill="#3a1914" opacity=".8"/>
    <ellipse cx="800" cy="692" rx="352" ry="42" fill="none" stroke="#b5834e" stroke-width="2" opacity=".55"/>
    <ellipse cx="800" cy="692" rx="300" ry="30" fill="none" stroke="#7c4a31" stroke-width="2" opacity=".55" stroke-dasharray="8 10"/>
    <g>
      <circle cx="286" cy="392" r="210" fill="url(#inFurnaceGlow)" class="pulse"/>
      <ellipse cx="286" cy="510" rx="170" ry="22" fill="#000" opacity=".45"/>
      <path d="M148 505 V322 Q148 238 285 232 Q422 238 422 322 V505 Z" fill="#1d1713" stroke="#7d5a3c" stroke-width="4"/>
      <path d="M205 498 V356 Q205 298 285 294 Q365 298 365 356 V498 Z" fill="url(#inFire)" stroke="#d5a35c" stroke-width="4"/>
      <path d="M232 492 C230 446 256 428 266 388 C282 422 302 432 300 468 C314 454 322 440 322 424 C340 454 350 476 338 496 Z" fill="#ffe7a9" opacity=".8" class="flicker"/>
      <path d="M176 358 H394 M166 420 H404 M210 482 H362" stroke="#38281c" stroke-width="5" opacity=".65"/>
      <g fill="#e2b06c" opacity=".8">${Array.from({length:7},(_,i)=>`<circle cx="${178+(i%2)*214}" cy="${335+i*27}" r="4.5"/>`).join("")}</g>
      <g class="spin" style="animation-duration:26s">${gear(442,338,46,34,10,"#231a14","#e0a861",3)}</g>
      <circle cx="286" cy="232" r="26" fill="#241a13" stroke="#c58f51" stroke-width="4"/>
      <ellipse cx="286" cy="520" rx="132" ry="18" fill="#2c1c12" stroke="#8c603d" stroke-width="3"/>
      <g fill="#ffcf8a" opacity=".45"><circle class="steam" cx="252" cy="212" r="10"/><circle class="steam2" cx="300" cy="190" r="14"/><circle class="steam" cx="274" cy="166" r="8"/></g>
      <g fill="#ffbe72">${[[172,450,2.4],[398,436,2],[358,300,1.8],[206,326,1.6]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" class="${i%2?"bob":"bob2"}" opacity=".8"/>`).join("")}</g>
    </g>
    <g>
      <ellipse cx="1350" cy="518" rx="195" ry="20" fill="#000" opacity=".45"/>
      <rect x="1168" y="212" width="364" height="300" rx="6" fill="#2c1a12" stroke="#9d7047" stroke-width="4"/>
      <rect x="1156" y="198" width="388" height="22" rx="4" fill="#3d2518" stroke="#c08c55" stroke-width="3"/>
      <rect x="1180" y="232" width="340" height="266" fill="#190f0b" stroke="#6d4a30" stroke-width="2"/>
      ${books}
      <g stroke="#c7935a" stroke-width="5"><line x1="1180" y1="292" x2="1520" y2="292"/><line x1="1180" y1="355" x2="1520" y2="355"/><line x1="1180" y1="418" x2="1520" y2="418"/><line x1="1180" y1="481" x2="1520" y2="481"/><line x1="1180" y1="498" x2="1520" y2="498" stroke-width="8"/></g>
      <g stroke="#d1a066" stroke-width="4" opacity=".85"><line x1="1482" y1="506" x2="1408" y2="238"/><line x1="1502" y1="502" x2="1428" y2="234"/>${Array.from({length:6},(_,i)=>{`<line x1="${1476-i*12}" y1="${474-i*42}" x2="${1496-i*12}" y2="${470-i*42}"/>`}).join("")}</g>
      <circle cx="1486" cy="510" r="10" fill="#1c130e" stroke="#d1a066" stroke-width="3"/>
      <circle cx="1218" cy="262" r="46" fill="url(#inLampGlow)" class="pulse" opacity=".7"/>
      <g class="bob"><rect x="1198" y="250" width="54" height="68" rx="3" fill="#f4ead2" stroke="#c99962" stroke-width="2" transform="rotate(-7 1225 284)"/><path d="M1208 268 H1240 M1208 280 H1232" stroke="#7d654d" stroke-width="2.5" transform="rotate(-7 1225 284)"/></g>
    </g>
    <g>
      <ellipse cx="790" cy="738" rx="390" ry="24" fill="#000" opacity=".55"/>
      <polygon points="470,556 1016,556 1108,622 388,622" fill="url(#inWood)" stroke="#b28152" stroke-width="4"/>
      <polygon points="388,622 1108,622 1086,668 410,668" fill="#3b2416" stroke="#7f5737" stroke-width="3"/>
      <rect x="430" y="668" width="44" height="70" fill="#2a1a10"/><rect x="1010" y="668" width="44" height="70" fill="#2a1a10"/>
      <rect x="560" y="670" width="380" height="56" rx="6" fill="#2a1a10" stroke="#8c603d" stroke-width="2"/>
      <g fill="#c08f58"><rect x="612" y="686" width="86" height="26" rx="3"/><rect x="800" y="686" width="86" height="26" rx="3"/><circle cx="655" cy="699" r="6" fill="#2a1a10" stroke="#e2b06c" stroke-width="2"/><circle cx="843" cy="699" r="6" fill="#2a1a10" stroke="#e2b06c" stroke-width="2"/></g>
      <g fill="#17110d"><rect x="626" y="552" width="96" height="38" rx="5" fill="url(#inSteel)" stroke="#b58452" stroke-width="3"/><rect x="704" y="536" width="16" height="46" fill="#2f261f" stroke="#a87a4c" stroke-width="2"/></g>
      <g fill="none" stroke="#c6935a" stroke-width="4" stroke-linecap="round"><path d="M470 556 L470 520 M470 520 H490 M522 544 L470 544"/></g>
      <g transform="translate(890 492)">
        <path d="M0 64 C-22 6 -10 -30 -2 -66 C8 -40 20 -20 14 8 C24 0 30 -14 32 -28 C42 -4 40 34 22 64 Z" fill="url(#inFire)" opacity=".85" class="flicker"/>
        <path d="M-1 62 V134" stroke="#c9965a" stroke-width="5"/>
        <ellipse cx="0" cy="142" rx="44" ry="12" fill="#291c12" stroke="#c9965a" stroke-width="3"/>
        <path d="M-18 64 Q-18 48 0 42 Q18 48 18 64 Z" fill="#2c2018" stroke="#d5a35c" stroke-width="2.5"/>
        <circle cx="0" cy="10" r="76" fill="url(#inLampGlow)" opacity=".62" class="pulse"/>
      </g>
      <path d="M872 516 L710 610 L1016 610 L928 516 Z" fill="url(#inCone)" opacity=".6"/>
      <g transform="translate(526 520)"><rect x="-34" y="-14" width="68" height="34" rx="4" fill="#4a3221" stroke="#d1a066" stroke-width="2.5" transform="rotate(-6)"/><path d="M-20 -6 H22 M-20 4 H10" stroke="#c9b497" stroke-width="2" opacity=".5" transform="rotate(-6)"/></g>
      <g class="spin" style="animation-duration:20s">${gear(574,586,29,21,8,"#2d2016","#d2a05d",2.5)}</g>
      <g fill="#ffd48b">${[[668,506,2.4],[742,534,1.8],[816,488,2.6],[944,548,2]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" class="${i%2?"bob":"bob2"}" opacity=".65"/>`).join("")}</g>
    </g>
    <g fill="#f5d493">${Array.from({length:24},(_,i)=>{const x=(i*173+41)%1520+35, y=170+((i*97)%380); return `<circle cx="${x}" cy="${y}" r="${1+(i%3)*.8}" opacity="${.18+(i%4)*.1}" class="${i%2?"bob":"bob2"}"/>`;}).join("")}</g>
    <rect width="1600" height="760" fill="url(#inFloor)" opacity="0"/>`;
    return '<svg class="scene-svg interior-svg" viewBox="0 0 1600 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + inner + '</svg>';
  };

  S.cabinet = () => {
    const inner = `
    <defs><radialGradient id="cabGlow" cx="50%" cy="55%" r="50%"><stop offset="0%" stop-color="#ffdca0" stop-opacity=".75"/><stop offset="100%" stop-color="#c57a3f" stop-opacity="0"/></radialGradient><linearGradient id="cabWood" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6a3520"/><stop offset="100%" stop-color="#2b150d"/></linearGradient><linearGradient id="cabGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffedbd"/><stop offset="50%" stop-color="#dca657"/><stop offset="100%" stop-color="#8c5724"/></linearGradient></defs>
    <circle cx="320" cy="150" r="150" fill="url(#cabGlow)" class="pulse" opacity=".55"/>
    <g class="bob">
      <rect x="174" y="88" width="124" height="168" rx="10" fill="url(#cabWood)" stroke="url(#cabGold)" stroke-width="4" transform="rotate(-8 236 172)"/>
      <rect x="206" y="58" width="124" height="168" rx="10" fill="url(#cabWood)" stroke="url(#cabGold)" stroke-width="4" transform="rotate(4 268 142)"/>
      <rect x="246" y="85" width="124" height="170" rx="10" fill="#1a120d" stroke="url(#cabGold)" stroke-width="4"/>
      <rect x="260" y="100" width="96" height="112" rx="5" fill="none" stroke="#e2b06c" stroke-width="2" opacity=".5"/>
      <circle cx="308" cy="162" r="28" fill="none" stroke="#f2c57d" stroke-width="3" class="spin" style="animation-duration:24s"/>
      <path d="M308 142 L314 156 L330 160 L314 164 L308 178 L302 164 L286 160 L302 156 Z" fill="#ffcf84" class="pulse"/>
      <path d="M272 238 H344" stroke="#e2b06c" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g fill="#ffd994" opacity=".8">${[[348,96,3],[392,130,2],[160,150,2.4],[382,60,2],[214,246,2.2]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" class="${i%2?"bob":"bob2"}"/>`).join("")}</g>`;
    return svg(inner,"0 0 520 320");
  };

  window.WORKSHOP_SCENES = S;
})();