(function(){
  const W = (inner) => '<svg class="rf-svg chosen-page-svg" viewBox="0 0 720 480" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + inner + '</svg>';
  const halo = (cx,cy,r,op=.085) => '<g opacity="'+op+'"><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="var(--glow)" class="c-pulse"/></g>';
  const floor = (y=404) => '<path d="M48 '+y+' H672" stroke="var(--line2)" stroke-width="2.2" stroke-linecap="round" opacity=".55"/><ellipse cx="360" cy="'+(y+8)+'" rx="230" ry="10" fill="#000" opacity=".3"/>';
  const num = (n) => Number(n).toLocaleString("en-US");
  const short = (n) => { n=Number(n)||0; if(n>=1e12) return (n/1e12).toFixed(2)+"T"; if(n>=1e9) return (n/1e9).toFixed(2)+"B"; if(n>=1e6) return (n/1e6).toFixed(1)+"M"; if(n>=1e3) return Math.round(n/1e3)+"K"; return String(n); };
  const compact = short;
  const ACRONYMS = { gpt:"GPT", glm:"GLM", ai:"AI", api:"API", mcp:"MCP", llm:"LLM", oss:"OSS", vl:"VL" };
  const titleCase = (s) => String(s == null ? "" : s).replace(/[-_]+/g," ").replace(/\s+/g," ").trim().split(" ").filter(Boolean).map(w => ACRONYMS[w.toLowerCase()] || (w.toLowerCase() === "deepseek" ? "DeepSeek" : w.replace(/^\w/, c=>c.toUpperCase()))).join(" ");
  const modelName = (id) => titleCase(id);
  const TOOL_NAMES = { shell:"Shell", execute:"Execute", read:"Read", edit:"Edit", write:"Write", grep:"Grep", glob:"Glob", task:"Task", todowrite:"Todo Write", webfetch:"Web Fetch", websearch:"Web Search", patch:"Patch", bash:"Bash", list:"List", skill:"Skill", question:"Question", lsp:"LSP", mcp:"MCP" };
  const toolName = (name) => { const key = String(name == null ? "" : name).trim(); if(!key) return "Unused"; return TOOL_NAMES[key.toLowerCase()] || titleCase(key); };
  const esc = (s) => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  const gearPath = (cx, cy, ro, ri, teeth) => {
    const pts = [];
    for (let i=0;i<teeth;i++) {
      const a0=i/teeth*Math.PI*2, st=Math.PI*2/teeth;
      const a=[a0,a0+st*.18,a0+st*.36,a0+st*.40,a0+st*.60,a0+st*.64,a0+st*.82];
      const rr=[ri,ro,ro,ri+.004*ro,ri+.004*ro,ro,ro];
      for(let j=0;j<a.length;j++) pts.push([(cx+Math.cos(a[j])*rr[j]).toFixed(1),(cy+Math.sin(a[j])*rr[j]).toFixed(1)]);
    }
    return 'M'+pts.map(p=>p.join(' ')).join(' L ')+' Z';
  };
  const gear = (cx,cy,ro,ri,teeth,cls="") => '<g class="'+cls+'"><path d="'+gearPath(cx,cy,ro,ri,teeth)+'" fill="var(--stone)" stroke="var(--m2)" stroke-width="3.5"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(ri*.62).toFixed(1)+'" fill="none" stroke="var(--m3)" stroke-width="2.5"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(ri*.18).toFixed(1)+'" fill="var(--m2)"/></g>';
  const plate = (v) => {
    const top = v.y - 12;
    const h = 90;
    const valueY = h - (v.sub ? 31 : 14);
    return '<g transform="translate('+v.x+' '+top+')"><rect width="'+v.w+'" height="'+h+'" rx="11" fill="var(--stone)" stroke="var(--m2)" stroke-width="2.5"/><rect x="4" y="4" width="'+(v.w-8)+'" height="'+(h-8)+'" rx="8" fill="none" stroke="var(--line3)" stroke-width="1.3"/>' +
      '<text x="'+v.w/2+'" y="16" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" letter-spacing="1.8" fill="var(--glow)">'+esc(v.kicker)+'</text>' +
      '<text x="'+v.w/2+'" y="'+valueY+'" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="'+(v.size||33)+'" font-weight="700" fill="var(--m1)">'+esc(v.value)+'</text>' +
      (v.sub ? '<text x="'+v.w/2+'" y="'+(h-9)+'" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" letter-spacing="1.3" fill="var(--faint)">'+esc(v.sub)+'</text>' : '') +
      '</g>';
  };

  function furnace(i){
    const D = window.WORKSHOP_DATA; const total = D.tokens.totalProcessed; const m = D.models[i];
    const shareN = total > 0 ? m.tokens/total*100 : 0; const share = shareN.toFixed(1); const tk = short(m.tokens); const steps = num(m.steps);
    const name = modelName(m.id).toUpperCase();
    const header = '<rect x="170" y="24" width="380" height="30" rx="9" fill="var(--m4)" stroke="var(--m2)" stroke-width="2"/><text x="360" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" letter-spacing="1.8" fill="var(--cream)">ENGINE 0'+(i+1)+' · '+esc(name)+'</text>';
    if(i===0){
      const r=104, circ=2*Math.PI*r, dash=(circ*shareN/100).toFixed(1);
      return W(halo(360,220,205) + floor(448) + header +
        '<g stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M212 390 V190 C212 104 508 104 508 190 V390 Z" fill="var(--stone)" stroke="var(--m2)" stroke-width="4.5"/>' +
        '<path d="M232 376 V194 C232 124 488 124 488 194 V376" fill="none" stroke="var(--m3)" stroke-width="2.5"/>' +
        '<circle cx="360" cy="226" r="138" fill="none" stroke="var(--line2)" stroke-width="2" stroke-dasharray="4 10" class="c-spin"/>' +
        '<circle cx="360" cy="226" r="'+r+'" fill="none" stroke="var(--m3)" stroke-width="11"/>' +
        '<circle cx="360" cy="226" r="'+r+'" fill="none" stroke="var(--glow)" stroke-width="11" stroke-dasharray="'+dash+' '+circ.toFixed(1)+'" transform="rotate(-90 360 226)"/>' +
        '<circle cx="360" cy="226" r="86" fill="var(--bg)" stroke="var(--m3)" stroke-width="2"/>' +
        '<g transform="translate(360 200) scale(.56) translate(-360 -226)"><path d="M266 300 C238 266 248 224 270 164 C286 208 314 238 298 286 C288 306 274 310 266 300 Z" fill="var(--glow)" class="c-flicker" opacity=".92"/><path d="M282 284 C266 262 270 236 282 204 C294 234 302 262 292 282 Z" fill="var(--coal)"/></g>' +
        '<text x="360" y="272" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="44" font-weight="800" fill="var(--m1)">'+share+'%</text>' +
        '<text x="360" y="292" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" letter-spacing="1.8" fill="var(--faint)">OF THE YEAR</text>' +
        '<g transform="translate(82 160)"><rect width="66" height="212" rx="16" fill="var(--stone)" stroke="var(--m2)" stroke-width="2.5"/><rect x="10" y="'+(190-180*shareN/100).toFixed(1)+'" width="46" height="'+(180*shareN/100).toFixed(1)+'" rx="10" fill="var(--glow)" opacity=".75" class="c-pulse"/><text x="33" y="202" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" letter-spacing="1.5" fill="var(--cream)">SHARE</text></g>' +
        '<g transform="translate(572 160)"><rect width="66" height="212" rx="16" fill="var(--stone)" stroke="var(--m2)" stroke-width="2.5"/><path d="M16 36 H50 M16 64 H50 M16 92 H50 M16 120 H50 M16 148 H50" stroke="var(--m3)" stroke-width="2.5"/><path d="M33 174 V64" stroke="var(--glow)" stroke-width="4"/><path d="M24 78 L33 62 L42 78" fill="none" stroke="var(--glow)" stroke-width="3.5"/><text x="33" y="188" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" letter-spacing="0.7" fill="var(--cream)">STEPS</text><text x="33" y="204" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700" fill="var(--m1)">'+esc(steps)+'</text></g>' +
        '<path d="M148 190 H212 M508 190 H572" stroke="var(--m2)" stroke-width="4"/>' +
        '<g fill="var(--glow)"><circle cx="184" cy="118" r="2.5" class="c-drift"/><circle cx="540" cy="126" r="2.2" class="c-drift"/><circle cx="170" cy="330" r="2"/><circle cx="554" cy="334" r="2.4"/></g>' +
        '</g>' +
        plate({x:166,y:386,w:388,h:74,kicker:'TOKENS THROUGH THE FURNACE',value:esc(tk)+' TOKENS',sub:share+'% of the year · '+esc(steps)+' steps',size:34})
      );
    }
    if(i===1){
      const fillH=(160*shareN/100);
      return W(halo(360,230,205) + floor(448) + header +
        '<g stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M216 372 V186 Q216 132 276 132 Q336 132 336 186 V372 Z" fill="var(--stone)" stroke="var(--m2)" stroke-width="4"/>' +
        '<path d="M384 372 V186 Q384 132 444 132 Q504 132 504 186 V372 Z" fill="var(--stone)" stroke="var(--m2)" stroke-width="4"/>' +
        '<path d="M238 190 H314 M406 190 H482" stroke="var(--m3)" stroke-width="3"/>' +
        '<path d="M248 304 C228 280 236 248 252 210 C264 242 286 262 274 294 C266 310 256 312 248 304 Z" fill="var(--glow)" class="c-flicker"/>' +
        '<rect x="392" y="'+(354-fillH).toFixed(1)+'" width="104" height="'+fillH.toFixed(1)+'" rx="6" fill="var(--glow)" opacity=".42" class="c-pulse"/>' +
        '<rect x="378" y="178" width="132" height="192" rx="14" fill="none" stroke="var(--m2)" stroke-width="3"/>' +
        '<path d="M398 354 V'+(354-fillH).toFixed(1)+'" stroke="var(--glow)" stroke-width="5"/><circle cx="398" cy="'+(354-fillH).toFixed(1)+'" r="6" fill="var(--coal)" class="c-pulse"/>' +
        '<text x="444" y="226" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="38" font-weight="800" fill="var(--m1)">'+share+'%</text>' +
        '<text x="444" y="246" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" letter-spacing="1.6" fill="var(--faint)">SHARE OF YEAR</text>' +
        '<g class="c-spin" style="transform-origin:360px 236px">'+gear(360,236,64,46,14)+'</g>' +
        '<circle cx="360" cy="236" r="14" fill="var(--glow)" opacity=".8" class="c-pulse"/>' +
        '<path d="M276 150 H444 M360 178 V200 M336 236 H276 M444 236 H504" stroke="var(--m2)" stroke-width="4"/>' +
        '<rect x="334" y="78" width="52" height="58" rx="8" fill="var(--m3)" stroke="var(--m2)" stroke-width="3"/><path d="M344 110 L356 124 L376 96" fill="none" stroke="var(--coal)" stroke-width="4"/>' +
        '<g fill="var(--glow)" opacity=".55"><circle class="c-drift" cx="276" cy="118" r="8"/><circle class="c-drift" cx="292" cy="98" r="5"/></g>' +
        '<g fill="var(--glow)"><circle cx="520" cy="150" r="2.4" class="c-drift"/><circle cx="178" cy="230" r="2"/></g>' +
        '</g>' +
        plate({x:166,y:386,w:388,h:74,kicker:'TOKENS THROUGH THE SECOND BOILER',value:esc(tk)+' TOKENS',sub:share+'% of the year · '+esc(steps)+' steps',size:34})
      );
    }
    const fillH=(150*shareN/100);
    return W(halo(360,220,205) + floor(448) + header +
      '<g stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M282 118 H438 V166 Q488 180 488 256 Q488 346 360 346 Q232 346 232 256 Q232 180 282 166 Z" fill="rgba(60,120,115,.16)" stroke="var(--m2)" stroke-width="4.5"/>' +
      '<path d="M246 316 Q360 352 474 316 Q462 334 360 334 Q258 334 246 316 Z" fill="var(--add)" opacity=".5"/>' +
      '<path d="M248 316 Q360 332 472 316 L472 300 Q360 312 248 300 Z" fill="var(--glow)" opacity=".28" class="c-pulse"/>' +
      '<ellipse cx="360" cy="256" rx="116" ry="42" fill="none" stroke="var(--m2)" stroke-width="5" transform="rotate(-14 360 256)"/>' +
      '<ellipse cx="360" cy="256" rx="116" ry="42" fill="none" stroke="var(--glow)" stroke-width="3" opacity=".7" transform="rotate(16 360 256)"/>' +
      '<path d="M360 322 C330 288 338 250 360 194 C378 242 400 276 388 312 C380 328 368 330 360 322 Z" fill="var(--glow)" class="c-flicker"/>' +
      '<path d="M354 306 C342 286 348 264 356 238 C368 262 374 284 366 304 Z" fill="var(--coal)"/>' +
      '<g fill="var(--add)" opacity=".7">'+[[310,256,9],[392,292,6],[414,234,8],[330,206,5],[376,182,4]].map(([x,y,r],j)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" class="'+(j%2?'c-drift':'c-pulse')+'"/>').join('')+'</g>' +
      '<rect x="306" y="60" width="108" height="64" rx="9" fill="var(--stone)" stroke="var(--m2)" stroke-width="3"/>' +
      '<text x="360" y="79" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" letter-spacing="1.5" fill="var(--faint)">SHARE OF YEAR</text>' +
      '<text x="360" y="112" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="24" font-weight="700" fill="var(--m1)">'+share+'%</text>' +
      '<path d="M192 180 H232 M488 180 H528" stroke="var(--m2)" stroke-width="4"/><path d="M196 180 V252 H224 V276 M524 180 V252 H496 V276" fill="none" stroke="var(--m3)" stroke-width="3"/>' +
      '<g transform="translate(164 208)"><circle r="24" fill="var(--stone)" stroke="var(--m2)" stroke-width="2.5"/><path d="M-10 2 L-2 10 L12 -8" fill="none" stroke="var(--glow)" stroke-width="3"/></g>' +
      '<g fill="var(--glow)"><circle cx="210" cy="130" r="2.4" class="c-drift"/><circle cx="512" cy="296" r="2.4" class="c-drift"/><circle cx="160" cy="310" r="2"/></g>' +
      '<g fill="var(--glow)" opacity=".48"><circle class="c-drift" cx="360" cy="58" r="9"/><circle class="c-drift" cx="390" cy="40" r="6"/></g>' +
      '</g>' +
      plate({x:150,y:386,w:420,h:74,kicker:'TOKENS THROUGH THE LITTLE CONDENSER',value:esc(tk)+' TOKENS',sub:share+'% of the year · '+esc(steps)+' steps',size:34})
    );
  }

  function workbench(i){
    const D = window.WORKSHOP_DATA; const totalTools = Number(D.toolCalls) || 0;
    const rankNotes = [
      { kicker:"CALLS TO THE MOST REACHED FOR TOOL", rust:"THE FIRST HAND ON THE RAIL" },
      { kicker:"CALLS TO THE SECOND MOST USED TOOL", rust:"THE SECOND HAND ON THE RAIL" },
      { kicker:"CALLS TO THE THIRD MOST USED TOOL", rust:"THE THIRD HAND ON THE RAIL" }
    ];
    const raw = (D.tools && D.tools[i]) || ["", 0];
    const key = raw[0] || "";
    const name = toolName(key);
    const nameUpper = name.toUpperCase();
    const headerName = nameUpper.length > 26 ? nameUpper.slice(0,25) + "…" : nameUpper;
    const note = rankNotes[i] || rankNotes[rankNotes.length-1];
    const it = { key, label:"TOOL 0"+(i+1)+" · "+headerName, kicker:note.kicker, rust:note.rust };
    const count = Number(raw[1]) || 0; const pct = totalTools > 0 ? (count/totalTools*100).toFixed(1) : "0.0";
    const header = '<rect x="188" y="24" width="344" height="30" rx="9" fill="var(--m4)" stroke="var(--m2)" stroke-width="2"/><text x="360" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" letter-spacing="1.8" fill="var(--cream)">'+it.label+'</text>';
    if(i===0){
      return W(halo(360,215,200) + floor(448) + header +
        '<g stroke-linecap="round" stroke-linejoin="round">' +
        '<g class="c-spin" style="transform-origin:360px 214px">'+gear(360,214,146,112,26)+'</g>' +
        '<circle cx="360" cy="214" r="72" fill="none" stroke="var(--m3)" stroke-width="3" stroke-dasharray="4 9"/>' +
        '<g transform="translate(360 224) rotate(-36)">' +
          '<path d="M-196 0 C-196 -26 -166 -44 -136 -40 L-96 -32 L-96 -14 H-64 V14 H-96 V32 L-136 40 C-166 44 -196 26 -196 0 Z" fill="var(--m2)" stroke="var(--m1)" stroke-width="3"/>' +
          '<rect x="-96" y="-12" width="300" height="24" rx="12" fill="var(--m2)" stroke="var(--m1)" stroke-width="3"/>' +
          '<path d="M186 -12 C224 -42 262 -38 280 0 C262 38 224 42 186 12 Z" fill="var(--m2)" stroke="var(--m1)" stroke-width="3"/>' +
          '<path d="M-150 -12 H-110 M120 -5 H210" stroke="var(--coal)" stroke-width="2.5" opacity=".7"/>' +
        '</g>' +
        '<g transform="translate(124 112)"><rect width="92" height="44" rx="6" fill="var(--stone)" stroke="var(--m2)" stroke-width="2.5"/><text x="16" y="29" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700" fill="var(--glow)">&gt;_</text><path d="M52 14 H76 M52 22 H68" stroke="var(--line2)" stroke-width="2.5"/></g>' +
        '<g transform="translate(518 300)"><rect width="90" height="38" rx="6" fill="var(--stone)" stroke="var(--m2)" stroke-width="2.5"/><text x="45" y="24" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="1.2" fill="var(--mint,#9ccba5)">'+esc(nameUpper.length > 10 ? nameUpper.slice(0,9) + "…" : nameUpper)+'</text></g>' +
        '<g fill="var(--glow)"><circle cx="178" cy="284" r="2.5" class="c-drift"/><circle cx="538" cy="164" r="2.2" class="c-drift"/><circle cx="576" cy="234" r="2"/></g>' +
        '</g>' +
        plate({x:150,y:386,w:420,h:74,kicker:it.kicker,value:num(count)+' CALLS',sub:pct+'% of all tool calls · '+it.rust,size:34})
      );
    }
    if(i===1){
      return W(halo(360,225,205) + floor(448) + header +
        '<g stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M228 372 V136 Q228 112 252 112 H468 Q492 112 492 136 V372 Z" fill="none" stroke="var(--m2)" stroke-width="15"/>' +
        '<rect x="150" y="368" width="420" height="30" rx="9" fill="var(--stone)" stroke="var(--m2)" stroke-width="3"/>' +
        '<rect x="250" y="286" width="220" height="60" rx="8" fill="var(--m4)" stroke="var(--m2)" stroke-width="3"/>' +
        '<rect x="276" y="296" width="168" height="38" rx="5" fill="var(--bg)" stroke="var(--glow)" stroke-width="2.5"/>' +
        '<text x="360" y="323" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="22" font-weight="700" fill="var(--glow)">&gt;_</text>' +
        '<rect x="330" y="116" width="60" height="106" rx="8" fill="var(--m3)" stroke="var(--m1)" stroke-width="3"/>' +
        '<path d="M330 142 H390 M330 168 H390 M330 194 H390" stroke="var(--glow)" stroke-width="2.5" opacity=".7"/>' +
        '<rect x="304" y="222" width="112" height="52" rx="7" fill="var(--stone)" stroke="var(--m2)" stroke-width="3"/>' +
        '<path d="M360 116 V76" stroke="var(--m2)" stroke-width="7"/><g class="c-spin" style="transform-origin:360px 70px">'+gear(360,70,46,33,12)+'</g>' +
        '<path d="M300 250 L278 268 M420 250 L442 268" stroke="var(--glow)" stroke-width="3" opacity=".8"/>' +
        '<g fill="var(--glow)"><circle cx="290" cy="338" r="4" class="c-pulse"/><circle cx="440" cy="334" r="3" class="c-drift"/><circle cx="168" cy="188" r="2.4" class="c-drift"/><circle cx="554" cy="222" r="2"/></g>' +
        '</g>' +
        plate({x:150,y:386,w:420,h:74,kicker:it.kicker,value:num(count)+' CALLS',sub:pct+'% of all tool calls · '+it.rust,size:34})
      );
    }
    const lens = '<g transform="translate(404 214)">' +
      '<path d="M84 84 L172 172" stroke="var(--m2)" stroke-width="28" stroke-linecap="round"/><path d="M92 92 L160 160" stroke="var(--m1)" stroke-width="6" stroke-linecap="round" opacity=".45"/>' +
      '<circle r="106" fill="var(--bg)" fill-opacity=".55" stroke="var(--m2)" stroke-width="15"/><circle r="106" fill="none" stroke="var(--m1)" stroke-width="3" opacity=".6"/>' +
      '<circle r="86" fill="none" stroke="var(--glow)" stroke-width="2.5" opacity=".45" class="c-pulse"/>' +
      '<path d="M-62 -56 H36 M-62 -28 H62 M-62 0 H48 M-62 28 H58 M-62 56 H26" stroke="var(--glow)" stroke-width="4" opacity=".7"/>' +
      '<path d="M-100 -60 Q-60 -100 -12 -112" fill="none" stroke="#fff5e2" stroke-width="8" stroke-linecap="round" opacity=".22"/>' +
      '</g>';
    return W(halo(360,210,200) + floor(448) + header +
      '<g stroke-linecap="round" stroke-linejoin="round">' +
      '<g transform="rotate(-5 330 232)"><rect x="156" y="104" width="388" height="250" rx="8" fill="var(--paper)" opacity=".9"/><path d="M190 142 H474 M190 170 H420 M190 198 H488 M190 226 H388 M190 254 H460 M190 282 H416 M190 310 H454" stroke="var(--ink)" stroke-width="6" opacity=".35"/><rect x="190" y="324" width="64" height="18" rx="2" fill="none" stroke="var(--ruby)" stroke-width="3" opacity=".7"/></g>' +
      lens +
      '<g fill="var(--glow)"><circle cx="174" cy="112" r="3" class="c-drift"/><circle cx="572" cy="336" r="2.4" class="c-drift"/><circle cx="120" cy="318" r="2"/></g>' +
      '</g>' +
      plate({x:150,y:386,w:420,h:74,kicker:it.kicker,value:num(count)+' CALLS',sub:pct+'% of all tool calls · '+it.rust,size:34})
    );
  }

  function library(i){
    const D = window.WORKSHOP_DATA; const tok = D.tokens;
    if(i===0){
      return W(halo(360,210,205) + floor(448) +
        '<rect x="190" y="24" width="340" height="30" rx="9" fill="var(--m4)" stroke="var(--m2)" stroke-width="2"/><text x="360" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" letter-spacing="1.8" fill="var(--cream)">ROOM III · THE DEEP ROOM</text>' +
        '<g stroke-linecap="round" stroke-linejoin="round">' +
        '<g class="c-drift"><ellipse cx="360" cy="218" rx="196" ry="74" fill="none" stroke="var(--m2)" stroke-width="2.5" transform="rotate(-24 360 218)"/><ellipse cx="360" cy="218" rx="160" ry="62" fill="none" stroke="var(--glow)" stroke-width="2" opacity=".8" transform="rotate(28 360 218)"/><ellipse cx="360" cy="218" rx="116" ry="52" fill="none" stroke="var(--m3)" stroke-width="3" transform="rotate(-55 360 218)"/></g>' +
        '<g fill="var(--glow)"><circle cx="216" cy="140" r="5"/><circle cx="500" cy="286" r="4"/><circle cx="488" cy="152" r="3" class="c-pulse"/><circle cx="236" cy="294" r="3.5" class="c-drift"/></g>' +
        '<circle cx="360" cy="218" r="64" fill="var(--bg)" stroke="var(--m2)" stroke-width="3"/><circle cx="360" cy="218" r="46" fill="var(--glow)" opacity=".14" class="c-pulse"/>' +
        '<path d="M348 252 C318 228 330 198 356 158 C374 190 398 216 382 246 C374 260 356 264 348 252 Z" fill="var(--glow)" class="c-flicker"/>' +
        '<path d="M230 320 C292 284 330 292 360 318 C390 292 428 284 490 320 L474 362 C426 334 388 344 360 368 C332 344 294 334 246 362 Z" fill="var(--stone)" stroke="var(--m2)" stroke-width="3"/>' +
        '<path d="M244 310 C294 286 330 294 360 318 C390 294 426 286 476 310 L462 346 C420 322 390 330 360 350 C330 330 300 322 258 346 Z" fill="var(--paper)"/>' +
        '<path d="M360 318 V350 M286 306 C312 298 332 304 344 314 M434 306 C408 298 388 304 376 314" fill="none" stroke="var(--m3)" stroke-width="2.5"/>' +
        '<g fill="var(--glow)"><circle cx="300" cy="154" r="2.5" class="c-drift"/><circle cx="432" cy="176" r="2" /><circle cx="260" cy="240" r="2" class="c-drift"/></g>' +
        '</g>' +
        plate({x:158,y:386,w:404,h:74,kicker:'REASONING TOKENS · THE QUIET ROOM',value:short(tok.reasoning)+' REASONING TOKENS',sub:'THOUGHT BEFORE THE FIRST WORD',size:33})
      );
    }
    if(i===1){
      const drawers = Array.from({length:12},(_,j)=>{const c=j%4, r=Math.floor(j/4); const x=240+c*64,y=170+r*48; const open=j===9; return '<rect x="'+x+'" y="'+y+'" width="56" height="40" rx="5" fill="'+(open?'var(--bg)':'var(--stone2)')+'" stroke="'+(open?'var(--glow)':'var(--m2)')+'" stroke-width="'+(open?2.5:1.8)+'"/><rect x="'+(x+14)+'" y="'+(y+10)+'" width="28" height="9" rx="2" fill="'+(open?'var(--glow)':'var(--m2)')+'" opacity=".8"/><circle cx="'+(x+28)+'" cy="'+(y+28)+'" r="3" fill="var(--m1)"/>'; }).join("");
      return W(halo(360,220,205) + floor(448) +
        '<rect x="184" y="24" width="352" height="30" rx="9" fill="var(--m4)" stroke="var(--m2)" stroke-width="2"/><text x="360" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" letter-spacing="1.8" fill="var(--cream)">ROOM III · THE ARCHIVE</text>' +
        '<g stroke-linecap="round" stroke-linejoin="round">' +
        '<rect x="214" y="150" width="292" height="206" rx="12" fill="var(--wood)" stroke="var(--m2)" stroke-width="4"/>' +
        drawers +
        '<g class="c-drift"><rect x="404" y="336" width="84" height="16" rx="4" fill="var(--glow)" opacity=".8"/><rect x="416" y="352" width="84" height="12" rx="4" fill="var(--m2)" opacity=".7"/></g>' +
        '<g transform="translate(108 154)"><rect width="98" height="44" rx="7" fill="var(--stone)" stroke="var(--m2)" stroke-width="2.5"/><text x="49" y="20" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="20" font-weight="700" fill="var(--m1)">'+esc(compact(tok.cacheRead))+'</text><text x="49" y="34" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" letter-spacing="1.4" fill="var(--glow)">CACHE READ</text></g>' +
        '<g transform="translate(514 154)"><rect width="98" height="44" rx="7" fill="var(--stone)" stroke="var(--m2)" stroke-width="2.5"/><text x="49" y="20" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="20" font-weight="700" fill="var(--m1)">'+esc(compact(tok.cacheWrite))+'</text><text x="49" y="34" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" letter-spacing="1.4" fill="var(--glow)">CACHE WRITE</text></g>' +
        '<path d="M206 176 H214 M506 176 H514" stroke="var(--m2)" stroke-width="3"/>' +
        '<g fill="var(--glow)"><circle cx="188" cy="276" r="2.4" class="c-drift"/><circle cx="544" cy="292" r="2"/></g>' +
        '</g>' +
        plate({x:152,y:386,w:416,h:74,kicker:'CACHED TOKENS KEPT · '+compact(tok.cacheRead)+' READ · '+compact(tok.cacheWrite)+' WRITTEN',value:compact(tok.cacheRead + tok.cacheWrite)+' CACHED TOKENS',sub:'THE CONTEXT KEPT WARM',size:33})
      );
    }
    return W(halo(360,220,205) + floor(448) +
      '<rect x="188" y="24" width="344" height="30" rx="9" fill="var(--m4)" stroke="var(--m2)" stroke-width="2"/><text x="360" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" letter-spacing="1.8" fill="var(--cream)">ROOM III · THE PRESS</text>' +
      '<g stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M246 376 V138 Q246 104 280 104 H440 Q474 104 474 138 V376" fill="none" stroke="var(--m2)" stroke-width="15"/>' +
      '<rect x="160" y="364" width="400" height="28" rx="9" fill="var(--stone)" stroke="var(--m2)" stroke-width="3"/>' +
      '<g class="c-spin" style="transform-origin:194px 250px">'+gear(194,250,68,50,16)+'</g>' +
      '<circle cx="194" cy="250" r="14" fill="var(--glow)" opacity=".8" class="c-pulse"/>' +
      '<rect x="292" y="114" width="136" height="42" rx="10" fill="var(--m4)" stroke="var(--m2)" stroke-width="3"/>' +
      '<text x="360" y="140" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="1.8" fill="var(--cream)">OUTPUT · TOKENS</text>' +
      '<rect x="310" y="186" width="100" height="126" rx="10" fill="var(--m3)" stroke="var(--m1)" stroke-width="3"/>' +
      '<path d="M310 220 H410 M310 254 H410 M310 288 H410" stroke="var(--glow)" stroke-width="3" opacity=".75"/>' +
      '<rect x="280" y="312" width="160" height="28" rx="7" fill="var(--stone)" stroke="var(--m2)" stroke-width="3"/>' +
      '<g transform="translate(358 346) rotate(-7)"><rect x="-112" y="-58" width="224" height="122" rx="4" fill="var(--paper)"/><path d="M-82 -32 H74 M-82 -8 H52 M-82 16 H84 M-82 40 H28" stroke="var(--ink)" stroke-width="6" opacity=".35"/><rect x="-86" y="-52" width="74" height="18" rx="2" fill="none" stroke="var(--ruby)" stroke-width="2.5" opacity=".65"/></g>' +
      '<g fill="var(--glow)"><circle cx="240" cy="146" r="2.4" class="c-drift"/><circle cx="516" cy="190" r="2.2" class="c-drift"/><circle cx="526" cy="322" r="2"/><circle cx="160" cy="142" r="2"/></g>' +
      '</g>' +
      plate({x:150,y:386,w:420,h:74,kicker:'OUTPUT TOKENS PRINTED INTO THE WORLD',value:short(tok.output)+' OUTPUT TOKENS',sub:'EVERY REPLY, PATCH AND NOTE OFF THE SAME PRESS',size:33})
    );
  }

  window.CHOSEN_PAGES = { furnace, workbench, library };
})();