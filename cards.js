(function(){
  const W = 720, H = 1008;
  const WD = window.WORKSHOP_DATA;
  const compact = (n) => { n=Number(n)||0; if(n>=1e12) return (n/1e12).toFixed(2)+"T"; if(n>=1e9) return (n/1e9).toFixed(2)+"B"; if(n>=1e6) return (n/1e6).toFixed(1)+"M"; if(n>=1e3) return Math.round(n/1e3)+"K"; return String(n); };
  const TB = compact(WD.tokens.totalProcessed);
  const TS = TB;
  const RM = compact(WD.tokens.reasoning);
  const cacheRead = Number(WD.tokens.cacheRead) || 0;
  const cacheWrite = Number(WD.tokens.cacheWrite) || 0;
  const byHour = WD.byHour && WD.byHour.length ? WD.byHour : new Array(24).fill(0);
  const busiestHour = Math.max(0, byHour.indexOf(Math.max(...byHour)));
  const hourClock = String(busiestHour).padStart(2,"0") + ":00";
  const year = String(WD.dateRange && WD.dateRange.toDay || WD.generatedAt || new Date().toISOString()).slice(0,4);
  const ROMAN = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
  const toRoman = (n) => { let x = Number(n); if(!Number.isFinite(x) || x < 1 || x > 3999) return String(n); let out = ""; for(const [v,s] of ROMAN){ while(x >= v){ out += s; x -= v; } } return out; };
  const gearPath = (cx, cy, rOuter, rInner, teeth) => {
    const pts = [];
    for (let i=0;i<teeth;i++) {
      const a0 = (i/teeth)*Math.PI*2, step = Math.PI*2/teeth;
      const a1 = a0+step*.20, a2 = a0+step*.34, a3 = a0+step*.62, a4 = a0+step*.76;
      pts.push([cx+Math.cos(a0)*rInner,cy+Math.sin(a0)*rInner],[cx+Math.cos(a1)*rOuter,cy+Math.sin(a1)*rOuter],[cx+Math.cos(a2)*rOuter,cy+Math.sin(a2)*rOuter],[cx+Math.cos(a3)*rInner,cy+Math.sin(a3)*rInner],[cx+Math.cos(a4)*rInner,cy+Math.sin(a4)*rInner]);
    }
    return "M"+pts.map(p=>p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" L ")+" Z";
  };
  const gear = (cx,cy,ro,ri,teeth,fill,stroke,sw=2) => `<path d="${gearPath(cx,cy,ro,ri,teeth)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/><circle cx="${cx}" cy="${cy}" r="${ri*.44}" fill="none" stroke="${stroke}" stroke-width="${sw}"/><circle cx="${cx}" cy="${cy}" r="${ri*.16}" fill="${stroke}"/>`;
  const wrap = (inner, extra="") => `<svg viewBox="0 0 720 1008" xmlns="http://www.w3.org/2000/svg" ${extra}>${inner}</svg>`;
  const defs = (idA,idB,c1,c2,c3) => `<defs><linearGradient id="${idA}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="55%" stop-color="${c2}"/><stop offset="100%" stop-color="${c3}"/></linearGradient><radialGradient id="${idB}" cx="50%" cy="48%" r="58%"><stop offset="0%" stop-color="${c3}" stop-opacity=".52"/><stop offset="100%" stop-color="${c3}" stop-opacity="0"/></radialGradient><pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="rgba(255,240,205,.16)"/></pattern></defs>`;

  const D = [
    {
      id: "lamplighter", numeral: "I", title: "The Lamplighter", kicker: "THE CONSTANT FLAME", rarity: "COMMON ARCANA", foil: 0.52,
      bg: ["#341c0e","#150c08","#e79a4e"], accent: "#ffc377",
      footLeft: `${TS} TOKENS  ·  ${WD.activeDays} DAYS`, footRight: "I / VII",
      lines: [`${TB} tokens through the workshop.`,"You kept the lamp on."]
    },
    {
      id: "midnight", numeral: "II", title: "The Busy Hour", kicker: "THE HOUR THAT BURNED BRIGHTEST", rarity: "RARE ARCANA", foil: 0.7,
      bg: ["#0d1728","#0b111d","#e6b15f"], accent: "#ffd58a",
      footLeft: `BUSIEST HOUR  ·  ${hourClock}`, footRight: "II / VII",
      lines: [`${byHour[busiestHour].toLocaleString("en-US")} messages at the busiest hour.`, `The wick burned brightest at ${hourClock}.`]
    },
    {
      id: "fixer", numeral: "III", title: "The Fixer", kicker: "THE MAKER'S HAND", rarity: "COMMON ARCANA", foil: 0.52,
      bg: ["#3d1d10","#170b07","#f08a4b"], accent: "#ffc27d",
      footLeft: `${WD.toolCalls.toLocaleString("en-US")} TOOL CALLS`, footRight: "III / VII",
      lines: [`${WD.toolCalls.toLocaleString("en-US")} turns of the wrench.`,"Something got built."]
    },
    {
      id: "archivist", numeral: "IV", title: "The Archivist", kicker: "WHAT THE HOUSE KEEPS", rarity: "RARE ARCANA", foil: 0.72,
      bg: ["#331016","#140809","#e8b56a"], accent: "#ffd18a",
      footLeft: `${compact(cacheRead + cacheWrite)} CACHED TOKENS`, footRight: "IV / VII",
      lines: [`${compact(cacheRead)} tokens read from cache, ${compact(cacheWrite)} written.`, "The library keeps what it was given."]
    },
    {
      id: "diver", numeral: "V", title: "Deep Diver", kicker: "THE ROOM BELOW THOUGHT", rarity: "RARE ARCANA", foil: 0.72,
      bg: ["#061f25","#07151a","#6bd2c3"], accent: "#a7f0e2",
      footLeft: `${RM} REASONING TOKENS`, footRight: "V / VII",
      lines: [`${RM} reasoning tokens.`,"You think best where the light doesn't reach."]
    },
    {
      id: "longrun", numeral: "VI", title: "The Long Run", kicker: "THE UNBROKEN THREAD", rarity: "RARE ARCANA", foil: 0.7,
      bg: ["#0e2b20","#0a1611","#ecc572"], accent: "#ffda8d",
      footLeft: `${WD.longestStreak} DAYS UNBROKEN`, footRight: "VI / VII",
      lines: [`${WD.longestStreak} days without a break.`,"The bench never went cold."]
    },
    {
      id: "keeper", numeral: "VII", title: "Keeper of the Lamp", kicker: "THE LIGHT THAT STAYS", rarity: "FOIL  ·  LEGENDARY", foil: 1.0,
      bg: ["#1d1028","#0e0913","#f5dc9e"], accent: "#ffe7a7",
      footLeft: `${WD.sessions.toLocaleString("en-US")} SESSIONS  ·  ONE LIGHT`, footRight: "VII / VII",
      lines: [`${TB} tokens. ${WD.sessions.toLocaleString("en-US")} sessions.`,"One light left on."]
    },
  ];

  function bgArt(d) {
    const [c1,c2,glow] = d.bg;
    let base = `${defs("bgBase","bgGlow",c1,c2,glow)}<rect width="720" height="1008" fill="url(#bgBase)"/><rect width="720" height="1008" fill="url(#bgGlow)"/><rect width="720" height="1008" fill="url(#dots)" opacity=".7"/>`;
    if (d.id === "lamplighter") {
      base += `<g opacity=".5" stroke="${d.accent}" fill="none"><circle cx="360" cy="372" r="286" stroke-width="1.5" stroke-dasharray="2 12"/><circle cx="360" cy="372" r="236" stroke-width="1"/><path d="M74 372 H646 M360 86 V660" opacity=".35"/></g><path d="M0 690 C150 640 260 668 360 688 C470 650 590 642 720 692 V1008 H0 Z" fill="rgba(10,7,5,.55)"/>`;
    } else if (d.id === "midnight") {
      base += `<g opacity=".45" stroke="${d.accent}" fill="none"><circle cx="360" cy="344" r="292" stroke-width="1.5" stroke-dasharray="3 14"/><circle cx="360" cy="344" r="250" stroke-width="1"/></g><g opacity=".3" stroke="#f5d391" stroke-width="2">${Array.from({length:11},(_,i)=>`<line x1="${36+i*66}" y1="0" x2="${-24+i*66}" y2="1008" opacity=".2"/>`).join("")}</g><path d="M0 690 C180 660 320 676 360 680 C460 660 600 656 720 700 V1008 H0 Z" fill="rgba(5,8,16,.58)"/>`;
    } else if (d.id === "fixer") {
      base += `<g opacity=".45" stroke="${d.accent}" fill="none"><circle cx="360" cy="354" r="288" stroke-width="1.5"/><circle cx="360" cy="354" r="248" stroke-width="1" stroke-dasharray="18 12"/></g><path d="M0 720 L720 680 V1008 H0 Z" fill="rgba(10,6,4,.58)"/>`;
    } else if (d.id === "archivist") {
      base += `<g opacity=".38" stroke="${d.accent}" fill="none"><path d="M72 0 V1008 M648 0 V1008"/><path d="M0 160 H720 M0 520 H720" stroke-dasharray="4 12"/><circle cx="360" cy="348" r="300" stroke-width="1.5"/></g><rect y="680" width="720" height="328" fill="rgba(10,5,6,.55)"/>`;
    } else if (d.id === "diver") {
      base += `<g fill="none" stroke="${d.accent}" opacity=".28"><path d="M0 220 Q180 180 360 230 T720 210" stroke-width="2"/><path d="M0 280 Q200 240 380 292 T720 270" stroke-width="1.5"/><path d="M0 610 Q190 570 380 620 T720 590" stroke-width="2"/><circle cx="360" cy="350" r="300" stroke-width="1" stroke-dasharray="2 14"/></g><g fill="rgba(120,220,205,.15)">${Array.from({length:22},(_,i)=>`<circle cx="${(i*97+61)%720}" cy="${(i*143+130)%680}" r="${2+(i%4)*2.4}"/>`).join("")}</g>`;
    } else if (d.id === "longrun") {
      base += `<g opacity=".4" stroke="${d.accent}" fill="none"><circle cx="360" cy="352" r="292" stroke-width="1.5" stroke-dasharray="4 10"/><circle cx="360" cy="352" r="246" stroke-width="1"/></g><path d="M0 700 C180 654 340 690 360 690 C470 660 600 656 720 700 V1008 H0 Z" fill="rgba(5,10,7,.58)"/>`;
    } else if (d.id === "keeper") {
      base += `<g opacity=".55"><path d="M0 1008 L720 0 V280 L260 1008 Z" fill="rgba(246,198,120,.10)"/><path d="M0 560 L720 60 V180 L0 700 Z" fill="rgba(127,220,211,.08)"/><path d="M180 0 L720 420 V520 L70 0 Z" fill="rgba(220,126,191,.08)"/></g><g opacity=".36" stroke="${d.accent}" fill="none"><circle cx="360" cy="346" r="308" stroke-width="2"/><circle cx="360" cy="346" r="280" stroke-width="1" stroke-dasharray="2 12"/>${Array.from({length:24},(_,i)=>{const a=i*Math.PI/12;return `<line x1="${360+Math.cos(a)*306}" y1="${346+Math.sin(a)*306}" x2="${360+Math.cos(a)*334}" y2="${346+Math.sin(a)*334}" stroke-width="3" stroke-linecap="round" opacity=".5"/>`;}).join("")}</g><rect x="24" y="24" width="672" height="960" rx="28" fill="none" stroke="rgba(255,236,180,.2)" stroke-width="1"/>`;
    }
    base += `<g fill="none" stroke="${d.accent}" opacity=".72"><path d="M86 702 V336 Q86 170 360 136 Q634 170 634 336 V702 Z" stroke-width="3"/><path d="M106 682 V340 Q106 190 360 158 Q614 190 614 340 V682" stroke-width="1.4" opacity=".55"/><path d="M74 702 H646" stroke-width="1.5" opacity=".5"/><path d="M86 342 H106 M614 342 H634" stroke-width="2" opacity=".45"/><circle cx="360" cy="136" r="9" fill="rgba(10,7,5,.8)"/><path d="M360 112 L365 131 L384 136 L365 141 L360 160 L355 141 L336 136 L355 131 Z" stroke-width="1.7" opacity=".85"/></g><g fill="${d.accent}" opacity=".7">${[[86,702],[634,702],[86,336],[634,336]].map(([x,y])=>`<path d="M${x} ${y-7} L${x+7} ${y} L${x} ${y+7} L${x-7} ${y} Z"/>`).join("")}</g><g stroke="${d.accent}" fill="none" opacity=".38" stroke-width="1.2"><path d="M52 236 Q76 206 62 176 M52 300 Q40 272 60 254 M668 236 Q644 206 658 176 M668 300 Q680 272 660 254"/></g>`;
    return wrap(base);
  }

  function foreground(d) {
    let art = "";
    if (d.id === "lamplighter") {
      art = `<defs><linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe7b4"/><stop offset="42%" stop-color="#dd9d52"/><stop offset="100%" stop-color="#7d4b20"/></linearGradient><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffe2a0" stop-opacity=".62"/><stop offset="100%" stop-color="#ffe2a0" stop-opacity="0"/></linearGradient><radialGradient id="bulb" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff6d6"/><stop offset="55%" stop-color="#ffd988" stop-opacity=".95"/><stop offset="100%" stop-color="#ffb65a" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="360" cy="634" rx="198" ry="20" fill="#000" opacity=".45"/>
      <circle cx="408" cy="310" r="150" fill="url(#bulb)" opacity=".55" class="pulse"/>
      <path d="M232 620 C286 540 262 412 372 314" fill="none" stroke="url(#brass)" stroke-width="22" stroke-linecap="round"/>
      <path d="M372 314 C420 264 470 278 488 332" fill="none" stroke="url(#brass)" stroke-width="18" stroke-linecap="round"/>
      <ellipse cx="360" cy="622" rx="92" ry="20" fill="#2a1a0e" stroke="url(#brass)" stroke-width="6"/>
      <circle cx="286" cy="472" r="22" fill="#24160c" stroke="url(#brass)" stroke-width="7"/>
      <circle cx="368" cy="314" r="20" fill="#24160c" stroke="url(#brass)" stroke-width="7"/>
      <g transform="translate(486 330) rotate(31)"><path d="M-90 -26 L74 -68 L128 36 L-50 92 Z" fill="#24160d" stroke="url(#brass)" stroke-width="6" stroke-linejoin="round"/><path d="M-86 -24 L120 34" stroke="#f1c47c" stroke-width="3" opacity=".5"/><ellipse cx="38" cy="14" rx="30" ry="48" fill="url(#bulb)" class="flicker"/></g>
      <path d="M430 388 L188 636 L304 674 L486 418 Z" fill="url(#beam)" opacity=".62"/>
      <g fill="#ffe0a0">${[[236,564,4],[280,526,2.6],[322,592,3.4],[368,556,2.2],[198,610,2.6]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" opacity=".75" class="${i%2?"bob":"bob2"}"/>`).join("")}</g>`;
    } else if (d.id === "midnight") {
      art = `<defs><linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff0c5"/><stop offset="45%" stop-color="#dca457"/><stop offset="100%" stop-color="#7e4b20"/></linearGradient><radialGradient id="faceGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffd88d" stop-opacity=".55"/><stop offset="100%" stop-color="#ffd88d" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="360" cy="654" rx="188" ry="20" fill="#000" opacity=".45"/>
      <circle cx="360" cy="344" r="238" fill="url(#faceGlow)" class="pulse" opacity=".55"/>
      <circle cx="360" cy="344" r="184" fill="#0c111b" stroke="url(#brass)" stroke-width="10"/>
      <circle cx="360" cy="344" r="160" fill="none" stroke="#d6a158" stroke-width="2" opacity=".7"/>
      <g stroke="#f5d89e" stroke-linecap="round">${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6; const r1=i%3===0?134:146; return `<line x1="${(360+Math.cos(a)*r1).toFixed(1)}" y1="${(344+Math.sin(a)*r1).toFixed(1)}" x2="${(360+Math.cos(a)*156).toFixed(1)}" y2="${(344+Math.sin(a)*156).toFixed(1)}" stroke-width="${i%3===0?6:3}" opacity="${i%3===0?.95:.65}"/>`;}).join("")}</g>
      <line x1="360" y1="344" x2="360" y2="222" stroke="#fff3d0" stroke-width="8" stroke-linecap="round"/>
      <line x1="360" y1="344" x2="438" y2="218" stroke="#ffbb63" stroke-width="11" stroke-linecap="round"/>
      <circle cx="360" cy="344" r="15" fill="url(#brass)" stroke="#fff0c5" stroke-width="3"/>
      <g transform="translate(360 560)"><rect x="-94" y="22" width="188" height="30" rx="14" fill="#2a1c12" stroke="url(#brass)" stroke-width="5"/><path d="M-58 22 C-66 -28 -34 -42 -24 -70 C-8 -42 -18 -18 -12 22 Z" fill="url(#brass)"/><path d="M-34 -12 C-38 -36 -20 -44 -16 -66 C-2 -44 -6 -26 -12 -6 C-2 -18 0 -28 2 -36 C12 -20 10 0 -2 12 Z" fill="#ffd17e" class="flicker"/><circle cx="0" cy="2" r="42" fill="url(#faceGlow)" class="pulse-fast" opacity=".7"/><path d="M-60 68 H60 L42 92 H-42 Z" fill="#2b1e15" stroke="url(#brass)" stroke-width="4"/></g>
      <g fill="#ffd893"><circle cx="164" cy="252" r="3" class="bob"/><circle cx="588" cy="330" r="4" class="bob2"/><circle cx="554" cy="182" r="2.4" class="bob"/><circle cx="150" cy="520" r="2.6" class="bob2"/></g>`;
    } else if (d.id === "fixer") {
      art = `<defs><linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe6b1"/><stop offset="45%" stop-color="#d99a4e"/><stop offset="100%" stop-color="#7a491f"/></linearGradient><linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff6e6"/><stop offset="48%" stop-color="#b7b9af"/><stop offset="100%" stop-color="#4c5049"/></linearGradient><radialGradient id="spark" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff3c6"/><stop offset="100%" stop-color="#ff9a42" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="360" cy="654" rx="194" ry="20" fill="#000" opacity=".45"/>
      <g class="spin" style="animation-duration:36s">${gear(360,346,214,178,26,"#1c1510","url(#brass)",4)}<circle cx="360" cy="346" r="120" fill="none" stroke="#e3ad66" stroke-width="3" opacity=".5"/></g>
      <g transform="translate(360 356) rotate(-36)">
        <path d="M-230 0 C-230 -28 -196 -48 -160 -44 L-114 -34 L-114 -16 H-76 V16 H-114 V34 L-160 44 C-196 48 -230 28 -230 0 Z" fill="url(#steel)" stroke="#fff1d6" stroke-width="3"/>
        <rect x="-114" y="-13" width="356" height="26" rx="13" fill="url(#steel)" stroke="#fff1d6" stroke-width="3"/>
        <path d="M222 -13 C264 -46 308 -42 328 0 C308 42 264 46 222 13 Z" fill="url(#steel)" stroke="#fff1d6" stroke-width="3"/>
      </g>
      <g transform="translate(342 372) rotate(42)">
        <rect x="-10" y="-244" width="20" height="382" rx="10" fill="url(#brass)" stroke="#ffe9bf" stroke-width="3"/>
        <path d="M-44 -244 H44 V-292 H14 V-262 H-14 V-292 H-44 Z" fill="url(#brass)" stroke="#ffe9bf" stroke-width="3"/>
        <rect x="-28" y="-160" width="56" height="46" rx="9" fill="#a96c35" stroke="#ffe9bf" stroke-width="2"/>
      </g>
      <circle cx="522" cy="306" r="74" fill="url(#spark)" class="pulse-fast" opacity=".8"/>
      <g stroke="#ffd58a" stroke-width="4" stroke-linecap="round" class="pulse"><path d="M520 304 L558 272"/><path d="M524 312 L572 312"/><path d="M510 294 L510 252"/></g>`;
    } else if (d.id === "archivist") {
      art = `<defs><linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe7b3"/><stop offset="45%" stop-color="#dba257"/><stop offset="100%" stop-color="#7c4a21"/></linearGradient><linearGradient id="wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#622a22"/><stop offset="100%" stop-color="#2a1010"/></linearGradient><linearGradient id="paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff4dd"/><stop offset="100%" stop-color="#cfb187"/></linearGradient><radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffd995" stop-opacity=".85"/><stop offset="100%" stop-color="#ffd995" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="360" cy="648" rx="224" ry="22" fill="#000" opacity=".45"/>
      <rect x="144" y="166" width="432" height="420" rx="18" fill="url(#wood)" stroke="url(#brass)" stroke-width="5"/>
      <rect x="162" y="184" width="396" height="46" rx="7" fill="#2a1211" stroke="#986348" stroke-width="2"/>
      <text x="360" y="214" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="15" letter-spacing="5" fill="#f5d59c">WHAT WAS LEARNED</text>
      ${Array.from({length:20},(_,i)=>{const col=i%5,row=Math.floor(i/5); const x=176+col*76,y=252+row*78; const open=i===16; if(open) return `<g><rect x="${x-6}" y="${y+10}" width="68" height="62" rx="5" fill="#120b0a" stroke="#f0c47f" stroke-width="3"/><circle cx="${x+30}" cy="354" r="76" fill="url(#glow)" class="pulse"/><g class="bob"><rect x="${x-2}" y="${y-48}" width="58" height="78" rx="4" fill="url(#paper)" stroke="#e6be84" stroke-width="2" transform="rotate(-8 ${x+26} ${y-12})"/><path d="M${x+6} ${y-30} H${x+46} M${x+6} ${y-14} H${x+38} M${x+6} ${y+2} H${x+44}" stroke="#6c5440" stroke-width="3" transform="rotate(-8 ${x+26} ${y-12})"/></g></g>`; return `<rect x="${x}" y="${y}" width="64" height="60" rx="5" fill="#4a211b" stroke="#956148" stroke-width="2"/><rect x="${x+18}" y="${y+15}" width="28" height="11" rx="2" fill="#e9c58b" opacity=".75"/><circle cx="${x+32}" cy="${y+43}" r="6" fill="#190e0c" stroke="#e6b771" stroke-width="2.6"/>`; }).join("")}
      <path d="M466 548 C522 478 584 512 604 590 L538 620 C522 570 500 566 474 600 Z" fill="url(#paper)" stroke="url(#brass)" stroke-width="3"/>
      <g fill="#ffe0a3"><circle cx="292" cy="316" r="3" class="bob"/><circle cx="402" cy="280" r="2" class="bob2"/><circle cx="520" cy="340" r="2.4" class="bob"/></g>`;
    } else if (d.id === "diver") {
      art = `<defs><linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff0c6"/><stop offset="45%" stop-color="#d7a358"/><stop offset="100%" stop-color="#744921"/></linearGradient><radialGradient id="glass" cx="42%" cy="38%" r="65%"><stop offset="0%" stop-color="#d8fff6" stop-opacity=".9"/><stop offset="45%" stop-color="#55b8ac" stop-opacity=".55"/><stop offset="100%" stop-color="#07282e" stop-opacity=".95"/></radialGradient><radialGradient id="halo" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#9df2e4" stop-opacity=".55"/><stop offset="100%" stop-color="#58b8ac" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="360" cy="648" rx="194" ry="20" fill="#000" opacity=".45"/>
      <circle cx="360" cy="344" r="236" fill="url(#halo)" class="pulse" opacity=".65"/>
      <circle cx="360" cy="344" r="194" fill="#061a20" stroke="url(#brass)" stroke-width="12"/>
      <circle cx="360" cy="344" r="174" fill="none" stroke="#9fe1d6" stroke-width="2" opacity=".5" stroke-dasharray="3 12" class="spin" style="animation-duration:48s"/>
      <path d="M360 118 V206" stroke="url(#brass)" stroke-width="8" stroke-linecap="round" stroke-dasharray="10 8"/>
      <circle cx="360" cy="202" r="15" fill="none" stroke="url(#brass)" stroke-width="6"/>
      <path d="M238 354 C238 262 294 212 360 212 C426 212 482 262 482 354 L482 450 C482 512 426 544 360 544 C294 544 238 512 238 450 Z" fill="#1b3c40" stroke="url(#brass)" stroke-width="8"/>
      <circle cx="360" cy="344" r="98" fill="url(#glass)" stroke="url(#brass)" stroke-width="10"/>
      <circle cx="360" cy="344" r="98" fill="none" stroke="#d4fff7" stroke-width="3" opacity=".4"/>
      <circle cx="360" cy="344" r="38" fill="#ffecb5" opacity=".8" class="pulse"/>
      <path d="M294 282 C326 254 386 252 422 280" fill="none" stroke="#e9fff9" stroke-width="8" stroke-linecap="round" opacity=".35"/>
      <circle cx="280" cy="424" r="15" fill="url(#brass)"/><circle cx="440" cy="424" r="15" fill="url(#brass)"/>
      <path d="M274 530 C306 584 414 584 446 530" fill="none" stroke="url(#brass)" stroke-width="12" stroke-linecap="round"/>
      <g fill="none" stroke="#a9ece2" stroke-width="2" opacity=".55"><circle cx="524" cy="276" r="14" class="bob"/><circle cx="562" cy="234" r="8" class="bob2"/><circle cx="500" cy="208" r="6" class="bob"/><circle cx="192" cy="430" r="9" class="bob2"/><circle cx="164" cy="376" r="5" class="bob"/></g>`;
    } else if (d.id === "longrun") {
      const links = Array.from({length:48},(_,i)=>{const a=i/48*Math.PI*2; const deg=i*360/48; const r=182; const x=360+Math.cos(a)*r, y=342+Math.sin(a)*r; return `<ellipse cx="0" cy="0" rx="18" ry="10" fill="none" stroke="url(#brass)" stroke-width="5" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(deg+90).toFixed(1)})"/>`;}).join("");
      art = `<defs><linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff2ca"/><stop offset="45%" stop-color="#e0ab5a"/><stop offset="100%" stop-color="#8e5a29"/></linearGradient><radialGradient id="halo" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffdc95" stop-opacity=".8"/><stop offset="100%" stop-color="#e0a757" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="360" cy="654" rx="184" ry="20" fill="#000" opacity=".45"/>
      <circle cx="360" cy="342" r="242" fill="url(#halo)" class="pulse" opacity=".45"/>
      <circle cx="360" cy="342" r="182" fill="none" stroke="#f5d494" stroke-width="2" opacity=".35"/>
      <g>${links}</g>
      <circle cx="360" cy="342" r="142" fill="#101c16" stroke="url(#brass)" stroke-width="6"/>
      <circle cx="360" cy="342" r="120" fill="none" stroke="#b88852" stroke-width="2" stroke-dasharray="2 10"/>
      <text x="360" y="328" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="800" font-size="105" fill="#f8e3b6">${WD.longestStreak}</text>
      <text x="360" y="362" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" letter-spacing="3" fill="#d6b17d">DAYS RUNNING</text>
      <path d="M268 438 C284 394 310 384 326 352 C338 378 360 388 364 420 C372 398 388 382 398 360 C410 394 430 404 434 438 C440 470 420 490 390 494 H316 C288 490 268 468 268 438 Z" fill="url(#brass)" opacity=".72" class="pulse"/>
      <path d="M304 464 C306 432 326 420 336 396 C350 418 370 424 376 452 C382 474 366 486 344 486 C322 486 306 478 304 464 Z" fill="#ffe4a3" opacity=".8" class="flicker"/>
      <g fill="#ffe0a3"><circle cx="180" cy="196" r="3" class="bob"/><circle cx="554" cy="500" r="2.6" class="bob2"/><circle cx="536" cy="190" r="2.2" class="bob"/></g>`;
    } else if (d.id === "keeper") {
      art = `<defs><linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff4d0"/><stop offset="38%" stop-color="#e4b361"/><stop offset="72%" stop-color="#9a622d"/><stop offset="100%" stop-color="#ffe1a0"/></linearGradient><radialGradient id="flame" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fffce9"/><stop offset="35%" stop-color="#ffe09b"/><stop offset="70%" stop-color="#ffad54"/><stop offset="100%" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient><radialGradient id="halo" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffe2a5" stop-opacity=".72"/><stop offset="100%" stop-color="#f6bd6a" stop-opacity="0"/></radialGradient></defs>
      <circle cx="360" cy="336" r="278" fill="url(#halo)" class="pulse" opacity=".64"/>
      <g opacity=".8" class="spin" style="animation-duration:58s">${gear(360,336,244,216,32,"none","rgba(255,225,165,.55)",2)}${gear(360,336,196,174,20,"none","rgba(255,225,165,.38)",1.5)}</g>
      ${Array.from({length:28},(_,i)=>{const a=i*Math.PI*2/28; const r1=222, r2=i%2===0?286:262; return `<line x1="${(360+Math.cos(a)*r1).toFixed(1)}" y1="${(336+Math.sin(a)*r1).toFixed(1)}" x2="${(360+Math.cos(a)*r2).toFixed(1)}" y2="${(336+Math.sin(a)*r2).toFixed(1)}" stroke="url(#brass)" stroke-width="${i%2===0?5:2.5}" stroke-linecap="round" opacity="${i%2===0?.8:.45}"/>`;}).join("")}
      <ellipse cx="360" cy="648" rx="152" ry="18" fill="#000" opacity=".45"/>
      <path d="M244 574 C280 530 440 530 476 574 C506 612 464 638 360 638 C256 638 214 612 244 574 Z" fill="#2a1b11" stroke="url(#brass)" stroke-width="6"/>
      <path d="M360 608 C328 562 316 468 360 410 C404 468 392 562 360 608 Z" fill="url(#brass)" stroke="#ffeec4" stroke-width="3"/>
      <path d="M360 584 C342 550 336 486 360 440 C384 486 378 550 360 584 Z" fill="url(#flame)" class="flicker"/>
      <ellipse cx="360" cy="500" rx="84" ry="132" fill="url(#flame)" opacity=".28" class="pulse-fast"/>
      <path d="M236 574 C224 488 258 410 360 394 C462 410 496 488 484 574" fill="none" stroke="url(#brass)" stroke-width="6" opacity=".75"/>
      <path d="M416 590 C422 500 390 426 360 394" fill="none" stroke="#fff1c7" stroke-width="2.5" opacity=".55"/>
      <path d="M270 430 C300 390 420 390 450 430 L432 448 H288 Z" fill="#24160e" stroke="url(#brass)" stroke-width="5"/>
      <circle cx="360" cy="382" r="14" fill="url(#brass)" stroke="#fff4d0" stroke-width="3"/>
      <g fill="#fff2c8">${[[190,300,3.4],[530,282,3],[554,420,2.4],[162,418,2.2],[498,182,2.4],[236,184,2.8]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" class="${i%2?"bob":"bob2"}" opacity=".85"/>`).join("")}</g>
      <g fill="#ffe5ae">${[[252,358,2.2],[456,340,2],[476,472,1.8],[232,492,2]].map(([x,y,r],i)=>`<path d="M${x} ${y-r} L${x+r*.55} ${y} L${x} ${y+r} L${x-r*.55} ${y} Z" opacity=".7" class="${i%2?"bob":"bob2"}"/>`).join("")}</g>`;
    }
    return wrap(`<defs><linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff0c7"/><stop offset="45%" stop-color="#d9a157"/><stop offset="100%" stop-color="#7e4b21"/></linearGradient></defs>${art}`);
  }

  function roundRect(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
  function wrapLines(ctx, text, maxWidth) {
    const words = text.split(/\s+/); const lines=[]; let cur="";
    for(const w of words){ const test=cur?cur+" "+w:w; if(ctx.measureText(test).width>maxWidth && cur){ lines.push(cur); cur=w; } else cur=test; }
    if(cur) lines.push(cur); return lines;
  }
  function fitTitle(ctx, text, maxWidth, startSize) {
    let size=startSize; ctx.font=`800 ${size}px Fraunces, Georgia, serif`;
    while(ctx.measureText(text).width>maxWidth && size>40){ size-=1; ctx.font=`800 ${size}px Fraunces, Georgia, serif`; }
    return size;
  }

  function drawFrame(canvas, d) {
    const ctx = canvas.getContext("2d"); ctx.clearRect(0,0,W,H);
    const topFade = ctx.createLinearGradient(0,0,0,190);
    topFade.addColorStop(0,"rgba(6,4,3,.88)"); topFade.addColorStop(.55,"rgba(6,4,3,.4)"); topFade.addColorStop(1,"rgba(6,4,3,0)");
    ctx.fillStyle=topFade; ctx.fillRect(0,0,W,190);
    const scrim = ctx.createLinearGradient(0,585,0,H);
    scrim.addColorStop(0,"rgba(8,6,4,0)");
    scrim.addColorStop(0.28,"rgba(8,6,4,.72)");
    scrim.addColorStop(0.48,"rgba(8,6,4,.95)");
    scrim.addColorStop(1,"rgba(7,5,3,.99)");
    ctx.fillStyle=scrim; ctx.fillRect(0,0,W,H);
    ctx.save();
    ctx.strokeStyle="rgba(255,233,180,.74)"; ctx.lineWidth=2; roundRect(ctx,22,22,W-44,H-44,26); ctx.stroke();
    ctx.strokeStyle="rgba(255,233,180,.32)"; ctx.lineWidth=1; roundRect(ctx,34,34,W-68,H-68,19); ctx.stroke();
    ctx.strokeStyle="rgba(255,233,180,.22)"; ctx.lineWidth=1; ctx.beginPath(); ctx.arc(282,64,21,0,Math.PI*2); ctx.stroke(); ctx.beginPath(); ctx.arc(438,64,21,0,Math.PI*2); ctx.stroke();
    ctx.strokeStyle="rgba(255,233,180,.55)"; ctx.lineWidth=1.2;
    const ornLine = (x1,x2,y)=>{ ctx.beginPath(); ctx.moveTo(x1,y); ctx.lineTo(x2,y); ctx.stroke(); };
    ornLine(112,250,64); ornLine(470,608,64);
    ctx.beginPath(); ctx.arc(276,64,10,0,Math.PI*2); ctx.stroke(); ctx.beginPath(); ctx.arc(444,64,10,0,Math.PI*2); ctx.stroke();
    ctx.fillStyle="rgba(255,233,180,.72)";
    const diamond=(x,y,r)=>{ ctx.beginPath(); ctx.moveTo(x,y-r); ctx.lineTo(x+r,y); ctx.lineTo(x,y+r); ctx.lineTo(x-r,y); ctx.closePath(); ctx.fill(); };
    [[112,64,5],[608,64,5],[360,92,4],[160,64,3],[560,64,3],[52,52,4],[668,52,4],[52,956,4],[668,956,4]].forEach(([x,y,r])=>diamond(x,y,r));
    ctx.beginPath(); ctx.arc(360,64,31,0,Math.PI*2); ctx.fillStyle="rgba(13,9,6,.96)"; ctx.fill(); ctx.strokeStyle="rgba(255,233,180,.88)"; ctx.lineWidth=2; ctx.stroke();
    ctx.beginPath(); ctx.arc(360,64,24,0,Math.PI*2); ctx.strokeStyle="rgba(255,233,180,.36)"; ctx.lineWidth=1; ctx.stroke();
    ctx.fillStyle="#fff2cf"; ctx.font="700 25px Fraunces, Georgia, serif"; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.fillText(d.numeral,360,66);
    ctx.textBaseline="alphabetic"; ctx.font="600 12px 'JetBrains Mono', monospace"; ctx.letterSpacing="2.4px"; ctx.fillStyle="rgba(255,234,190,.76)"; ctx.textAlign="left"; ctx.fillText(toRoman(year),50,68); ctx.textAlign="right"; ctx.fillText(d.rarity,670,68); ctx.letterSpacing="0px";
    ctx.strokeStyle="rgba(255,233,180,.48)"; ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(190,706); ctx.lineTo(530,706); ctx.stroke();
    diamond(360,706,5);
    ctx.textAlign="center"; ctx.font="600 13px 'JetBrains Mono', monospace"; ctx.letterSpacing="3.2px"; ctx.fillStyle=d.accent; ctx.fillText(d.kicker,360,734); ctx.letterSpacing="0px";
    const title = d.title.toUpperCase();
    let size = 61; ctx.font=`700 ${size}px Fraunces, Georgia, serif`;
    while(ctx.measureText(title).width > 608 && size > 36){ size -= 1; ctx.font=`700 ${size}px Fraunces, Georgia, serif`; }
    ctx.letterSpacing="1.6px";
    for(let i=7;i>=1;i--){ ctx.fillStyle = i>4 ? "rgba(16,9,5,.96)" : "rgba(72,43,18,.95)"; ctx.fillText(title, 360+i*0.75, 804+i*1.1); }
    const grad = ctx.createLinearGradient(0,804-size,0,810);
    grad.addColorStop(0,"#fffbe8"); grad.addColorStop(0.34,"#fae5b4"); grad.addColorStop(0.66,"#dba65b"); grad.addColorStop(1,"#f7dea4");
    ctx.fillStyle=grad; ctx.fillText(title,360,804);
    ctx.strokeStyle="rgba(255,250,230,.32)"; ctx.lineWidth=1; ctx.strokeText(title,360,804);
    ctx.letterSpacing="0px";
    ctx.font="italic 500 25px Fraunces, Georgia, serif"; ctx.fillStyle="rgba(253,244,227,.93)";
    const lines = d.lines.flatMap(l=>wrapLines(ctx,l,590));
    let y = 848;
    for(const line of lines.slice(0,3)){ ctx.fillText(line,360,y); y+=32; }
    ctx.strokeStyle="rgba(255,233,180,.28)"; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(64,928); ctx.lineTo(656,928); ctx.stroke();
    ctx.font="600 12px 'JetBrains Mono', monospace"; ctx.fillStyle="rgba(255,237,194,.8)"; ctx.letterSpacing="1.8px"; ctx.textAlign="left"; ctx.fillText(d.footLeft,56,962); ctx.textAlign="right"; ctx.fillText(d.footRight,664,962); ctx.letterSpacing="0px";
    ctx.fillStyle=d.accent; const star=(cx,cy,r,inner)=>{ ctx.beginPath(); for(let i=0;i<8;i++){ const a=Math.PI/4*i-Math.PI/2; const rr=i%2?inner:r; const x=cx+Math.cos(a)*rr, yy=cy+Math.sin(a)*rr; if(i===0) ctx.moveTo(x,yy); else ctx.lineTo(x,yy); } ctx.closePath(); ctx.fill(); };
    star(360,927,8,2.8);
    ctx.restore();
  }

  async function imageFromSvg(svg) {
    const img = new Image();
    img.decoding = "async";
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    await img.decode();
    return img;
  }

  async function makeTextures(d) {
    const bgC = document.createElement("canvas"); bgC.width=W; bgC.height=H;
    const bgX = bgC.getContext("2d"); bgX.drawImage(await imageFromSvg(bgArt(d)),0,0,W,H);
    const artC = document.createElement("canvas"); artC.width=W; artC.height=H;
    const artX = artC.getContext("2d"); artX.drawImage(await imageFromSvg(foreground(d)),0,0,W,H);
    const frameC = document.createElement("canvas"); frameC.width=W; frameC.height=H;
    drawFrame(frameC,d);
    return { bg: bgC, art: artC, frame: frameC };
  }

  const VS = `attribute vec2 aPos; varying vec2 vUv; void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;
  const FS = `precision highp float;
    uniform sampler2D uBg; uniform sampler2D uArt; uniform sampler2D uFrame;
    uniform float uTime; uniform float uFoil; uniform vec2 uTilt;
    varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
    vec3 spectrum(float t){ return 0.55 + 0.45 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67))); }
    void main(){
      vec2 uv = vUv;
      vec2 p = uv - 0.5;
      vec2 par = uTilt * vec2(0.045, 0.055);
      vec2 bgUv = clamp(0.5 + p * 1.12 - par, 0.003, 0.997);
      vec3 col = texture2D(uBg, bgUv).rgb;
      vec2 artUv = clamp(0.5 + p * 1.045 + par * 0.62, 0.003, 0.997);
      vec4 art = texture2D(uArt, artUv);
      float sh = texture2D(uArt, clamp(artUv + vec2(-0.014, 0.022) - par * 0.16, 0.003, 0.997)).a;
      col *= 1.0 - sh * 0.42 * (1.0 - art.a);
      col = mix(col, art.rgb, art.a);
      vec4 fr = texture2D(uFrame, uv);
      float lum = dot(fr.rgb, vec3(0.299, 0.587, 0.114));
      float bright = smoothstep(0.36, 0.88, lum);
      float sweepPos = 0.52 + sin(uTime * 0.42) * 0.26 + uTilt.x * 0.15;
      float sheet = uv.x * 0.64 + (1.0 - uv.y) * 0.5;
      float sweep = smoothstep(0.18, 0.0, abs(sheet - sweepPos));
      vec3 tint = spectrum(uv.x * 0.55 + (1.0 - uv.y) * 0.38 + uTilt.x * 0.22 + uTime * 0.024);
      float grain = 0.5 + 0.5 * sin((uv.x * 1.3 + (1.0 - uv.y) * 0.9) * 520.0 + sin((1.0 - uv.y) * 16.0 + uTime * 0.7) * 1.3);
      vec3 glint = mix(vec3(1.0, 0.94, 0.8), tint * 1.28, 0.62);
      float glisten = uFoil * bright * (0.34 + 0.34 * sweep + 0.22 * grain);
      vec3 frameCol = fr.rgb * (1.0 + uFoil * 0.25 * bright * grain);
      frameCol = mix(frameCol, frameCol * 0.42 + glint * 1.12, clamp(glisten, 0.0, 0.85));
      col = mix(col, frameCol, fr.a);
      float bandArt = smoothstep(0.11, 0.0, abs((uv.x * 0.8 + (1.0 - uv.y) * 0.46) - (0.5 + uTilt.x * 0.18 + sin(uTime * 0.33) * 0.28)));
      col += tint * uFoil * bandArt * (0.10 + bright * 0.12);
      vec2 cell = floor(uv * vec2(210.0, 294.0));
      float sparkle = step(0.9982, hash(cell + floor(uTime * 2.6) * 0.41));
      col += vec3(1.0, 0.94, 0.8) * sparkle * uFoil * (0.18 + 0.82 * bright);
      float vig = smoothstep(0.86, 0.36, length(p * vec2(1.02, 1.04)));
      col *= mix(0.76, 1.0, vig);
      gl_FragColor = vec4(col, 1.0);
    }`;

  function compile(gl, type, src) { const s=gl.createShader(type); gl.shaderSource(s,src); gl.compileShader(s); if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)||"shader"); return s; }
  function texture(gl, src) {
    const t=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    return t;
  }

  async function mount(canvas, index, opts={}) {
    const def = D[index];
    canvas.width = opts.width || 720; canvas.height = opts.height || 1008;
    const gl = canvas.getContext("webgl", { alpha:false, antialias:true, preserveDrawingBuffer:false });
    if(!gl) throw new Error("webgl-unavailable");
    const prog = gl.createProgram(); gl.attachShader(prog, compile(gl,gl.VERTEX_SHADER,VS)); gl.attachShader(prog, compile(gl,gl.FRAGMENT_SHADER,FS)); gl.linkProgram(prog);
    if(!gl.getProgramParameter(prog,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog)||"link");
    gl.useProgram(prog);
    const buf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,buf); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    const loc=gl.getAttribLocation(prog,"aPos"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
    const tex = await makeTextures(def);
    const names=["uBg","uArt","uFrame"];
    [tex.bg,tex.art,tex.frame].forEach((c,i)=>{ gl.activeTexture(gl.TEXTURE0+i); texture(gl,c); gl.uniform1i(gl.getUniformLocation(prog,names[i]),i); });
    const uTime=gl.getUniformLocation(prog,"uTime"), uFoil=gl.getUniformLocation(prog,"uFoil"), uTilt=gl.getUniformLocation(prog,"uTilt");
    gl.uniform1f(uFoil,def.foil); gl.viewport(0,0,canvas.width,canvas.height);
    const card = canvas.closest(".card3d") || canvas;
    let targetX=0,targetY=0,curX=0,curY=0,hover=0,hoverTarget=0,raf=0,alive=true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onMove = (e) => { const r=canvas.getBoundingClientRect(); const nx=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width)*2-1)); const ny=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height)*2-1)); targetX=nx; targetY=ny; hoverTarget=1; };
    const onLeave = () => { targetX=0; targetY=0; hoverTarget=0; };
    card.addEventListener("pointermove",onMove); card.addEventListener("pointerleave",onLeave);
    const start=performance.now();
    const render=(now)=>{
      if(!alive) return;
      const t=(now-start)/1000;
      curX += (targetX-curX)*0.09; curY += (targetY-curY)*0.09; hover += (hoverTarget-hover)*0.07;
      const idleX = Math.sin(t*0.55)*0.38 + Math.sin(t*0.23)*0.12;
      const idleY = Math.cos(t*0.47)*0.22;
      const tx = curX + idleX*(1-hover*0.5);
      const ty = curY + idleY*(1-hover*0.5);
      gl.uniform2f(uTilt, tx, ty);
      gl.uniform1f(uTime, reduced?0:t);
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
      if(card && card.classList.contains("card3d")){
        const rx = (-ty*7).toFixed(2), ry = (tx*9).toFixed(2);
        if(opts.fan) { card.style.setProperty("--ry", ry+"deg"); }
        else { card.style.setProperty("--rx", rx+"deg"); card.style.setProperty("--ry", ry+"deg"); }
      }
      raf=requestAnimationFrame(render);
    };
    if(reduced){ gl.uniform2f(uTilt,0.25,0.1); gl.uniform1f(uTime,1.2); gl.drawArrays(gl.TRIANGLE_STRIP,0,4); } else raf=requestAnimationFrame(render);
    return { def, dispose(){ alive=false; cancelAnimationFrame(raf); card.removeEventListener("pointermove",onMove); card.removeEventListener("pointerleave",onLeave); try{ const ext=gl.getExtension("WEBGL_lose_context"); if(ext) ext.loseContext(); }catch(e){} } };
  }

  window.CARD_ENGINE = { defs:D, mount };
})();