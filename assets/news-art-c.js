/* news cover illustrations (C) */
(function(){ const I='var(--ink)',YI='#14171f',B='var(--blue)',M='var(--ink2)',Y='var(--yel)',G='var(--bg)',S='var(--bg3)';
const wrap=(body,label)=>`<svg viewBox="0 0 320 180" role="img" aria-label="${label}" class="lvsvg"><rect width="320" height="180" rx="18" fill="${S}"/>${body}</svg>`;
const f=n=>+n.toFixed(1);
const T=(x,y,s,c,z=13,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${z}" font-weight="700" fill="${c}">${s}</text>`;
// straight arrow with a solid head
const arr=(x1,y1,x2,y2,c,w)=>{const a=Math.atan2(y2-y1,x2-x1),h=11,s=.45;
  const bx=x2-Math.cos(a)*6,by=y2-Math.sin(a)*6;
  return `<path d="M${x1} ${y1}L${f(bx)} ${f(by)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2} ${y2}L${f(x2-h*Math.cos(a-s))} ${f(y2-h*Math.sin(a-s))}L${f(x2-h*Math.cos(a+s))} ${f(y2-h*Math.sin(a+s))}Z" fill="${c}"/>`;};
// thumb icon centred at cx,cy (up or down)
const thumb=(cx,cy,up,c)=>`<g${up?'':` transform="rotate(180 ${cx} ${cy})"`}><rect x="${cx-6}" y="${cy-2}" width="15" height="12" rx="3" fill="${c}"/><rect x="${cx-4}" y="${cy-12}" width="6" height="13" rx="3" fill="${c}"/><rect x="${cx-12}" y="${cy-1}" width="4" height="11" rx="1.5" fill="${c}"/></g>`;
// sound bars
const bars=(x,cy,n,step,c,hs)=>[...Array(n)].map((_,i)=>{const h=hs[i%hs.length];return `<rect x="${x+i*step}" y="${cy-h/2}" width="${Math.max(3,step-4)}" height="${h}" rx="2" fill="${c}"/>`;}).join('');
const A = {
  // InstructGPT: people pick the better of two answers
  '2022-01': () => wrap(`
    <rect x="30" y="22" width="110" height="92" rx="12" fill="${G}"/><rect x="180" y="22" width="110" height="92" rx="12" fill="${G}"/>
    ${[[42,80],[58,62],[74,72],[90,50]].map(([y,w])=>`<rect x="44" y="${y}" width="${w}" height="7" rx="3.5" fill="${B}" opacity=".75"/><rect x="194" y="${y}" width="${w-10}" height="7" rx="3.5" fill="${M}" opacity=".45"/>`).join('')}
    <circle cx="160" cy="68" r="13" fill="${Y}"/>${T(160,73,'&gt;',YI,14)}
    <g class="mv mv-flag"><circle cx="85" cy="140" r="20" fill="${B}"/>${thumb(84,141,1,G)}</g>
    <circle cx="235" cy="140" r="20" fill="${M}" opacity=".55"/>${thumb(236,139,0,G)}`, '두 답 중 더 나은 답에 엄지를 올리는 사람 평가'),
  // AlphaCode: code window and a rank track at top 54%
  '2022-02': () => wrap(`
    <rect x="22" y="24" width="150" height="132" rx="12" fill="${I}"/>${[0,1,2].map(i=>`<circle cx="${36+i*10}" cy="38" r="3" fill="${G}" opacity="${1-i*.3}"/>`).join('')}
    ${[[36,56,56,B,1],[50,72,80,G,.6],[50,88,52,G,.6],[64,104,70,Y,1],[64,120,44,G,.6],[36,136,30,G,.6]].map(([x,y,w,c,o])=>`<rect x="${x}" y="${y}" width="${w}" height="8" rx="4" fill="${c}" opacity="${o}"/>`).join('')}
    <rect x="192" y="84" width="108" height="14" rx="7" fill="${G}"/>
    ${[...Array(9)].map((_,i)=>`<circle cx="${200+i*11.5}" cy="91" r="3" fill="${M}" opacity=".5"/>`).join('')}
    <g class="mv mv-x"><path d="M242 84V64" stroke="${I}" stroke-width="3" stroke-linecap="round"/><circle cx="242" cy="56" r="11" fill="${B}"/><circle cx="242" cy="56" r="4" fill="${G}"/></g>
    ${T(246,126,'상위 54%',I,14)}`, '코드 창과 대회 순위의 한가운데 핀'),
  // Chinchilla: data and model size balanced
  '2022-03': () => wrap(`
    <path d="M160 64V150" stroke="${I}" stroke-width="4" stroke-linecap="round"/><rect x="128" y="148" width="64" height="10" rx="5" fill="${I}"/>
    <g class="mv mv-r"><path d="M66 60H254" stroke="${I}" stroke-width="4" stroke-linecap="round"/>
    <path d="M66 60L42 124M66 60L90 124M254 60L230 124M254 60L278 124" stroke="${M}" stroke-width="2" stroke-linecap="round"/>
    <rect x="36" y="122" width="60" height="6" rx="3" fill="${I}"/><rect x="224" y="122" width="60" height="6" rx="3" fill="${I}"/>
    ${[0,1,2,3].map(i=>`<rect x="48" y="${112-i*9}" width="36" height="7" rx="2" fill="${i%2?G:B}"/>`).join('')}
    <rect x="238" y="90" width="32" height="32" rx="6" fill="${I}"/>${[[246,98],[262,98],[246,114],[262,114],[254,106]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2.5" fill="${G}"/>`).join('')}
    <circle cx="160" cy="60" r="7" fill="${Y}" stroke="${I}" stroke-width="2.5"/></g>
    ${T(66,154,'데이터',M,12)}${T(254,154,'모델',M,12)}`, '데이터와 모델 크기가 균형을 이룬 저울'),
  // PaLM: one model spread over thousands of chips
  '2022-04': () => wrap(`
    <g class="mv mv-pulse"><rect x="100" y="18" width="120" height="40" rx="12" fill="${B}"/>${T(160,44,'540B',G,16)}</g>
    <path d="M160 58V70M50 70H270M50 70V80M110 70V80M170 70V80M230 70V80" stroke="${M}" stroke-width="2" stroke-linecap="round" fill="none"/>
    ${[...Array(4)].map((_,r)=>[...Array(12)].map((_,c)=>`<rect x="${42+c*20}" y="${84+r*18}" width="14" height="13" rx="3" fill="${I}"/><rect x="${46+c*20}" y="${88+r*18}" width="6" height="5" rx="1" fill="${(r*12+c)%7?M:Y}"/>`).join('')).join('')}
    ${T(296,166,'칩 6,144',M,12,'end')}`, '수많은 칩 위에 나눠 실은 거대 모델'),
  // Gato: one network, many tasks
  '2022-05': () => wrap(`
    <path d="M136 76L96 52M184 76L224 52M136 104L96 128M184 104L224 128" stroke="${M}" stroke-width="2.5" stroke-dasharray="4 4" stroke-linecap="round"/>
    <rect x="32" y="26" width="64" height="44" rx="10" fill="${G}"/><rect x="224" y="26" width="64" height="44" rx="10" fill="${G}"/><rect x="32" y="110" width="64" height="44" rx="10" fill="${G}"/><rect x="224" y="110" width="64" height="44" rx="10" fill="${G}"/>
    <rect x="46" y="38" width="36" height="20" rx="10" fill="${I}"/><rect x="52" y="46" width="11" height="4" fill="${G}"/><rect x="55.5" y="42.5" width="4" height="11" fill="${G}"/><circle cx="72" cy="45" r="2.5" fill="${Y}"/><circle cx="76" cy="51" r="2.5" fill="${G}"/>
    <rect x="238" y="36" width="36" height="20" rx="8" fill="${B}"/><path d="M246 55l-4 8 10-8z" fill="${B}"/>${[248,256,264].map(x=>`<circle cx="${x}" cy="46" r="2" fill="${G}"/>`).join('')}
    <rect x="46" y="120" width="36" height="24" rx="4" fill="${I}"/><path d="M49 141L60 128L67 135L73 130L79 141Z" fill="${G}"/><circle cx="74" cy="125" r="3" fill="${Y}"/>
    <rect x="234" y="144" width="22" height="6" rx="2" fill="${I}"/><path d="M245 144V128L266 121" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="245" cy="128" r="3.5" fill="${Y}"/><path d="M266 121l7-5M266 121l7 4" stroke="${I}" stroke-width="3" stroke-linecap="round"/><rect x="266" y="136" width="12" height="10" rx="2" fill="${B}"/>
    <g class="mv mv-spin">${[...Array(12)].map((_,i)=>{const a=i*Math.PI/6;return `<rect x="${f(160+34*Math.cos(a)-3)}" y="${f(90+34*Math.sin(a)-3)}" width="6" height="6" rx="1.5" fill="${B}" opacity="${i%3?.5:1}"/>`;}).join('')}</g>
    <circle cx="160" cy="90" r="24" fill="${I}"/>${T(160,95,'604',G,14)}`, '하나의 신경망이 게임·대화·그림·로봇 팔을 함께 다룸'),
  // LaMDA: a convincing chat that looks like a mind
  '2022-06': () => wrap(`
    <rect x="24" y="28" width="134" height="124" rx="14" fill="${G}"/>
    <rect x="36" y="42" width="78" height="20" rx="10" fill="${M}" opacity=".5"/><rect x="74" y="72" width="72" height="20" rx="10" fill="${B}"/><rect x="36" y="102" width="98" height="38" rx="12" fill="${I}"/>
    ${[[46,114,60],[46,126,44]].map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="6" rx="3" fill="${G}" opacity=".7"/>`).join('')}
    <circle cx="170" cy="112" r="5" fill="${G}"/><circle cx="186" cy="100" r="7" fill="${G}"/>
    <circle cx="214" cy="74" r="22" fill="${G}"/><circle cx="242" cy="58" r="26" fill="${G}"/><circle cx="268" cy="78" r="20" fill="${G}"/><circle cx="240" cy="90" r="22" fill="${G}"/>
    <path d="M240 90C226 80 224 66 233 63C237 62 240 65 240 68C240 65 243 62 247 63C256 66 254 80 240 90Z" fill="${B}"/>
    <g class="mv mv-pulse"><circle cx="280" cy="134" r="17" fill="${Y}"/>${T(280,141,'?',YI,20)}</g>`, '대화 창에서 피어오른 마음 같은 생각 풍선과 물음표'),
  // BLOOM: many collaborators release an open model
  '2022-07': () => { const P=[[40,52],[76,52],[58,92],[40,132],[76,132],[244,52],[280,52],[262,92],[244,132],[280,132]];
    return wrap(`
    ${P.map(([x,y],i)=>{const c=[M,I,B][i%3];return `<circle cx="${x}" cy="${y-8}" r="7" fill="${c}"/><path d="M${x-11} ${y+14}a11 11 0 0 1 22 0Z" fill="${c}"/>`;}).join('')}
    <path d="M120 98L104 80H140L152 98Z" fill="${M}"/><path d="M200 98L216 80H180L168 98Z" fill="${M}"/>
    <rect x="120" y="96" width="80" height="60" rx="8" fill="${I}"/>${T(160,134,'176B',G,15)}
    <g class="mv mv-flag">${arr(160,86,160,26,B,5)}</g>`, '여러 사람이 함께 만들어 활짝 연 모델 상자'); },
  // Stable Diffusion: noise turns into a picture on a home PC
  '2022-08': () => wrap(`
    <rect x="66" y="18" width="188" height="118" rx="12" fill="${I}"/><rect x="76" y="28" width="168" height="98" rx="6" fill="${G}"/>
    <path d="M146 136h28l6 14h-40z" fill="${I}"/><rect x="122" y="148" width="76" height="9" rx="4.5" fill="${I}"/>
    ${[...Array(9)].map((_,r)=>[...Array(7)].map((_,c)=>{const v=(r*37+c*17)%7;return `<rect x="${86+c*9}" y="${36+r*9}" width="7" height="7" rx="1.5" fill="${v%3?M:B}" opacity="${f(.2+v*.1)}"/>`;}).join('')).join('')}
    <path d="M152 70l7 7-7 7" fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="mv mv-pulse"><rect x="166" y="36" width="70" height="80" rx="4" fill="${S}"/><path d="M166 116L189 78L204 97L216 84L236 116Z" fill="${B}"/><circle cx="218" cy="56" r="9" fill="${Y}"/></g>`, '집 컴퓨터 화면에서 잡음이 그림으로 바뀜'),
  // Whisper: sound becomes text
  '2022-09': () => wrap(`
    <g class="mv mv-pulse">${bars(26,82,13,10,B,[14,30,52,36,20,60,44,24,40,66,30,18,26])}</g>
    ${T(84,150,'68만 시간',M,13)}
    ${arr(160,82,186,82,I,3)}
    <rect x="196" y="28" width="104" height="112" rx="12" fill="${G}"/>
    ${[[96,I,1],[70,M,.5],[84,M,.5],[58,M,.5],[76,M,.5]].map(([w,c,o],i)=>`<rect x="${210}" y="${46+i*18}" width="${w-20}" height="8" rx="4" fill="${c}" opacity="${o}"/>`).join('')}`, '소리 파형이 자막 글자로 바뀜'),
  // US export controls: chips locked at the border
  '2022-10': () => wrap(`
    <rect x="34" y="54" width="72" height="72" rx="10" fill="${I}"/><rect x="52" y="72" width="36" height="36" rx="4" fill="${B}"/>
    ${[0,1,2,3].map(i=>{const p=64+i*16;return `<path d="M${p} 46V54M${p} 126V134M26 ${p}H34M106 ${p}H114" stroke="${M}" stroke-width="3" stroke-linecap="round"/>`;}).join('')}
    <path d="M124 90H176" stroke="${M}" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/>
    <path d="M188 24V156" stroke="${I}" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 8"/>
    <g class="mv mv-pulse"><path d="M220 86V70a24 24 0 0 1 48 0V86" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"/><path d="M228 86V70a16 16 0 0 1 32 0V86" fill="none" stroke="${I}" stroke-width="4"/>
    <rect x="206" y="84" width="76" height="62" rx="12" fill="${I}"/><circle cx="244" cy="110" r="8" fill="${Y}"/><rect x="241" y="114" width="6" height="16" rx="3" fill="${Y}"/></g>`, '국경선 앞에서 자물쇠에 막힌 반도체 칩'),
  // ChatGPT: a chat bubble with a blinking cursor
  '2022-11': () => wrap(`
    <rect x="30" y="22" width="206" height="86" rx="18" fill="${G}"/><path d="M58 106l-8 16 26-16z" fill="${G}"/>
    <rect x="50" y="40" width="150" height="9" rx="4.5" fill="${I}" opacity=".85"/><rect x="50" y="58" width="128" height="9" rx="4.5" fill="${M}" opacity=".5"/><rect x="50" y="76" width="70" height="9" rx="4.5" fill="${M}" opacity=".5"/>
    <g class="mv mv-pulse"><rect x="126" y="72" width="5" height="18" rx="2" fill="${B}"/></g>
    <rect x="30" y="128" width="260" height="34" rx="17" fill="${I}"/><rect x="48" y="141" width="110" height="8" rx="4" fill="${G}" opacity=".35"/>
    <circle cx="272" cy="145" r="12" fill="${B}"/><path d="M272 151V139M266 144l6-6 6 6" fill="none" stroke="${G}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="268" cy="62" r="29" fill="${Y}"/>${T(268,66.5,'100만',YI,12.5)}`, '깜박이는 커서가 있는 대화 말풍선과 입력창'),
  // Constitutional AI: a list of principles, the model rewrites its answer
  '2022-12': () => wrap(`
    <rect x="24" y="22" width="100" height="136" rx="10" fill="${G}"/><rect x="24" y="22" width="100" height="26" rx="10" fill="${I}"/><rect x="24" y="38" width="100" height="10" fill="${I}"/>
    <rect x="46" y="31" width="56" height="7" rx="3.5" fill="${G}" opacity=".6"/>
    ${[0,1,2].map(i=>`${T(42,76+i*28,i+1,B,13)}<rect x="54" y="${67+i*28}" width="${[56,48,52][i]}" height="8" rx="4" fill="${M}" opacity=".5"/>`).join('')}
    ${arr(132,90,150,90,M,3)}
    <rect x="160" y="34" width="138" height="112" rx="12" fill="${G}"/>
    <rect x="176" y="56" width="98" height="8" rx="4" fill="${M}" opacity=".45"/><path d="M172 60H280" stroke="${I}" stroke-width="3" stroke-linecap="round"/>
    <rect x="176" y="80" width="104" height="8" rx="4" fill="${B}"/><rect x="176" y="100" width="72" height="8" rx="4" fill="${B}"/>
    <g class="mv mv-r"><path d="M254 128L280 102L288 110L262 136Z" fill="${Y}"/><path d="M254 128L262 136L250 140Z" fill="${I}"/></g>`, '원칙 목록을 보고 스스로 답을 고쳐 쓰기'),
  // 100M users in two months: a rocket curve
  '2023-01': () => wrap(`
    <path d="M30 20V150H298" fill="none" stroke="${M}" stroke-width="2" stroke-linecap="round"/>
    <path d="M30 42H298" stroke="${Y}" stroke-width="2.5" stroke-dasharray="6 5" stroke-linecap="round"/>${T(296,34,'1억',I,13,'end')}
    <path d="M34 148C130 146 210 124 288 64" fill="none" stroke="${M}" stroke-width="3" stroke-dasharray="5 6" stroke-linecap="round" opacity=".7"/>
    <path d="M34 148C160 148 240 140 288 116" fill="none" stroke="${M}" stroke-width="3" stroke-dasharray="5 6" stroke-linecap="round" opacity=".5"/>
    <path d="M34 148C58 146 72 110 84 50" fill="none" stroke="${B}" stroke-width="4" stroke-linecap="round"/>
    <g class="mv mv-flag"><g transform="translate(90 40) rotate(18)"><path d="M0 -18C7 -11 8 0 6 9H-6C-8 0 -7 -11 0 -18Z" fill="${I}"/><circle cy="-5" r="3" fill="${G}"/><path d="M-6 3L-11 12H-5ZM6 3L11 12H5Z" fill="${I}"/><path d="M-4 10H4L0 20Z" fill="${Y}"/></g></g>
    ${T(84,168,'2개월',M,12)}`, '두 달 만에 1억 선을 뚫고 솟는 로켓 곡선'),
  // LLaMA: a small model on the top step
  '2023-02': () => wrap(`
    <rect x="40" y="136" width="76" height="22" rx="4" fill="${M}" opacity=".35"/>
    <rect x="120" y="108" width="80" height="50" rx="4" fill="${I}"/>${T(160,140,'1',G,18)}
    <rect x="204" y="128" width="76" height="30" rx="4" fill="${M}" opacity=".6"/>${T(242,148,'2',G,15)}
    <rect x="212" y="52" width="60" height="76" rx="8" fill="${M}"/>${T(242,95,'175B',G,13)}
    <g class="mv mv-flag"><rect x="140" y="68" width="40" height="40" rx="7" fill="${B}"/>${T(160,93,'13B',G,13)}
    <path d="M154 42L160 54L166 42" fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="160" cy="32" r="10" fill="${Y}"/></g>`, '작은 모델이 큰 모델보다 높은 시상대에'),
  // GPT-4: exam paper with a top-10% stamp
  '2023-03': () => wrap(`
    <rect x="50" y="16" width="150" height="148" rx="10" fill="${G}"/><rect x="66" y="30" width="90" height="10" rx="5" fill="${I}"/>
    ${[0,1,2,3].map(i=>`<path d="M68 ${66+i*24}l5 5 9-11" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="92" y="${63+i*24}" width="${[80,64,72,56][i]}" height="7" rx="3.5" fill="${M}" opacity=".5"/>`).join('')}
    <g class="mv mv-r"><circle cx="250" cy="60" r="36" fill="${Y}"/>${T(250,50,'상위',YI,13)}${T(250,79,'10%',YI,19)}</g>
    <rect x="222" y="110" width="66" height="48" rx="8" fill="${I}"/><path d="M228 152L246 128L258 142L266 134L282 152Z" fill="${G}"/><circle cx="270" cy="122" r="5" fill="${Y}"/>`, '시험지 위의 상위 10% 도장과 그림 입력'),
  // Italy: service switched off, then back on
  '2023-04': () => wrap(`
    <rect x="26" y="26" width="152" height="128" rx="14" fill="${G}"/>
    <rect x="40" y="42" width="90" height="20" rx="10" fill="${M}" opacity=".5"/><rect x="74" y="72" width="90" height="20" rx="10" fill="${B}"/><rect x="40" y="102" width="70" height="20" rx="10" fill="${M}" opacity=".5"/>
    <circle cx="154" cy="128" r="16" fill="${Y}"/>${T(154,133,'13+',YI,12)}
    <rect x="212" y="30" width="76" height="34" rx="17" fill="${M}" opacity=".45"/><circle cx="229" cy="47" r="13" fill="${G}"/>${T(250,84,'3월 차단',M,12)}
    <g class="mv mv-pulse"><rect x="212" y="102" width="76" height="34" rx="17" fill="${B}"/><circle cx="271" cy="119" r="13" fill="${G}"/></g>${T(250,156,'4월 재개',I,12)}`, '꺼졌다가 다시 켜진 대화 서비스 스위치'),
  // Hinton: walks out the door and sounds the alarm
  '2023-05': () => wrap(`
    <rect x="24" y="26" width="84" height="132" rx="8" fill="${I}"/><rect x="34" y="36" width="64" height="122" fill="${G}"/>
    <path d="M34 36L64 46V150L34 158Z" fill="${M}"/><circle cx="58" cy="100" r="3" fill="${Y}"/>
    <g class="mv mv-r"><rect x="132" y="78" width="16" height="26" rx="4" fill="${I}"/><path d="M146 80L212 52V130L146 102Z" fill="${I}"/><rect x="158" y="100" width="8" height="22" rx="3" fill="${M}"/></g>
    <path d="M226 74Q238 91 226 108M240 64Q258 91 240 118" fill="none" stroke="${B}" stroke-width="4" stroke-linecap="round"/>
    <path d="M280 20L304 62H256Z" fill="${Y}" stroke="${Y}" stroke-width="4" stroke-linejoin="round"/>${T(280,57,'!',YI,20)}`, '문을 나서며 확성기로 위험을 경고'),
  // EU Parliament: hemicycle vote and gavel
  '2023-06': () => { let d=''; [[40,8],[56,11],[72,14],[88,17],[104,20]].forEach(([r,n])=>{for(let i=0;i<n;i++){const t=i/(n-1),a=Math.PI*(1-t),c=t<.8?B:t<.86?I:M;d+=`<circle cx="${f(150+r*Math.cos(a))}" cy="${f(144-r*Math.sin(a))}" r="4.5" fill="${c}" opacity="${c===M?.55:1}"/>`;}});
    return wrap(`${d}${T(150,140,'499',I,18)}
    <path d="M40 156H260" stroke="${M}" stroke-width="2" stroke-linecap="round"/>
    <g class="mv mv-r"><g transform="rotate(-28 284 54)"><rect x="276" y="50" width="7" height="40" rx="3" fill="${M}"/><rect x="262" y="32" width="42" height="18" rx="5" fill="${I}"/><rect x="268" y="30" width="5" height="22" rx="1.5" fill="${Y}"/><rect x="293" y="30" width="5" height="22" rx="1.5" fill="${Y}"/></g></g>
    <rect x="266" y="140" width="40" height="10" rx="4" fill="${I}"/>`, '반원형 의회의 찬성 표와 의사봉'); },
  // Llama 2: open models, free for business
  '2023-07': () => wrap(`
    <path d="M20 152H300" stroke="${M}" stroke-width="2" stroke-linecap="round"/>
    <rect x="24" y="114" width="38" height="38" rx="6" fill="${I}"/>${T(43,138,'7B',G,12)}
    <rect x="70" y="100" width="50" height="52" rx="7" fill="${I}"/>${T(95,131,'13B',G,13)}
    <rect x="128" y="78" width="66" height="74" rx="8" fill="${I}"/>${T(161,120,'70B',G,15)}
    <g class="mv mv-x">${arr(200,116,226,116,B,4)}</g>
    <path d="M252 98V86h26v12" fill="none" stroke="${B}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="234" y="96" width="62" height="54" rx="8" fill="${B}"/><rect x="259" y="112" width="12" height="9" rx="2" fill="${Y}"/>
    <rect x="230" y="34" width="70" height="28" rx="14" fill="${Y}"/>${T(265,53,'무료',YI,13)}`, '세 크기 모델 상자가 무료로 회사 가방에 담김'),
  // HyperCLOVA X: Korean-first model and search
  '2023-08': () => wrap(`
    <g class="mv mv-pulse"><rect x="28" y="22" width="156" height="80" rx="22" fill="${B}"/><path d="M60 100l-8 18 26-18z" fill="${B}"/>${T(106,72,'한국어',G,26)}</g>
    <rect x="204" y="34" width="92" height="52" rx="16" fill="${G}"/><rect x="218" y="50" width="62" height="7" rx="3.5" fill="${M}" opacity=".5"/><rect x="218" y="64" width="44" height="7" rx="3.5" fill="${M}" opacity=".5"/>
    <rect x="96" y="124" width="200" height="36" rx="18" fill="${G}"/><circle cx="120" cy="140" r="7" fill="none" stroke="${I}" stroke-width="3"/><path d="M125 145l6 6" stroke="${I}" stroke-width="3" stroke-linecap="round"/>
    <rect x="142" y="138" width="90" height="7" rx="3.5" fill="${M}" opacity=".5"/><rect x="262" y="130" width="24" height="24" rx="12" fill="${I}"/>`, '한국어 말풍선과 검색창'),
  // ChatGPT sees, hears and speaks
  '2023-09': () => wrap(`
    <path d="M26 52V36h16M114 36h16v16M130 116v16h-16M42 132H26v-16" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="40" y="48" width="76" height="72" rx="6" fill="${G}"/><path d="M40 120L66 82L82 102L94 90L116 120Z" fill="${B}"/><circle cx="96" cy="66" r="8" fill="${Y}"/>
    <rect x="152" y="50" width="24" height="42" rx="12" fill="${I}"/><path d="M146 78a18 18 0 0 0 36 0M164 96V112M152 114H176" fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round"/>
    <g class="mv mv-pulse"><rect x="200" y="58" width="100" height="56" rx="20" fill="${B}"/><path d="M276 112l10 16-24-14z" fill="${B}"/>${bars(216,86,8,9,G,[10,22,32,18,28,14,24,10])}</g>`, '사진을 보고 목소리를 듣고 말로 답함'),
  // US executive order: compute above 10^26 must report
  '2023-10': () => wrap(`
    <path d="M26 152H214" stroke="${M}" stroke-width="2" stroke-linecap="round"/>
    ${[30,46,64,86].map((h,i)=>`<rect x="${34+i*36}" y="${152-h}" width="26" height="${h}" rx="4" fill="${M}" opacity=".5"/>`).join('')}
    <rect x="178" y="34" width="26" height="118" rx="4" fill="${B}"/>
    <path d="M26 62H214" stroke="${Y}" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/>${T(30,54,'10²⁶',I,14,'start')}
    ${arr(210,40,234,52,I,3)}
    <g class="mv mv-flag"><rect x="242" y="40" width="54" height="68" rx="7" fill="${G}"/><rect x="252" y="52" width="34" height="8" rx="4" fill="${I}"/>${[0,1,2].map(i=>`<rect x="252" y="${70+i*12}" width="${[30,24,28][i]}" height="6" rx="3" fill="${M}" opacity=".5"/>`).join('')}</g>`, '계산량 막대가 10²⁶ 기준선을 넘으면 보고서 제출'),
  // OpenAI board crisis: the crown leaves and comes back
  '2023-11': () => wrap(`
    <path d="M124 52C74 44 46 66 46 98" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6"/><path d="M39 90L46 103L53 90Z" fill="${B}"/>
    <path d="M274 98C274 66 248 44 200 50" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round"/><path d="M206 43L193 51L207 57Z" fill="${B}"/>
    <g class="mv mv-flag"><path d="M136 72L131 36L147 50L160 28L173 50L189 36L184 72Z" fill="${Y}"/><circle cx="160" cy="60" r="4" fill="${B}"/><circle cx="144" cy="62" r="3" fill="${I}"/><circle cx="176" cy="62" r="3" fill="${I}"/></g>
    ${[88,124,160,196,232].map(x=>`<circle cx="${x}" cy="112" r="10" fill="${M}" opacity=".5"/>`).join('')}
    <rect x="62" y="122" width="196" height="16" rx="8" fill="${I}"/><rect x="82" y="138" width="8" height="18" rx="3" fill="${I}"/><rect x="230" y="138" width="8" height="18" rx="3" fill="${I}"/>
    <rect x="266" y="110" width="40" height="50" rx="6" fill="${G}"/>${T(286,128,'745',B,12)}${[0,1].map(i=>`<path d="M274 ${140+i*10}h24" stroke="${M}" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>`).join('')}`, '이사회 탁자를 떠났다 돌아온 왕관'),
  // Gemini: MMLU gauge at 90%, just past the expert mark
  '2023-12': () => wrap(`
    <path d="M64 140A96 96 0 0 1 256 140" fill="none" stroke="${G}" stroke-width="18" stroke-linecap="round"/>
    <path d="M64 140A96 96 0 0 1 251.3 110.3" fill="none" stroke="${B}" stroke-width="18" stroke-linecap="round"/>
    <path d="M237.8 114.2L266.3 104.7" stroke="${Y}" stroke-width="4" stroke-linecap="round"/>${T(286,92,'전문가',M,12)}
    <g class="mv mv-r"><path d="M160 140L226 116" stroke="${I}" stroke-width="4" stroke-linecap="round"/><circle cx="160" cy="140" r="8" fill="${I}"/></g>
    ${T(160,112,'90%',I,26)}${T(160,166,'MMLU',M,12)}`, '90%를 가리키는 점수 계기판과 전문가 눈금'),
  // Galaxy AI: live call translation on a phone
  '2024-01': () => wrap(`
    <rect x="118" y="14" width="84" height="152" rx="16" fill="${I}"/><rect x="126" y="26" width="68" height="128" rx="8" fill="${G}"/>
    <circle cx="160" cy="52" r="11" fill="${M}" opacity=".6"/><rect x="140" y="70" width="40" height="6" rx="3" fill="${M}" opacity=".5"/>
    <g class="mv mv-spin"><circle cx="160" cy="108" r="18" fill="${Y}"/><path d="M150 102h16l-4-4M170 114h-16l4 4" fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>
    <rect x="16" y="34" width="92" height="40" rx="14" fill="${G}"/><path d="M96 72l12 10-2-12z" fill="${G}"/>${T(62,59,'안녕하세요',I,13)}
    <rect x="212" y="110" width="92" height="40" rx="14" fill="${B}"/><path d="M224 112l-12-10 2 12z" fill="${B}"/>${T(258,135,'Hello',G,14)}`, '휴대폰 통화를 실시간으로 통역'),
  // Gemini 1.5: a 1M-token scroll
  '2024-02': () => { let rows=''; [58,74,90,106,122].forEach((y,r)=>{let x=62;for(let k=0;x<272;k++){const w=10+((r*7+k*13)%5)*7;const hot=r===2&&k===6;rows+=`<rect x="${x}" y="${y}" width="${Math.min(w,276-x)}" height="6" rx="3" fill="${hot?B:M}" opacity="${hot?1:.35}"/>`;x+=w+6;}});
    return wrap(`
    <rect x="40" y="44" width="250" height="92" fill="${G}"/>${rows}
    <rect x="22" y="30" width="30" height="120" rx="15" fill="${I}"/><rect x="31" y="22" width="12" height="136" rx="6" fill="${M}"/>
    <g class="mv mv-x"><rect x="282" y="40" width="18" height="100" rx="9" fill="${M}"/></g>
    <rect x="128" y="144" width="64" height="24" rx="12" fill="${Y}"/>${T(160,161,'100만',YI,13)}`, '100만 토큰을 담은 긴 두루마리'); },
  // Claude 3: three sibling models, short to long
  '2024-03': () => wrap(`
    <path d="M24 158H296" stroke="${M}" stroke-width="2" stroke-linecap="round"/>
    <rect x="40" y="116" width="60" height="42" rx="8" fill="${G}"/>${[0,1].map(i=>`<rect x="50" y="${128+i*12}" width="${[38,28][i]}" height="6" rx="3" fill="${M}" opacity=".5"/>`).join('')}
    <rect x="122" y="84" width="72" height="74" rx="8" fill="${G}"/>${[0,1,2,3].map(i=>`<rect x="132" y="${96+i*14}" width="${[50,40,46,30][i]}" height="6" rx="3" fill="${M}" opacity=".5"/>`).join('')}
    <g class="mv mv-flag"><rect x="216" y="46" width="82" height="112" rx="8" fill="${B}"/>${[0,1,2,3,4,5].map(i=>`<rect x="228" y="${60+i*15}" width="${[58,46,52,40,56,34][i]}" height="6" rx="3" fill="${G}" opacity=".8"/>`).join('')}</g>
    <circle cx="70" cy="102" r="7" fill="${Y}"/>${[0,1].map(i=>`<circle cx="${150+i*16}" cy="70" r="7" fill="${Y}"/>`).join('')}${[0,1,2].map(i=>`<circle cx="${241+i*16}" cy="32" r="7" fill="${Y}"/>`).join('')}`, '짧은 시, 중간 시, 긴 시처럼 크기가 다른 세 모델'),
  // Llama 3: 15T tokens poured into a small model
  '2024-04': () => wrap(`
    <path d="M66 28H254L184 96V112H136V96Z" fill="${M}" opacity=".35"/>
    ${[[80,36,12],[94,52,10],[108,68,8]].map(([x0,y,n],r)=>[...Array(n)].map((_,i)=>`<rect x="${x0+i*14}" y="${y}" width="10" height="10" rx="2" fill="${(i+r)%5===2?Y:(i+r)%2?B:G}"/>`).join('')).join('')}
    <rect x="155" y="84" width="10" height="10" rx="2" fill="${B}"/><rect x="155" y="100" width="10" height="10" rx="2" fill="${B}" opacity=".7"/>
    <g class="mv mv-pulse"><rect x="130" y="120" width="60" height="44" rx="10" fill="${I}"/>${T(160,147,'8B',G,15)}</g>
    ${T(24,158,'15조 토큰',I,14,'start')}`, '깔때기로 쏟아지는 15조 토큰을 먹는 작은 모델'),
  // GPT-4o: voice reply in about 0.3 seconds
  '2024-05': () => wrap(`
    <rect x="82" y="30" width="16" height="12" rx="3" fill="${I}"/><circle cx="90" cy="98" r="52" fill="${G}" stroke="${I}" stroke-width="4"/>
    <path d="M90 98L90 52A46 46 0 0 1 106 54.9Z" fill="${B}" opacity=".85"/>
    <g class="mv mv-spin"><circle cx="90" cy="98" r="40" fill="none"/><path d="M90 98L104 60" stroke="${I}" stroke-width="4" stroke-linecap="round"/></g><circle cx="90" cy="98" r="5" fill="${I}"/>
    ${T(90,132,'0.3초',I,15)}
    <rect x="166" y="34" width="132" height="44" rx="18" fill="${G}"/>${bars(184,56,11,10,M,[8,18,26,14,22,30,12,20,16,24,10])}
    <g class="mv mv-x"><rect x="172" y="98" width="128" height="44" rx="18" fill="${B}"/>${bars(188,120,11,10,G,[12,22,16,28,20,10,24,18,30,14,8])}</g>`, '0.3초 만에 목소리로 답하는 대화'),
  // Apple Intelligence: on-device, private cloud, external chat
  '2024-06': () => wrap(`
    <rect x="24" y="40" width="64" height="118" rx="12" fill="${I}"/><rect x="30" y="50" width="52" height="96" rx="6" fill="${G}"/>
    <rect x="43" y="85" width="26" height="26" rx="4" fill="${B}"/>${[0,1,2].map(i=>`<path d="M${49+i*7} 79v4M${49+i*7} 113v4M37 ${91+i*7}h4M71 ${91+i*7}h4" stroke="${M}" stroke-width="2" stroke-linecap="round"/>`).join('')}
    <path d="M96 98H122M220 92H234" stroke="${M}" stroke-width="2.5" stroke-dasharray="4 5" stroke-linecap="round"/>
    <g class="mv mv-pulse"><circle cx="148" cy="96" r="18" fill="${G}"/><circle cx="172" cy="80" r="24" fill="${G}"/><circle cx="196" cy="96" r="16" fill="${G}"/><rect x="134" y="94" width="80" height="20" rx="10" fill="${G}"/>
    <path d="M165 88v-6a7 7 0 0 1 14 0v6" fill="none" stroke="${I}" stroke-width="3"/><rect x="161" y="87" width="22" height="18" rx="3" fill="${I}"/></g>
    <rect x="240" y="72" width="62" height="40" rx="14" fill="${B}"/><path d="M252 110l-6 12 18-12z" fill="${B}"/>${[258,271,284].map(x=>`<circle cx="${x}" cy="92" r="3" fill="${G}"/>`).join('')}
    ${[[56,24],[172,40],[271,52]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="10" fill="${Y}"/>${T(x,y+4.5,i+1,YI,12)}`).join('')}`, '기기 안 모델, 잠긴 클라우드, 외부 대화로 이어지는 3단계')
};
window.HGN_ART = Object.assign(window.HGN_ART || {}, A); })();
