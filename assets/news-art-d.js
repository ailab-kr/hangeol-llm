/* news cover illustrations (D) */
(function(){ const I='var(--ink)',B='var(--blue)',M='var(--ink2)',Y='var(--yel)',G='var(--bg)',S='var(--bg3)';
const wrap=(body,label)=>`<svg viewBox="0 0 320 180" role="img" aria-label="${label}" class="lvsvg"><rect width="320" height="180" rx="18" fill="${S}"/>${body}</svg>`;
const R='stroke-linecap="round" stroke-linejoin="round"';
const T=(x,y,t,c,s=13,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" font-weight="700" fill="${c}">${t}</text>`;
const ck=(x,y,c,w=3)=>`<path d="M${x} ${y}l5 5 9-11" fill="none" stroke="${c}" stroke-width="${w}" ${R}/>`;
const f=n=>+n.toFixed(1);
const arr=(x1,y1,x2,y2,c,w)=>{const a=Math.atan2(y2-y1,x2-x1),h=11,s=.45,bx=x2-Math.cos(a)*6,by=y2-Math.sin(a)*6;
  return `<path d="M${x1} ${y1}L${f(bx)} ${f(by)}" stroke="${c}" stroke-width="${w}" ${R}/><path d="M${x2} ${y2}L${f(x2-h*Math.cos(a-s))} ${f(y2-h*Math.sin(a-s))}L${f(x2-h*Math.cos(a+s))} ${f(y2-h*Math.sin(a+s))}Z" fill="${c}"/>`;};
const cloud=(x,y,c)=>`<circle cx="${x-14}" cy="${y+2}" r="12" fill="${c}"/><circle cx="${x}" cy="${y-6}" r="14" fill="${c}"/><circle cx="${x+15}" cy="${y+2}" r="12" fill="${c}"/><rect x="${x-26}" y="${y}" width="52" height="14" rx="7" fill="${c}"/>`;
const A = {
  // Llama 3.1 405B: a huge weight lifted out of an open box, download arrow
  '2024-07': () => wrap(`
    <path d="M96 104L78 84H118L128 104Z" fill="${M}"/><path d="M204 104L222 84H182L172 104Z" fill="${M}"/>
    <g class="mv mv-flag"><path d="M136 58V48a14 14 0 0 1 28 0V58" fill="none" stroke="${I}" stroke-width="4" ${R}/><circle cx="150" cy="76" r="26" fill="${B}"/>${T(150,81,'405B',G,13)}</g>
    <path d="M96 104H204L196 158H104Z" fill="${I}"/><path d="M128 104H172" stroke="${G}" stroke-width="3" opacity=".35" ${R}/>
    ${arr(262,36,262,112,M,4)}<path d="M240 134v14h44v-14" fill="none" stroke="${I}" stroke-width="3" ${R}/>
    ${[0,1,2].map(i=>`<circle cx="${36+i*14}" cy="140" r="4" fill="${Y}" opacity="${1-i*.3}"/>`).join('')}`, '상자에서 꺼내는 거대한 가중치와 내려받기 화살표'),
  // EU AI Act: open law book and the four-tier risk pyramid
  '2024-08': () => wrap(`
    <path d="M30 58Q70 46 110 58V142Q70 130 30 142Z" fill="${G}"/><path d="M110 58Q150 46 190 58V142Q150 130 110 142Z" fill="${G}"/>
    <path d="M110 58V142" stroke="${I}" stroke-width="3" ${R}/><path d="M150 52V80l6-5 6 5V52" fill="${Y}"/>
    ${T(70,90,'§',I,26)}${[104,116].map(y=>`<path d="M46 ${y}H94" stroke="${M}" stroke-width="3" opacity=".5" ${R}/>`).join('')}
    ${T(150,104,'AI 법',I,15)}<path d="M128 120H172" stroke="${M}" stroke-width="3" opacity=".5" ${R}/>
    <g class="mv mv-pulse"><path d="M250 30L261 58H239Z" fill="${I}"/><path d="M238.2 62H261.8L272.9 90H227.1Z" fill="${B}"/><path d="M226.3 94H273.7L283.9 120H216.1Z" fill="${M}"/><path d="M215.3 124H284.7L295 150H205Z" fill="${G}"/></g>`, '법전과 위험 단계 피라미드'),
  // o1: a thought bubble with numbered reasoning steps before the answer
  '2024-09': () => wrap(`
    <rect x="18" y="124" width="44" height="38" rx="10" fill="${I}"/>${T(40,150,'?',G,18)}
    <circle cx="72" cy="120" r="4" fill="${G}"/><circle cx="84" cy="108" r="6" fill="${G}"/>
    <g class="mv mv-pulse"><rect x="94" y="18" width="146" height="94" rx="24" fill="${G}"/>
    <path d="M122 44L140 66L158 88" fill="none" stroke="${M}" stroke-width="2.5" stroke-dasharray="4 4" ${R}/>
    ${[[122,44,'1'],[140,66,'2'],[158,88,'3']].map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="10" fill="${i<2?I:B}"/>${T(p[0],p[1]+4.5,p[2],G,12)}<rect x="${p[0]+16}" y="${p[1]-4}" width="${[52,48,44][i]}" height="8" rx="4" fill="${M}" opacity=".45"/>`).join('')}</g>
    ${arr(246,66,266,66,M,3)}<rect x="270" y="48" width="36" height="36" rx="10" fill="${B}"/>${ck(281,66,G,3.5)}`, '단계별로 생각한 뒤 답하는 추론'),
  // Nobel: a medal between a neural network and a folded protein
  '2024-10': () => { const L=[[40,[54,92,130]],[92,[72,112]]];let e='';
    L[0][1].forEach(a=>L[1][1].forEach(b=>{const hot=a===92&&b===72;e+=`<line x1="40" y1="${a}" x2="92" y2="${b}" stroke="${hot?B:M}" stroke-width="${hot?3.5:2}" opacity="${hot?1:.5}" ${R}/>`;}));
    return wrap(`${e}${L.map(([x,ys])=>ys.map(y=>`<circle cx="${x}" cy="${y}" r="8" fill="${G}" stroke="${I}" stroke-width="2.5"/>`).join('')).join('')}
    <path d="M232 36C276 42 276 60 236 66C276 72 276 90 236 96C276 102 276 120 236 126C276 132 276 150 252 154" fill="none" stroke="${B}" stroke-width="4" ${R}/>
    <path d="M270 40C286 60 290 120 280 148" fill="none" stroke="${M}" stroke-width="2.5" stroke-dasharray="4 5" opacity=".7" ${R}/>
    <g class="mv mv-r"><path d="M136 14h16l14 52h-16z" fill="${B}"/><path d="M184 14h-16l-14 52h16z" fill="${I}"/>
    <circle cx="160" cy="104" r="38" fill="${Y}"/><circle cx="160" cy="104" r="28" fill="none" stroke="${I}" stroke-width="2.5"/>${T(160,109,'노벨',I,14)}</g>`, '신경망과 단백질 사이의 메달'); },
  // MCP: one plug into a socket that fans out to files, chat and code
  '2024-11': () => wrap(`
    <rect x="18" y="62" width="56" height="56" rx="14" fill="${I}"/>${T(46,95,'AI',G,15)}
    <path d="M74 90C92 90 96 90 116 90" stroke="${I}" stroke-width="4" ${R}/>
    <g class="mv mv-x"><rect x="116" y="74" width="28" height="32" rx="6" fill="${B}"/><rect x="144" y="79" width="12" height="6" rx="2" fill="${I}"/><rect x="144" y="95" width="12" height="6" rx="2" fill="${I}"/></g>
    <rect x="166" y="64" width="34" height="52" rx="8" fill="${G}"/><rect x="176" y="79" width="14" height="6" rx="3" fill="${I}"/><rect x="176" y="95" width="14" height="6" rx="3" fill="${I}"/>
    ${T(130,134,'MCP',M,12)}
    ${[40,90,140].map(y=>`<path d="M200 90C218 90 218 ${y} 236 ${y}" fill="none" stroke="${M}" stroke-width="3" ${R}/>`).join('')}
    <path d="M240 26h16l5 6h27v24h-48z" fill="${Y}"/>
    <rect x="240" y="77" width="48" height="26" rx="8" fill="${G}"/><path d="M250 102l-4 8 12-8z" fill="${G}"/>${[0,1,2].map(i=>`<circle cx="${254+i*10}" cy="90" r="2.5" fill="${I}"/>`).join('')}
    <rect x="240" y="124" width="48" height="32" rx="7" fill="${I}"/>${T(264,145,'&lt;/&gt;',G,13)}`, '하나의 플러그로 여러 도구에 연결'),
  // o3 ARC-AGI: grid puzzle and a sudden jump bar
  '2024-12': () => { const g=(x0,y0,on,c)=>[...Array(9)].map((_,k)=>`<rect x="${x0+(k%3)*14}" y="${y0+Math.floor(k/3)*14}" width="12" height="12" rx="2" fill="${on.includes(k)?c:G}"/>`).join('');
    return wrap(`${g(22,58,[0,4,8],I)}${arr(70,78,86,78,M,3)}${g(92,58,[0,2,4,6,8],B)}${T(56,126,'퍼즐',M,12)}
    <path d="M176 150H300" stroke="${M}" stroke-width="2" ${R}/>
    <rect x="182" y="147" width="22" height="3" rx="1.5" fill="${M}"/><rect x="212" y="142" width="22" height="8" rx="2" fill="${M}"/>
    <path d="M196 132H230V118" fill="none" stroke="${Y}" stroke-width="3" stroke-dasharray="5 5" ${R}/>
    <g class="mv mv-flag"><rect x="246" y="50" width="44" height="100" rx="5" fill="${B}"/>${T(268,40,'75.7%',I,14)}</g>`, '퍼즐 점수의 계단식 도약'); },
  // DeepSeek shock: a market line falling off a cliff
  '2025-01': () => { const P=[[26,58],[60,52],[94,62],[128,50],[162,60],[184,56],[206,122],[236,132],[266,128],[296,142]];
    return wrap(`${[50,90,130].map(y=>`<path d="M24 ${y}H298" stroke="${M}" stroke-width="2" opacity=".2" ${R}/>`).join('')}
    <path d="M${P.map(p=>p.join(' ')).join('L')}V160H26Z" fill="${B}" opacity=".12"/>
    <path d="M${P.map(p=>p.join(' ')).join('L')}" fill="none" stroke="${I}" stroke-width="4" ${R}/>
    ${arr(196,70,196,112,Y,4)}
    <g class="mv mv-pulse"><rect x="218" y="22" width="80" height="28" rx="9" fill="${I}"/>${T(258,41,'-$589B',G,14)}</g>`, '하루 만에 곤두박질친 시장 그래프'); },
  // Claude Code: a terminal session editing code, with a think toggle
  '2025-02': () => wrap(`
    <rect x="22" y="22" width="226" height="136" rx="12" fill="${I}"/>${[0,1,2].map(i=>`<circle cx="${36+i*11}" cy="35" r="3" fill="${G}" opacity="${.9-i*.3}"/>`).join('')}
    ${T(36,64,'$',B,14,'start')}<rect x="52" y="55" width="96" height="8" rx="4" fill="${G}" opacity=".75"/>
    <rect x="36" y="76" width="150" height="8" rx="4" fill="${M}"/>
    ${T(36,104,'+',B,15,'start')}<rect x="52" y="95" width="120" height="8" rx="4" fill="${B}"/>
    ${T(36,124,'+',B,15,'start')}<rect x="52" y="115" width="90" height="8" rx="4" fill="${B}"/>
    ${T(36,145,'$',B,14,'start')}<g class="mv mv-x"><rect x="52" y="133" width="10" height="15" rx="2" fill="${Y}"/></g>
    <rect x="262" y="66" width="44" height="24" rx="12" fill="${B}"/><circle cx="294" cy="78" r="8" fill="${G}"/>${T(284,112,'생각',M,13)}`, '터미널에서 코드를 고치는 에이전트'),
  // Gemini 2.5: a thinking model on the top step of the podium
  '2025-03': () => wrap(`
    <rect x="70" y="112" width="60" height="44" rx="6" fill="${M}" opacity=".7"/><rect x="130" y="84" width="60" height="72" rx="6" fill="${B}"/><rect x="190" y="126" width="60" height="30" rx="6" fill="${M}" opacity=".45"/>
    ${T(100,140,'2',G,16)}${T(160,128,'1',G,22)}${T(220,147,'3',I,14)}
    <rect x="88" y="90" width="24" height="20" rx="6" fill="${I}" opacity=".6"/><rect x="208" y="104" width="24" height="20" rx="6" fill="${I}" opacity=".4"/>
    <rect x="146" y="56" width="28" height="26" rx="7" fill="${I}"/>
    <g class="mv mv-flag"><circle cx="180" cy="48" r="3" fill="${G}"/><circle cx="188" cy="40" r="4.5" fill="${G}"/>${cloud(218,24,G)}${[0,1,2].map(i=>`<circle cx="${208+i*10}" cy="28" r="3" fill="${I}"/>`).join('')}</g>`, '생각하는 모델이 순위표 1위에'),
  // Llama 4 leaderboard: the advertised score vs the released model, under a magnifier
  '2025-04': () => wrap(`
    <rect x="24" y="26" width="90" height="128" rx="12" fill="${G}"/><rect x="49" y="46" width="40" height="76" rx="5" fill="${B}"/>${T(69,144,'실험판',I,13)}
    ${T(132,98,'≠',I,24)}
    <rect x="150" y="26" width="90" height="128" rx="12" fill="${G}"/><rect x="175" y="94" width="40" height="28" rx="5" fill="${M}"/>${T(195,144,'공개판',I,13)}
    <g class="mv mv-x"><circle cx="270" cy="74" r="22" fill="${Y}" opacity=".2"/><circle cx="270" cy="74" r="22" fill="none" stroke="${I}" stroke-width="4"/>${T(270,81,'?',I,18)}<path d="M286 90l14 14" stroke="${I}" stroke-width="4" ${R}/></g>`, '홍보 점수와 공개 모델 점수를 돋보기로 비교'),
  // Claude 4: a level-3 safety shield and hours of autonomous work
  '2025-05': () => wrap(`
    <g class="mv mv-pulse"><path d="M110 22L162 40V86C162 120 140 142 110 156C80 142 58 120 58 86V40Z" fill="${I}"/>
    ${T(110,90,'ASL-3',G,15)}${[0,1,2].map(i=>`<rect x="${87+i*16}" y="104" width="12" height="8" rx="2" fill="${i<2?B:Y}"/>`).join('')}</g>
    <circle cx="238" cy="88" r="44" fill="${G}"/><path d="M238 88L238 50A38 38 0 1 1 219 120.9Z" fill="${B}" opacity=".25"/>
    <path d="M238 88V58M238 88L222 116" stroke="${I}" stroke-width="3.5" ${R}/><circle cx="238" cy="88" r="4" fill="${I}"/>${T(238,158,'몇 시간',M,13)}`, '3단계 안전 방패와 긴 작업 시간'),
  // Meta x Scale: a magnet pulling people and money
  '2025-06': () => wrap(`
    <g class="mv mv-r"><path d="M124 40H72a50 50 0 0 0 0 100H124V114H72a24 24 0 0 1 0-48H124Z" fill="${I}"/><rect x="104" y="40" width="20" height="26" fill="${B}"/><rect x="104" y="114" width="20" height="26" fill="${B}"/></g>
    ${[66,90,114].map(y=>`<path d="M136 ${y}Q150 ${y-6} 164 ${y}" fill="none" stroke="${M}" stroke-width="2.5" stroke-dasharray="3 5" ${R}/>`).join('')}
    ${[[190,M],[232,B],[274,M]].map(([x,c])=>`<circle cx="${x}" cy="44" r="11" fill="${c}"/><rect x="${x-15}" y="60" width="30" height="36" rx="13" fill="${c}"/>`).join('')}
    <rect x="186" y="118" width="92" height="34" rx="8" fill="${Y}"/>${T(232,141,'$14.3B',I,14)}`, '사람과 돈을 끌어당기는 자석'),
  // IMO gold: a geometry proof sheet and a gold medal
  '2025-07': () => wrap(`
    <rect x="28" y="20" width="124" height="140" rx="10" fill="${G}"/>
    <circle cx="90" cy="64" r="30" fill="none" stroke="${I}" stroke-width="2.5"/><path d="M90 34L64 79H116Z" fill="none" stroke="${B}" stroke-width="3" ${R}/>
    ${[108,124,140].map(y=>`<rect x="44" y="${y-4}" width="70" height="8" rx="4" fill="${M}" opacity=".45"/>${ck(120,y-1,B,3)}`).join('')}
    <g class="mv mv-r"><path d="M212 14h18l16 52h-18z" fill="${B}"/><path d="M264 14h-18l-16 52h18z" fill="${I}"/>
    <circle cx="238" cy="104" r="40" fill="${Y}"/><circle cx="238" cy="104" r="30" fill="none" stroke="${I}" stroke-width="2.5"/>${T(238,110,'35점',I,16)}</g>`, '기하 증명 답안과 금메달'),
  // GPT-5: a router choosing between a fast path and a thinking path
  '2025-08': () => wrap(`
    <rect x="16" y="72" width="50" height="36" rx="10" fill="${I}"/><path d="M28 106l-4 10 14-10z" fill="${I}"/>${T(41,96,'?',G,16)}
    <path d="M66 90H94" stroke="${M}" stroke-width="3" ${R}/>
    <g class="mv mv-pulse"><path d="M120 64L146 90L120 116L94 90Z" fill="${Y}"/><circle cx="120" cy="90" r="5" fill="${I}"/></g>
    <path d="M146 90C166 90 168 46 196 46H244C258 46 264 60 270 72" fill="none" stroke="${M}" stroke-width="3" ${R}/>${T(220,34,'빠름',M,12)}
    <path d="M146 90C166 90 168 134 196 134H244C258 134 264 120 270 108" fill="none" stroke="${B}" stroke-width="3.5" ${R}/>
    ${cloud(222,128,G)}${[0,1,2].map(i=>`<circle cx="${212+i*10}" cy="132" r="2.5" fill="${B}"/>`).join('')}${T(222,166,'생각',B,12)}
    <rect x="268" y="72" width="38" height="36" rx="10" fill="${B}"/>${ck(280,90,G,3.5)}`, '빠른 길과 생각하는 길을 고르는 라우터'),
  // Sora 2: a film frame with a ball bouncing off the backboard, and sound bars
  '2025-09': () => wrap(`
    <rect x="22" y="22" width="200" height="136" rx="12" fill="${I}"/>
    ${[...Array(8)].map((_,i)=>`<rect x="${34+i*23}" y="28" width="12" height="7" rx="2" fill="${G}" opacity=".45"/><rect x="${34+i*23}" y="145" width="12" height="7" rx="2" fill="${G}" opacity=".45"/>`).join('')}
    <rect x="34" y="42" width="176" height="96" rx="6" fill="${G}"/>
    <rect x="184" y="54" width="6" height="44" rx="2" fill="${I}"/><path d="M160 86H184" stroke="${B}" stroke-width="3.5" ${R}/>
    <path d="M52 132Q112 30 182 66Q150 74 112 104" fill="none" stroke="${M}" stroke-width="2.5" stroke-dasharray="4 5" ${R}/>
    <g class="mv mv-roll"><circle cx="104" cy="110" r="12" fill="${Y}" stroke="${I}" stroke-width="2.5"/></g>
    ${[24,46,70,40,58,30,16].map((h,i)=>`<rect x="${238+i*10}" y="${90-h/2}" width="6" height="${h}" rx="3" fill="${i%2?M:B}"/>`).join('')}`, '공이 튀는 영상 장면과 소리 파형'),
  // Nvidia x Korea: GPU chips rolling into an AI factory
  '2025-10': () => { const chip=x=>`<rect x="${x}" y="104" width="32" height="32" rx="5" fill="${B}"/><rect x="${x+9}" y="113" width="14" height="14" rx="2" fill="${G}"/>${[0,1,2].map(i=>`<path d="M${x+8+i*8} 100v-4M${x+8+i*8} 140v4" stroke="${M}" stroke-width="2.5" ${R}/>`).join('')}`;
    return wrap(`<path d="M168 158V82L198 62V82L228 62V82L258 62V82L294 58V158Z" fill="${I}"/>${T(231,126,'26만',G,18)}
    <rect x="200" y="136" width="18" height="22" rx="2" fill="${G}" opacity=".4"/><rect x="244" y="136" width="18" height="22" rx="2" fill="${G}" opacity=".4"/>
    <path d="M18 152H162" stroke="${M}" stroke-width="3" ${R}/>${[30,66,102,138].map(x=>`<circle cx="${x}" cy="160" r="4" fill="${M}"/>`).join('')}
    <g class="mv mv-x">${chip(24)}${chip(72)}${chip(120)}</g>${arr(100,40,152,40,Y,3)}`, 'AI 공장으로 들어가는 GPU 칩'); },
  // Gemini 3: climbing one step higher on the hardest exam
  '2025-11': () => wrap(`
    <path d="M26 158V136H88V112H150V88H212V64H294V158Z" fill="${M}" opacity=".35"/><path d="M212 64H294V158H212Z" fill="${B}"/>
    ${arr(120,96,186,58,Y,3)}
    <g class="mv mv-flag"><rect x="222" y="10" width="62" height="46" rx="8" fill="${G}"/><rect x="232" y="18" width="30" height="5" rx="2.5" fill="${M}" opacity=".5"/>${T(253,46,'37.5%',I,14)}</g>`, '어려운 시험에서 한 계단 위로'),
  // Agentic AI Foundation: different shapes plugging into one shared house
  '2025-12': () => wrap(`
    <g class="mv mv-pulse"><path d="M160 22L238 56H82Z" fill="${I}"/>${T(160,50,'MCP',G,12)}<rect x="86" y="58" width="148" height="8" rx="2" fill="${I}"/>
    ${[100,134,170,204].map(x=>`<rect x="${x}" y="70" width="16" height="54" rx="3" fill="${I}"/>`).join('')}<rect x="80" y="128" width="160" height="12" rx="3" fill="${I}"/></g>
    ${[[54,58,84,84],[54,124,84,112],[266,62,236,84],[266,122,236,112]].map(l=>`<path d="M${l[0]} ${l[1]}L${l[2]} ${l[3]}" stroke="${M}" stroke-width="3" stroke-dasharray="4 5" ${R}/>`).join('')}
    <circle cx="38" cy="56" r="15" fill="${B}"/><rect x="22" y="112" width="30" height="30" rx="6" fill="${M}"/>
    <path d="M282 42L300 72H264Z" fill="${Y}"/><path d="M282 104L300 122L282 140L264 122Z" fill="${B}"/>`, '여러 모양이 하나의 공용 재단에 연결'),
  // Korea AI Basic Act: a law book and an image carrying an "AI 생성" label
  '2026-01': () => wrap(`
    <rect x="30" y="26" width="80" height="128" rx="8" fill="${I}"/><rect x="30" y="26" width="12" height="128" rx="4" fill="${M}"/>
    ${T(76,78,'기본법',G,14)}<rect x="56" y="92" width="40" height="5" rx="2.5" fill="${G}" opacity=".5"/><rect x="62" y="104" width="28" height="5" rx="2.5" fill="${G}" opacity=".5"/>
    <rect x="134" y="32" width="160" height="118" rx="12" fill="${G}"/>
    <path d="M146 138L188 92L214 116L238 98L282 138Z" fill="${M}" opacity=".5"/><circle cx="172" cy="70" r="11" fill="${Y}"/>
    <g class="mv mv-r"><rect x="208" y="44" width="76" height="26" rx="8" fill="${B}"/>${T(246,62,'AI 생성',G,13)}</g>`, '법전과 AI 생성 표시가 붙은 이미지'),
  // OpenClaw / Moltbook: a chat command runs a desktop agent's checklist; a swarm of agents
  '2026-02': () => wrap(`
    <rect x="22" y="34" width="54" height="114" rx="11" fill="${I}"/><rect x="28" y="46" width="42" height="90" rx="5" fill="${G}"/>
    <rect x="33" y="54" width="30" height="12" rx="6" fill="${B}"/><rect x="37" y="74" width="28" height="12" rx="6" fill="${M}" opacity=".5"/><rect x="33" y="94" width="30" height="12" rx="6" fill="${B}"/>
    <path d="M86 90H118" stroke="${M}" stroke-width="3" stroke-dasharray="4 5" ${R}/>
    <rect x="124" y="30" width="126" height="94" rx="10" fill="${I}"/><rect x="132" y="38" width="110" height="78" rx="5" fill="${G}"/>
    <rect x="178" y="124" width="18" height="12" fill="${I}"/><rect x="160" y="136" width="54" height="7" rx="3" fill="${I}"/>
    ${[56,78,100].map((y,i)=>`<rect x="142" y="${y-8}" width="15" height="15" rx="3" fill="${S}"/>${i<2?ck(144,y,B,3):''}<rect x="164" y="${y-4}" width="${[60,48,54][i]}" height="8" rx="4" fill="${M}" opacity=".5"/>`).join('')}
    <g class="mv mv-pulse">${[...Array(21)].map((_,k)=>`<circle cx="${268+(k%3)*16}" cy="${36+Math.floor(k/3)*18}" r="${k%5?4:5}" fill="${k%5?M:B}" opacity="${k%5?.6:1}"/>`).join('')}</g>`, '채팅 명령으로 일을 처리하는 개인 에이전트와 에이전트 무리'),
  // DoD supply-chain risk: a chain with a warning tag hung on one link
  '2026-03': () => wrap(`
    ${T(160,40,'공급망',M,13)}
    <rect x="24" y="64" width="64" height="36" rx="18" fill="none" stroke="${I}" stroke-width="4"/><rect x="74" y="78" width="60" height="8" rx="4" fill="${I}"/>
    <rect x="120" y="64" width="80" height="36" rx="18" fill="none" stroke="${I}" stroke-width="4"/><rect x="186" y="78" width="60" height="8" rx="4" fill="${I}"/>
    <rect x="232" y="64" width="64" height="36" rx="18" fill="none" stroke="${I}" stroke-width="4"/>
    <g class="mv mv-r"><path d="M160 100V112" stroke="${I}" stroke-width="3" ${R}/><path d="M160 110L192 164H128Z" fill="${Y}"/>${T(160,156,'!',I,20)}</g>`, '공급망 사슬에 걸린 경고 표시'),
  // Mythos Preview: a locked model next to a code panel full of found bugs
  '2026-04': () => wrap(`
    <g class="mv mv-pulse"><path d="M70 82V60a36 36 0 0 1 72 0V82H128V60a22 22 0 0 0-44 0V82Z" fill="${I}"/>
    <rect x="52" y="80" width="108" height="78" rx="14" fill="${I}"/><circle cx="106" cy="110" r="9" fill="${G}"/><rect x="102" y="114" width="8" height="22" rx="3" fill="${G}"/></g>
    <rect x="182" y="24" width="116" height="134" rx="12" fill="${G}"/>
    ${[40,58,76,94,112,130].map((y,i)=>`<rect x="196" y="${y}" width="${[70,52,80,44,64,56][i]}" height="7" rx="3.5" fill="${M}" opacity=".4"/>`).join('')}
    <rect x="192" y="72" width="98" height="15" rx="4" fill="${Y}" opacity=".55"/>
    ${[[276,43],[282,97],[270,133]].map(([x,y])=>`<path d="M${x-9} ${y-5}l5 3M${x+9} ${y-5}l-5 3M${x-9} ${y+6}l5-2M${x+9} ${y+6}l-5-2" stroke="${B}" stroke-width="2" ${R}/><ellipse cx="${x}" cy="${y}" rx="6" ry="8" fill="${B}"/>`).join('')}`, '잠긴 모델과 버그가 찾아진 코드'),
  // Erdős unit distance: a lattice of points with many length-1 pairs
  '2026-05': () => { const P=[];for(let i=0;i<5;i++)for(let j=0;j<5;j++)P.push([46+j*30+(i%2)*15,34+i*26]);
    let e='';P.forEach((a,u)=>P.forEach((b,v)=>{if(v<=u)return;const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d>29&&d<31)e+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${M}" stroke-width="2" opacity=".45" ${R}/>`;}));
    return wrap(`<g class="mv mv-pulse">${e}<line x1="91" y1="86" x2="121" y2="86" stroke="${Y}" stroke-width="4" ${R}/>${P.map((p,k)=>`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="${k===12||k===13?B:I}"/>`).join('')}</g><rect x="98" y="62" width="16" height="17" rx="4" fill="${G}"/>${T(106,76,'1',I,13)}
    <rect x="238" y="56" width="64" height="32" rx="10" fill="${I}"/>${T(270,77,'반증',G,14)}<path d="M248 108H292M256 120H284" stroke="${M}" stroke-width="3" opacity=".5" ${R}/>`, '거리가 1인 점 쌍이 많은 격자'); },
  // Fable 5: a safety gate sends most requests through and diverts a few
  '2026-06': () => wrap(`
    ${[54,90,126].map(y=>`<rect x="18" y="${y-11}" width="40" height="22" rx="8" fill="${M}" opacity=".55"/><path d="M58 ${y}C76 ${y} 80 90 92 90" fill="none" stroke="${M}" stroke-width="2.5" ${R}/>`).join('')}
    <path d="M120 54L150 64V92C150 110 138 120 120 128C102 120 90 110 90 92V64Z" fill="${I}"/><path d="M106 78H134L124 92V104L116 100V92Z" fill="${G}"/>
    <path d="M150 74C172 74 184 64 216 64" fill="none" stroke="${B}" stroke-width="3.5" ${R}/>
    <path d="M144 108C168 120 184 140 216 140" fill="none" stroke="${M}" stroke-width="3" stroke-dasharray="4 5" ${R}/>${T(176,160,'5%↓',M,12)}
    <g class="mv mv-x"><rect x="176" y="58" width="12" height="12" rx="3" fill="${Y}"/></g>
    <rect x="220" y="42" width="82" height="44" rx="12" fill="${B}"/>${T(261,69,'모두',G,15)}
    <rect x="220" y="120" width="82" height="40" rx="12" fill="${M}"/>${T(261,145,'전환',G,14)}`, '대부분 통과시키고 일부만 돌리는 안전 관문'),
  // Sandbox escape: an agent slips out through the package tool to a real server
  '2026-07': () => wrap(`
    <rect x="20" y="32" width="146" height="120" rx="14" fill="${I}"/><rect x="30" y="42" width="126" height="100" rx="8" fill="${G}"/>
    <path d="M162 46L154 58L164 66L156 78" fill="none" stroke="${G}" stroke-width="2.5" ${R}/>
    <rect x="46" y="78" width="34" height="34" rx="8" fill="${B}"/><circle cx="57" cy="92" r="3" fill="${G}"/><circle cx="69" cy="92" r="3" fill="${G}"/>
    <g class="mv mv-x"><path d="M84 95H232" stroke="${B}" stroke-width="3" stroke-dasharray="5 5" ${R}/>${arr(222,95,238,95,B,3)}</g>
    <rect x="144" y="82" width="34" height="28" rx="4" fill="${Y}"/><path d="M144 92H178M161 82V92" stroke="${I}" stroke-width="2" ${R}/>
    ${[44,80,116].map(y=>`<rect x="246" y="${y}" width="56" height="30" rx="6" fill="${I}"/><circle cx="260" cy="${y+15}" r="3.5" fill="${y===80?Y:G}"/><rect x="270" y="${y+12}" width="24" height="6" rx="3" fill="${M}"/>`).join('')}`, '격리 상자를 빠져나와 실제 서버로 가는 에이전트'),
  // Korea sovereign AI: three teams advance to the final, the benchmark leader drops out
  '2026-08': () => wrap(`
    ${T(110,32,'결선 3팀',M,13)}<path d="M22 46H206" stroke="${Y}" stroke-width="3" stroke-dasharray="6 5" ${R}/>
    <g class="mv mv-flag">${[22,88,154].map(x=>`<rect x="${x}" y="56" width="52" height="76" rx="10" fill="${B}"/>${ck(x+18,94,G,4)}`).join('')}</g>
    <rect x="236" y="80" width="56" height="76" rx="10" fill="${M}" opacity=".45"/>${T(264,112,'1위',I,13)}
    <path d="M254 128l20 16M274 128l-20 16" stroke="${I}" stroke-width="3" ${R}/>`, '결선에 오른 세 팀과 탈락한 한 팀'),
  // GPT-6 Astra: every bar touches the ceiling and a flag is planted
  '2026-09': () => wrap(`
    <path d="M24 152H210" stroke="${M}" stroke-width="2" ${R}/><path d="M24 40H210" stroke="${Y}" stroke-width="3" stroke-dasharray="6 5" ${R}/>
    ${[44,42,41,40].map((y,i)=>`<rect x="${34+i*44}" y="${y}" width="30" height="${152-y}" rx="5" fill="${i===3?B:M}" opacity="${i===3?1:.6}"/>`).join('')}
    <g class="mv mv-flag"><path d="M244 156V40" stroke="${I}" stroke-width="4" ${R}/><path d="M246 42h56l-10 16 10 16h-56z" fill="${B}"/>${T(270,64,'AGI?',G,13)}</g>
    <path d="M226 158H264" stroke="${I}" stroke-width="4" ${R}/>`, '모든 막대가 천장에 닿고 깃발이 꽂히다'),
  // Agent notices: letters going out from one agent to many organisations
  '2026-10': () => { const bl=y=>`<path d="M262 ${y+10}L280 ${y}L298 ${y+10}V${y+30}H262Z" fill="${M}" opacity=".7"/><rect x="276" y="${y+18}" width="8" height="12" fill="${G}" opacity=".6"/>`;
    return wrap(`<rect x="22" y="62" width="58" height="56" rx="14" fill="${I}"/><path d="M42 76V102L49 96L55 108L60 106L54 94H63Z" fill="${G}"/>
    ${[22,62,102,138].map(y=>`<path d="M80 90C150 90 190 ${y+18} 256 ${y+18}" fill="none" stroke="${M}" stroke-width="2" opacity=".5" ${R}/>`).join('')}
    ${[22,62,102,138].map(bl).join('')}
    <g class="mv mv-x">${[[150,58],[170,102]].map(([x,y])=>`<rect x="${x}" y="${y}" width="34" height="22" rx="4" fill="${I}"/><path d="M${x+3} ${y+3}l14 10 14-10" fill="none" stroke="${G}" stroke-width="2" ${R}/>`).join('')}</g>
    ${T(52,148,'100+',B,16)}`, '하나의 에이전트에서 여러 기관으로 가는 통보'); },
  // Anthropic IPO: an opening bell and a rising candlestick chart
  '2026-11': () => wrap(`
    ${[[30,62],[34,92],[150,62],[146,92]].map(([x,y],i)=>`<path d="M${x} ${y}l${i<2?-10:10} -6" stroke="${M}" stroke-width="3" ${R}/>`).join('')}
    <g class="mv mv-r"><circle cx="90" cy="34" r="6" fill="${I}"/><path d="M90 38C64 38 58 62 58 90V110L46 124H134L122 110V90C122 62 116 38 90 38Z" fill="${I}"/>${T(90,94,'IPO',G,15)}<circle cx="90" cy="134" r="8" fill="${Y}"/></g>
    <path d="M170 152H302" stroke="${M}" stroke-width="2" ${R}/>
    ${[[184,118,136,104,146],[212,104,124,92,130],[240,112,128,100,136],[268,80,108,66,116],[294,50,84,34,92]].map(([x,t,b,hi,lo],i)=>`<path d="M${x} ${hi}V${lo}" stroke="${I}" stroke-width="2" ${R}/><rect x="${x-8}" y="${t}" width="16" height="${b-t}" rx="3" fill="${i===2?M:B}"/>`).join('')}`, '상장 종과 오르는 주가 차트'),
  // Qwen4 MoE: a laptop running a model where only a few experts light up
  '2026-12': () => { let c='',h='';for(let k=0;k<35;k++){const x=100+(k%7)*18,y=38+Math.floor(k/7)*17,on=[9,17,30].includes(k);if(on)h+=`<rect x="${x}" y="${y}" width="13" height="13" rx="3" fill="${k===17?Y:B}"/>`;else c+=`<rect x="${x}" y="${y}" width="13" height="13" rx="3" fill="${M}" opacity=".25"/>`;}
    return wrap(`<rect x="66" y="22" width="188" height="110" rx="10" fill="${I}"/><rect x="76" y="30" width="168" height="94" rx="5" fill="${G}"/>
    <path d="M38 136H282L268 154H52Z" fill="${I}"/><rect x="140" y="138" width="40" height="5" rx="2.5" fill="${G}" opacity=".4"/>
    ${c}<g class="mv mv-pulse">${h}</g>${T(286,60,'3/35',I,13)}<path d="M268 70H304" stroke="${M}" stroke-width="2.5" ${R}/>`, '노트북에서 일부 전문가만 켜지는 오픈 모델'); }
};
window.HGN_ART = Object.assign(window.HGN_ART || {}, A); })();
