(function(){
  const W = (inner, vb="0 0 720 480") => '<svg class="rf-svg" viewBox="'+vb+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+inner+'</svg>';
  const halo = (cx,cy,r) => '<g opacity=".085"><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="var(--glow)" class="c-pulse"/></g>';
  const floor = (y=430) => '<path d="M50 '+y+' H670" stroke="var(--line2)" stroke-width="2.2" stroke-linecap="round" opacity=".55"/><ellipse cx="360" cy="'+(y+8)+'" rx="220" ry="10" fill="#000" opacity=".3"/>';

  const F23 = () => W(halo(360,235,205) + floor(434) +
    '<defs><radialGradient id="f23core" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff4d4" stop-opacity=".95"/><stop offset="35%" stop-color="#ffd68c" stop-opacity=".55"/><stop offset="100%" stop-color="#ff8a57" stop-opacity="0"/></radialGradient></defs>' +
    '<g stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M156 118 C192 118 194 126 228 128" fill="none" stroke="var(--m2)" stroke-width="4"/>' +
    '<path d="M564 118 C528 118 526 126 492 128" fill="none" stroke="var(--m2)" stroke-width="4"/>' +
    '<path d="M156 356 C192 356 194 334 228 326" fill="none" stroke="var(--m2)" stroke-width="4"/>' +
    '<path d="M564 356 C530 356 514 334 492 318" fill="none" stroke="var(--glow)" stroke-width="4" stroke-dasharray="8 7" opacity=".8"/>' +
    '<path d="M164 248 H228" stroke="var(--m2)" stroke-width="4"/><path d="M164 266 H228" stroke="var(--m3)" stroke-width="3" stroke-dasharray="5 7"/>' +
    '<g>'+[[172,228,'var(--glow)'],[188,244,'var(--m2)'],[174,260,'var(--coal)'],[192,276,'var(--glow)']].map(([x,y,c],i)=>'<rect x="'+x+'" y="'+y+'" width="15" height="15" rx="4" fill="'+c+'" opacity="'+(0.62+i*0.08)+'" class="'+(i%2?'c-drift':'')+'"/>').join('')+'</g>' +
    '<text x="182" y="218" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" letter-spacing="1.2" fill="var(--faint)">CONTEXT IN</text>' +
    '<rect x="218" y="60" width="284" height="342" rx="22" fill="var(--stone)" stroke="var(--m2)" stroke-width="4"/>' +
    '<path d="M218 104 H502" stroke="var(--m3)" stroke-width="3"/>' +
    '<circle cx="244" cy="82" r="4.5" fill="var(--glow)"/><circle cx="262" cy="82" r="4.5" fill="var(--m2)"/><circle cx="280" cy="82" r="4.5" fill="var(--m3)"/>' +
    '<text x="360" y="87" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="2.2" fill="var(--m1)">TOKEN FOUNDRY</text>' +
    '<text x="482" y="86" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8.5" letter-spacing="1.4" fill="var(--faint)">TOK/S</text>' +
    '<circle cx="360" cy="234" r="126" fill="none" stroke="var(--line2)" stroke-width="2" stroke-dasharray="4 10"/>' +
    '<circle cx="360" cy="234" r="98" fill="none" stroke="var(--m3)" stroke-width="10"/>' +
    '<path d="M360 136 A98 98 0 0 1 448 194" fill="none" stroke="var(--glow)" stroke-width="7"/><path d="M438 184 L451 202 L430 200 Z" fill="var(--glow)"/>' +
    '<path d="M438 286 A98 98 0 0 1 336 330" fill="none" stroke="var(--m2)" stroke-width="7"/><path d="M348 318 L330 334 L348 340 Z" fill="var(--m2)"/>' +
    '<path d="M292 316 A98 98 0 0 1 270 200" fill="none" stroke="var(--m3)" stroke-width="7"/><path d="M281 210 L269 192 L262 214 Z" fill="var(--m3)"/>' +
    '<g stroke="var(--m3)" stroke-width="3"><path d="M360 136 V160 M448 194 L425 208 M438 286 L418 272 M336 330 L344 306 M292 316 L312 296 M280 200 L305 212"/></g>' +
    '<circle cx="360" cy="236" r="72" fill="url(#f23core)" opacity=".8" class="c-pulse"/>' +
    '<path d="M346 268 C320 240 336 208 356 170 C372 202 394 226 378 258 C370 272 354 276 346 268 Z" fill="var(--glow)" class="c-flicker"/>' +
    '<path d="M354 254 C342 236 348 216 356 196 C368 218 374 236 364 252 C360 258 358 258 354 254 Z" fill="var(--coal)"/>' +
    '<text x="360" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="1.8" fill="var(--faint)">PLAN · ACT · OBSERVE</text>' +
    '<text x="360" y="376" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="2" fill="var(--glow)">LOOP CORE</text>' +
    '<g transform="translate(104 118)"><circle r="46" fill="var(--stone)" stroke="var(--m2)" stroke-width="3"/><circle r="37" fill="none" stroke="var(--line3)" stroke-width="1.5"/><path d="M-27 10 C-39 10 -43 -5 -27 -9 C-23 -24 0 -28 8 -14 C23 -20 38 -8 30 7 C39 11 30 23 18 23 H-17 C-28 23 -35 17 -27 10 Z" fill="none" stroke="var(--m1)" stroke-width="3"/><circle cx="21" cy="14" r="4" fill="var(--glow)"/><text y="68" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="1.8" fill="var(--cream)">CLOUD</text></g>' +
    '<g transform="translate(616 118)"><circle r="46" fill="var(--stone)" stroke="var(--m2)" stroke-width="3"/><circle r="37" fill="none" stroke="var(--line3)" stroke-width="1.5"/><rect x="-27" y="-18" width="54" height="36" rx="7" fill="none" stroke="var(--glow)" stroke-width="3"/><path d="M-18 -18 V-26 M-12 -18 V-26 M-6 -18 V-26 M-18 18 V26 M-12 18 V26 M-6 18 V26" stroke="var(--glow)" stroke-width="2.5"/><text x="-17" y="7" font-family="JetBrains Mono, monospace" font-size="22" font-weight="700" fill="var(--glow)">&gt;_</text><text y="68" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="1.8" fill="var(--cream)">TERMINAL</text></g>' +
    '<g transform="translate(104 356)"><circle r="46" fill="var(--stone)" stroke="var(--m2)" stroke-width="3"/><circle r="37" fill="none" stroke="var(--line3)" stroke-width="1.5"/><text y="13" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="40" font-weight="500" fill="var(--m1)">{ }</text><text y="68" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="1.8" fill="var(--cream)">SYNTAX</text></g>' +
    '<g transform="translate(616 356)"><circle r="46" fill="var(--stone)" stroke="var(--glow)" stroke-width="3"/><circle r="37" fill="none" stroke="var(--line3)" stroke-width="1.5"/><rect x="-7" y="-27" width="14" height="22" rx="3" fill="var(--m2)" stroke="var(--m1)" stroke-width="2"/><rect x="-23" y="-8" width="46" height="8" rx="2" fill="var(--m3)"/><path d="M-25 -2 L-21 5 L-17 -2 M25 -2 L21 5 L17 -2" fill="none" stroke="var(--glow)" stroke-width="2.5"/><rect x="-25" y="11" width="50" height="15" rx="4" fill="var(--glow)" opacity=".82"/><rect x="-18" y="15" width="36" height="7" rx="2" fill="var(--coal)"/><text y="68" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="1.8" fill="var(--cream)">OUTPUT</text></g>' +
    '<g transform="translate(526 318) rotate(17)"><rect x="-18" y="-7" width="36" height="14" rx="3" fill="var(--glow)" opacity=".85"/></g>' +
    '<g transform="translate(546 335) rotate(17)"><rect x="-18" y="-7" width="36" height="14" rx="3" fill="var(--m2)" opacity=".8"/></g>' +
    '<g fill="var(--glow)"><circle cx="200" cy="168" r="2.5" class="c-drift"/><circle cx="516" cy="188" r="2" class="c-drift"/><circle cx="520" cy="388" r="2.5" class="c-pulse"/><circle cx="196" cy="392" r="2"/></g>' +
    '<text x="360" y="464" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="2.4" fill="var(--faint)">ONE LOOP · MANY FUELS · STAMPED OUT</text>' +
    '</g>'
  );

  const W23 = () => {
    const tools = [
      { x:112, label:"READ", icon:'<path d="M-17 8 Q-8 1 0 8 Q8 1 17 8 V-10 Q8 -17 0 -10 Q-8 -17 -17 -10 Z" fill="none" stroke="var(--m1)" stroke-width="2.5"/><path d="M0 -10 V8 M-10 -5 H-4 M4 -5 H10" stroke="var(--glow)" stroke-width="2.2"/>' },
      { x:211, label:"EDIT", icon:'<path d="M-18 13 L1 -11 L12 -2 L-7 22 Z M1 -11 L9 -21 L20 -13 L12 -2 M-7 22 L-18 13 Z" fill="none" stroke="var(--m1)" stroke-width="2.5"/><path d="M-12 14 L4 -5" stroke="var(--glow)" stroke-width="3"/>' },
      { x:310, label:"BASH", icon:'<rect x="-20" y="-15" width="40" height="30" rx="5" fill="none" stroke="var(--glow)" stroke-width="2.5"/><text x="-14" y="6" font-family="JetBrains Mono, monospace" font-size="17" font-weight="700" fill="var(--glow)">&gt;_</text>' },
      { x:409, label:"GREP", icon:'<circle cx="-4" cy="-4" r="13" fill="none" stroke="var(--m1)" stroke-width="2.5"/><path d="M6 7 L19 20 M-11 -7 H3 M-8 -1 H-1" fill="none" stroke="var(--glow)" stroke-width="2.8"/>' },
      { x:508, label:"TASK", icon:'<circle cx="0" cy="-15" r="5" fill="none" stroke="var(--glow)" stroke-width="2.5"/><path d="M0 -10 V9 M0 0 L-15 14 M0 0 L15 14" fill="none" stroke="var(--m1)" stroke-width="2.5"/><circle cx="-17" cy="16" r="4.5" fill="var(--glow)"/><circle cx="17" cy="16" r="4.5" fill="var(--m1)"/>' },
      { x:607, label:"MCP", icon:'<path d="M-10 -19 V-6 M2 -19 V-6 M-17 4 H-3 V14 H-17 Z M2 -10 H17 V8 H2 Z M17 -1 H26" fill="none" stroke="var(--glow)" stroke-width="2.5"/><path d="M0 14 C0 23 12 22 12 29" fill="none" stroke="var(--m2)" stroke-width="2.5"/>' }
    ];
    const railTools = tools.map(t=>'<path d="M'+t.x+' 54 V66" stroke="var(--m2)" stroke-width="3"/><circle cx="'+t.x+'" cy="54" r="5" fill="var(--m4)" stroke="var(--m2)" stroke-width="2"/><g transform="translate('+t.x+' 102)"><circle r="34" fill="var(--stone)" stroke="var(--line2)" stroke-width="2"/>'+t.icon+'</g><text x="'+t.x+'" y="160" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" letter-spacing="1.4" fill="var(--cream)">'+t.label+'</text>').join("");
    const warp = Array.from({length:29},(_,i)=>'<path d="M'+(166+i*14)+' 198 V356" stroke="var(--line2)" stroke-width="1.6" opacity=".5"/>').join("");
    const rows = Array.from({length:8},(_,r)=>{
      const y=226+r*16;
      const cols = Array.from({length:12},(_,c)=>{
        const main=(r+c)%2===0?'var(--add)':'var(--del)';
        const light=(r+c)%3===0?'var(--m2)':main;
        return '<rect x="'+(184+c*30)+'" y="'+y+'" width="30" height="15" fill="'+light+'" opacity="'+(r<1||r>6?0.62:0.75)+'"/>';
      }).join('');
      return cols;
    }).join("");
    const weaveLines = Array.from({length:14},(_,i)=>'<path d="M'+(194+i*27)+' 234 V350" stroke="var(--paper)" stroke-width="2" opacity=".18"/>').join("");
    return W(halo(360,250,230) + floor(456) +
      '<g stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="44" y="34" width="632" height="20" rx="8" fill="var(--wood)" stroke="var(--m2)" stroke-width="3"/>' +
      '<path d="M64 44 H656" stroke="var(--m1)" opacity=".18" stroke-width="2"/>' +
      railTools +
      '<rect x="112" y="178" width="496" height="20" rx="7" fill="var(--wood)" stroke="var(--m2)" stroke-width="3"/>' +
      '<rect x="116" y="190" width="24" height="204" rx="7" fill="var(--wood)" stroke="var(--m2)" stroke-width="3"/>' +
      '<rect x="580" y="190" width="24" height="204" rx="7" fill="var(--wood)" stroke="var(--m2)" stroke-width="3"/>' +
      '<path d="M122 210 H134 M122 250 H134 M122 290 H134 M122 330 H134 M586 210 H598 M586 250 H598 M586 290 H598 M586 330 H598" stroke="var(--line2)" stroke-width="2"/>' +
      '<rect x="160" y="356" width="400" height="16" rx="7" fill="var(--wood2)" stroke="var(--m2)" stroke-width="3"/>' +
      warp +
      '<rect x="184" y="226" width="360" height="126" fill="var(--bg)" opacity=".5"/>' +
      rows + weaveLines +
      '<rect x="184" y="226" width="360" height="126" fill="none" stroke="var(--line2)" stroke-width="2"/>' +
      '<g class="c-drift"><path d="M350 294 C372 286 408 286 432 294" fill="none" stroke="var(--glow)" stroke-width="2" stroke-dasharray="4 6"/><path d="M380 284 H452 L438 296 H370 L356 290 Z" fill="var(--m4)" stroke="var(--glow)" stroke-width="2.5"/><ellipse cx="415" cy="290" rx="18" ry="6" fill="var(--glow)" opacity=".9"/><path d="M408 290 H422" stroke="var(--coal)" stroke-width="2"/></g>' +
      '<rect x="44" y="402" width="632" height="22" rx="8" fill="var(--wood)" stroke="var(--m2)" stroke-width="3"/>' +
      '<path d="M82 424 V464 M638 424 V464" stroke="var(--wood2)" stroke-width="12"/>' +
      '<text x="360" y="474" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="2.4" fill="var(--faint)">TOOLS ON THE RAIL · DIFFS ON THE LOOM</text>' +
      '</g>'
    );
  };

  const L1 = () => {
    const halo520 = (cx=260,cy=185,r=145) => '<g opacity=".085"><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="var(--glow)" class="c-pulse"/></g>';
    const floor520 = (y=308) => '<path d="M46 '+y+' H474" stroke="var(--line2)" stroke-width="2" stroke-linecap="round" opacity=".55"/><ellipse cx="260" cy="'+(y+7)+'" rx="150" ry="8" fill="#000" opacity=".3"/>';
    const books = [
      [96,24,86,'var(--m3)'],[122,20,104,'var(--ruby)'],[144,26,78,'var(--m2)'],[172,22,96,'var(--wood)'],[196,28,112,'var(--m1)'],[226,22,88,'var(--glow)'],[250,26,102,'var(--m3)'],[278,20,76,'var(--ruby)'],[300,24,92,'var(--m2)'],[326,20,110,'var(--wood)'],[348,28,84,'var(--glow)'],[378,20,98,'var(--m3)'],[400,22,74,'var(--m1)']
    ].map(([x,w,h,c],i)=>'<rect x="'+x+'" y="'+(260-h)+'" width="'+w+'" height="'+h+'" rx="3" fill="'+c+'" opacity="'+(i>=4&&i<=7?0.95:0.25)+'"/><path d="M'+(x+5)+' 252 H'+(x+w-5)+'" stroke="var(--bg)" opacity=".3" stroke-width="2"/>').join('');
    return '<svg class="concept-svg rf-svg" viewBox="0 0 520 360" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      halo520() + floor520() +
      '<g stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="56" y="64" width="408" height="252" rx="14" fill="var(--stone)" stroke="var(--m2)" stroke-width="3"/>' +
      '<path d="M56 100 H464" stroke="var(--m2)" stroke-width="3"/><circle cx="80" cy="82" r="4" fill="var(--glow)"/><circle cx="96" cy="82" r="4" fill="var(--m2)"/><circle cx="112" cy="82" r="4" fill="var(--m3)"/>' +
      '<g opacity=".085"><rect x="86" y="144" width="196" height="136" rx="8" fill="var(--glow)" class="c-pulse"/></g>' +
      '<path d="M86 144 V280 M282 144 V280" stroke="var(--glow)" stroke-width="4"/><path d="M78 152 L86 144 L94 152 M78 272 L86 280 L94 272 M274 152 L282 144 L290 152 M274 272 L282 280 L290 272" fill="none" stroke="var(--glow)" stroke-width="3"/>' +
      books +
      '<rect x="86" y="260" width="340" height="5" rx="2.5" fill="var(--m3)"/>' +
      '<rect x="450" y="140" width="5" height="128" rx="2.5" fill="var(--line3)"/><rect x="450" y="176" width="5" height="44" rx="2.5" fill="var(--glow)"/>' +
      '<text x="184" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="2" fill="var(--glow)">CONTEXT WINDOW</text>' +
      '<text x="310" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="2" fill="var(--faint)">RESTING</text>' +
      '<text x="260" y="340" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="2" fill="var(--faint)">ONLY A WINDOW STAYS LIT</text>' +
      '</g></svg>';
  };

  const P2 = () => W(
    '<defs>' +
    '<linearGradient id="p2beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffd68c" stop-opacity=".52"/><stop offset="55%" stop-color="#ff8a57" stop-opacity=".2"/><stop offset="100%" stop-color="#ff8a57" stop-opacity="0"/></linearGradient>' +
    '<radialGradient id="p2pool" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffd68c" stop-opacity=".52"/><stop offset="58%" stop-color="#ff8a57" stop-opacity=".2"/><stop offset="100%" stop-color="#ff8a57" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="p2core" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff5e2" stop-opacity=".98"/><stop offset="34%" stop-color="#ffd68c" stop-opacity=".68"/><stop offset="100%" stop-color="#ff8a57" stop-opacity="0"/></radialGradient>' +
    '</defs>' +
    '<g opacity=".08"><circle cx="360" cy="190" r="215" fill="var(--glow)" class="c-pulse"/></g>' +
    '<path d="M292 236 L428 236 L636 446 L84 446 Z" fill="url(#p2beam)"/>' +
    '<path d="M322 236 L398 236 L522 446 L198 446 Z" fill="url(#p2beam)" opacity=".7"/>' +
    '<ellipse cx="360" cy="444" rx="272" ry="32" fill="url(#p2pool)"/>' +
    '<ellipse cx="360" cy="444" rx="214" ry="22" fill="none" stroke="var(--glow)" stroke-width="1.5" opacity=".28"/>' +
    '<g stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="316" y="8" width="88" height="18" rx="6" fill="var(--stone)" stroke="var(--m2)" stroke-width="3"/><circle cx="330" cy="17" r="3" fill="var(--m2)"/><circle cx="390" cy="17" r="3" fill="var(--m2)"/>' +
    '<path d="M360 26 V78" stroke="var(--m2)" stroke-width="6" stroke-dasharray="10 7"/>' +
    '<circle cx="360" cy="43" r="11" fill="none" stroke="var(--m2)" stroke-width="4"/><circle cx="360" cy="72" r="9" fill="none" stroke="var(--m2)" stroke-width="4"/>' +
    '<path d="M334 98 Q360 70 386 98" fill="none" stroke="var(--m2)" stroke-width="5"/><circle cx="360" cy="90" r="8" fill="var(--stone)" stroke="var(--m1)" stroke-width="2.5"/>' +
    '<path d="M286 146 Q360 82 434 146 L448 164 H272 Z" fill="var(--stone)" stroke="var(--m2)" stroke-width="4"/>' +
    '<path d="M286 146 Q360 106 434 146" fill="none" stroke="var(--m3)" stroke-width="2.5"/>' +
    '<rect x="306" y="164" width="108" height="92" rx="8" fill="var(--bg)" stroke="var(--m2)" stroke-width="4"/>' +
    '<path d="M322 164 V246 M398 164 V246 M306 184 H414" stroke="var(--m2)" stroke-width="3" opacity=".8"/>' +
    '<ellipse cx="360" cy="204" rx="88" ry="66" fill="url(#p2core)" opacity=".7" class="c-pulse"/>' +
    '<path d="M360 232 C360 232 318 204 318 178 C318 152 344 146 360 166 C376 146 402 152 402 178 C402 204 360 232 360 232 Z" fill="var(--glow)" fill-opacity=".22" stroke="var(--glow)" stroke-width="5" class="c-pulse"/>' +
    '<path d="M340 196 C336 180 350 168 360 180 C370 168 384 180 380 196 C376 210 360 220 360 220" fill="none" stroke="var(--coal)" stroke-width="3" opacity=".9"/>' +
    '<path d="M290 250 H430 L438 272 Q438 282 426 282 H294 Q282 282 282 272 Z" fill="var(--stone)" stroke="var(--m2)" stroke-width="4"/>' +
    '<circle cx="360" cy="292" r="8" fill="var(--stone)" stroke="var(--glow)" stroke-width="3"/>' +
    '<path d="M360 300 C336 324 382 344 360 384" fill="none" stroke="var(--m2)" stroke-width="3.5" stroke-dasharray="2 8"/>' +
    '<g fill="var(--glow)"><circle cx="240" cy="290" r="2.6" class="c-drift"/><circle cx="478" cy="318" r="2.3" class="c-drift"/><circle cx="300" cy="356" r="2.2"/><circle cx="440" cy="380" r="2"/><circle cx="360" cy="330" r="2.5" class="c-drift"/></g>' +
    '<rect x="252" y="384" width="216" height="58" rx="10" fill="var(--stone)" stroke="var(--m2)" stroke-width="3.5"/>' +
    '<rect x="270" y="396" width="68" height="26" rx="4" fill="none" stroke="var(--line2)" stroke-width="2"/><circle cx="284" cy="417" r="4.5" fill="var(--add)" class="c-pulse"/><circle cx="300" cy="417" r="4.5" fill="var(--glow)"/><circle cx="316" cy="417" r="4.5" fill="var(--m2)" opacity=".55"/>' +
    '<text x="360" y="413" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="1.8" fill="var(--cream)">DAEMON</text>' +
    '<path d="M332 427 H388 M332 434 H370" stroke="var(--line2)" stroke-width="2.5"/>' +
    '<text x="360" y="470" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="2.4" fill="var(--faint)">HUNG ABOVE · NEVER SWITCHED OFF</text>' +
    '</g>'
  );

  window.CHOSEN_ART = { F23: F23(), W23: W23(), L1: L1(), P2: P2() };
  const root = document.getElementById("refinedCards");
  if (root) {
  const ITEMS = [
    { id:"furnace", code:"F2 × F3", label:"Room I · The Furnace", title:"The Loop Foundry", desc:"F2's token foundry keeps its terminal-mouthed frame, token feed and output ingots. F3's loop engine now does the burning at its centre, with four stations around the rim.", decision:"Cloud, terminal and curly braces join the output press as the four satellites. Tokens enter on the left; stamped ingots leave through the press on the right.", svg:F23() },
    { id:"workbench", code:"W2 × W3", label:"Room II · The Workbench", title:"The Tool Loom", desc:"W2's diff loom keeps its warp, woven red-and-green cloth, shuttle and cloth beam. The W3 tool rail now hangs across the top like a craftsman's valance.", decision:"I moved the loom's top beam down to make room for the six tool medallions above it. The shuttle still crosses the patch; the tools stay within reach overhead.", svg:W23() },
    { id:"library", code:"L1", label:"Room III · The Library", title:"The Context Shelf", desc:"Untouched, exactly as you loved it. A browser-like shelf holding only the books inside the bright sliding context window, the rest resting in the dark.", decision:"No changes. The shelf, brackets, scrollbar and fading books stay as drawn.", svg:L1() },
    { id:"lamp", code:"P2", label:"Lamp · Identity", title:"The Daemon Lantern", desc:"P2 now hangs from the ceiling with its heart loop lit bright inside the glass. A warm cone drops from the lantern onto the little daemon box below.", decision:"No longer sits on the box. The chain and hook carry it high; the box rests in the pooled light underneath, tethered only by its dotted cable.", svg:P2() }
  ];

  const art = (svg, extraClass="") => '<div class="rf-art '+extraClass+'">'+svg+'</div>';
  root.innerHTML = ITEMS.map((it,i)=>
    '<article class="rf-card" id="'+it.id+'" style="--d:'+i+'">' +
      '<div class="rf-card-head"><div><div class="rf-kicker">'+it.label+'</div><span class="rf-code">'+it.code+'</span></div><h2 class="rf-title">'+it.title+'</h2></div>' +
      art(it.svg, it.id==="library" ? "is-library" : "") +
      '<div class="rf-card-foot"><p class="rf-desc">'+it.desc+'</p><p class="rf-decision"><b>My call</b>'+it.decision+'</p></div>' +
    '</article>'
  ).join("");
  }
})();