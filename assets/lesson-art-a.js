/* lesson illustrations (part A) */
(function(){ const I='var(--ink)',B='var(--blue)',M='var(--ink2)',Y='var(--yel)',G='var(--bg)',S='var(--bg3)';
const wrap=(body,label)=>`<svg viewBox="0 0 200 130" role="img" aria-label="${label}" class="lvsvg"><rect width="200" height="130" rx="16" fill="${S}"/>${body}</svg>`;
const f=n=>+n.toFixed(1);
// straight arrow with a solid head
const arr=(x1,y1,x2,y2,c,w)=>{const a=Math.atan2(y2-y1,x2-x1),h=11,s=.45;
  const bx=x2-Math.cos(a)*6,by=y2-Math.sin(a)*6;
  return `<path d="M${x1} ${y1}L${f(bx)} ${f(by)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2} ${y2}L${f(x2-h*Math.cos(a-s))} ${f(y2-h*Math.sin(a-s))}L${f(x2-h*Math.cos(a+s))} ${f(y2-h*Math.sin(a+s))}Z" fill="${c}"/>`;};
// smooth curve through points (Catmull-Rom)
const smooth=p=>{let d=`M${p[0][0]} ${p[0][1]}`;for(let i=0;i<p.length-1;i++){const p0=p[i-1]||p[i],p1=p[i],p2=p[i+1],p3=p[i+2]||p2;
  d+=`C${f(p1[0]+(p2[0]-p0[0])/6)} ${f(p1[1]+(p2[1]-p0[1])/6)} ${f(p2[0]-(p3[0]-p1[0])/6)} ${f(p2[1]-(p3[1]-p1[1])/6)} ${p2[0]} ${p2[1]}`;}return d;};
const A = {
  // 0-1 next-word game: a sentence with a blank and candidate cards
  'l-0-1': () => wrap(`
    <rect x="14" y="14" width="150" height="46" rx="14" fill="${G}"/><path d="M32 58l-6 14 20-14z" fill="${G}"/>
    <rect x="28" y="31" width="34" height="12" rx="6" fill="${M}" opacity=".55"/><rect x="68" y="31" width="26" height="12" rx="6" fill="${M}" opacity=".55"/>
    <rect x="100" y="26" width="40" height="22" rx="7" fill="${Y}"/><text x="120" y="42" text-anchor="middle" font-size="15" font-weight="700" fill="${I}">?</text>
    ${[['밥',1],['물',.6],['책',.3]].map((c,i)=>{const x=60+i*42,hot=!i;return `<g${hot?' class="mv mv-flag"':''}><rect x="${x}" y="74" width="36" height="42" rx="8" fill="${hot?B:G}"/><text x="${x+18}" y="97" text-anchor="middle" font-size="14" font-weight="700" fill="${hot?G:I}">${c[0]}</text><rect x="${x+6}" y="104" width="${f(24*c[1])}" height="5" rx="2.5" fill="${hot?G:M}" opacity="${hot?.9:.6}"/></g>`;}).join('')}`, '빈칸에 올 다음 단어 고르기'),
  // 0-2 route map: stations passed, current stop, flag at the end
  'l-0-2': () => { const P=[[22,98],[60,98],[84,70],[120,70],[144,44],[176,44]];
    return wrap(`
    <path d="M${P.map(p=>p.join(' ')).join('L')}" fill="none" stroke="${M}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>
    <path d="M22 98L60 98L84 70" fill="none" stroke="${B}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    ${P.slice(0,2).map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="${B}"/>`).join('')}
    ${P.slice(3,5).map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="${G}" stroke="${I}" stroke-width="2.5"/>`).join('')}
    <path d="M176 46V16" stroke="${I}" stroke-width="3" stroke-linecap="round"/><path d="M177 17h18l-5 6 5 6h-18z" fill="${I}"/><circle cx="176" cy="44" r="6" fill="${G}" stroke="${I}" stroke-width="2.5"/>
    <g class="mv mv-pulse"><circle cx="84" cy="70" r="10" fill="${Y}" stroke="${I}" stroke-width="2.5"/></g>`, '지나온 역과 남은 노선'); },
  // 0-3 checklist + browser window
  'l-0-3': () => wrap(`
    <rect x="22" y="20" width="70" height="96" rx="8" fill="${G}"/><rect x="42" y="13" width="30" height="13" rx="4" fill="${I}"/>
    ${[44,68,92].map((y,i)=>`<rect x="32" y="${y-8}" width="15" height="15" rx="3" fill="${S}"/>${i<2?`<path d="M35 ${y} l4 4 l7 -9" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`:''}<rect x="54" y="${y-4}" width="${[28,22,26][i]}" height="8" rx="4" fill="${M}" opacity=".5"/>`).join('')}
    <g class="mv mv-r"><rect x="106" y="32" width="78" height="64" rx="9" fill="${I}"/>${[0,1,2].map(i=>`<circle cx="${116+i*8}" cy="41" r="2.5" fill="${G}" opacity="${1-i*.3}"/>`).join('')}
    <rect x="112" y="50" width="66" height="40" rx="5" fill="${G}"/><path d="M118 82C134 82 140 58 172 56" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round"/></g>`, '준비물 체크리스트와 브라우저'),
  // 1-1 function machine: 3 -> ×2+1 -> 7
  'l-1-1': () => wrap(`
    <g class="mv mv-x"><circle cx="26" cy="70" r="14" fill="${Y}"/><text x="26" y="75" text-anchor="middle" font-size="14" font-weight="700" fill="${I}">3</text></g>
    <path d="M44 70H56M52 64l6 6-6 6" fill="none" stroke="${M}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M74 40l8-16h32l8 16z" fill="${I}"/><rect x="62" y="38" width="72" height="64" rx="10" fill="${I}"/>
    <circle cx="74" cy="50" r="3" fill="${Y}"/><text x="98" y="78" text-anchor="middle" font-size="14" font-weight="700" fill="${G}">×2+1</text>
    <rect x="74" y="102" width="8" height="8" rx="2" fill="${I}"/><rect x="114" y="102" width="8" height="8" rx="2" fill="${I}"/>
    <path d="M140 70H152M148 64l6 6-6 6" fill="none" stroke="${M}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="160" y="54" width="28" height="32" rx="8" fill="${B}"/><text x="174" y="75" text-anchor="middle" font-size="14" font-weight="700" fill="${G}">7</text>`, '입력 3을 넣으면 7이 나오는 함수 기계'),
  // 1-2 slope magnifier: zoom into the curve and it looks straight
  'l-1-2': () => wrap(`
    <path d="M22 114V18M16 108H186" stroke="${M}" stroke-width="2"/>
    <path d="M26 96C60 96 80 80 100 70C120 60 150 30 182 24" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"/>
    <path d="M100 70L83 60" stroke="${M}" stroke-width="2" stroke-dasharray="3 3"/>
    <circle cx="100" cy="70" r="6" fill="${Y}" stroke="${I}" stroke-width="2.5"/>
    <g class="mv mv-x"><circle cx="60" cy="46" r="26" fill="${G}" stroke="${I}" stroke-width="4"/>
    <path d="M42 55L78 37" stroke="${I}" stroke-width="3.5" stroke-linecap="round"/><path d="M50 51H70V41" fill="none" stroke="${B}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>`, '곡선을 확대하면 보이는 직선 기울기'),
  // 1-3 dice histogram with mean line
  'l-1-3': () => wrap(`
    <g class="mv mv-roll"><rect x="20" y="24" width="46" height="46" rx="10" fill="${G}" stroke="${I}" stroke-width="3"/>${[[32,36],[54,36],[43,47],[32,58],[54,58]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${I}"/>`).join('')}</g>
    <rect x="22" y="92" width="16" height="4" rx="2" fill="${Y}"/><text x="44" y="98" font-size="12" font-weight="700" fill="${M}">평균</text>
    <path d="M80 104H184" stroke="${M}" stroke-width="2"/>
    ${[52,60,46,56,64,50].map((h,i)=>`<rect x="${86+i*16}" y="${104-h}" width="12" height="${h}" rx="3" fill="${B}" opacity=".85"/><text x="${92+i*16}" y="119" text-anchor="middle" font-size="11" font-weight="700" fill="${M}">${i+1}</text>`).join('')}
    <path d="M80 49H184" stroke="${Y}" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/>`, '주사위 눈 히스토그램과 평균선'),
  // 1-4 log ruler: equal hops are ×10 each
  'l-1-4': () => { const X=[30,76,122,168];
    return wrap(`
    <rect x="14" y="82" width="172" height="18" rx="5" fill="${G}"/>
    ${X.map((x,i)=>`<path d="M${x} 82V93" stroke="${I}" stroke-width="2.5" stroke-linecap="round"/><text x="${x}" y="117" text-anchor="middle" font-size="12" font-weight="700" fill="${I}">${['1','10','100','1000'][i]}</text>`).join('')}
    ${[0,1,2].map(i=>`<path d="M${X[i]} 76Q${X[i]+23} 36 ${X[i+1]} 76" fill="none" stroke="${M}" stroke-width="2.5" stroke-dasharray="4 4" stroke-linecap="round"/><text x="${X[i]+23}" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="${B}">×10</text>`).join('')}
    <g class="mv mv-x"><circle cx="76" cy="72" r="7" fill="${Y}" stroke="${I}" stroke-width="2.5"/></g>`, '같은 간격이 10배씩 커지는 로그 눈금'); },
  // 1-5 word vectors: similar words point the same way
  'l-1-5': () => { const o=[40,104],a=[150,44],b=[154,74],c=[66,24];
    const r=72,aa=Math.atan2(a[1]-o[1],a[0]-o[0]),ab=Math.atan2(b[1]-o[1],b[0]-o[0]);
    return wrap(`
    <path d="M30 104H188M40 114V14" stroke="${M}" stroke-width="2" opacity=".45"/>
    <path d="M${f(o[0]+r*Math.cos(aa))} ${f(o[1]+r*Math.sin(aa))}A${r} ${r} 0 0 1 ${f(o[0]+r*Math.cos(ab))} ${f(o[1]+r*Math.sin(ab))}" fill="none" stroke="${Y}" stroke-width="4" stroke-linecap="round"/>
    ${arr(o[0],o[1],c[0],c[1],M,3.5)}<text x="74" y="30" font-size="12" font-weight="700" fill="${M}">사과</text>
    ${arr(o[0],o[1],b[0],b[1],I,3.5)}<text x="160" y="84" font-size="12" font-weight="700" fill="${I}">여왕</text>
    <g class="mv mv-r">${arr(o[0],o[1],a[0],a[1],B,3.5)}</g><text x="156" y="42" font-size="12" font-weight="700" fill="${B}">왕</text>
    <circle cx="40" cy="104" r="4" fill="${I}"/>`, '방향이 닮은 단어 벡터'); },
  // 1-6 matrix multiply: row × column -> one cell, and many at once
  'l-1-6': () => { const cell=(x,y,c,o)=>`<rect x="${x}" y="${y}" width="16" height="16" rx="3" fill="${c}"${o?` opacity="${o}"`:''}/>`;
    let a='',b='',c='';
    for(let r=0;r<2;r++)for(let k=0;k<3;k++)a+=cell(16+k*20,30+r*20,r===0?B:G);
    for(let k=0;k<3;k++)for(let j=0;j<2;j++)b+=cell(92+j*20,20+k*20,j===1?B:G);
    for(let r=0;r<2;r++)for(let j=0;j<2;j++)c+=(r===0&&j===1)?`<g class="mv mv-pulse">${cell(168,30,Y)}</g>`:cell(148+j*20,30+r*20,G);
    return wrap(`${a}<text x="82" y="57" text-anchor="middle" font-size="14" font-weight="700" fill="${M}">×</text>${b}<text x="140" y="57" text-anchor="middle" font-size="14" font-weight="700" fill="${M}">=</text>${c}
    ${[...Array(16)].map((_,i)=>`<rect x="${16+i*11}" y="98" width="8" height="12" rx="2" fill="${B}" opacity="${i%4===0?.9:.45}"/>`).join('')}`, '행과 열을 곱해 한 칸을 채우는 행렬 곱'); },
  // 2-1 line fit with error squares
  'l-2-1': () => { const L=x=>98-.42*(x-28), D=[10,-9,12,-7,-12,9,-10,7], X=[38,56,74,92,110,128,146,164];
    return wrap(`
    <path d="M22 114V16M16 108H186" stroke="${M}" stroke-width="2"/>
    ${X.map((x,i)=>{const ly=L(x),py=ly+D[i],t=Math.min(ly,py),s=Math.abs(D[i]);return `<rect x="${x}" y="${f(t)}" width="${s}" height="${s}" fill="${Y}" opacity=".7"/><path d="M${x} ${f(ly)}V${f(py)}" stroke="${I}" stroke-width="2"/>`;}).join('')}
    <g class="mv mv-r"><path d="M28 98L178 ${f(L(178))}" stroke="${B}" stroke-width="3.5" stroke-linecap="round"/></g>
    ${X.map((x,i)=>`<circle cx="${x}" cy="${f(L(x)+D[i])}" r="4.5" fill="${I}"/>`).join('')}`, '직선과 오차 제곱'); },
  // 2-2 loss landscape contours with descent steps
  'l-2-2': () => { const P=[[40,34],[68,52],[86,59],[98,63],[105,65]];
    return wrap(`
    ${[[78,48,.35],[58,35,.5],[38,23,.7],[18,11,.9]].map(e=>`<ellipse cx="110" cy="66" rx="${e[0]}" ry="${e[1]}" fill="none" stroke="${M}" stroke-width="2" opacity="${e[2]}"/>`).join('')}
    <circle cx="110" cy="66" r="4" fill="${I}"/>
    <path d="M${P.map(p=>p.join(' ')).join('L')}" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    ${P.slice(1).map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${B}"/>`).join('')}
    <g class="mv mv-roll"><circle cx="40" cy="34" r="9" fill="${Y}" stroke="${I}" stroke-width="2.5"/></g>`, '손실 지형 등고선을 따라 내려가는 걸음'); },
  // 2-3 step size (zigzag in a bowl) and batch noise (jagged vs smooth loss)
  'l-2-3': () => { const q=t=>[f(14+82*t),f((1-t)*(1-t)*34+2*t*(1-t)*140+t*t*34)];
    const Z=[.06,.9,.16,.8,.28,.68,.4,.58].map(q);
    const sm=x=>96-66*Math.exp(-(x-112)/18); let nz='',sv='';
    for(let x=112;x<=184;x+=4){const n=Math.sin(x*1.7)*6+Math.sin(x*.63)*3;nz+=`${nz?'L':'M'}${x} ${f(Math.min(102,sm(x)+n))}`;sv+=`${sv?'L':'M'}${x} ${f(sm(x))}`;}
    return wrap(`
    <path d="M100 18V112" stroke="${M}" stroke-width="2" opacity=".3"/>
    <path d="M14 34Q55 140 96 34" fill="none" stroke="${I}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M${Z.map(p=>p.join(' ')).join('L')}" fill="none" stroke="${B}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="mv mv-roll"><circle cx="${Z[0][0]}" cy="${Z[0][1]}" r="6" fill="${Y}" stroke="${I}" stroke-width="2"/></g>
    <text x="55" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="${M}">보폭</text>
    <path d="M108 20V104H188" fill="none" stroke="${M}" stroke-width="2"/>
    <path d="${nz}" fill="none" stroke="${M}" stroke-width="2" stroke-linejoin="round" opacity=".8"/>
    <path d="${sv}" fill="none" stroke="${B}" stroke-width="3.5" stroke-linecap="round"/>
    <text x="148" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="${M}">배치</text>`, '보폭에 따른 지그재그와 배치 잡음'); },
  // 2-4 overfitting: wiggle through every point vs a calm line, plus a new test point
  'l-2-4': () => { const L=x=>94-.36*(x-24), X=[30,50,70,90,110,130,150,170], D=[-12,12,-13,11,-12,13,-11,12];
    const P=X.map((x,i)=>[x,f(L(x)+D[i])]);
    return wrap(`
    <path d="M22 114V16M16 108H186" stroke="${M}" stroke-width="2"/>
    <path d="M24 94L180 ${f(L(180))}" stroke="${B}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="${smooth(P)}" fill="none" stroke="${I}" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>
    ${P.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="${I}"/>`).join('')}
    <g class="mv mv-pulse"><circle cx="140" cy="${f(L(140)+1)}" r="7" fill="${Y}" stroke="${I}" stroke-width="2.5"/></g>`, '모든 점을 지나는 구불선과 차분한 직선'); },
  // 2-5 data quality: messy cards through a filter into a clean stack
  'l-2-5': () => { const card=(x,y,r,bad)=>`<g transform="rotate(${r} ${x+15} ${y+19})"${bad?' opacity=".45"':''}><rect x="${x}" y="${y}" width="30" height="38" rx="5" fill="${G}"/><rect x="${x+6}" y="${y+9}" width="18" height="4" rx="2" fill="${M}"/><rect x="${x+6}" y="${y+17}" width="12" height="4" rx="2" fill="${M}"/>${bad?`<path d="M${x+8} ${y+25}l14 8M${x+22} ${y+25}l-14 8" stroke="${I}" stroke-width="2.5" stroke-linecap="round"/>`:''}</g>`;
    return wrap(`
    ${card(14,62,-14,true)}${card(36,72,10,false)}${card(20,22,8,false)}${card(44,28,-10,true)}
    <path d="M80 34H124L108 62V86H96V62Z" fill="${I}"/>
    <g class="mv mv-x">${[8,4,0].map(o=>`<rect x="${140+o}" y="${52-o}" width="34" height="44" rx="6" fill="${G}"${o?` opacity="${o===8?.5:.75}"`:''}/>`).join('')}
    <rect x="146" y="62" width="22" height="4" rx="2" fill="${B}"/><rect x="146" y="70" width="16" height="4" rx="2" fill="${B}"/><rect x="146" y="78" width="20" height="4" rx="2" fill="${B}"/>
    <circle cx="174" cy="102" r="10" fill="${Y}"/><path d="M169 102l3.5 3.5 6.5-7" fill="none" stroke="${I}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>`, '거른 자료만 깔끔하게 쌓기'); }
};
window.HG_LART = Object.assign(window.HG_LART || {}, A); })();
