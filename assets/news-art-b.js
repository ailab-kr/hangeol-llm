/* news cover illustrations (B) */
(function(){ const I='var(--ink)',B='var(--blue)',M='var(--ink2)',Y='var(--yel)',G='var(--bg)',S='var(--bg3)';
const wrap=(body,label)=>`<svg viewBox="0 0 320 180" role="img" aria-label="${label}" class="lvsvg"><rect width="320" height="180" rx="18" fill="${S}"/>${body}</svg>`;
const f=n=>+n.toFixed(1);
// straight arrow with a solid head
const arr=(x1,y1,x2,y2,c,w)=>{const a=Math.atan2(y2-y1,x2-x1),h=11,s=.45;const bx=x2-Math.cos(a)*6,by=y2-Math.sin(a)*6;
  return `<path d="M${x1} ${y1}L${f(bx)} ${f(by)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2} ${y2}L${f(x2-h*Math.cos(a-s))} ${f(y2-h*Math.sin(a-s))}L${f(x2-h*Math.cos(a+s))} ${f(y2-h*Math.sin(a+s))}Z" fill="${c}"/>`;};
// smooth curve through points (Catmull-Rom)
const smooth=p=>{let d=`M${f(p[0][0])} ${f(p[0][1])}`;for(let i=0;i<p.length-1;i++){const p0=p[i-1]||p[i],p1=p[i],p2=p[i+1],p3=p[i+2]||p2;
  d+=`C${f(p1[0]+(p2[0]-p0[0])/6)} ${f(p1[1]+(p2[1]-p0[1])/6)} ${f(p2[0]-(p3[0]-p1[0])/6)} ${f(p2[1]-(p3[1]-p1[1])/6)} ${f(p2[0])} ${f(p2[1])}`;}return d;};
// five-point star
const star=(cx,cy,r,c)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;d+=(i?'L':'M')+f(cx+rr*Math.cos(a))+' '+f(cy+rr*Math.sin(a));}return `<path d="${d}Z" fill="${c}"/>`;};
// text label
const T=(x,y,s,c,t,sz=13,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${sz}" font-weight="700" fill="${c}">${t}</text>`;
const pill=(x,y,w,c,o=1)=>`<rect x="${x}" y="${y}" width="${w}" height="10" rx="5" fill="${c}" opacity="${o}"/>`;
const A = {
  // AlphaStar: RTS minimap with camera box + 10:1 record
  '2019-01': () => wrap(`
    <rect x="24" y="22" width="136" height="136" rx="12" fill="${G}"/>
    <path d="M24 92C60 80 70 110 100 96S140 60 160 70V158H24Z" fill="${M}" opacity=".18"/><path d="M60 22C70 50 96 44 104 22Z" fill="${M}" opacity=".18"/>
    ${[[46,134],[58,126],[42,120],[64,140]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="${B}"/>`).join('')}
    ${[[132,44],[142,54],[126,58]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="${I}"/>`).join('')}
    <g class="mv mv-x"><rect x="70" y="70" width="44" height="30" rx="4" fill="none" stroke="${I}" stroke-width="3"/></g>
    <rect x="186" y="34" width="110" height="50" rx="14" fill="${I}"/>${T(241,68,0,G,'10 : 1',24)}
    ${[...Array(11)].map((_,i)=>`<rect x="${190+(i%6)*18}" y="${104+Math.floor(i/6)*20}" width="14" height="14" rx="4" fill="${i<10?B:M}" opacity="${i<10?1:.5}"/>`).join('')}`, '실시간 전략 게임 미니맵과 10승 1패 기록'),
  // GPT-2 staged release: half-open box with pages peeking out
  '2019-02': () => wrap(`
    <rect x="116" y="62" width="40" height="50" rx="4" fill="${G}"/>${[72,82,92].map(y=>pill(122,y,28,M,.5)).join('')}
    <rect x="164" y="56" width="40" height="52" rx="4" fill="${G}"/>${[66,76,86].map(y=>pill(170,y,28,M,.5)).join('')}
    <rect x="96" y="88" width="128" height="70" rx="8" fill="${I}"/>
    <g class="mv mv-r"><rect x="90" y="74" width="140" height="16" rx="6" fill="${I}" transform="rotate(-16 92 88)"/></g>
    <path d="M154 122v-6a6 6 0 0 1 12 0v6" fill="none" stroke="${Y}" stroke-width="3" stroke-linecap="round"/><rect x="149" y="121" width="22" height="17" rx="4" fill="${Y}"/>
    <rect x="24" y="26" width="58" height="30" rx="10" fill="${G}"/>${T(53,46,0,I,'15억',14)}
    ${[0,1,2,3].map(i=>`<circle cx="${34+i*12}" cy="74" r="4" fill="${i?M:B}" opacity="${i?.4:1}"/>`).join('')}`, '반쯤 열린 상자와 잠금쇠'),
  // Turing award: medal with three connected nodes
  '2019-03': () => wrap(`
    <path d="M128 16h20l22 58h-20z" fill="${B}"/><path d="M192 16h-20l-22 58h20z" fill="${I}"/>
    <g class="mv mv-pulse"><circle cx="160" cy="112" r="46" fill="${Y}"/><circle cx="160" cy="112" r="35" fill="${G}"/>
    <path d="M160 94L144 124H176Z" fill="none" stroke="${I}" stroke-width="3" stroke-linejoin="round"/>
    ${[[160,94],[144,124],[176,124]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="${B}"/>`).join('')}</g>
    ${star(70,70,12,Y)}${star(250,70,12,Y)}${star(92,120,7,M)}${star(228,120,7,M)}`, '세 점이 이어진 메달'),
  // OpenAI Five: lane map with five units pushing + hourglass of self-play years
  '2019-04': () => wrap(`
    <rect x="24" y="20" width="140" height="140" rx="12" fill="${G}"/>
    <path d="M30 56C70 76 112 104 158 124" stroke="${M}" stroke-width="10" stroke-linecap="round" opacity=".22"/>
    <path d="M40 140V40H148M40 140H148V40" fill="none" stroke="${M}" stroke-width="3" stroke-linecap="round" opacity=".5"/>
    <path d="M40 140L148 40" stroke="${M}" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6"/>
    <rect x="30" y="130" width="18" height="18" rx="4" fill="${B}"/><rect x="140" y="28" width="18" height="18" rx="4" fill="${I}"/>
    <g class="mv mv-x">${[[104,80],[114,72],[110,88],[122,82],[98,92]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${B}"/>`).join('')}</g>
    <path d="M206 30h80M206 150h80" stroke="${I}" stroke-width="4" stroke-linecap="round"/>
    <path d="M214 34H278L250 90L278 146H214L242 90Z" fill="${G}"/>
    <path d="M232 62H260L246 84Z" fill="${Y}"/><path d="M222 146H270L246 116Z" fill="${Y}"/>
    ${T(246,170,0,M,'4.5만년',12)}`, '다섯 유닛이 밀고 들어가는 전장 지도와 모래시계'),
  // OECD AI principles: document ringed by 42 dots
  '2019-05': () => wrap(`
    <g class="mv mv-spin">${[...Array(42)].map((_,i)=>{const a=i/42*Math.PI*2;return `<circle cx="${f(140+68*Math.cos(a))}" cy="${f(90+68*Math.sin(a))}" r="3.5" fill="${B}" opacity="${i%3?.55:1}"/>`;}).join('')}</g>
    <rect x="110" y="48" width="60" height="84" rx="6" fill="${G}"/>
    ${[66,88,110].map(y=>`<path d="M120 ${y}l4 4 7-8" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${pill(136,y-3,24,M,.5)}`).join('')}
    <rect x="230" y="70" width="70" height="40" rx="12" fill="${I}"/>${T(265,96,0,G,'42개국',14)}`, '42개 점이 둘러싼 원칙 문서'),
  // XLNet: tokens predicted in a shuffled order
  '2019-06': () => wrap(`
    ${[36,106,176,246].map((x,i)=>`<rect x="${x}" y="26" width="56" height="32" rx="9" fill="${G}"/>${pill(x+10,37,[30,36,24,32][i],M,.5)}`).join('')}
    <path d="M134 112Q204 156 274 112" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round"/>
    <path d="M274 112Q169 176 64 112" fill="none" stroke="${M}" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6"/>
    <path d="M64 112Q134 148 204 112" fill="none" stroke="${M}" stroke-width="3" stroke-linecap="round"/>
    ${[3,1,4,2].map((n,i)=>{const x=64+i*70;return `<path d="M${x} 62V76" stroke="${M}" stroke-width="2" stroke-linecap="round"/>${n===1?'<g class="mv mv-flag">':''}<circle cx="${x}" cy="92" r="14" fill="${n===1?B:I}"/>${T(x,97,0,n===1?G:G,n,14)}${n===1?'</g>':''}`;}).join('')}`, '순서를 바꿔 예측하는 토큰'),
  // Microsoft x OpenAI: cloud, coin stack, lab flask
  '2019-07': () => wrap(`
    <circle cx="50" cy="86" r="22" fill="${G}"/><circle cx="80" cy="72" r="30" fill="${G}"/><circle cx="108" cy="88" r="20" fill="${G}"/><rect x="28" y="86" width="100" height="24" rx="12" fill="${G}"/>
    ${[76,90].map(y=>`<rect x="56" y="${y}" width="48" height="7" rx="3.5" fill="${M}" opacity=".5"/>`).join('')}<circle cx="98" cy="79" r="2.5" fill="${B}"/><circle cx="98" cy="93" r="2.5" fill="${B}"/>
    <path d="M130 120H138M184 120H198" stroke="${B}" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 6"/>
    <g class="mv mv-pulse">${[146,134,122,110].map(y=>`<rect x="140" y="${y}" width="40" height="10" fill="${Y}"/><ellipse cx="160" cy="${y+10}" rx="20" ry="6" fill="${Y}"/><ellipse cx="160" cy="${y}" rx="20" ry="6" fill="${Y}" stroke="${I}" stroke-width="2"/>`).join('')}</g>
    ${T(160,90,0,I,'$1B',16)}
    <path d="M226 36V70L204 132A8 8 0 0 0 211 144H269A8 8 0 0 0 276 132L254 70V36Z" fill="${G}"/><path d="M220 34H260" stroke="${I}" stroke-width="4" stroke-linecap="round"/>
    <path d="M214 112H266L276 132A8 8 0 0 1 269 144H211A8 8 0 0 1 204 132Z" fill="${B}"/><circle cx="232" cy="96" r="4" fill="${B}" opacity=".6"/><circle cx="246" cy="84" r="3" fill="${B}" opacity=".4"/>`, '구름과 동전 더미와 실험 플라스크'),
  // Megatron-LM: one model split across GPU chips
  '2019-08': () => wrap(`
    <rect x="24" y="34" width="72" height="112" rx="8" fill="${I}"/>${[1,2,3,4,5,6,7].map(i=>`<path d="M${24+i*9} 40V140" stroke="${G}" stroke-width="2" stroke-linecap="round" opacity=".35"/>`).join('')}
    <g class="mv mv-x">${arr(104,90,132,90,B,4)}</g>
    ${[...Array(8)].map((_,i)=>{const x=150+(i%4)*38,y=38+Math.floor(i/4)*58;return `<rect x="${x}" y="${y}" width="30" height="40" rx="6" fill="${G}"/><rect x="${x+11}" y="${y+6}" width="8" height="28" rx="2" fill="${i?M:B}" opacity="${i?.6:1}"/>${[10,20,30].map(d=>`<path d="M${x-3} ${y+d}h3M${x+30} ${y+d}h3" stroke="${M}" stroke-width="2" stroke-linecap="round"/>`).join('')}`;}).join('')}
    ${T(60,166,0,I,'83억',13)}${T(225,166,0,M,'512대',13)}`, '한 모델을 여러 GPU에 나눠 담기'),
  // RLHF: pick the best of four, feed a reward gauge, loop back
  '2019-09': () => wrap(`
    ${[[22,30],[74,30],[22,84],[74,84]].map((p,i)=>`<rect x="${p[0]}" y="${p[1]}" width="44" height="44" rx="8" fill="${G}"/>${pill(p[0]+8,p[1]+12,28,M,.45)}${pill(p[0]+8,p[1]+26,20,M,.45)}`).join('')}
    <circle cx="114" cy="32" r="11" fill="${Y}"/><path d="M109 32l3.5 3.5 6-7" fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    ${arr(126,78,150,78,B,3.5)}
    <path d="M160 104A44 44 0 0 1 248 104" fill="none" stroke="${M}" stroke-width="9" stroke-linecap="round" opacity=".35"/>
    <path d="M160 104A44 44 0 0 1 236 74" fill="none" stroke="${B}" stroke-width="9" stroke-linecap="round"/>
    <g class="mv mv-r"><path d="M204 104L230 80" stroke="${I}" stroke-width="4" stroke-linecap="round"/></g><circle cx="204" cy="104" r="7" fill="${I}"/>
    ${T(204,128,0,M,'보상',12)}
    <path d="M266 110C266 168 110 172 62 142" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6"/><path d="M58 139l12-2-6 11z" fill="${B}"/>`, '사람이 고른 글로 보상을 매기는 고리'),
  // T5: every task is text in, text out
  '2019-10': () => wrap(`
    <rect x="20" y="40" width="80" height="76" rx="10" fill="${G}"/><rect x="28" y="50" width="40" height="20" rx="6" fill="${B}"/>${T(48,65,0,G,'번역',12)}${pill(28,80,60,M,.5)}${pill(28,96,44,M,.5)}
    ${arr(106,78,122,78,M,3)}
    <rect x="128" y="34" width="64" height="88" rx="14" fill="${I}"/><rect x="138" y="46" width="44" height="28" rx="6" fill="${G}" opacity=".18"/><rect x="138" y="82" width="44" height="28" rx="6" fill="${G}" opacity=".18"/>
    ${arr(198,78,214,78,M,3)}
    <g class="mv mv-x"><rect x="220" y="40" width="80" height="76" rx="10" fill="${G}"/>${pill(228,54,62,B)}${pill(228,70,48,B,.7)}${pill(228,86,56,B,.45)}</g>
    ${['번역','요약','분류'].map((t,i)=>`<rect x="${104+i*40}" y="140" width="34" height="24" rx="8" fill="${i?G:I}"/>${T(121+i*40,157,0,i?I:G,t,12)}`).join('')}`, '글을 넣고 글을 받는 하나의 상자'),
  // GPT-2 full release: staged sizes rising to an open box
  '2019-11': () => wrap(`
    <path d="M22 156H186" stroke="${M}" stroke-width="2" stroke-linecap="round"/>
    ${[24,44,70,100].map((h,i)=>`<rect x="${28+i*40}" y="${156-h}" width="30" height="${h}" rx="5" fill="${i===3?B:M}" opacity="${i===3?1:.45}"/>`).join('')}
    <path d="M42 120Q100 70 158 46" fill="none" stroke="${I}" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="4 6"/>
    <path d="M232 90L224 78M250 88V74M268 90L276 78" stroke="${Y}" stroke-width="3" stroke-linecap="round"/>
    <rect x="200" y="96" width="96" height="60" rx="8" fill="${I}"/>${T(248,132,0,G,'15억',14)}
    <g class="mv mv-flag"><rect x="230" y="42" width="72" height="14" rx="5" fill="${I}" transform="rotate(18 266 49)"/></g>`, '단계적으로 커지다 마침내 열린 상자'),
  // Deep double descent: error falls, rises at the threshold, falls again
  '2019-12': () => wrap(`
    <path d="M30 22V152H298" fill="none" stroke="${M}" stroke-width="2" stroke-linecap="round"/>
    <path d="M160 26V150" stroke="${Y}" stroke-width="3" stroke-dasharray="5 6" stroke-linecap="round"/>
    <path d="${smooth([[40,50],[70,86],[100,104],[132,90],[160,42],[190,92],[225,118],[262,128],[294,132]])}" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"/>
    <g class="mv mv-roll"><circle cx="246" cy="113" r="9" fill="${B}"/></g>
    ${T(40,24,0,M,'오류',12,'start')}${T(296,170,0,M,'크기 →',12,'end')}`, '내려갔다 올라갔다 다시 내려가는 오류 곡선'),
  // Scaling laws: a straight line on log-log axes
  '2020-01': () => { const dec=[44,108,172,236]; let g='';
    dec.forEach(x=>{g+=`<path d="M${x} 24V146" stroke="${M}" stroke-width="1.5" opacity=".3"/>`;for(let k=2;k<10;k++)g+=`<path d="M${f(x+Math.log10(k)*64)} 146v-5" stroke="${M}" stroke-width="1.5" opacity=".6"/>`;});
    [24,60,96].forEach(y=>{g+=`<path d="M44 ${y}H300" stroke="${M}" stroke-width="1.5" opacity=".3"/>`;for(let k=2;k<10;k++)g+=`<path d="M44 ${f(y+36-Math.log10(k)*36)}h5" stroke="${M}" stroke-width="1.5" opacity=".6"/>`;});
    return wrap(`${g}<path d="M44 22V146H300" fill="none" stroke="${M}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M62 40L290 134" stroke="${B}" stroke-width="4" stroke-linecap="round"/>
    <g class="mv mv-pulse">${[.1,.3,.5,.7,.9].map(t=>`<circle cx="${f(62+228*t)}" cy="${f(40+94*t)}" r="5.5" fill="${I}"/>`).join('')}</g>
    ${T(300,168,0,M,'log 계산',12,'end')}${T(52,170,0,M,'log 손실',12,'start')}`, '로그 눈금 위의 곧은 직선'); },
  // Turing-NLG + DeepSpeed: tall layer tower and a speedometer
  '2020-02': () => wrap(`
    ${[...Array(13)].map((_,i)=>`<rect x="40" y="${26+i*9}" width="96" height="6" rx="3" fill="${i?I:B}" opacity="${i?.85:1}"/>`).join('')}
    ${T(88,164,0,I,'170억',14)}
    <path d="M172 116A60 60 0 0 1 292 116" fill="none" stroke="${M}" stroke-width="10" stroke-linecap="round" opacity=".3"/>
    <path d="M172 116A60 60 0 0 1 284 86" fill="none" stroke="${B}" stroke-width="10" stroke-linecap="round"/>
    <g class="mv mv-r"><path d="M232 116L268 94" stroke="${I}" stroke-width="4" stroke-linecap="round"/></g><circle cx="232" cy="116" r="8" fill="${I}"/>
    ${T(232,146,0,M,'속도',12)}`, '78층 탑과 속도계'),
  // Agent57: 57 game screens, all cleared
  '2020-03': () => wrap(`
    ${[...Array(57)].map((_,i)=>{const hard=[12,27,44,56].includes(i);return `<rect x="${20+(i%10)*20}" y="${24+Math.floor(i/10)*20}" width="16" height="16" rx="4" fill="${hard?Y:B}" opacity="${hard?1:.85}"/>`;}).join('')}
    ${T(118,162,0,I,'57 / 57',14)}
    <rect x="236" y="124" width="64" height="26" rx="10" fill="${I}"/><circle cx="252" cy="137" r="4" fill="${G}"/>
    <g class="mv mv-r"><path d="M270 126V78" stroke="${I}" stroke-width="5" stroke-linecap="round"/><circle cx="270" cy="70" r="12" fill="${Y}"/></g>`, '57개 게임 화면과 조이스틱'),
  // Blender: three chat bubbles of growing size, middle one starred
  '2020-04': () => { const bub=(x,y,w,h,c,dc)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${c}"/><path d="M${x+14} ${y+h-2}l-6 14 18-14z" fill="${c}"/>${[0,1,2].map(i=>`<circle cx="${x+w/2+(i-1)*12}" cy="${y+h/2}" r="3.5" fill="${dc}"/>`).join('')}`;
    return wrap(`${bub(24,90,60,40,G,M)}${bub(106,64,84,66,B,G)}${bub(212,34,92,96,I,G)}
    <g class="mv mv-flag">${star(186,64,13,Y)}</g>
    ${T(54,164,0,M,'0.9억',13)}${T(148,164,0,I,'27억',13)}${T(258,164,0,M,'94억',13)}`, '크기가 다른 세 대화 말풍선'); },
  // GPT-3: a huge stepped stack of cubes
  '2020-05': () => { const w=12.1,h=7,s=14,cx=100,cy=48; let c='';
    for(let k=0;k<5;k++){const n=5-k;for(let sum=0;sum<=2*(n-1);sum++)for(let i=0;i<n;i++){const j=sum-i;if(j<0||j>=n)continue;
      const sx=cx+(i-j)*w,sy=cy+(i+j+k)*h-k*s,top=k===4;
      c+=`<g${top?' class="mv mv-pulse"':''}><path d="M${f(sx)} ${sy}l${w} ${h}l-${w} ${h}l-${w} -${h}z" fill="${top?Y:k===3?B:G}"/><path d="M${f(sx-w)} ${sy+h}l${w} ${h}v${s}l-${w} -${h}z" fill="${I}"/><path d="M${f(sx)} ${sy+2*h}l${w} -${h}v${s}l-${w} ${h}z" fill="${M}"/></g>`;}}
    return wrap(`${c}${T(242,94,0,I,'1750억',28)}${T(242,118,0,M,'파라미터',13)}`, '거대하게 쌓인 정육면체 더미'); },
  // OpenAI API: terminal sends a request to a cloud
  '2020-06': () => wrap(`
    <rect x="20" y="40" width="120" height="96" rx="10" fill="${I}"/>${[0,1,2].map(i=>`<circle cx="${32+i*9}" cy="51" r="2.5" fill="${G}" opacity="${1-i*.3}"/>`).join('')}
    ${T(32,80,0,B,'&gt;',14,'start')}${pill(46,71,60,G,.6)}${pill(32,92,80,G,.35)}${pill(32,110,52,B)}
    ${arr(150,78,190,78,B,3.5)}${arr(190,108,150,108,M,3.5)}
    <g class="mv mv-x"><rect x="154" y="56" width="16" height="12" rx="3" fill="${Y}"/></g>
    <circle cx="218" cy="98" r="22" fill="${G}"/><circle cx="250" cy="80" r="30" fill="${G}"/><circle cx="280" cy="100" r="20" fill="${G}"/><rect x="196" y="98" width="104" height="24" rx="12" fill="${G}"/>
    ${T(250,104,0,I,'API',15)}`, '터미널이 구름 속 모델에 요청을 보낸다'),
  // GPT-3 hype: rising exclamation bubbles vs a reality line
  '2020-07': () => wrap(`
    <g class="mv mv-pulse">${[[24,118,40,26],[66,90,46,30],[116,62,52,34],[172,30,58,38]].map((b,i)=>`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="10" fill="${i%2?B:G}"/><path d="M${b[0]+10} ${b[1]+b[3]-2}l-4 10 13-10z" fill="${i%2?B:G}"/>${T(b[0]+b[2]/2,b[1]+b[3]/2+5,0,i%2?G:I,'!',14+i*2)}`).join('')}</g>
    <path d="M200 100H300" stroke="${Y}" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 6"/>${T(240,92,0,M,'현실',12,'end')}
    <rect x="252" y="24" width="20" height="112" rx="10" fill="${G}"/><rect x="257" y="36" width="10" height="104" rx="5" fill="${B}"/><circle cx="262" cy="144" r="16" fill="${B}"/>
    ${[44,64,84,104,124].map(y=>`<path d="M278 ${y}h8" stroke="${M}" stroke-width="2" stroke-linecap="round"/>`).join('')}`, '치솟는 감탄 말풍선과 현실선'),
  // Fake blog tops a ranking: ranked list, first row highlighted
  '2020-08': () => wrap(`
    ${[0,1,2,3].map(i=>{const y=26+i*36,hot=!i;return `<rect x="24" y="${y}" width="196" height="28" rx="8" fill="${hot?B:G}"/>${T(40,y+19,0,hot?G:M,i+1,13)}<path d="M56 ${y+18}l5-8 5 8z" fill="${hot?Y:M}" opacity="${hot?1:.5}"/>${pill(76,y+9,[110,84,96,70][i],hot?G:M,hot?.85:.4)}`;}).join('')}
    <rect x="236" y="26" width="64" height="84" rx="6" fill="${G}"/>${[40,54,68,82].map((y,i)=>pill(244,y,[48,40,44,30][i],M,.45)).join('')}
    <path d="M284 96l10-24 6 3-10 24-7 3z" fill="${I}"/>
    <g class="mv mv-flag"><circle cx="268" cy="140" r="19" fill="${Y}"/>${T(268,145,0,I,'1위',13)}</g>`, '1위에 오른 기계가 쓴 글'),
  // Exclusive license: model box, key, padlock
  '2020-09': () => wrap(`
    <rect x="24" y="40" width="72" height="72" rx="12" fill="${B}"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<circle cx="${42+c*18}" cy="${58+r*18}" r="4" fill="${G}" opacity="${(r+c)%2?.5:.9}"/>`).join('')).join('')}
    <g class="mv mv-x"><circle cx="128" cy="114" r="18" fill="${Y}"/><circle cx="128" cy="114" r="6" fill="${S}"/><rect x="144" y="110" width="56" height="8" rx="3" fill="${Y}"/><rect x="184" y="116" width="6" height="12" rx="2" fill="${Y}"/><rect x="172" y="116" width="6" height="8" rx="2" fill="${Y}"/></g>
    <path d="M240 86V68a18 18 0 0 1 36 0V86" fill="none" stroke="${I}" stroke-width="8" stroke-linecap="round"/>
    <rect x="222" y="84" width="72" height="60" rx="10" fill="${I}"/><circle cx="258" cy="108" r="7" fill="${G}"/><rect x="255" y="110" width="6" height="16" rx="3" fill="${G}"/>
    ${T(258,166,0,M,'독점',13)}`, '모델 상자와 열쇠와 자물쇠'),
  // ViT: an image cut into patches, read as a row of tokens
  '2020-10': () => wrap(`
    <rect x="24" y="30" width="112" height="112" rx="10" fill="${G}"/>
    <circle cx="104" cy="58" r="12" fill="${Y}"/><path d="M30 136L66 84L88 110L106 92L130 136Z" fill="${I}"/>
    <path d="M52 30V142M80 30V142M108 30V142M24 58H136M24 86H136M24 114H136" stroke="${S}" stroke-width="3"/>
    ${arr(144,86,164,86,M,3)}
    <g class="mv mv-x">${[0,1,2,3,4,5].map(i=>`<rect x="${174+i*20}" y="44" width="16" height="16" rx="3" fill="${G}"/><rect x="${178+i*20}" y="48" width="8" height="8" rx="2" fill="${[M,Y,M,I,I,M][i]}" opacity="${i%3?1:.4}"/><path d="M${182+i*20} 66V88" stroke="${M}" stroke-width="2" stroke-linecap="round"/>`).join('')}</g>
    <rect x="172" y="96" width="120" height="50" rx="10" fill="${I}"/>${T(232,126,0,G,'16×16',14)}`, '조각으로 잘린 그림이 토큰 줄이 된다'),
  // AlphaFold 2: predicted fold over the experimental one + score
  '2020-11': () => { const hp=[];for(let t=0;t<=6*Math.PI+.01;t+=Math.PI/8)hp.push([30+4.4*t-15*Math.sin(t),98-15*Math.cos(t)]);
    const conn=smooth([[hp[hp.length-1][0],hp[hp.length-1][1]],[136,66],[160,56],[180,56]]);
    const sheet=(o)=>`<path d="M180 48h76v-6l16 14-16 14v-6h-76z" fill="${o}"/><path d="M272 78h-76v-6l-16 14 16 14v-6h76z" fill="${o}"/><path d="M180 108h76v-6l16 14-16 14v-6h-76z" fill="${o}"/>`;
    return wrap(`<g transform="translate(3 4)" opacity=".35"><path d="${smooth(hp)}" fill="none" stroke="${M}" stroke-width="8" stroke-linecap="round"/><path d="${conn}" fill="none" stroke="${M}" stroke-width="8" stroke-linecap="round"/>${sheet(M)}</g>
    <g class="mv mv-pulse"><path d="${smooth(hp)}" fill="none" stroke="${B}" stroke-width="4.5" stroke-linecap="round"/><path d="${conn}" fill="none" stroke="${B}" stroke-width="4.5" stroke-linecap="round"/>${sheet(B)}</g>
    <rect x="196" y="140" width="80" height="28" rx="10" fill="${Y}"/>${T(236,159,0,I,'92.4',15)}`, '예측한 단백질 접힘과 실험 구조'); },
  // Stochastic parrots: a geometric parrot on a stack of papers echoing tokens
  '2020-12': () => wrap(`
    ${[0,1,2].map(i=>`<rect x="${36+i*4}" y="${150-i*9}" width="${104-i*8}" height="8" rx="3" fill="${i%2?M:G}" opacity="${i%2?.6:1}"/>`).join('')}
    <g class="mv mv-r"><path d="M80 120l-8 16h16z" fill="${I}"/><ellipse cx="92" cy="94" rx="24" ry="32" fill="${B}"/><circle cx="100" cy="56" r="19" fill="${B}"/>
    <path d="M80 82q-10 28 8 48q14-20 8-48z" fill="${I}"/><path d="M116 50q14 2 10 18q-6-4-13-6z" fill="${Y}"/><circle cx="104" cy="52" r="4.5" fill="${G}"/><circle cx="105" cy="52" r="2" fill="${I}"/>
    <path d="M86 126v8M98 126v8" stroke="${I}" stroke-width="3" stroke-linecap="round"/></g>
    <rect x="150" y="28" width="150" height="70" rx="16" fill="${G}"/><path d="M156 66L130 62L160 86Z" fill="${G}"/>
    ${[44,70].map(y=>`${pill(166,y,34,M,.5)}${pill(206,y,26,B)}${pill(238,y,44,M,.5)}`).join('')}
    ${T(226,128,0,M,'의미?',13)}`, '종이 더미 위에서 말을 따라 하는 앵무새'),
  // DALL-E + CLIP: a text prompt and a grid of generated chairs, one picked
  '2021-01': () => wrap(`
    <rect x="24" y="18" width="272" height="30" rx="10" fill="${I}"/>${pill(36,28,50,G,.8)}${pill(92,28,36,Y)}${pill(134,28,60,G,.5)}
    ${[...Array(8)].map((_,k)=>{const tx=24+(k%4)*72,ty=60+Math.floor(k/4)*58,hot=k===2,c=hot?I:[B,I,M,B,I,M,B,I][k];
      return `${hot?'<g class="mv mv-pulse">':''}<rect x="${tx}" y="${ty}" width="56" height="50" rx="8" fill="${hot?Y:G}" opacity="${hot?.9:1}"/><rect x="${tx+18}" y="${ty+8}" width="20" height="18" rx="${3+(k%3)*4}" fill="${c}"/><rect x="${tx+14}" y="${ty+26}" width="28" height="7" rx="3" fill="${c}"/><path d="M${tx+18} ${ty+34}v8M${tx+38} ${ty+34}v8" stroke="${c}" stroke-width="3" stroke-linecap="round"/>${hot?`<circle cx="${tx+50}" cy="${ty+8}" r="9" fill="${B}"/><path d="M${tx+46} ${ty+8}l3 3 5-6" fill="none" stroke="${G}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>`:''}`;}).join('')}`, '글 한 줄과 여러 장의 그림, 그중 하나를 고른다'),
  // Second ethics co-lead leaves: two empty chairs and an open door
  '2021-02': () => wrap(`
    <rect x="46" y="58" width="36" height="54" rx="9" fill="${G}"/><rect x="112" y="58" width="36" height="54" rx="9" fill="${G}"/>
    <rect x="24" y="110" width="150" height="10" rx="4" fill="${M}"/><path d="M36 120v34M162 120v34" stroke="${M}" stroke-width="4" stroke-linecap="round"/>
    <rect x="50" y="98" width="28" height="12" rx="2" fill="${B}" opacity=".45"/><rect x="116" y="98" width="28" height="12" rx="2" fill="${B}" opacity=".45"/>
    <path d="M178 84H190" stroke="${B}" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 7"/>${arr(184,84,204,84,B,3)}
    <rect x="214" y="26" width="80" height="132" rx="6" fill="${I}"/>
    <g class="mv mv-r"><path d="M214 26L250 38V146L214 158Z" fill="${G}"/><circle cx="242" cy="94" r="4" fill="${M}"/></g>`, '비어 있는 두 의자와 열린 문'),
  // GPT-Neo: volunteers feeding a big open pile, download arrow
  '2021-03': () => wrap(`
    <rect x="48" y="72" width="100" height="16" rx="4" fill="${M}" opacity=".7"/><rect x="56" y="88" width="88" height="16" rx="4" fill="${I}"/><rect x="40" y="104" width="104" height="16" rx="4" fill="${B}"/><rect x="52" y="120" width="96" height="16" rx="4" fill="${M}"/><rect x="44" y="136" width="110" height="16" rx="4" fill="${I}"/>
    ${T(98,172,0,I,'825GiB',12)}
    ${(()=>{const N=[[206,36],[246,26],[288,40],[282,76],[240,70],[200,74]];let e='';[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,4],[1,4],[2,4]].forEach(([a,b])=>{e+=`<path d="M${N[a][0]} ${N[a][1]}L${N[b][0]} ${N[b][1]}" stroke="${M}" stroke-width="2" stroke-linecap="round" opacity=".5"/>`;});return e+N.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="${i===4?B:G}"/>`).join('');})()}
    <path d="M196 80Q170 76 156 84" fill="none" stroke="${M}" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="4 5"/>
    <g class="mv mv-flag">${arr(246,100,246,140,B,5)}</g><path d="M222 142v14h48v-14" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`, '자원봉사자 그물과 거대한 데이터 더미'),
  // EU AI Act: four-tier risk pyramid and a balance scale
  '2021-04': () => { const hw=y=>(y-24)/132*86, tier=(a,b,c,o)=>`<path d="M${f(110-hw(a))} ${a}H${f(110+hw(a))}L${f(110+hw(b))} ${b}H${f(110-hw(b))}Z" fill="${c}" opacity="${o}"/>`;
    return wrap(`${tier(24,54,I,1)}${tier(58,88,B,1)}${tier(92,122,M,.6)}${tier(126,156,G,1)}${T(136,48,0,M,'금지',12,'start')}
    <path d="M252 50V150" stroke="${I}" stroke-width="4" stroke-linecap="round"/><rect x="222" y="148" width="60" height="9" rx="4" fill="${I}"/>
    <g class="mv mv-r"><path d="M214 54H290" stroke="${I}" stroke-width="4" stroke-linecap="round"/>
    <path d="M216 54L204 90M216 54L228 90M288 54L276 90M288 54L300 90" stroke="${M}" stroke-width="2" stroke-linecap="round"/>
    <path d="M200 90h32a16 10 0 0 1-32 0z" fill="${B}"/><path d="M272 90h32a16 10 0 0 1-32 0z" fill="${M}"/></g><circle cx="252" cy="48" r="6" fill="${Y}"/>`, '네 단계 위험 피라미드와 저울'); },
  // HyperCLOVA: Hangul tiles and a 97% Korean donut
  '2021-05': () => { const a=.97*Math.PI*2,ex=f(232+46*Math.sin(a)),ey=f(84-46*Math.cos(a));
    return wrap(`${'가나다라마바사아자'.split('').map((t,i)=>{const x=24+(i%3)*42,y=30+Math.floor(i/3)*42,hot=i===4;return `<rect x="${x}" y="${y}" width="36" height="36" rx="8" fill="${hot?B:G}"/>${T(x+18,y+24,0,hot?G:I,t,16)}`;}).join('')}
    <g class="mv mv-pulse"><circle cx="232" cy="84" r="46" fill="${M}" opacity=".35"/><path d="M232 84L232 38A46 46 0 1 1 ${ex} ${ey}Z" fill="${B}"/><circle cx="232" cy="84" r="24" fill="${S}"/></g>
    ${T(232,90,0,I,'97%',15)}${T(232,156,0,M,'한국어',13)}`, '한글 타일과 97% 도넛'); },
  // Copilot: code editor with a ghost suggestion after the cursor
  '2021-06': () => wrap(`
    <rect x="24" y="20" width="272" height="142" rx="12" fill="${I}"/>
    ${[42,66,90,114,138].map(y=>`<rect x="36" y="${y-3}" width="10" height="6" rx="3" fill="${M}" opacity=".6"/>`).join('')}
    ${pill(60,37,40,B)}${pill(106,37,70,G,.7)}${T(186,48,0,G,'{',18,'start')}
    ${pill(80,61,50,G,.7)}${pill(136,61,36,B)}<rect x="178" y="57" width="3" height="18" rx="1" fill="${Y}"/>
    <g class="mv mv-x">${pill(80,85,90,G,.22)}${pill(176,85,50,G,.22)}${pill(80,109,120,G,.22)}</g>
    ${T(60,146,0,G,'}',18,'start')}
    <rect x="236" y="128" width="46" height="24" rx="7" fill="${Y}"/>${T(259,145,0,I,'Tab',12)}`, '코드 괄호와 흐릿하게 제안되는 다음 줄'),
  // AlphaFold DB: a database cylinder and a shelf of predicted folds
  '2021-07': () => { const fold=(x,y,k)=>{const P=[[6,24],[12,8],[18,22],[24,10],[30,26]].map((p,i)=>[x+p[0],y+((i+k)%2?p[1]:30-p[1])]);return `<path d="${smooth(P)}" fill="none" stroke="${k%3?I:B}" stroke-width="3" stroke-linecap="round"/>`;};
    return wrap(`<rect x="40" y="44" width="112" height="96" fill="${I}"/><ellipse cx="96" cy="140" rx="56" ry="14" fill="${I}"/>
    <path d="M40 76a56 14 0 0 0 112 0M40 108a56 14 0 0 0 112 0" fill="none" stroke="${G}" stroke-width="2.5" opacity=".3"/><ellipse cx="96" cy="44" rx="56" ry="14" fill="${B}"/>
    ${T(96,174,0,I,'35만',13)}${arr(160,90,174,90,M,3)}
    <g class="mv mv-pulse">${[...Array(9)].map((_,i)=>{const x=184+(i%3)*40,y=30+Math.floor(i/3)*42;return `<rect x="${x}" y="${y}" width="36" height="36" rx="8" fill="${G}"/>${fold(x,y+3,i)}`;}).join('')}</g>`, '데이터베이스와 단백질 구조 선반'); },
  // Foundation models: many buildings on one shared slab, with a crack
  '2021-08': () => wrap(`
    <rect x="28" y="118" width="264" height="36" rx="8" fill="${I}"/>${T(84,142,0,G,'기반',14)}
    <path d="M220 118l6 10-6 8 8 10" fill="none" stroke="${Y}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    ${[[40,40,50,G],[92,34,72,B],[138,44,40,G],[194,36,84,M],[242,40,56,G]].map(([x,w,h,c])=>`<rect x="${x}" y="${114-h}" width="${w}" height="${h}" rx="4" fill="${c}" opacity="${c===M?.6:1}"/>${c===G?[0,1].map(r=>`<rect x="${x+8}" y="${114-h+10+r*16}" width="8" height="8" rx="2" fill="${S}"/><rect x="${x+w-16}" y="${114-h+10+r*16}" width="8" height="8" rx="2" fill="${S}"/>`).join(''):''}`).join('')}
    <g class="mv mv-flag"><path d="M212 30V14" stroke="${I}" stroke-width="3" stroke-linecap="round"/><path d="M213 15h20l-5 5 5 5h-20z" fill="${Y}"/></g>`, '하나의 기반 위에 선 여러 건물'),
  // FLAN: instruction cards tuned into a model, then a new task solved
  '2021-09': () => wrap(`
    <rect x="36" y="28" width="96" height="70" rx="10" fill="${G}" opacity=".5"/><rect x="30" y="40" width="96" height="70" rx="10" fill="${G}" opacity=".75"/>
    <rect x="24" y="52" width="96" height="70" rx="10" fill="${G}"/><rect x="32" y="60" width="38" height="20" rx="6" fill="${B}"/>${T(51,75,0,G,'지시',12)}${pill(32,88,70,M,.5)}${pill(32,104,48,M,.5)}
    ${T(72,150,0,M,'60+',13)}
    ${arr(130,88,150,88,M,3)}
    <rect x="156" y="58" width="56" height="60" rx="14" fill="${I}"/>${[0,1,2].map(i=>`<circle cx="${172+i*12}" cy="88" r="3.5" fill="${G}" opacity="${1-i*.25}"/>`).join('')}
    ${arr(218,88,234,88,M,3)}
    <g class="mv mv-x"><rect x="240" y="52" width="56" height="72" rx="10" fill="${G}"/>${T(268,96,0,M,'?',22)}</g>
    <circle cx="284" cy="54" r="12" fill="${Y}"/><path d="M279 54l4 4 6-7" fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    ${T(268,150,0,M,'0-shot',12)}`, '지시문 카드로 배운 모델이 처음 보는 일을 푼다'),
  // MT-NLG 530B: the size race peaks
  '2021-10': () => { const V=[15,83,170,1750,5300],L=['15억','83억','170억','1750억','5300억'];
    return wrap(`<path d="M24 152H296" stroke="${M}" stroke-width="2" stroke-linecap="round"/>
    ${V.map((v,i)=>{const h=Math.max(4,v/5300*116);return `<rect x="${40+i*52}" y="${f(152-h)}" width="36" height="${f(h)}" rx="4" fill="${i===4?B:i===3?I:M}" opacity="${i<3?.55:1}"/>${T(58+i*52,170,0,i===4?I:M,L[i],12)}`;}).join('')}
    <g class="mv mv-flag"><path d="M266 36V16" stroke="${I}" stroke-width="3" stroke-linecap="round"/><path d="M267 17h22l-6 6 6 6h-22z" fill="${Y}"/></g>`, '치솟는 모델 크기 막대와 꼭대기 깃발'); },
  // API waitlist removed: rope down, people walking through to an open door
  '2021-11': () => { const fig=(x,c)=>`<circle cx="${x}" cy="114" r="7" fill="${c}"/><rect x="${x-8}" y="124" width="16" height="26" rx="7" fill="${c}"/>`;
    return wrap(`<rect x="24" y="30" width="64" height="28" rx="6" fill="${G}"/>${T(56,49,0,M,'대기',13)}<path d="M30 44H82" stroke="${I}" stroke-width="3" stroke-linecap="round"/>
    ${[110,170].map(x=>`<rect x="${x-4}" y="82" width="8" height="68" rx="3" fill="${I}"/><rect x="${x-14}" y="148" width="28" height="8" rx="4" fill="${I}"/><circle cx="${x}" cy="80" r="6" fill="${Y}"/>`).join('')}
    <g class="mv mv-r"><path d="M110 84C118 116 126 128 122 142" fill="none" stroke="${B}" stroke-width="4" stroke-linecap="round"/></g>
    <rect x="220" y="26" width="80" height="132" rx="10" fill="${I}"/><rect x="230" y="36" width="60" height="122" rx="4" fill="${G}"/>
    <g class="mv mv-x">${fig(40,M)}${fig(68,M)}${fig(140,B)}${fig(196,B)}</g>`, '줄이 풀린 차단봉과 열린 문'); },
  // Gopher vs RETRO: big block vs small block with a lookup into a database
  '2021-12': () => wrap(`
    ${[...Array(25)].map((_,i)=>`<rect x="${24+(i%5)*17}" y="${38+Math.floor(i/5)*17}" width="14" height="14" rx="3" fill="${i===12?B:I}"/>`).join('')}
    ${T(66,148,0,I,'2800억',13)}${T(140,98,0,M,'vs',14)}
    ${[0,1,2,3].map(i=>`<rect x="${172+(i%2)*17}" y="${80+Math.floor(i/2)*17}" width="14" height="14" rx="3" fill="${B}"/>`).join('')}
    ${T(188,148,0,I,'75억',13)}
    <g class="mv mv-x"><circle cx="226" cy="76" r="13" fill="${Y}" opacity=".25"/><circle cx="226" cy="76" r="13" fill="none" stroke="${I}" stroke-width="4"/><path d="M216 86l-8 8" stroke="${I}" stroke-width="5" stroke-linecap="round"/></g>
    <rect x="252" y="46" width="48" height="66" fill="${M}" opacity=".55"/><ellipse cx="276" cy="112" rx="24" ry="8" fill="${M}"/><ellipse cx="276" cy="46" rx="24" ry="8" fill="${G}"/>
    <path d="M252 68a24 8 0 0 0 48 0M252 90a24 8 0 0 0 48 0" fill="none" stroke="${G}" stroke-width="2.5" opacity=".6"/>
    ${T(276,148,0,I,'2조 토큰',12)}`, '큰 블록과, 데이터베이스를 찾아보는 작은 블록')
};
window.HGN_ART = Object.assign(window.HGN_ART || {}, A); })();
