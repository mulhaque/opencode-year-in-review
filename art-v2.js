(function(){
  const gearD = (cx, cy, ro, ri, teeth) => {
    const pts = [];
    for (let i=0;i<teeth;i++){
      const a0 = i/teeth*Math.PI*2, st = Math.PI*2/teeth;
      const p = [[a0,ri],[a0+st*.16,ro],[a0+st*.38,ro],[a0+st*.40,ri+.004*ro],[a0+st*.60,ri+.004*ro],[a0+st*.62,ro],[a0+st*.84,ro],[a0+st,ri]];
      for(const [a,r] of p) pts.push([(cx+Math.cos(a)*r).toFixed(1),(cy+Math.sin(a)*r).toFixed(1)]);
    }
    return "M"+pts.map(p=>p.join(" ")).join(" L ")+" Z";
  };
  const gear = (cx, cy, ro, ri, teeth, attrs="", cls="", origin="") => {
    const inner = `<path d="${gearD(cx,cy,ro,ri,teeth)}" ${attrs}/><circle cx="${cx}" cy="${cy}" r="${(ri*.74).toFixed(1)}" ${attrs} opacity=".5"/><circle cx="${cx}" cy="${cy}" r="${(ri*.2).toFixed(1)}" ${attrs}/><g ${attrs} opacity=".38">${Array.from({length:6},(_,i)=>{const a=i*Math.PI/3; return `<line x1="${cx}" y1="${cy}" x2="${(cx+Math.cos(a)*ri*.7).toFixed(1)}" y2="${(cy+Math.sin(a)*ri*.7).toFixed(1)}"/>`}).join("")}</g>`;
    return `<g class="${cls}" ${origin?`style="transform-origin:${origin}"`:""}>${inner}</g>`;
  };
  const roman = ["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"];

  function innerFurnace(){
    const rivets = (n,x1,y1,x2,y2,r=4) => Array.from({length:n},(_,i)=>{const f=i/(n-1); return `<circle cx="${(x1+(x2-x1)*f).toFixed(1)}" cy="${(y1+(y2-y1)*f).toFixed(1)}" r="${r}" fill="var(--a-metal3)" stroke="var(--a-metal1)" stroke-width="1.1" opacity=".9"/>`;}).join("");
    const rays = Array.from({length:40},(_,i)=>{ const a=i*Math.PI/20; const r1=260, r2=i%2?310:340; return `<line x1="${(400+Math.cos(a)*r1).toFixed(1)}" y1="${(410+Math.sin(a)*r1).toFixed(1)}" x2="${(400+Math.cos(a)*r2).toFixed(1)}" y2="${(410+Math.sin(a)*r2).toFixed(1)}" stroke="var(--a-line)" stroke-width="${i%2?1.1:1.8}" opacity="${i%2?.22:.42}" stroke-linecap="round"/>`;}).join("");
    const gaugeTicks = Array.from({length:15},(_,i)=>{ const a=Math.PI*.78 + i*(Math.PI*1.44/14); const r1=i%3===0?26:30; return `<line x1="${(546+Math.cos(a)*r1).toFixed(1)}" y1="${(270+Math.sin(a)*r1).toFixed(1)}" x2="${(546+Math.cos(a)*36).toFixed(1)}" y2="${(270+Math.sin(a)*36).toFixed(1)}" stroke="var(--a-metal1)" stroke-width="${i%3===0?2.4:1.3}" opacity=".85"/>`;}).join("");
    return `
    <defs>
      <radialGradient id="f2-halo" cx="50%" cy="52%" r="50%"><stop offset="0%" style="stop-color:var(--a-glow)" stop-opacity=".45"/><stop offset="48%" style="stop-color:var(--a-glow2)" stop-opacity=".18"/><stop offset="100%" style="stop-color:var(--a-glow2)" stop-opacity="0"/></radialGradient>
      <radialGradient id="f2-fire" cx="50%" cy="62%" r="58%"><stop offset="0%" style="stop-color:var(--a-highlight)"/><stop offset="28%" style="stop-color:var(--a-coal)"/><stop offset="62%" style="stop-color:var(--a-glow)"/><stop offset="100%" style="stop-color:var(--a-glow2)"/></radialGradient>
      <linearGradient id="f2-body" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" style="stop-color:var(--a-ink)"/><stop offset="22%" style="stop-color:var(--a-stone)"/><stop offset="48%" style="stop-color:var(--a-stone2)"/><stop offset="76%" style="stop-color:var(--a-stone)"/><stop offset="100%" style="stop-color:var(--a-ink)"/></linearGradient>
      <linearGradient id="f2-metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" style="stop-color:var(--a-metal1)"/><stop offset="35%" style="stop-color:var(--a-metal2)"/><stop offset="68%" style="stop-color:var(--a-metal3)"/><stop offset="100%" style="stop-color:var(--a-metal1)"/></linearGradient>
      <linearGradient id="f2-copper" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" style="stop-color:var(--a-metal1)"/><stop offset="25%" style="stop-color:var(--a-metal2)"/><stop offset="70%" style="stop-color:var(--a-metal3)"/><stop offset="100%" style="stop-color:var(--a-ink)"/></linearGradient>
      <linearGradient id="f2-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" style="stop-color:var(--a-glow)" stop-opacity=".38"/><stop offset="100%" style="stop-color:var(--a-glow)" stop-opacity="0"/></linearGradient>
      <pattern id="f2-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><line x1="0" y1="0" x2="0" y2="9" stroke="var(--a-line)" stroke-width="1" opacity=".18"/><line x1="0" y1="0" x2="9" y2="0" stroke="var(--a-ink)" stroke-width="1.4" opacity=".25"/></pattern>
      <pattern id="f2-brick" width="64" height="30" patternUnits="userSpaceOnUse"><path d="M0 0 H64 M0 15 H64 M32 0 V15 M0 15 V30 M64 15 V30" fill="none" stroke="var(--a-line)" stroke-width="1" opacity=".18"/></pattern>
      <radialGradient id="f2-glass" cx="42%" cy="32%" r="68%"><stop offset="0%" stop-color="#fff" stop-opacity=".28"/><stop offset="40%" stop-color="#fff" stop-opacity=".06"/><stop offset="100%" stop-color="#000" stop-opacity=".25"/></radialGradient>
    </defs>
    <g opacity=".8"><circle cx="400" cy="408" r="372" fill="url(#f2-halo)" class="a-pulse"/><g class="a-spin-slow" style="transform-origin:400px 408px">${Array.from({length:3},(_,i)=>`<circle cx="400" cy="408" r="${282+i*28}" fill="none" stroke="var(--a-line)" stroke-width="1" opacity="${.24-i*.05}" stroke-dasharray="${i%2?"2 14":"1 9"}" />`).join("")}</g>${rays}<path d="M92 690 V304 Q92 116 400 78 Q708 116 708 304 V690" fill="none" stroke="var(--a-line)" stroke-width="1.5" opacity=".3"/><path d="M112 690 V316 Q112 142 400 104 Q688 142 688 316 V690 Z" fill="url(#f2-brick)" opacity=".3"/></g>
    <ellipse cx="400" cy="688" rx="300" ry="34" fill="#000" opacity=".55"/>
    <ellipse cx="400" cy="688" rx="270" ry="24" fill="url(#f2-floor)" opacity=".9"/>
    <g>
      <path d="M206 636 H594 L618 686 H182 Z" fill="var(--a-stone)" stroke="url(#f2-metal)" stroke-width="3"/>
      <path d="M182 686 H618 V698 H182 Z" fill="var(--a-ink)" stroke="var(--a-metal3)" stroke-width="2"/>
      <path d="M250 636 L242 686 M550 636 L558 686" stroke="var(--a-line)" stroke-width="1.2" opacity=".35"/>
      <g fill="var(--a-line)" opacity=".45">${Array.from({length:13},(_,i)=>`<rect x="${236+i*27}" y="652" width="13" height="16" rx="3" fill="var(--a-ink)" stroke="var(--a-line)" stroke-width="1"/>`).join("")}</g>
    </g>
    <g>
      <path d="M238 636 V344 Q238 214 400 184 Q562 214 562 344 V636 Z" fill="url(#f2-body)" stroke="url(#f2-metal)" stroke-width="4.5"/>
      <path d="M252 356 Q252 236 400 202" fill="none" stroke="var(--a-highlight)" stroke-width="4" opacity=".22" stroke-linecap="round"/>
      <path d="M262 631 V348 Q262 228 400 197 Q538 228 538 348 V631 Z" fill="url(#f2-hatch)" opacity=".7"/>
      <g fill="none" stroke="url(#f2-metal)" stroke-width="5"><path d="M238 322 H562"/><path d="M238 556 H562"/><path d="M244 604 H556"/></g>
      <g>${rivets(14,250,322,550,322,3.8)}${rivets(14,250,556,550,556,3.8)}${rivets(12,256,604,544,604,3.2)}</g>
      <path d="M274 610 V394 Q274 294 400 268 Q526 294 526 394 V610 Z" fill="var(--a-ink)" stroke="url(#f2-metal)" stroke-width="9"/>
      <path d="M288 602 V398 Q288 308 400 284 Q512 308 512 398 V602 Z" fill="url(#f2-fire)"/>
      <g class="a-flicker"><path d="M326 596 C322 532 356 508 368 452 C390 492 414 510 420 548 C432 522 444 494 462 468 C470 520 500 548 486 596 Z" fill="var(--a-coal)" opacity=".72"/><path d="M356 596 C352 548 378 530 394 486 C412 520 432 536 434 568 C446 550 452 528 460 516 C468 552 470 574 454 596 Z" fill="var(--a-highlight)" opacity=".78"/></g>
      <g class="a-flicker2"><path d="M386 598 C384 552 400 524 410 494 C424 526 440 544 438 572 C448 558 452 548 456 538 C462 566 456 590 442 598 Z" fill="#fff" opacity=".55"/></g>
      <g fill="none" stroke="var(--a-ink)" stroke-width="8" opacity=".96"><path d="M348 319 V602 M400 284 V602 M452 319 V602"/><path d="M288 430 H512 M288 522 H512"/></g>
      <g fill="none" stroke="var(--a-metal2)" stroke-width="2" opacity=".65"><path d="M348 319 V602 M400 284 V602 M452 319 V602"/></g>
      <ellipse cx="400" cy="430" rx="108" ry="56" fill="url(#f2-glass)"/>
      <g fill="var(--a-highlight)">${[[322,482,2.2],[356,420,1.6],[468,462,2.4],[430,380,1.4],[490,520,1.8],[312,560,1.5]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" class="${i%2?"a-float":"a-float2"}" opacity=".8"/>`).join("")}</g>
      <g class="a-spin-slow" style="transform-origin:400px 226px">${gear(400,226,38,28,14,"fill:none;stroke:var(--a-metal1);stroke-width:3","","")}</g>
      <circle cx="400" cy="226" r="21" fill="var(--a-ink)" stroke="url(#f2-metal)" stroke-width="3.5"/>
      <path d="M400 212 C392 226 398 234 400 242 C402 234 408 226 400 212 Z" fill="var(--a-coal)" class="a-flicker"/>
    </g>
    <g>
      <path d="M400 184 V118 Q400 84 434 84 H520 Q552 84 552 116 V242" fill="none" stroke="url(#f2-copper)" stroke-width="18" stroke-linecap="round"/>
      <path d="M400 184 V118 Q400 84 434 84 H520 Q552 84 552 116 V242" fill="none" stroke="var(--a-highlight)" stroke-width="3" opacity=".4" stroke-linecap="round" transform="translate(-3 -3)"/>
      <g fill="var(--a-metal3)" stroke="var(--a-metal1)" stroke-width="2"><rect x="386" y="160" width="28" height="14" rx="4"/><rect x="386" y="104" width="28" height="14" rx="4"/><rect x="472" y="74" width="14" height="28" rx="4"/><rect x="550" y="166" width="22" height="14" rx="4"/></g>
      <path d="M562 390 H646 Q670 390 670 414 V574" fill="none" stroke="url(#f2-copper)" stroke-width="14" stroke-linecap="round"/>
      <circle cx="670" cy="492" r="24" fill="var(--a-bg2)" stroke="url(#f2-metal)" stroke-width="5"/>
      <g class="a-spin-slow" style="transform-origin:670px 492px"><path d="M670 470 V514 M648 492 H692 M655 477 L685 507 M685 477 L655 507" stroke="var(--a-metal1)" stroke-width="3.5" stroke-linecap="round"/></g>
      <circle cx="670" cy="492" r="5" fill="var(--a-metal1)"/>
      <path d="M238 430 H168 Q144 430 144 454 V590" fill="none" stroke="url(#f2-copper)" stroke-width="12" stroke-linecap="round"/>
      <g fill="var(--a-metal3)" stroke="var(--a-metal1)" stroke-width="1.5"><rect x="226" y="420" width="14" height="20" rx="3"/><rect x="137" y="462" width="14" height="20" rx="3"/></g>
    </g>
    <g>
      <circle cx="546" cy="270" r="52" fill="var(--a-ink)" stroke="url(#f2-metal)" stroke-width="7"/>
      <circle cx="546" cy="270" r="40" fill="var(--a-bg2)" stroke="var(--a-metal3)" stroke-width="1.5"/>
      ${gaugeTicks}
      <g class="a-needle" style="transform-origin:546px 270px"><line x1="546" y1="270" x2="570" y2="244" stroke="var(--a-coal)" stroke-width="3.6" stroke-linecap="round"/></g>
      <circle cx="546" cy="270" r="6" fill="var(--a-metal1)" stroke="var(--a-ink)" stroke-width="2"/>
      <text x="546" y="306" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" letter-spacing="1.2" fill="var(--a-line)">PRESSURE</text>
    </g>
    <g>
      <circle cx="278" cy="354" r="29" fill="var(--a-ink)" stroke="url(#f2-metal)" stroke-width="5"/>
      <circle cx="278" cy="354" r="21" fill="var(--a-bg2)" stroke="var(--a-metal3)" stroke-width="1"/>
      <line x1="278" y1="354" x2="291" y2="340" stroke="var(--a-coal)" stroke-width="2.6" stroke-linecap="round" class="a-needle2" style="transform-origin:278px 354px"/>
      <circle cx="278" cy="354" r="3.5" fill="var(--a-metal1)"/>
    </g>
    <g fill="var(--a-line)" opacity=".4">
      <path d="M236 154 C222 132 252 122 244 98 C274 108 262 140 280 148" fill="none" stroke="var(--a-line)" stroke-width="2.2" stroke-dasharray="4 6" class="a-steam"/>
      <path d="M250 142 C268 124 250 108 270 88" fill="none" stroke="var(--a-line)" stroke-width="1.5" opacity=".6" class="a-steam2"/>
      <path d="M566 142 C584 120 556 104 574 82" fill="none" stroke="var(--a-line)" stroke-width="2" stroke-dasharray="3 5" class="a-steam"/>
    </g>
    <g transform="translate(146 610)">
      <path d="M0 0 H36 L30 46 H6 Z" fill="var(--a-stone)" stroke="var(--a-metal2)" stroke-width="2.5"/><path d="M4 10 H32 M7 22 H29 M10 34 H26" stroke="var(--a-line)" stroke-width="1.2" opacity=".5"/>
      <path d="M18 0 V-56" stroke="var(--a-metal2)" stroke-width="5"/><path d="M4 -56 H32" stroke="var(--a-metal1)" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g transform="translate(578 634)">
      <path d="M0 0 Q20 -14 44 0 L38 26 Q20 34 4 26 Z" fill="var(--a-stone)" stroke="var(--a-metal2)" stroke-width="2"/>
      <g fill="var(--a-ink)" stroke="var(--a-metal3)" stroke-width="1.5"><circle cx="12" cy="4" r="8"/><circle cx="29" cy="2" r="7"/><circle cx="22" cy="12" r="6"/></g>
    </g>
    <g fill="var(--a-glow)" filter="none">${Array.from({length:10},(_,i)=>`<circle cx="${300+(i*53)%200}" cy="${250+((i*61)%300)}" r="${1+(i%3)}" opacity=".45" class="${i%2?"a-float":"a-float2"}"/>`).join("")}</g>`;
  }

  function innerClock(){
    const ticks = Array.from({length:60},(_,i)=>{ const a=(i/60)*Math.PI*2-Math.PI/2; const major=i%5===0; const r1=major?150:160; return `<line x1="${(400+Math.cos(a)*r1).toFixed(1)}" y1="${(350+Math.sin(a)*r1).toFixed(1)}" x2="${(400+Math.cos(a)*172).toFixed(1)}" y2="${(350+Math.sin(a)*172).toFixed(1)}" stroke="var(--a-cream)" stroke-width="${major?3:1.1}" stroke-linecap="round" opacity="${major?.95:.6}"/>`; }).join("");
    const numerals = Array.from({length:12},(_,i)=>{ const a=(i/12)*Math.PI*2-Math.PI/2; const x=400+Math.cos(a)*132, y=350+Math.sin(a)*132; return `<text x="${x.toFixed(1)}" y="${(y+7).toFixed(1)}" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="600" font-size="${i%3===0?23:17}" fill="var(--a-cream)" opacity="${i%3===0?.95:.8}">${roman[(i+11)%12]}</text>`; }).join("");
    const rays = Array.from({length:48},(_,i)=>{ const a=i*Math.PI/24; const r1=282, r2=i%2?326:356; return `<line x1="${(400+Math.cos(a)*r1).toFixed(1)}" y1="${(350+Math.sin(a)*r1).toFixed(1)}" x2="${(400+Math.cos(a)*r2).toFixed(1)}" y2="${(350+Math.sin(a)*r2).toFixed(1)}" stroke="var(--a-line)" stroke-width="${i%2?1:1.8}" stroke-linecap="round" opacity="${i%2?.18:.38}"/>`; }).join("");
    const jewels = [[226,470],[590,458],[564,182],[274,194],[330,598],[470,598]];
    return `
    <defs>
      <radialGradient id="c2-halo" cx="50%" cy="47%" r="50%"><stop offset="0%" style="stop-color:var(--a-glow)" stop-opacity=".42"/><stop offset="50%" style="stop-color:var(--a-glow2)" stop-opacity=".16"/><stop offset="100%" style="stop-color:var(--a-glow2)" stop-opacity="0"/></radialGradient>
      <radialGradient id="c2-face" cx="50%" cy="42%" r="62%"><stop offset="0%" style="stop-color:var(--a-bg3)"/><stop offset="68%" style="stop-color:var(--a-bg2)"/><stop offset="100%" style="stop-color:var(--a-ink)"/></radialGradient>
      <linearGradient id="c2-metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" style="stop-color:var(--a-metal1)"/><stop offset="30%" style="stop-color:var(--a-metal2)"/><stop offset="62%" style="stop-color:var(--a-metal3)"/><stop offset="85%" style="stop-color:var(--a-metal2)"/><stop offset="100%" style="stop-color:var(--a-metal1)"/></linearGradient>
      <linearGradient id="c2-metalV" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" style="stop-color:var(--a-highlight)"/><stop offset="30%" style="stop-color:var(--a-metal2)"/><stop offset="75%" style="stop-color:var(--a-metal3)"/><stop offset="100%" style="stop-color:var(--a-ink)"/></linearGradient>
      <linearGradient id="c2-wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" style="stop-color:var(--a-wood)"/><stop offset="50%" style="stop-color:var(--a-stone2)"/><stop offset="100%" style="stop-color:var(--a-ink)"/></linearGradient>
      <linearGradient id="c2-hand" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" style="stop-color:var(--a-highlight)"/><stop offset="55%" style="stop-color:var(--a-metal2)"/><stop offset="100%" style="stop-color:var(--a-metal3)"/></linearGradient>
      <radialGradient id="c2-glass" cx="40%" cy="34%" r="68%"><stop offset="0%" stop-color="#fff" stop-opacity=".24"/><stop offset="45%" stop-color="#fff" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".3"/></radialGradient>
      <pattern id="c2-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-34)"><line x1="0" y1="0" x2="0" y2="10" stroke="var(--a-line)" stroke-width="1" opacity=".15"/></pattern>
    </defs>
    <g opacity=".85"><circle cx="400" cy="350" r="390" fill="url(#c2-halo)" class="a-pulse"/>${rays}</g>
    <ellipse cx="400" cy="714" rx="250" ry="22" fill="#000" opacity=".55"/>
    <g>
      <path d="M190 688 H610 L636 716 H164 Z" fill="var(--a-stone)" stroke="url(#c2-metal)" stroke-width="3"/>
      <path d="M244 678 Q400 704 556 678" fill="none" stroke="url(#c2-metal)" stroke-width="10" stroke-linecap="round"/>
      <circle cx="400" cy="92" r="26" fill="var(--a-bg2)" stroke="url(#c2-metal)" stroke-width="4"/>
      <path d="M400 52 L412 80 L442 92 L412 104 L400 132 L388 104 L358 92 L388 80 Z" fill="url(#c2-metal)" stroke="var(--a-highlight)" stroke-width="1.5"/>
      <path d="M320 100 C270 116 236 152 220 196 M480 100 C530 116 564 152 580 196" fill="none" stroke="url(#c2-metal)" stroke-width="4" stroke-linecap="round"/>
      <path d="M292 110 C248 132 206 118 180 88 M262 128 C220 158 174 148 148 128 M508 110 C552 132 594 118 620 88 M538 128 C580 158 626 148 652 128" fill="none" stroke="var(--a-line)" stroke-width="2" opacity=".55"/>
      <path d="M150 214 C120 172 112 130 132 98 M650 214 C680 172 688 130 668 98" fill="none" stroke="var(--a-line)" stroke-width="2" opacity=".45" stroke-dasharray="2 8"/>
    </g>
    <g>
      <circle cx="400" cy="350" r="282" fill="none" stroke="url(#c2-metal)" stroke-width="9" opacity=".9"/>
      <circle cx="400" cy="350" r="264" fill="url(#c2-wood)" opacity=".88"/>
      <circle cx="400" cy="350" r="264" fill="url(#c2-hatch)"/>
      <circle cx="400" cy="350" r="250" fill="none" stroke="var(--a-line)" stroke-width="1.4" opacity=".45"/>
      <g class="a-spin-slow" style="transform-origin:400px 350px">${gear(400,350,294,270,52,"fill:none;stroke:var(--a-line);stroke-width:2.2","","")}</g>
      <g fill="none" stroke="var(--a-line)" stroke-width="1.2" opacity=".35"><circle cx="400" cy="350" r="224"/>${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6; return `<line x1="${(400+Math.cos(a)*196).toFixed(1)}" y1="${(350+Math.sin(a)*196).toFixed(1)}" x2="${(400+Math.cos(a)*220).toFixed(1)}" y2="${(350+Math.sin(a)*220).toFixed(1)}"/>`}).join("")}</g>
      <g class="a-spin" style="transform-origin:226px 470px">${gear(226,470,92,72,20,"fill:none;stroke:var(--a-metal2);stroke-width:4.5","","")}<circle cx="226" cy="470" r="22" fill="var(--a-bg2)" stroke="var(--a-metal1)" stroke-width="3"/></g>
      <g class="a-spin-rev" style="transform-origin:590px 458px">${gear(590,458,106,84,24,"fill:none;stroke:var(--a-metal2);stroke-width:4.5","","")}<circle cx="590" cy="458" r="26" fill="var(--a-bg2)" stroke="var(--a-metal1)" stroke-width="3"/></g>
      <g class="a-spin" style="transform-origin:564px 182px">${gear(564,182,66,51,14,"fill:none;stroke:var(--a-metal3);stroke-width:3.5","","")}<circle cx="564" cy="182" r="16" fill="var(--a-bg2)" stroke="var(--a-metal1)" stroke-width="2.5"/></g>
      <g class="a-spin-rev" style="transform-origin:274px 194px">${gear(274,194,54,42,12,"fill:none;stroke:var(--a-metal3);stroke-width:3","","")}</g>
      <g>${jewels.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="8" fill="var(--a-ruby)" stroke="var(--a-metal1)" stroke-width="2" class="${i%2?"a-pulse":"a-pulse2"}"/><circle cx="${x-2}" cy="${y-2}" r="2" fill="#fff" opacity=".8"/>`).join("")}</g>
    </g>
    <g>
      <path d="M400 588 V676" fill="none" stroke="url(#c2-metal)" stroke-width="7" stroke-linecap="round" class="a-pend" style="transform-origin:400px 588px"/>
      <g class="a-pend" style="transform-origin:400px 588px"><circle cx="400" cy="676" r="34" fill="var(--a-bg2)" stroke="url(#c2-metal)" stroke-width="6"/><circle cx="400" cy="676" r="23" fill="none" stroke="var(--a-line)" stroke-width="1.5" opacity=".65"/><circle cx="400" cy="676" r="8" fill="url(#c2-metal)"/><path d="M400 588 V644" fill="none" stroke="url(#c2-metal)" stroke-width="7" stroke-linecap="round"/></g>
    </g>
    <g>
      <circle cx="400" cy="350" r="214" fill="var(--a-ink)" stroke="url(#c2-metal)" stroke-width="12"/>
      <circle cx="400" cy="350" r="204" fill="none" stroke="var(--a-highlight)" stroke-width="1.5" opacity=".55"/>
      <circle cx="400" cy="350" r="190" fill="url(#c2-face)" stroke="var(--a-metal3)" stroke-width="2.5"/>
      <circle cx="400" cy="350" r="190" fill="url(#c2-glass)"/>
      <circle cx="400" cy="350" r="178" fill="none" stroke="var(--a-line)" stroke-width="1.2" opacity=".5"/>
      ${ticks}
      ${numerals}
      <text x="400" y="270" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" letter-spacing="3.5" fill="var(--a-line)" opacity=".8">TEMPUS FUGIT</text>
      <circle cx="400" cy="490" r="34" fill="var(--a-bg2)" stroke="var(--a-metal3)" stroke-width="2"/>
      <g>${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6; return `<line x1="${(400+Math.cos(a)*24).toFixed(1)}" y1="${(490+Math.sin(a)*24).toFixed(1)}" x2="${(400+Math.cos(a)*29).toFixed(1)}" y2="${(490+Math.sin(a)*29).toFixed(1)}" stroke="var(--a-line)" stroke-width="${i%3===0?1.8:1}" opacity=".8"/>`}).join("")}</g>
      <g class="a-spin-fast" style="transform-origin:400px 490px"><line x1="400" y1="490" x2="400" y2="464" stroke="var(--a-coal)" stroke-width="2.4" stroke-linecap="round"/><circle cx="400" cy="490" r="3.5" fill="var(--a-metal1)"/></g>
      <g class="a-hand-min" style="transform-origin:400px 350px">
        <path d="M400 350 L410 310 L407 232 L400 194 L393 232 L390 310 Z" fill="url(#c2-hand)" stroke="var(--a-highlight)" stroke-width="1"/>
        <path d="M400 196 L400 350" stroke="var(--a-ink)" stroke-width="1.5" opacity=".4"/>
      </g>
      <g class="a-hand-hour" style="transform-origin:400px 350px">
        <path d="M400 350 L410 328 L413 270 L400 234 L387 270 L390 328 Z" fill="url(#c2-hand)" stroke="var(--a-highlight)" stroke-width="1"/>
      </g>
      <circle cx="400" cy="350" r="20" fill="url(#c2-metal)" stroke="var(--a-highlight)" stroke-width="2"/>
      <circle cx="400" cy="350" r="10" fill="var(--a-ruby)" stroke="var(--a-ink)" stroke-width="2"/>
      <circle cx="396" cy="346" r="3" fill="#fff" opacity=".75"/>
    </g>
    <g fill="none" stroke="var(--a-line)" opacity=".35" stroke-width="1.3">
      <path d="M94 646 C78 590 104 550 76 514 M88 648 C116 612 146 622 166 658 M706 646 C722 590 696 550 724 514 M712 648 C684 612 654 622 634 658"/>
    </g>
    <g fill="var(--a-coal)">${Array.from({length:9},(_,i)=>`<circle cx="${160+(i*71)%480}" cy="${132+(i*47)%210}" r="${1+(i%3)*.8}" opacity=".55" class="${i%2?"a-float":"a-float2"}"/>`).join("")}</g>`;
  }

  function innerWorkbench(){
    const woodgrain = Array.from({length:14},(_,i)=>`<path d="M${100+(i*47)%640} ${528+(i*11)%50} C${220+(i*37)%280} ${522+(i*17)%48} ${430+(i*23)%180} ${540+(i*7)%38} ${690-(i*19)%140} ${526+(i*13)%52}" fill="none" stroke="var(--a-line)" stroke-width="1" opacity="${.12+(i%3)*.05}"/>`).join("");
    return `
    <defs>
      <radialGradient id="w2-halo" cx="50%" cy="48%" r="50%"><stop offset="0%" style="stop-color:var(--a-glow)" stop-opacity=".36"/><stop offset="56%" style="stop-color:var(--a-glow2)" stop-opacity=".12"/><stop offset="100%" style="stop-color:var(--a-glow2)" stop-opacity="0"/></radialGradient>
      <linearGradient id="w2-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" style="stop-color:var(--a-wood)"/><stop offset="55%" style="stop-color:var(--a-wood2)"/><stop offset="100%" style="stop-color:var(--a-ink)"/></linearGradient>
      <linearGradient id="w2-woodTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" style="stop-color:var(--a-wood)"/><stop offset="35%" style="stop-color:#c08a52"/><stop offset="64%" style="stop-color:var(--a-wood)"/><stop offset="100%" style="stop-color:var(--a-stone2)"/></linearGradient>
      <linearGradient id="w2-metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" style="stop-color:var(--a-highlight)"/><stop offset="32%" style="stop-color:var(--a-metal2)"/><stop offset="68%" style="stop-color:var(--a-metal3)"/><stop offset="100%" style="stop-color:var(--a-metal1)"/></linearGradient>
      <linearGradient id="w2-steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" style="stop-color:#f4f0e5"/><stop offset="42%" style="stop-color:#a2aca5"/><stop offset="72%" style="stop-color:#4f5d57"/><stop offset="100%" stop-color="#202925"/></linearGradient>
      <linearGradient id="w2-paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" style="stop-color:var(--a-paper)"/><stop offset="100%" stop-color:#c5ad86"/></linearGradient>
      <linearGradient id="w2-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" style="stop-color:var(--a-glow)" stop-opacity=".38"/><stop offset="100%" style="stop-color:var(--a-glow)" stop-opacity="0"/></linearGradient>
      <radialGradient id="w2-bulb" cx="50%" cy="50%" r="50%"><stop offset="0%" style="stop-color:var(--a-highlight)"/><stop offset="42%" style="stop-color:var(--a-coal)" stop-opacity=".85"/><stop offset="100%" style="stop-color:var(--a-glow)" stop-opacity="0"/></radialGradient>
      <pattern id="w2-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><line x1="0" y1="0" x2="0" y2="8" stroke="var(--a-line)" stroke-width=".9" opacity=".16"/></pattern>
      <pattern id="w2-peg" width="21" height="33" patternUnits="userSpaceOnUse"><circle cx="10" cy="12" r="1.4" fill="var(--a-ink)" opacity=".5"/></pattern>
    </defs>
    <circle cx="400" cy="370" r="380" fill="url(#w2-halo)" class="a-pulse" opacity=".7"/>
    <g opacity=".5" fill="none" stroke="var(--a-line)" stroke-width="1.2"><path d="M24 690 H776" opacity=".35"/><path d="M64 660 H736" stroke-dasharray="2 12" opacity=".25"/></g>
    <g>
      <rect x="88" y="94" width="624" height="382" rx="18" fill="var(--a-bg2)" stroke="url(#w2-metal)" stroke-width="5"/>
      <rect x="104" y="110" width="592" height="350" rx="12" fill="var(--a-stone)" stroke="var(--a-metal3)" stroke-width="2"/>
      <rect x="112" y="118" width="576" height="334" rx="8" fill="var(--a-bg2)" opacity=".7"/>
      <rect x="112" y="118" width="576" height="334" rx="8" fill="url(#w2-peg)" opacity=".65"/>
      <rect x="100" y="94" width="624" height="382" rx="18" fill="url(#w2-hatch)" opacity=".5"/>
      <g fill="var(--a-metal2)" opacity=".8">${[[108,102],[692,102],[108,468],[692,468]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" stroke="var(--a-metal1)" stroke-width="1.2"/>`).join("")}</g>
      <g>
        <g transform="translate(196 156) rotate(12)">
          <rect x="-8" y="0" width="18" height="196" rx="8" fill="url(#w2-woodTop)" stroke="var(--a-metal2)" stroke-width="2"/>
          <path d="M-46 18 Q0 -6 46 18 L42 46 H22 V24 H-22 V46 H-42 Z" fill="url(#w2-steel)" stroke="#fff3d8" stroke-width="2"/>
          <path d="M-42 28 H42" stroke="var(--a-ink)" stroke-width="1.5" opacity=".4"/>
        </g>
        <g transform="translate(300 150) rotate(-13)">
          <path d="M0 0 H190 L204 30 L188 54 L0 54 Z" fill="url(#w2-steel)" stroke="#fff3d8" stroke-width="2"/>
          <path d="M6 54 H194 L188 64 L182 54 L176 64 L170 54 L164 64 L158 54 L152 64 L146 54 L140 64 L134 54 L128 64 L122 54 L116 64 L110 54 L104 64 L98 54 L92 64 L86 54 L80 64 L74 54 L68 64 L62 54 L56 64 L50 54 L44 64 L38 54 L32 64 L26 54 L20 64 L14 54 L8 64 Z" fill="url(#w2-steel)" stroke="var(--a-ink)" stroke-width="1"/>
          <path d="M-40 -8 H22 V64 H-40 Z" fill="url(#w2-wood)" stroke="var(--a-metal2)" stroke-width="3"/>
          <path d="M-20 8 H8 V48 H-20 Z" fill="var(--a-bg)" stroke="var(--a-line)" stroke-width="1.5"/>
          <circle cx="-6" cy="0" r="4" fill="var(--a-metal1)"/>
        </g>
        <g transform="translate(502 158)">
          <path d="M0 0 H76 V54 H0 Z" fill="url(#w2-paper)" stroke="var(--a-metal2)" stroke-width="2" transform="rotate(3)"/>
          <path d="M10 14 H64 M10 26 H52 M10 38 H60" stroke="var(--a-ink)" stroke-width="2" opacity=".5" transform="rotate(3)"/>
          <circle cx="38" cy="-6" r="5" fill="var(--a-ruby)" stroke="var(--a-metal1)" stroke-width="1.5"/>
        </g>
        <g transform="translate(528 228) rotate(10)" fill="none" stroke="url(#w2-steel)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
          <path d="M0 0 C-24 0 -28 28 0 32 H122 C156 32 156 -6 124 -6 C94 -6 92 26 122 30"/>
          <path d="M-24 -14 H10 M-24 -14 V6"/>
        </g>
        <g transform="translate(616 250) rotate(-8)">
          <rect x="0" y="0" width="18" height="128" rx="7" fill="url(#w2-woodTop)" stroke="var(--a-metal2)" stroke-width="1.8"/>
          <path d="M4 128 H14 L17 150 L1 150 Z" fill="url(#w2-steel)" stroke="#fff3d8" stroke-width="1.5"/>
          <rect x="0" y="38" width="18" height="8" fill="var(--a-metal2)"/>
        </g>
        <g transform="translate(654 184)">
          <rect x="0" y="0" width="11" height="90" rx="4" fill="url(#w2-metal)" stroke="var(--a-highlight)" stroke-width="1.2"/>
          <rect x="15" y="0" width="11" height="102" rx="4" fill="url(#w2-steel)" stroke="var(--a-highlight)" stroke-width="1.2"/>
          <rect x="30" y="0" width="11" height="80" rx="4" fill="url(#w2-metal)" stroke="var(--a-highlight)" stroke-width="1.2"/>
          <rect x="-4" y="120" width="48" height="20" rx="5" fill="var(--a-wood)" stroke="var(--a-metal2)" stroke-width="2"/>
        </g>
        <g transform="translate(414 258) rotate(78)">
          <rect x="-6" y="0" width="12" height="150" rx="3" fill="url(#w2-metal)" stroke="var(--a-highlight)" stroke-width="1"/>
          <path d="M-12 24 H12" stroke="var(--a-ink)" stroke-width="2"/>
        </g>
        <g transform="translate(256 352)">
          <path d="M0 0 H180" stroke="var(--a-metal2)" stroke-width="6" stroke-linecap="round"/>
          <g fill="var(--a-metal2)" stroke="var(--a-metal1)" stroke-width="1">${Array.from({length:12},(_,i)=>`<rect x="${i*15}" y="-14" width="7" height="28" rx="2"/>`).join("")}</g>
          <circle cx="88" cy="0" r="24" fill="none" stroke="var(--a-metal2)" stroke-width="4"/><circle cx="88" cy="0" r="19" fill="none" stroke="var(--a-line)" stroke-width="1.5" opacity=".7"/>
        </g>
        <g transform="translate(356 318)" fill="none" stroke="var(--a-line)" stroke-width="2.2" opacity=".7">
          <path d="M0 0 C36 -22 72 22 36 42 C0 62 36 106 72 86" stroke-dasharray="2 6"/>
        </g>
        <g fill="var(--a-metal1)" opacity=".7">${[[154,168],[400,150],[524,200],[612,174],[440,360]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5"/>`).join("")}</g>
      </g>
    </g>
    <g>
      <ellipse cx="400" cy="704" rx="340" ry="26" fill="#000" opacity=".55"/>
      <g>
        <polygon points="86,520 714,520 770,590 30,590" fill="url(#w2-woodTop)" stroke="var(--a-metal2)" stroke-width="4"/>
        <polygon points="30,590 770,590 750,624 50,624" fill="var(--a-wood2)" stroke="var(--a-metal3)" stroke-width="2"/>
        <path d="M86 520 H714" stroke="var(--a-highlight)" stroke-width="2" opacity=".3"/>
        ${woodgrain}
        <rect x="96" y="624" width="608" height="62" fill="var(--a-stone)" stroke="var(--a-metal3)" stroke-width="2.5"/>
        <g fill="var(--a-wood)" stroke="var(--a-metal2)" stroke-width="2">
          <rect x="122" y="632" width="170" height="46" rx="4"/><rect x="312" y="632" width="176" height="46" rx="4"/><rect x="508" y="632" width="170" height="46" rx="4"/>
        </g>
        <g fill="none" stroke="var(--a-line)" stroke-width="2" opacity=".55"><rect x="132" y="640" width="150" height="30" rx="2"/><rect x="322" y="640" width="156" height="30" rx="2"/><rect x="518" y="640" width="150" height="30" rx="2"/></g>
        <g fill="var(--a-metal2)" stroke="var(--a-highlight)" stroke-width="1"><circle cx="207" cy="655" r="6"/><circle cx="400" cy="655" r="6"/><circle cx="593" cy="655" r="6"/></g>
        <g fill="var(--a-bg2)" stroke="var(--a-line)" stroke-width="1"><rect x="172" y="648" width="70" height="14" rx="2"/><rect x="365" y="648" width="70" height="14" rx="2"/><rect x="558" y="648" width="70" height="14" rx="2"/></g>
      </g>
      <g>
        <rect x="74" y="624" width="46" height="86" fill="var(--a-wood2)" stroke="var(--a-metal3)" stroke-width="2"/><rect x="680" y="624" width="46" height="86" fill="var(--a-wood2)" stroke="var(--a-metal3)" stroke-width="2"/>
        <path d="M84 680 H124 M690 680 H730" stroke="var(--a-line)" stroke-width="1.4" opacity=".35"/>
        <path d="M104 624 V710 M704 624 V710" stroke="var(--a-line)" stroke-width="1" opacity=".3"/>
      </g>
      <g>
        <path d="M188 492 H296 L312 542 H176 Z" fill="url(#w2-paper)" stroke="var(--a-metal2)" stroke-width="3"/>
        <path d="M198 508 H282 M194 520 H270 M204 532 H290" stroke="var(--a-ink)" stroke-width="2" opacity=".45"/>
        <path d="M246 498 C232 508 232 526 246 534 C260 526 260 508 246 498 Z" fill="none" stroke="var(--a-ruby)" stroke-width="2.2"/>
        <g transform="translate(246 516)"><rect x="-24" y="-3" width="48" height="6" rx="3" fill="var(--a-metal2)"/><circle cx="0" cy="0" r="9" fill="none" stroke="var(--a-metal2)" stroke-width="2"/></g>
        <path d="M300 500 L350 534 L346 542 L292 510 Z" fill="url(#w2-steel)" stroke="var(--a-highlight)" stroke-width="1.5"/>
      </g>
      <g>
        <ellipse cx="480" cy="540" rx="120" ry="15" fill="#000" opacity=".4"/>
        <rect x="400" y="516" width="162" height="18" rx="5" fill="var(--a-wood2)" stroke="var(--a-metal2)" stroke-width="2.5"/>
        <g class="a-spin-slow" style="transform-origin:444px 474px">${gear(444,474,48,35,12,"fill:var(--a-bg2);stroke:url(#w2-metal);stroke-width:4","","")}</g>
        <g class="a-spin-rev" style="transform-origin:512px 462px">${gear(512,462,35,25,9,"fill:var(--a-bg2);stroke:url(#w2-metal);stroke-width:3.5","","")}</g>
        <circle cx="444" cy="474" r="11" fill="var(--a-metal1)" stroke="var(--a-ink)" stroke-width="2"/>
        <circle cx="512" cy="462" r="8" fill="var(--a-ruby)" stroke="var(--a-metal1)" stroke-width="2"/>
        <path d="M548 520 V488 L574 462" fill="none" stroke="url(#w2-metal)" stroke-width="5" stroke-linecap="round"/>
        <circle cx="574" cy="462" r="9" fill="none" stroke="var(--a-metal1)" stroke-width="2.5"/>
      </g>
      <g>
        <ellipse cx="662" cy="532" rx="72" ry="12" fill="#000" opacity=".45"/>
        <ellipse cx="662" cy="526" rx="46" ry="13" fill="var(--a-stone)" stroke="url(#w2-metal)" stroke-width="3"/>
        <path d="M650 516 L606 384 L546 344" fill="none" stroke="url(#w2-metal)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M606 384 L642 352" fill="none" stroke="url(#w2-metal)" stroke-width="9" stroke-linecap="round"/>
        <circle cx="606" cy="384" r="13" fill="var(--a-bg2)" stroke="var(--a-metal1)" stroke-width="3.5"/><circle cx="642" cy="352" r="9" fill="var(--a-bg2)" stroke="var(--a-metal1)" stroke-width="3"/>
        <g transform="translate(548 338) rotate(-34)">
          <path d="M-88 -28 L60 -68 Q90 -72 102 -38 L122 28 Q42 72 -72 64 Z" fill="var(--a-stone)" stroke="url(#w2-metal)" stroke-width="5" stroke-linejoin="round"/>
          <path d="M-88 -28 L60 -68 L54 -42 L-76 2 Z" fill="url(#w2-metal)" opacity=".5"/>
          <path d="M-72 64 Q42 72 122 28" fill="none" stroke="var(--a-highlight)" stroke-width="2.5" opacity=".4"/>
          <ellipse cx="12" cy="10" rx="32" ry="44" fill="url(#w2-bulb)" class="a-flicker"/>
          <circle cx="12" cy="10" r="18" fill="var(--a-highlight)" opacity=".82" class="a-pulse"/>
        </g>
        <circle cx="552" cy="330" r="118" fill="url(#w2-halo)" opacity=".6" class="a-pulse"/>
        <path d="M500 360 L410 590 L740 590 L600 360 Z" fill="url(#w2-beam)" opacity=".5"/>
      </g>
      <g transform="translate(350 528)">
        <path d="M-20 0 H18 V42 C18 56 -20 56 -20 42 Z" fill="var(--a-stone)" stroke="url(#w2-metal)" stroke-width="3"/>
        <path d="M18 -2 C38 -2 38 28 18 28" fill="none" stroke="url(#w2-metal)" stroke-width="4"/>
        <ellipse cx="0" cy="4" rx="18" ry="6" fill="var(--a-ink)" stroke="var(--a-metal2)" stroke-width="2"/>
        <g fill="none" stroke="var(--a-line)" stroke-width="2" opacity=".4"><path d="M-6 -12 C-18 -24 2 -30 -6 -44" class="a-steam"/><path d="M8 -10 C18 -24 2 -30 14 -48" class="a-steam2"/></g>
      </g>
      <g transform="translate(286 520)">
        <path d="M0 0 H68 L62 36 H6 Z" fill="var(--a-wood)" stroke="var(--a-metal2)" stroke-width="2.5"/>
        <path d="M10 12 H58 M13 23 H55" stroke="var(--a-line)" stroke-width="1.3" opacity=".6"/>
        <path d="M14 -8 L4 -38 M26 -8 L20 -42 M38 -8 L42 -38 M52 -8 L62 -36" stroke="url(#w2-metal)" stroke-width="4" stroke-linecap="round"/>
        <g fill="var(--a-coal)">${[4,20,42,62].map((x,i)=>`<circle cx="${x}" cy="${-42-(i%2)*4}" r="3.4" fill="var(--a-metal1)" stroke="var(--a-metal3)" stroke-width="1"/>`).join("")}</g>
      </g>
      <g transform="translate(178 548)">
        <path d="M0 0 L-22 -92 M0 0 L10 10" stroke="url(#w2-woodTop)" stroke-width="8" stroke-linecap="round"/>
        <path d="M-22 -92 L-44 -96 L-44 -84 Z" fill="var(--a-metal1)" stroke="var(--a-ink)" stroke-width="1.5"/>
        <path d="M0 0 L-22 -92" stroke="var(--a-line)" stroke-width="1.4" opacity=".4" transform="translate(2 0)"/>
        <path d="M24 2 C52 -2 70 14 52 26 C38 34 18 28 24 2 Z" fill="var(--a-woodTop)" stroke="var(--a-line)" stroke-width="1.2" opacity=".8"/>
      </g>
      <g fill="var(--a-glow)">${Array.from({length:12},(_,i)=>`<circle cx="${250+(i*53)%380}" cy="${300+(i*37)%200}" r="${1+(i%3)*.8}" opacity=".48" class="${i%2?"a-float":"a-float2"}"/>`).join("")}</g>
    </g>`;
  }

  function innerLibrary(){
    const palette = ["var(--a-metal2)","var(--a-cool)","var(--a-ruby)","var(--a-metal3)","var(--a-glow2)","var(--a-wood)","var(--a-metal1)"];
    const shelfBottoms = [368, 438, 508, 578, 648];
    let books = "";
    for (let r=0; r<shelfBottoms.length; r++){
      const bottom = shelfBottoms[r];
      let x = 162 + (r%2)*4;
      let i = r*47 + 3;
      while (x < 624) {
        const w = 8 + ((i*13 + r*7) % 12);
        if (x + w > 634) break;
        const h = 32 + ((i*17 + r*11) % 38);
        const lean = ((i*7 + r*3) % 19 === 0) ? 7 : 0;
        const color = palette[(i + r*2) % palette.length];
        const y = bottom - h;
        books += `<g${lean?` transform="rotate(${lean} ${x} ${bottom})"`:""}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.6" fill="${color}" opacity=".88"/><rect x="${x+1.5}" y="${y+3}" width="${Math.max(3,w-5)}" height="${h-6}" fill="none" stroke="var(--a-highlight)" stroke-width=".8" opacity=".28"/><path d="M${x+1} ${y+9} H${x+w-1} M${x+1} ${y+h-12} H${x+w-1}" stroke="var(--a-ink)" stroke-width="1.3" opacity=".48"/><rect x="${x+w-2.2}" y="${y+2}" width="1.3" height="${h-4}" fill="var(--a-highlight)" opacity=".25"/>${i%4===0?`<rect x="${x+w/2-2}" y="${y+h*.36}" width="4" height="6" rx="1" fill="var(--a-metal1)" opacity=".7"/>`:""}</g>`;
        x += w + 1;
        i++;
      }
    }
    const fanRibs = Array.from({length:7},(_,i)=>{ const x2 = 170 + i*(460/6); return `<line x1="400" y1="288" x2="${x2}" y2="130" stroke="var(--a-metal2)" stroke-width="4" opacity=".85"/>`; }).join("");
    const fanPanes = Array.from({length:6},(_,i)=>{ const x1 = 170 + i*(460/6), x2 = 170 + (i+1)*(460/6); const yTop = 130 + 32*Math.sin((i+0.5)/6*Math.PI); const col = [ "var(--a-cool)","var(--a-glow2)","var(--a-ruby)","var(--a-metal2)","var(--a-glow)","var(--a-cool)" ][i]; return `<path d="M400 288 L${x1} 132 Q${((x1+x2)/2).toFixed(1)} ${yTop-18} ${x2} 132 Z" fill="${col}" opacity=".42"/>`; }).join("");
    return `
    <defs>
      <radialGradient id="l2-halo" cx="50%" cy="46%" r="50%"><stop offset="0%" style="stop-color:var(--a-glow)" stop-opacity=".36"/><stop offset="55%" style="stop-color:var(--a-glow2)" stop-opacity=".12"/><stop offset="100%" style="stop-color:var(--a-glow2)" stop-opacity="0"/></radialGradient>
      <linearGradient id="l2-metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" style="stop-color:var(--a-metal1)"/><stop offset="32%" style="stop-color:var(--a-metal2)"/><stop offset="68%" style="stop-color:var(--a-metal3)"/><stop offset="100%" style="stop-color:var(--a-metal1)"/></linearGradient>
      <linearGradient id="l2-wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" style="stop-color:var(--a-wood)"/><stop offset="55%" style="stop-color:var(--a-wood2)"/><stop offset="100%" style="stop-color:var(--a-ink)"/></linearGradient>
      <linearGradient id="l2-woodV" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" style="stop-color:var(--a-metal2)"/><stop offset="18%" style="stop-color:var(--a-wood)"/><stop offset="100%" style="stop-color:var(--a-ink)"/></linearGradient>
      <linearGradient id="l2-paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" style="stop-color:var(--a-paper)"/><stop offset="100%" stop-color="#c5ac84"/></linearGradient>
      <radialGradient id="l2-glow" cx="50%" cy="50%" r="50%"><stop offset="0%" style="stop-color:var(--a-highlight)" stop-opacity=".9"/><stop offset="48%" style="stop-color:var(--a-glow)" stop-opacity=".45"/><stop offset="100%" style="stop-color:var(--a-glow)" stop-opacity="0"/></radialGradient>
      <linearGradient id="l2-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" style="stop-color:var(--a-glow)" stop-opacity=".14"/><stop offset="100%" style="stop-color:var(--a-glow)" stop-opacity="0"/></linearGradient>
      <clipPath id="l2-archClip"><path d="M136 688 V330 Q136 150 400 96 Q664 150 664 330 V688 Z"/></clipPath>
      <pattern id="l2-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)"><line x1="0" y1="0" x2="0" y2="10" stroke="var(--a-line)" stroke-width="1" opacity=".14"/></pattern>
      <radialGradient id="l2-vignette" cx="50%" cy="46%" r="54%"><stop offset="0%" stop-color="#000" stop-opacity="0"/><stop offset="76%" stop-color="#000" stop-opacity=".12"/><stop offset="100%" stop-color="#000" stop-opacity=".58"/></radialGradient>
    </defs>
    <g opacity=".9"><circle cx="400" cy="344" r="400" fill="url(#l2-halo)" class="a-pulse"/><path d="M80 694 V326 Q80 110 400 56 Q720 110 720 326 V694" fill="none" stroke="var(--a-line)" stroke-width="1.4" opacity=".3"/></g>
    <g opacity=".45" fill="var(--a-glow)">${Array.from({length:11},(_,i)=>`<circle cx="${190+(i*59)%430}" cy="${200+(i*43)%330}" r="${1+(i%3)*.8}" class="${i%2?"a-float":"a-float2"}"/>`).join("")}</g>
    <ellipse cx="400" cy="704" rx="292" ry="25" fill="#000" opacity=".55"/>
    <g>
      <path d="M84 690 V330 Q84 116 400 62 Q716 116 716 330 V690 Z" fill="url(#l2-wood)" stroke="url(#l2-metal)" stroke-width="7"/>
      <path d="M108 690 V334 Q108 140 400 88 Q692 140 692 334 V690 Z" fill="none" stroke="var(--a-highlight)" stroke-width="1.6" opacity=".45"/>
      <path d="M136 688 V330 Q136 150 400 96 Q664 150 664 330 V688 Z" fill="var(--a-ink)"/>
      <g clip-path="url(#l2-archClip)">
        <rect x="136" y="100" width="528" height="590" fill="var(--a-bg2)"/>
        <circle cx="400" cy="350" r="330" fill="url(#l2-halo)" opacity=".55"/>
        <g>
          <path d="M148 292 V230 Q148 154 400 106 Q652 154 652 230 V292 Z" fill="var(--a-bg)"/>
          <g class="a-glow-soft">${fanPanes}</g>
          <g fill="none" stroke="var(--a-metal2)" stroke-width="3.5">${fanRibs}<path d="M150 290 H650"/><path d="M170 252 Q400 150 630 252"/><path d="M204 214 Q400 148 596 214"/></g>
          <circle cx="400" cy="216" r="46" fill="var(--a-bg2)" stroke="url(#l2-metal)" stroke-width="5"/>
          <circle cx="400" cy="216" r="34" fill="var(--a-ruby)" opacity=".58"/>
          <path d="M400 184 L424 216 L400 248 L376 216 Z" fill="var(--a-metal1)" opacity=".82"/>
          <path d="M400 198 L412 216 L400 234 L388 216 Z" fill="var(--a-highlight)"/>
          <path d="M400 290 L210 652 H590 Z" fill="url(#l2-beam)" opacity=".55"/>
        </g>
        <g>
          <rect x="150" y="292" width="500" height="390" fill="var(--a-bg2)" opacity=".86"/>
          <rect x="150" y="292" width="500" height="390" fill="url(#l2-hatch)" opacity=".4"/>
          <g>188
            ${books}
          </g>
          <g>
            ${shelfBottoms.map((y,i)=>`<rect x="150" y="${y}" width="500" height="10" fill="url(#l2-woodV)" stroke="var(--a-metal2)" stroke-width="2"/><path d="M158 ${y-5} H642" stroke="var(--a-highlight)" stroke-width="1.2" opacity=".3"/>`).join("")}
            <rect x="150" y="292" width="14" height="398" fill="url(#l2-woodV)" stroke="var(--a-metal2)" stroke-width="2"/>
            <rect x="636" y="292" width="14" height="398" fill="url(#l2-woodV)" stroke="var(--a-metal2)" stroke-width="2"/>
            <rect x="150" y="286" width="500" height="22" fill="var(--a-wood2)" stroke="url(#l2-metal)" stroke-width="3"/>
            <g fill="var(--a-metal1)" opacity=".7">${Array.from({length:16},(_,i)=>`<circle cx="${174+i*30}" cy="297" r="2.1"/>`).join("")}</g>
          </g>
        </g>
        <rect x="136" y="100" width="528" height="590" fill="url(#l2-vignette)"/>
      </g>
      <path d="M400 56 L416 82 L400 106 L384 82 Z" fill="url(#l2-metal)" stroke="var(--a-highlight)" stroke-width="1.5"/>
      <path d="M136 688 H664 L686 714 H114 Z" fill="var(--a-stone)" stroke="url(#l2-metal)" stroke-width="3"/>
      <path d="M400 106 L400 360" stroke="var(--a-highlight)" stroke-width="1" opacity=".06"/>
      <g>${Array.from({length:5},(_,i)=>`<circle cx="${132+i*134}" cy="694" r="4" fill="var(--a-ruby)" stroke="var(--a-metal1)" stroke-width="1.5"/>`).join("")}</g>
    </g>
    <g clip-path="none">
      <g transform="translate(568 680) rotate(-10)">
        <g stroke="var(--a-metal2)" stroke-width="3.5" fill="none"><line x1="-46" y1="0" x2="-28" y2="-394"/><line x1="8" y1="0" x2="26" y2="-394"/></g>
        <g stroke="var(--a-line)" stroke-width="2.2" opacity=".9">${Array.from({length:12},(_,i)=>`<line x1="${-43+i*3.5}" y1="${-30-i*30}" x2="${10+i*3.5}" y2="${-30-i*30}"/>`).join("")}</g>
        <circle cx="-42" cy="0" r="10" fill="var(--a-bg2)" stroke="var(--a-metal1)" stroke-width="3"/><circle cx="10" cy="0" r="10" fill="var(--a-bg2)" stroke="var(--a-metal1)" stroke-width="3"/>
        <path d="M-34 -382 h40" stroke="url(#l2-metal)" stroke-width="5"/>
      </g>
    </g>
    <g>
      <g class="a-float" opacity=".9"><path d="M214 388 C250 360 286 364 306 390 C282 412 244 414 214 388 Z" fill="url(#l2-paper)" stroke="var(--a-metal2)" stroke-width="2"/><path d="M242 388 C262 380 282 380 296 388" fill="none" stroke="var(--a-ink)" stroke-width="2" opacity=".45"/></g>
      <g class="a-float2" opacity=".8"><path d="M518 330 C548 306 580 314 594 344 C562 364 532 360 518 330 Z" fill="url(#l2-paper)" stroke="var(--a-metal2)" stroke-width="2"/><path d="M540 330 C558 322 574 326 584 338" fill="none" stroke="var(--a-ink)" stroke-width="2" opacity=".4"/></g>
    </g>
    <g>
      <ellipse cx="400" cy="716" rx="230" ry="20" fill="#000" opacity=".55"/>
      <path d="M282 650 L540 650 L584 700 L228 700 Z" fill="url(#l2-wood)" stroke="url(#l2-metal)" stroke-width="4"/>
      <path d="M228 700 H584 V718 H228 Z" fill="var(--a-ink)" stroke="var(--a-metal3)" stroke-width="2"/>
      <path d="M282 650 L540 650" stroke="var(--a-highlight)" stroke-width="2" opacity=".3"/>
      <g transform="translate(400 626)">
        <path d="M-126 -8 C-86 -34 -34 -26 0 -2 C34 -26 86 -34 126 -8 L126 42 C84 22 36 26 0 52 C-36 26 -84 22 -126 42 Z" fill="url(#l2-paper)" stroke="var(--a-metal2)" stroke-width="3.5"/>
        <path d="M0 -2 V52" stroke="var(--a-ink)" stroke-width="2.5" opacity=".55"/>
        <path d="M-102 4 C-66 -10 -32 -2 -12 10 M-102 18 C-68 6 -34 12 -14 26 M-88 32 C-64 22 -38 26 -20 38" fill="none" stroke="var(--a-ink)" stroke-width="1.8" opacity=".45"/>
        <path d="M102 4 C66 -10 32 -2 12 10 M102 18 C68 6 34 12 14 26 M88 32 C64 22 38 26 20 38" fill="none" stroke="var(--a-ink)" stroke-width="1.8" opacity=".45"/>
        <circle cx="0" cy="-20" r="64" fill="url(#l2-glow)" class="a-pulse" opacity=".65"/>
        <path d="M0 -74 C-13 -42 0 -22 0 -10 C0 -26 13 -44 0 -74 Z" fill="var(--a-coal)" opacity=".8" class="a-flicker"/>
      </g>
      <g transform="translate(494 626)">
        <ellipse cx="0" cy="26" rx="35" ry="8" fill="var(--a-stone)" stroke="url(#l2-metal)" stroke-width="2.5"/>
        <rect x="-10" y="-34" width="20" height="58" rx="5" fill="var(--a-bg2)" stroke="url(#l2-metal)" stroke-width="2.5"/>
        <path d="M0 -36 C-11 -54 -2 -68 0 -78 C4 -64 12 -48 0 -36 Z" fill="var(--a-coal)" class="a-flicker"/>
        <circle cx="0" cy="-38" r="58" fill="url(#l2-glow)" opacity=".55" class="a-pulse"/>
      </g>
      <g transform="translate(286 620)">
        <rect x="-24" y="0" width="48" height="18" rx="4" fill="var(--a-ink)" stroke="url(#l2-metal)" stroke-width="2.5"/>
        <path d="M-12 -2 V-24 M8 -2 V-34" stroke="var(--a-metal2)" stroke-width="3" stroke-linecap="round"/>
        <path d="M4 -34 Q26 -62 32 -46 Q32 -34 20 -30 Z" fill="var(--a-metal1)" stroke="var(--a-ink)" stroke-width="1.5"/>
      </g>
      <g transform="translate(322 650) rotate(-4)">
        <rect x="-58" y="-10" width="84" height="20" rx="3" fill="var(--a-metal3)" stroke="var(--a-metal1)" stroke-width="2"/>
        <rect x="-50" y="-27" width="74" height="18" rx="3" fill="var(--a-cool)" stroke="var(--a-metal1)" stroke-width="2"/>
        <rect x="-46" y="-43" width="68" height="17" rx="3" fill="var(--a-ruby)" stroke="var(--a-metal1)" stroke-width="2"/>
        <path d="M-40 -19 H16 M-34 -35 H14" stroke="var(--a-metal1)" stroke-width="2" opacity=".6"/>
      </g>
      <g fill="var(--a-glow)">${Array.from({length:10},(_,i)=>`<circle cx="${260+(i*57)%290}" cy="${430+(i*41)%190}" r="${1+(i%3)*.8}" opacity=".48" class="${i%2?"a-float":"a-float2"}"/>`).join("")}</g>
    </g>`;
  }

  function innerLamp(){
    return `
    <defs>
      <radialGradient id="p2-halo" cx="50%" cy="50%" r="50%"><stop offset="0%" style="stop-color:var(--a-glow)" stop-opacity=".5"/><stop offset="42%" style="stop-color:var(--a-glow2)" stop-opacity=".16"/><stop offset="100%" style="stop-color:var(--a-glow2)" stop-opacity="0"/></radialGradient>
      <radialGradient id="p2-bulb" cx="50%" cy="50%" r="50%"><stop offset="0%" style="stop-color:var(--a-highlight)"/><stop offset="38%" style="stop-color:var(--a-coal)"/><stop offset="100%" style="stop-color:var(--a-glow)" stop-opacity="0"/></radialGradient>
      <linearGradient id="p2-metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" style="stop-color:var(--a-highlight)"/><stop offset="28%" style="stop-color:var(--a-metal1)"/><stop offset="55%" style="stop-color:var(--a-metal2)"/><stop offset="78%" style="stop-color:var(--a-metal3)"/><stop offset="100%" style="stop-color:var(--a-metal2)"/></linearGradient>
      <linearGradient id="p2-metalV" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" style="stop-color:var(--a-metal3)"/><stop offset="35%" style="stop-color:var(--a-metal1)"/><stop offset="65%" style="stop-color:var(--a-wood)"/><stop offset="100%" style="stop-color:var(--a-metal3)"/></linearGradient>
      <linearGradient id="p2-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" style="stop-color:var(--a-glow)" stop-opacity=".42"/><stop offset="100%" style="stop-color:var(--a-glow)" stop-opacity="0"/></linearGradient>
      <linearGradient id="p2-page" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" style="stop-color:var(--a-paper)"/><stop offset="100%" stop-color="#bfa67e"/></linearGradient>
      <pattern id="p2-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-34)"><line x1="0" y1="0" x2="0" y2="9" stroke="var(--a-line)" stroke-width="1" opacity=".16"/></pattern>
    </defs>
    <circle cx="420" cy="360" r="390" fill="url(#p2-halo)" class="a-pulse"/>
    <g opacity=".55" fill="none" stroke="var(--a-line)" stroke-width="1.4">
      <circle cx="430" cy="360" r="316" stroke-dasharray="2 12"/>
      <circle cx="430" cy="360" r="292" opacity=".5"/>
      <g class="a-spin-slow" style="transform-origin:430px 360px">${gear(430,360,270,247,36,"fill:none;stroke:var(--a-line);stroke-width:1.5","","")}</g>
      ${Array.from({length:24},(_,i)=>{const a=i*Math.PI/12; return `<line x1="${(430+Math.cos(a)*296).toFixed(1)}" y1="${(360+Math.sin(a)*296).toFixed(1)}" x2="${(430+Math.cos(a)*326).toFixed(1)}" y2="${(360+Math.sin(a)*326).toFixed(1)}" opacity="${i%2?.18:.35}"/>`}).join("")}
    </g>
    <ellipse cx="430" cy="668" rx="260" ry="24" fill="#000" opacity=".55"/>
    <g>
      <ellipse cx="180" cy="628" rx="104" ry="15" fill="#000" opacity=".45"/>
      <g transform="rotate(-3 150 618)">
        <rect x="74" y="596" width="188" height="24" rx="4" fill="var(--a-ruby)" stroke="var(--a-metal2)" stroke-width="2.5"/>
        <rect x="86" y="572" width="172" height="26" rx="4" fill="var(--a-cool)" stroke="var(--a-metal2)" stroke-width="2.5"/>
        <rect x="96" y="548" width="154" height="26" rx="4" fill="var(--a-wood)" stroke="var(--a-metal2)" stroke-width="2.5"/>
        <path d="M98 608 H238 M108 585 H238 M118 561 H230" stroke="var(--a-metal1)" stroke-width="2" opacity=".5"/>
      </g>
      <g transform="rotate(4 360 636)">
        <rect x="250" y="616" width="196" height="30" rx="3" fill="url(#p2-page)" stroke="var(--a-metal2)" stroke-width="2.5"/>
        <path d="M270 626 H416 M270 636 H382" stroke="var(--a-ink)" stroke-width="2" opacity=".45"/>
      </g>
    </g>
    <path d="M352 356 L126 668 L464 664 L472 356 Z" fill="url(#p2-beam)" opacity=".5"/>
    <g>
      <ellipse cx="474" cy="640" rx="112" ry="24" fill="url(#p2-metal)" stroke="var(--a-highlight)" stroke-width="2"/>
      <ellipse cx="474" cy="628" rx="88" ry="18" fill="var(--a-bg2)" stroke="url(#p2-metal)" stroke-width="5"/>
      <path d="M404 626 Q474 592 544 626 L530 610 Q474 584 418 610 Z" fill="var(--a-metal2)" opacity=".6"/>
      <ellipse cx="474" cy="626" rx="58" ry="11" fill="var(--a-wood2)" opacity=".65"/>
      <circle cx="474" cy="604" r="18" fill="var(--a-bg2)" stroke="url(#p2-metal)" stroke-width="5"/>
    </g>
    <g>
      <path d="M474 590 L430 486 L334 422" fill="none" stroke="var(--a-ink)" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M474 590 L430 486 L334 422" fill="none" stroke="url(#p2-metal)" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M470 584 L427 488 L340 430" fill="none" stroke="var(--a-highlight)" stroke-width="3" opacity=".55" stroke-linecap="round"/>
      <g fill="var(--a-ink)" stroke="var(--a-metal1)" stroke-width="1.5"><circle cx="448" cy="535" r="7"/><circle cx="414" cy="477" r="6"/><circle cx="382" cy="454" r="6"/><circle cx="356" cy="438" r="5.5"/></g>
      <circle cx="334" cy="422" r="31" fill="var(--a-bg2)" stroke="url(#p2-metal)" stroke-width="8"/>
      <circle cx="334" cy="422" r="15" fill="var(--a-metal3)" stroke="var(--a-highlight)" stroke-width="2.5"/>
      <circle cx="334" cy="422" r="5" fill="var(--a-metal1)"/>
    </g>
    <g>
      <path d="M334 422 L394 330 L440 292" fill="none" stroke="var(--a-ink)" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M334 422 L394 330 L440 292" fill="none" stroke="url(#p2-metal)" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M340 414 L397 332 L442 296" fill="none" stroke="var(--a-highlight)" stroke-width="3" opacity=".55" stroke-linecap="round"/>
      <g fill="var(--a-ink)" stroke="var(--a-metal1)" stroke-width="1.5"><circle cx="370" cy="364" r="6"/><circle cx="397" cy="328" r="5.5"/><circle cx="420" cy="307" r="5"/></g>
      <circle cx="440" cy="292" r="26" fill="var(--a-bg2)" stroke="url(#p2-metal)" stroke-width="7"/>
      <circle cx="440" cy="292" r="10" fill="var(--a-metal1)"/>
    </g>
    <g transform="translate(454 278) rotate(32)">
      <path d="M-118 -48 L44 -78 L118 38 L-84 98 Z" fill="var(--a-bg2)" stroke="url(#p2-metal)" stroke-width="6" stroke-linejoin="round"/>
      <path d="M-118 -48 L44 -78 L24 -54 L-92 -28 Z" fill="var(--a-metal2)" opacity=".6"/>
      <path d="M-84 98 L118 38 L92 18 L-76 72 Z" fill="var(--a-metal3)" opacity=".7"/>
      <path d="M-72 -30 L34 -56 M-58 76 L95 35" stroke="var(--a-highlight)" stroke-width="2" opacity=".4"/>
      <ellipse cx="18" cy="16" rx="37" ry="54" fill="url(#p2-bulb)" class="a-flicker"/>
      <circle cx="18" cy="16" r="20" fill="var(--a-highlight)" opacity=".9" class="a-pulse"/>
      <g fill="var(--a-metal1)" opacity=".65">${Array.from({length:6},(_,i)=>`<circle cx="${-84+i*28}" cy="${-16-i*2}" r="2.8"/>`).join("")}</g>
    </g>
    <circle cx="420" cy="330" r="110" fill="url(#p2-halo)" opacity=".45" class="a-pulse2"/>
    <g fill="var(--a-glow)">${Array.from({length:16},(_,i)=>`<circle cx="${150+(i*67)%490}" cy="${260+(i*43)%320}" r="${1+(i%3)*.8}" opacity=".55" class="${i%2?"a-float":"a-float2"}"/>`).join("")}</g>
    <g fill="none" stroke="var(--a-line)" stroke-width="1.4" opacity=".4"><path d="M106 344 C86 288 112 254 84 220 M92 350 C122 326 148 336 170 366 M694 342 C712 290 684 252 710 218 M706 350 C678 326 652 336 630 366"/></g>`;
  }


  function innerOverview(){
    const f = innerFurnace(), c = innerClock(), w = innerWorkbench(), l = innerLibrary();
    const ch = window.CHOSEN_ART || {};
    const nest = (svg, x, y, wd, ht) => svg ? svg.replace('<svg ', '<svg x="'+x+'" y="'+y+'" width="'+wd+'" height="'+ht+'" ') : '';
    const rf = ch.F23 ? '<g transform="translate(14 210) scale(0.70)">'+nest(ch.F23,0,0,720,480)+'</g>' : '<g transform="translate(28 190) scale(0.62)">'+f+'</g>';
    const rw = ch.W23 ? '<g transform="translate(504 272) scale(0.80)">'+nest(ch.W23,0,0,720,480)+'</g>' : '<g transform="translate(536 274) scale(0.62)">'+w+'</g>';
    const rl = ch.L1 ? '<g transform="translate(1106 214) scale(0.94)">'+nest(ch.L1,0,0,520,360)+'</g>' : '<g transform="translate(1120 190) scale(0.62)">'+l+'</g>';
    return `
    <defs>
      <linearGradient id="ov2-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" style="stop-color:var(--a-bg3)"/><stop offset="54%" style="stop-color:var(--a-bg2)"/><stop offset="100%" style="stop-color:var(--a-ink)"/></linearGradient>
      <linearGradient id="ov2-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" style="stop-color:var(--a-stone2)"/><stop offset="100%" style="stop-color:var(--a-ink)"/></linearGradient>
      <radialGradient id="ov2-glow" cx="50%" cy="46%" r="54%"><stop offset="0%" style="stop-color:var(--a-glow)" stop-opacity=".26"/><stop offset="48%" style="stop-color:var(--a-glow2)" stop-opacity=".12"/><stop offset="100%" style="stop-color:var(--a-glow2)" stop-opacity="0"/></radialGradient>
      <radialGradient id="ov2-lamp" cx="50%" cy="50%" r="50%"><stop offset="0%" style="stop-color:var(--a-glow)" stop-opacity=".55"/><stop offset="100%" style="stop-color:var(--a-glow)" stop-opacity="0"/></radialGradient>
      <pattern id="ov2-grid" width="42" height="42" patternUnits="userSpaceOnUse"><path d="M42 0 H0 V42" fill="none" stroke="var(--a-line)" stroke-width="1" opacity=".09"/></pattern>
    </defs>
    <rect width="1600" height="760" fill="var(--a-bg)"/>
    <rect width="1600" height="760" fill="url(#ov2-grid)"/>
    <polygon points="0,0 1600,0 1140,162 460,162" fill="var(--a-ink)"/>
    <polygon points="0,0 460,162 460,624 0,760" fill="var(--a-bg2)"/>
    <polygon points="1600,0 1140,162 1140,624 1600,760" fill="var(--a-bg2)"/>
    <rect x="460" y="162" width="680" height="462" fill="url(#ov2-wall)"/>
    <g stroke="var(--a-line)" opacity=".18" fill="none"><path d="M460 195 H1140 M460 552 H1140 M520 195 V552 M600 195 V552 M690 195 V552 M910 195 V552 M1000 195 V552 M1080 195 V552"/></g>
    <g stroke="var(--a-metal2)" opacity=".36" fill="none"><path d="M0,0 L460,162 M1600,0 L1140,162 M360,0 L592,162 M1240,0 L1008,162 M720,0 V162"/></g>
    <polygon points="0,760 460,624 1140,624 1600,760" fill="url(#ov2-floor)"/>
    <g stroke="var(--a-line)" opacity=".14" fill="none" stroke-width="1.3"><path d="M0 760 L460 624 M150 760 L528 624 M320 760 L606 624 M490 760 L686 624 M660 760 L758 624 M800 760 V624 M940 760 L842 624 M1110 760 L914 624 M1280 760 L994 624 M1450 760 L1072 624 M1600 760 L1140 624"/><path d="M0 690 H1600 M0 738 H1600"/></g>
    <circle cx="800" cy="360" r="470" fill="url(#ov2-glow)" class="a-pulse"/>
    <ellipse cx="800" cy="704" rx="520" ry="90" fill="var(--a-ruby)" opacity=".18"/>
    <ellipse cx="800" cy="704" rx="520" ry="90" fill="none" stroke="var(--a-metal2)" stroke-width="2" opacity=".32"/>
    <ellipse cx="800" cy="704" rx="446" ry="67" fill="none" stroke="var(--a-line)" stroke-width="2" opacity=".25" stroke-dasharray="3 12"/>
    <g><circle cx="530" cy="208" r="110" fill="url(#ov2-lamp)" class="a-pulse"/><line x1="530" y1="38" x2="530" y2="182" stroke="var(--a-metal2)" stroke-width="2"/><path d="M494 208 Q530 176 566 208 L552 226 H508 Z" fill="var(--a-stone)" stroke="var(--a-metal2)" stroke-width="3"/><circle cx="530" cy="226" r="13" fill="url(#ov2-lamp)" class="a-flicker"/></g>
    <g><circle cx="1070" cy="208" r="110" fill="url(#ov2-lamp)" class="a-pulse"/><line x1="1070" y1="38" x2="1070" y2="182" stroke="var(--a-metal2)" stroke-width="2"/><path d="M1034 208 Q1070 176 1106 208 L1092 226 H1048 Z" fill="var(--a-stone)" stroke="var(--a-metal2)" stroke-width="3"/><circle cx="1070" cy="226" r="13" fill="url(#ov2-lamp)" class="a-flicker"/></g>
    ${rf}
    ${rl}
    <g transform="translate(532 76) scale(0.67)">${c}</g>
    ${rw}
    <rect width="1600" height="760" fill="none" stroke="var(--a-line)" stroke-width="1" opacity=".18"/>`;
  }

  const scenes = { furnace:innerFurnace, clock:innerClock, workbench:innerWorkbench, library:innerLibrary, lamp:innerLamp, overview:innerOverview };
  function render(name, extra=""){
    const fn = scenes[name];
    if(!fn) return "";
    const vb = name === "overview" ? "0 0 1600 760" : "0 0 800 740";
    return `<svg class="a-svg a-${name} ${extra}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${fn()}</svg>`;
  }
  window.ART_V2 = { render, scenes:Object.keys(scenes) };
})();
