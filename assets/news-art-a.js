/* news cover illustrations (A) */
(function(){ const I='var(--ink)',B='var(--blue)',M='var(--ink2)',Y='var(--yel)',G='var(--bg)',S='var(--bg3)';
const wrap=(body,label)=>`<svg viewBox="0 0 320 180" role="img" aria-label="${label}" class="lvsvg"><rect width="320" height="180" rx="18" fill="${S}"/>${body}</svg>`;
const f=n=>+n.toFixed(1);
// straight arrow with a solid head
const arr=(x1,y1,x2,y2,c,w)=>{const a=Math.atan2(y2-y1,x2-x1),h=11,s=.45;
  const bx=x2-Math.cos(a)*6,by=y2-Math.sin(a)*6;
  return `<path d="M${x1} ${y1}L${f(bx)} ${f(by)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2} ${y2}L${f(x2-h*Math.cos(a-s))} ${f(y2-h*Math.sin(a-s))}L${f(x2-h*Math.cos(a+s))} ${f(y2-h*Math.sin(a+s))}Z" fill="${c}"/>`;};
// arrow head at (x,y) pointing along (dx,dy)
const hd=(x,y,dx,dy,c)=>{const l=Math.hypot(dx,dy),u=dx/l,v=dy/l,tx=x+u*5,ty=y+v*5,bx=x-u*6,by=y-v*6;
  return `<path d="M${f(tx)} ${f(ty)}L${f(bx-v*6)} ${f(by+u*6)}L${f(bx+v*6)} ${f(by-u*6)}Z" fill="${c}"/>`;};
// quadratic arc with a head at its end
const qa=(x1,y1,cx,cy,x2,y2,c,w)=>`<path d="M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>${hd(x2,y2,x2-cx,y2-cy,c)}`;
const smooth=p=>{let d=`M${p[0][0]} ${p[0][1]}`;for(let i=0;i<p.length-1;i++){const p0=p[i-1]||p[i],p1=p[i],p2=p[i+1],p3=p[i+2]||p2;
  d+=`C${f(p1[0]+(p2[0]-p0[0])/6)} ${f(p1[1]+(p2[1]-p0[1])/6)} ${f(p2[0]-(p3[0]-p1[0])/6)} ${f(p2[1]-(p3[1]-p1[1])/6)} ${p2[0]} ${p2[1]}`;}return d;};
const R=n=>[...Array(n).keys()];
// small go board: x,y,w,h, n lines
const goGrid=(x,y,w,h,nx,ny)=>{const dx=(w-24)/(nx-1),dy=(h-20)/(ny-1);
  return R(nx).map(i=>`<path d="M${f(x+12+i*dx)} ${y+10}V${y+h-10}" stroke="${M}" stroke-width="2" opacity=".35"/>`).join('')+R(ny).map(j=>`<path d="M${x+12} ${f(y+10+j*dy)}H${x+w-12}" stroke="${M}" stroke-width="2" opacity=".35"/>`).join('');};
const A = {
  // AlphaGo 4:1 — board with the famous highlighted move
  '2016-03': () => { const g=i=>36+i*14;
    return wrap(`
    <rect x="22" y="22" width="136" height="136" rx="10" fill="${G}"/>
    ${R(9).map(i=>`<path d="M${g(i)} 36V148M36 ${g(i)}H148" stroke="${M}" stroke-width="2" opacity=".35"/>`).join('')}
    ${[[2,2],[3,3],[5,2],[4,5],[6,6],[2,6]].map(p=>`<circle cx="${g(p[0])}" cy="${g(p[1])}" r="6" fill="${I}"/>`).join('')}
    ${[[3,2],[5,3],[2,5],[6,5],[3,6]].map(p=>`<circle cx="${g(p[0])}" cy="${g(p[1])}" r="5.5" fill="${G}" stroke="${I}" stroke-width="2"/>`).join('')}
    <g class="mv mv-pulse"><circle cx="${g(5)}" cy="${g(4)}" r="12" fill="none" stroke="${Y}" stroke-width="3.5"/><circle cx="${g(5)}" cy="${g(4)}" r="6.5" fill="${B}"/></g>
    <text x="240" y="92" text-anchor="middle" font-size="40" font-weight="700" fill="${I}">4 : 1</text>
    ${['w','w','w','l','w'].map((r,i)=>`<circle cx="${196+i*22}" cy="118" r="8" fill="${r==='w'?B:G}"${r==='w'?'':` stroke="${I}" stroke-width="2.5"`}/>`).join('')}
    <text x="240" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="${M}">5번기</text>`, '바둑판 위에 빛나는 한 수와 4대 1'); },
  // Gym — cart-pole plus a shelf of practice environments
  '2016-04': () => wrap(`
    <path d="M26 140H174" stroke="${M}" stroke-width="3" stroke-linecap="round"/>
    <rect x="74" y="110" width="52" height="22" rx="6" fill="${I}"/><circle cx="86" cy="136" r="6" fill="${M}"/><circle cx="114" cy="136" r="6" fill="${M}"/>
    <g class="mv mv-r"><path d="M100 110L120 42" stroke="${B}" stroke-width="5" stroke-linecap="round"/><circle cx="120" cy="40" r="8" fill="${Y}"/></g>
    ${[[190,28],[250,28],[190,98],[250,98]].map(p=>`<rect x="${p[0]}" y="${p[1]}" width="54" height="54" rx="10" fill="${G}"/>`).join('')}
    <circle cx="217" cy="40" r="3" fill="${I}"/><path d="M217 40L230 66" stroke="${M}" stroke-width="2.5" stroke-linecap="round"/><circle cx="230" cy="68" r="6" fill="${B}"/>
    <path d="M260 40H292V56H270V70H292" fill="none" stroke="${M}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="260" cy="40" r="4" fill="${Y}"/>
    <path d="M222 112L212 130" stroke="${M}" stroke-width="2" stroke-dasharray="3 4" stroke-linecap="round"/><circle cx="224" cy="110" r="4" fill="${B}"/><rect x="200" y="136" width="24" height="5" rx="2.5" fill="${I}"/>
    <path d="M256 110C266 144 282 144 296 108" fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round"/><circle cx="268" cy="131" r="5" fill="${Y}"/>`, '막대 세우기 연습과 여러 연습장'),
  // TPU — a chip with a systolic array lit along a wavefront
  '2016-05': () => wrap(`
    ${R(6).map(i=>`<rect x="${109+i*18}" y="20" width="6" height="12" rx="2" fill="${M}"/><rect x="${109+i*18}" y="148" width="6" height="12" rx="2" fill="${M}"/><rect x="88" y="${39+i*18}" width="12" height="6" rx="2" fill="${M}"/><rect x="220" y="${39+i*18}" width="12" height="6" rx="2" fill="${M}"/>`).join('')}
    <rect x="98" y="28" width="124" height="124" rx="14" fill="${I}"/>
    <g class="mv mv-pulse">${R(16).map(k=>{const i=k%4,j=(k/4)|0,d=i+j;return `<rect x="${122+i*20}" y="${52+j*20}" width="14" height="14" rx="3" fill="${d===3?B:d===2||d===4?B:M}" opacity="${d===3?1:d===2||d===4?.5:.45}"/>`;}).join('')}</g>
    ${arr(26,66,80,66,B,3)}${arr(26,114,80,114,B,3)}${arr(240,90,294,90,Y,3)}`, '계산 칸이 물결처럼 켜지는 AI 전용 칩'),
  // SQuAD — a page with an answer span and a question pointing at it
  '2016-06': () => wrap(`
    <rect x="24" y="20" width="150" height="140" rx="10" fill="${G}"/>
    ${[118,104,112,118,96,110,84,100].map((w,i)=>`<rect x="40" y="${32+i*16}" width="${w}" height="7" rx="3.5" fill="${M}" opacity=".4"/>`).join('')}
    <rect x="72" y="79" width="58" height="11" rx="5.5" fill="${Y}"/>
    <g class="mv mv-flag"><rect x="196" y="24" width="104" height="56" rx="16" fill="${I}"/><path d="M216 78l-4 16 18-14z" fill="${I}"/><text x="248" y="63" text-anchor="middle" font-size="28" font-weight="700" fill="${G}">?</text></g>
    ${arr(204,108,140,88,B,3)}
    <rect x="204" y="124" width="96" height="32" rx="16" fill="${B}"/><text x="252" y="145" text-anchor="middle" font-size="13" font-weight="700" fill="${G}">10만 Q</text>`, '지문 속 답을 가리키는 질문'),
  // LayerNorm — uneven activations become evenly scaled around a centre line
  '2016-07': () => wrap(`
    ${[96,34,116,52,74,24].map((h,i)=>`<rect x="${26+i*20}" y="${148-h}" width="14" height="${h}" rx="3" fill="${M}" opacity=".6"/>`).join('')}
    ${arr(150,92,182,92,I,4)}
    <path d="M188 92H304" stroke="${Y}" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round"/>
    <g class="mv mv-pulse">${[44,36,50,40,46,38].map((h,i)=>`<rect x="${194+i*18}" y="${92-h/2}" width="12" height="${h}" rx="3" fill="${B}"/>`).join('')}</g>
    <text x="84" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="${M}">제각각</text><text x="248" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="${M}">고르게</text>`, '들쭉날쭉한 값을 고르게 맞추기'),
  // DGX-1 — a server wheeled to the lab door with a bow on top
  '2016-08': () => wrap(`
    <path d="M20 160H300" stroke="${M}" stroke-width="2" opacity=".4" stroke-linecap="round"/>
    <rect x="228" y="30" width="72" height="130" rx="8" fill="${G}"/><rect x="244" y="44" width="40" height="26" rx="4" fill="${S}"/><rect x="248" y="86" width="34" height="74" rx="4" fill="${S}"/><circle cx="274" cy="124" r="3" fill="${Y}"/>
    <g class="mv mv-x"><path d="M28 34V140H178" fill="none" stroke="${M}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="40" y="58" width="130" height="76" rx="8" fill="${I}"/>${R(8).map(i=>`<rect x="${52+i*13}" y="68" width="8" height="40" rx="3" fill="${B}"/>`).join('')}<rect x="52" y="116" width="106" height="8" rx="4" fill="${M}"/>
    <ellipse cx="96" cy="52" rx="9" ry="5" fill="${Y}"/><ellipse cx="114" cy="52" rx="9" ry="5" fill="${Y}"/><circle cx="105" cy="54" r="4" fill="${Y}"/>
    <circle cx="52" cy="150" r="8" fill="${M}"/><circle cx="158" cy="150" r="8" fill="${M}"/></g>
    ${arr(188,110,220,110,B,3)}`, '연구실 문 앞에 배달된 AI 서버'),
  // WaveNet — dilated layers predicting a waveform sample by sample
  '2016-09': () => { const xs=i=>32+i*16, wy=i=>f(50+22*Math.sin(i*.75)), rows=[154,132,110,88];
    const act=[[15,13,11,9,7,5,3,1],[15,11,7,3],[15,7],[15]];
    let e=''; for(let r=0;r<3;r++) act[r+1].forEach(n=>{const d=[2,4,8][r];[n,n-d].forEach(m=>{e+=`<path d="M${xs(n)} ${rows[r+1]}L${xs(m)} ${rows[r]}" stroke="${B}" stroke-width="2" stroke-linecap="round"/>`;});});
    return wrap(`
    <path d="${smooth(R(16).map(i=>[xs(i),wy(i)]))}" fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round"/>
    ${R(15).map(i=>`<circle cx="${xs(i)}" cy="${wy(i)}" r="3" fill="${B}"/>`).join('')}
    <path d="M272 82L272 38" stroke="${M}" stroke-width="2" stroke-dasharray="3 4" stroke-linecap="round"/>
    ${e}${rows.slice(0,3).map((y,r)=>R(16).map(i=>act[r].includes(i)?`<circle cx="${xs(i)}" cy="${y}" r="4" fill="${I}"/>`:`<circle cx="${xs(i)}" cy="${y}" r="3" fill="${M}" opacity=".45"/>`).join('')).join('')}
    <g class="mv mv-pulse"><circle cx="272" cy="88" r="7" fill="${Y}" stroke="${I}" stroke-width="2.5"/></g>
    <circle cx="272" cy="${wy(15)}" r="5" fill="${Y}" stroke="${I}" stroke-width="2"/>`, '층층이 넓게 보며 소리 한 점씩 예측'); },
  // conversational speech recognition — two talking bubbles become a transcript
  '2016-10': () => { const h=[10,22,34,18,40,26,14,30,12];
    return wrap(`
    <rect x="22" y="24" width="118" height="56" rx="16" fill="${G}"/><path d="M40 78l-6 14 18-12z" fill="${G}"/>
    ${h.map((v,i)=>`<rect x="${36+i*11}" y="${52-v/2}" width="5" height="${v}" rx="2.5" fill="${B}"/>`).join('')}
    <rect x="40" y="100" width="118" height="56" rx="16" fill="${I}"/><path d="M140 154l8 12-20-12z" fill="${I}"/>
    ${h.slice().reverse().map((v,i)=>`<rect x="${54+i*11}" y="${128-v/2}" width="5" height="${v}" rx="2.5" fill="${G}" opacity=".8"/>`).join('')}
    ${arr(168,90,196,90,M,3)}
    <rect x="206" y="22" width="94" height="136" rx="10" fill="${G}"/>
    ${[70,56,64,48,60].map((w,i)=>`<rect x="218" y="${36+i*14}" width="${w}" height="7" rx="3.5" fill="${M}" opacity=".5"/>`).join('')}
    <g class="mv mv-flag"><rect x="216" y="116" width="74" height="28" rx="14" fill="${B}"/><text x="253" y="135" text-anchor="middle" font-size="14" font-weight="700" fill="${G}">5.9%</text></g>`, '대화 소리를 받아 적은 글'); },
  // neural translation into Korean — Hangul card ↔ Latin card, whole sentence at once
  '2016-11': () => wrap(`
    <rect x="24" y="40" width="96" height="96" rx="18" fill="${I}"/><text x="72" y="104" text-anchor="middle" font-size="44" font-weight="700" fill="${G}">한</text>
    <rect x="200" y="40" width="96" height="96" rx="18" fill="${G}"/><text x="248" y="104" text-anchor="middle" font-size="40" font-weight="700" fill="${I}">Ab</text>
    <g class="mv mv-x">${arr(132,74,186,74,B,4)}</g>${arr(186,104,134,104,M,3)}
    <path d="M28 154H292" stroke="${Y}" stroke-width="3" stroke-linecap="round"/>${R(9).map(i=>`<circle cx="${40+i*30}" cy="154" r="4" fill="${I}"/>`).join('')}`, '한글과 영문 사이를 오가는 번역'),
  // Universe — a computer screen driven by keyboard and mouse
  '2016-12': () => wrap(`
    <rect x="30" y="18" width="180" height="116" rx="10" fill="${I}"/><rect x="40" y="28" width="160" height="96" rx="6" fill="${G}"/>
    <rect x="46" y="110" width="148" height="10" rx="3" fill="${M}" opacity=".35"/>
    <rect x="70" y="86" width="40" height="8" rx="4" fill="${M}"/><rect x="130" y="66" width="44" height="8" rx="4" fill="${M}"/>
    <rect x="84" y="68" width="14" height="16" rx="3" fill="${B}"/><circle cx="146" cy="50" r="5" fill="${Y}"/><circle cx="162" cy="50" r="5" fill="${Y}"/>
    <path d="M176 84V104l5-5 4 9 4-2-4-9h7z" fill="${I}"/>
    <rect x="110" y="134" width="20" height="10" fill="${I}"/><rect x="90" y="142" width="60" height="6" rx="3" fill="${I}"/>
    <rect x="40" y="154" width="150" height="16" rx="5" fill="${M}" opacity=".55"/>${R(10).map(i=>`<rect x="${48+i*14}" y="159" width="10" height="6" rx="2" fill="${G}" opacity=".7"/>`).join('')}
    <path d="M253 120C253 100 280 100 280 80" fill="none" stroke="${M}" stroke-width="3" stroke-linecap="round"/>
    <g class="mv mv-x"><rect x="236" y="120" width="34" height="48" rx="17" fill="${G}"/><path d="M253 122V138" stroke="${I}" stroke-width="2.5" stroke-linecap="round"/></g>`, '화면과 키보드·마우스를 다루는 AI'),
  // Mixture of Experts — a router lights only two of many experts
  '2017-01': () => { const c=(i,j)=>[124+i*30,28+j*34], lit=[[1,1],[4,2]], dim=[[0,0],[2,3],[5,0],[3,1]];
    return wrap(`
    ${dim.map(([i,j])=>{const [x,y]=c(i,j);return `<path d="M84 90L${x+11} ${y+11}" stroke="${M}" stroke-width="2" stroke-dasharray="3 5" opacity=".4" stroke-linecap="round"/>`;}).join('')}
    ${lit.map(([i,j])=>{const [x,y]=c(i,j);return `<path d="M84 90L${x+11} ${y+11}" stroke="${B}" stroke-width="3" stroke-linecap="round"/>`;}).join('')}
    ${R(24).map(k=>{const i=k%6,j=(k/6)|0;if(lit.some(l=>l[0]===i&&l[1]===j))return '';const [x,y]=c(i,j);return `<rect x="${x}" y="${y}" width="22" height="22" rx="6" fill="${G}"/>`;}).join('')}
    <g class="mv mv-pulse">${lit.map(([i,j])=>{const [x,y]=c(i,j);return `<rect x="${x}" y="${y}" width="22" height="22" rx="6" fill="${B}"/>`;}).join('')}</g>
    <circle cx="60" cy="90" r="24" fill="${I}"/>${[-8,0,8].map((d,k)=>`<path d="M50 ${90+d}H${k===1?72:64}" stroke="${k===1?Y:G}" stroke-width="3" stroke-linecap="round"/>`).join('')}`, '여러 전문가 중 둘만 깨우는 길잡이'); },
  // TensorFlow 1.0 — a dataflow graph with tensors moving, stamped 1.0
  '2017-02': () => { const n={a:[44,52],b:[44,128],c:[112,90],d:[180,50],e:[180,130],f:[248,90]};
    const ed=[['a','c'],['b','c'],['c','d'],['c','e'],['d','f'],['e','f']];
    return wrap(`
    ${ed.map(([p,q])=>`<path d="M${n[p][0]} ${n[p][1]}L${n[q][0]} ${n[q][1]}" stroke="${M}" stroke-width="3" stroke-linecap="round"/>`).join('')}
    <g class="mv mv-x">${ed.map(([p,q])=>`<rect x="${(n[p][0]+n[q][0])/2-4}" y="${(n[p][1]+n[q][1])/2-4}" width="8" height="8" rx="2" fill="${B}"/>`).join('')}</g>
    ${['a','b','d','e'].map(k=>`<circle cx="${n[k][0]}" cy="${n[k][1]}" r="13" fill="${G}" stroke="${I}" stroke-width="3"/>`).join('')}
    ${['c','f'].map(k=>`<rect x="${n[k][0]-15}" y="${n[k][1]-15}" width="30" height="30" rx="8" fill="${I}"/>`).join('')}
    <rect x="244" y="22" width="58" height="30" rx="15" fill="${Y}"/><text x="273" y="42" text-anchor="middle" font-size="15" font-weight="700" fill="${I}">1.0</text>`, '데이터가 흐르는 계산 그래프와 1.0 배지'); },
  // poker AI — hidden cards, own cards, chips and a rising win rate
  '2017-03': () => wrap(`
    <g class="mv mv-flag">${R(6).map(k=>`<ellipse cx="58" cy="${146-k*10}" rx="26" ry="9" fill="${k===5?Y:k%2?I:B}"/>`).join('')}</g>
    ${[110,164].map(x=>`<rect x="${x}" y="18" width="46" height="66" rx="8" fill="${I}"/><rect x="${x+6}" y="24" width="34" height="54" rx="5" fill="${M}" opacity=".45"/><text x="${x+23}" y="58" text-anchor="middle" font-size="20" font-weight="700" fill="${G}">?</text>`).join('')}
    ${[[110,'A'],[164,'K']].map(([x,t])=>`<rect x="${x}" y="96" width="46" height="66" rx="8" fill="${G}"/><text x="${x+23}" y="137" text-anchor="middle" font-size="22" font-weight="700" fill="${I}">${t}</text>`).join('')}
    <path d="M222 40V150H304" fill="none" stroke="${M}" stroke-width="2" stroke-linecap="round"/>
    <path d="M230 132L250 120L268 106L284 84L296 62" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="296" cy="62" r="5" fill="${Y}"/>
    <text x="230" y="34" font-size="12" font-weight="700" fill="${M}">승률</text>`, '보이지 않는 패와 칩, 오르는 승률'),
  // sentiment neuron — characters feed one neuron that reads the mood
  '2017-04': () => wrap(`
    ${R(5).map(i=>`<path d="M${38+i*34} 52L106 98" stroke="${M}" stroke-width="2" opacity=".45" stroke-linecap="round"/>`).join('')}
    ${'great'.split('').map((t,i)=>`<rect x="${24+i*34}" y="22" width="28" height="28" rx="7" fill="${G}"/><text x="${38+i*34}" y="41" text-anchor="middle" font-size="14" font-weight="700" fill="${I}">${t}</text>`).join('')}
    <circle cx="44" cy="128" r="10" fill="${G}"/><circle cx="168" cy="128" r="10" fill="${G}"/>
    <g class="mv mv-pulse"><circle cx="106" cy="118" r="20" fill="${B}"/></g>
    ${arr(132,118,190,118,B,3)}
    <text x="248" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="${M}">감정</text>
    <rect x="200" y="112" width="96" height="12" rx="6" fill="${G}"/><circle cx="280" cy="118" r="10" fill="${Y}" stroke="${I}" stroke-width="2.5"/>
    <text x="206" y="150" text-anchor="middle" font-size="18" font-weight="700" fill="${M}">−</text><text x="290" y="150" text-anchor="middle" font-size="18" font-weight="700" fill="${M}">+</text>`, '글자만 보고 감정을 읽는 뉴런'),
  // AlphaGo retires — final board under a spotlight between curtains, 3:0
  '2017-05': () => wrap(`
    <path d="M160 30L96 132H224Z" fill="${Y}" opacity=".18"/>
    <path d="M16 18H70C62 60 66 120 40 164H16Z" fill="${M}" opacity=".55"/><path d="M304 18H250C258 60 254 120 280 164H304Z" fill="${M}" opacity=".55"/>
    <rect x="16" y="14" width="288" height="14" rx="7" fill="${I}"/>
    <g class="mv mv-pulse"><rect x="112" y="46" width="96" height="74" rx="8" fill="${G}"/>${goGrid(112,46,96,74,7,5)}
    ${[[136,74,I],[148,86,G],[160,74,I],[172,98,G],[184,86,I]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="5" fill="${c}"${c===G?` stroke="${I}" stroke-width="2"`:''}/>`).join('')}</g>
    <text x="160" y="156" text-anchor="middle" font-size="26" font-weight="700" fill="${I}">3 : 0</text>`, '막이 내리는 무대 위 마지막 바둑판'),
  // Transformer — every token looks at every other token
  '2017-06': () => { const cx=i=>48+i*46, hi=3; let a='',h='';
    for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){const d=`M${cx(i)} 130Q${(cx(i)+cx(j))/2} ${130-(j-i)*34} ${cx(j)} 130`;
      if(i===hi||j===hi)h+=`<path d="${d}" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round"/>`;else a+=`<path d="${d}" fill="none" stroke="${M}" stroke-width="2" opacity=".35"/>`;}
    return wrap(`${a}<g class="mv mv-pulse">${h}</g>
    ${R(6).map(i=>`<rect x="${cx(i)-20}" y="130" width="40" height="28" rx="8" fill="${i===hi?Y:G}"/><rect x="${cx(i)-11}" y="141" width="22" height="6" rx="3" fill="${i===hi?I:M}" opacity="${i===hi?1:.55}"/>`).join('')}`, '모든 단어가 서로를 바라보는 주의 연결'); },
  // PPO — the objective rises then is clipped flat inside a safe band
  '2017-07': () => wrap(`
    <rect x="42" y="60" width="258" height="44" fill="${Y}" opacity=".2"/>
    <path d="M42 60H300M42 104H300" stroke="${Y}" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round"/>
    <path d="M40 20V150H302" fill="none" stroke="${M}" stroke-width="2" stroke-linecap="round"/>
    <path d="M170 60L214 26" stroke="${M}" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round"/>
    <path d="M52 144L170 60H290" fill="none" stroke="${B}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="236" y="50" font-size="12" font-weight="700" fill="${M}">clip</text>
    <g class="mv mv-x"><circle cx="236" cy="60" r="7" fill="${G}" stroke="${I}" stroke-width="2.5"/></g>`, '안전한 폭 안에서만 조금씩 고치는 학습'),
  // Dota 1v1 — mid lane duel on a map, 2:0
  '2017-08': () => wrap(`
    <rect x="24" y="20" width="140" height="140" rx="14" fill="${G}"/>
    <path d="M36 50C80 66 110 110 152 128" fill="none" stroke="${B}" stroke-width="6" opacity=".3" stroke-linecap="round"/>
    <path d="M42 140L146 38" stroke="${M}" stroke-width="8" opacity=".35" stroke-linecap="round"/>
    <rect x="32" y="130" width="20" height="20" rx="4" fill="${B}"/><rect x="136" y="30" width="20" height="20" rx="4" fill="${I}"/>
    <g class="mv mv-pulse"><rect x="74" y="90" width="16" height="16" rx="4" fill="${B}"/><circle cx="106" cy="76" r="8" fill="${I}"/><path d="M95 72L98 79L105 82L98 85L95 92L92 85L85 82L92 79Z" fill="${Y}"/></g>
    <text x="240" y="100" text-anchor="middle" font-size="34" font-weight="700" fill="${I}">2 : 0</text>
    <text x="240" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="${M}">1 vs 1</text>`, '미드 라인 맞대결 지도와 2대 0'),
  // Neural Engine — a phone scanning a generic silhouette, with a neural chip
  '2017-09': () => wrap(`
    <rect x="44" y="16" width="84" height="148" rx="16" fill="${I}"/><rect x="52" y="28" width="68" height="124" rx="8" fill="${G}"/>
    <circle cx="86" cy="80" r="13" fill="${M}" opacity=".5"/><path d="M66 118Q86 94 106 118Z" fill="${M}" opacity=".5"/>
    <path d="M62 72V60H74M98 60H110V72M62 114V126H74M98 126H110V114" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="mv mv-flag"><rect x="60" y="92" width="52" height="3" rx="1.5" fill="${Y}"/></g>
    <path d="M136 90H180" stroke="${M}" stroke-width="3" stroke-dasharray="4 5" stroke-linecap="round"/>
    ${R(5).map(i=>`<rect x="${199+i*16}" y="36" width="6" height="10" rx="2" fill="${M}"/><rect x="${199+i*16}" y="134" width="6" height="10" rx="2" fill="${M}"/>`).join('')}
    <rect x="186" y="44" width="92" height="92" rx="14" fill="${I}"/>
    ${[[208,70],[208,110]].map(a=>[[232,62],[232,90],[232,118]].map(b=>`<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${G}" stroke-width="2" opacity=".35"/>`).join('')).join('')}
    ${[[232,62],[232,90],[232,118]].map(b=>`<path d="M${b[0]} ${b[1]}L256 90" stroke="${G}" stroke-width="2" opacity=".35"/>`).join('')}
    ${[[208,70],[208,110],[232,62],[232,90],[232,118]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="${B}"/>`).join('')}<circle cx="256" cy="90" r="7" fill="${Y}"/>`, '얼굴을 인식하는 휴대폰 속 신경망 칩'),
  // AlphaGo Zero — black and white self-play loop, 100:0 in 3 days
  '2017-10': () => { const p=a=>[f(110+56*Math.cos(a*Math.PI/180)),f(90+56*Math.sin(a*Math.PI/180))], t=a=>[-Math.sin(a*Math.PI/180),Math.cos(a*Math.PI/180)];
    const [a1,a2,b1,b2]=[p(202),p(338),p(22),p(158)], ta=t(338), tb=t(158);
    return wrap(`
    <g class="mv mv-spin"><path d="M${a1[0]} ${a1[1]}A56 56 0 0 1 ${a2[0]} ${a2[1]}" fill="none" stroke="${B}" stroke-width="4" stroke-linecap="round"/>${hd(a2[0],a2[1],ta[0],ta[1],B)}
    <path d="M${b1[0]} ${b1[1]}A56 56 0 0 1 ${b2[0]} ${b2[1]}" fill="none" stroke="${B}" stroke-width="4" stroke-linecap="round"/>${hd(b2[0],b2[1],tb[0],tb[1],B)}</g>
    <circle cx="54" cy="90" r="17" fill="${I}"/><circle cx="166" cy="90" r="16" fill="${G}" stroke="${I}" stroke-width="3"/>
    <text x="110" y="95" text-anchor="middle" font-size="13" font-weight="700" fill="${M}">규칙</text>
    <text x="254" y="92" text-anchor="middle" font-size="30" font-weight="700" fill="${I}">100:0</text>
    <rect x="228" y="110" width="52" height="28" rx="14" fill="${B}"/><text x="254" y="129" text-anchor="middle" font-size="14" font-weight="700" fill="${G}">3일</text>`, '스스로 두며 도는 흑백의 고리'); },
  // Waymo — a minivan with an empty driver's seat and a roof sensor
  '2017-11': () => wrap(`
    <rect x="14" y="140" width="292" height="28" rx="14" fill="${G}"/><path d="M32 154H288" stroke="${M}" stroke-width="3" stroke-dasharray="14 12" stroke-linecap="round"/>
    <g class="mv mv-x">
    <path d="M126 44a24 24 0 0 1 40 0M116 34a36 36 0 0 1 60 0" fill="none" stroke="${Y}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M134 62a12 12 0 0 1 24 0Z" fill="${B}"/>
    <rect x="52" y="62" width="190" height="64" rx="18" fill="${I}"/>
    <rect x="66" y="72" width="44" height="26" rx="5" fill="${G}"/><rect x="118" y="72" width="44" height="26" rx="5" fill="${G}"/><rect x="170" y="72" width="54" height="28" rx="6" fill="${G}"/>
    <path d="M182 100V84a5 5 0 0 1 10 0V100" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round"/><circle cx="212" cy="90" r="7" fill="none" stroke="${I}" stroke-width="2.5"/>
    <circle cx="234" cy="110" r="4" fill="${Y}"/>
    ${[92,204].map(x=>`<circle cx="${x}" cy="126" r="14" fill="${M}"/><circle cx="${x}" cy="126" r="5" fill="${G}"/>`).join('')}</g>`, '운전석이 빈 자율주행 미니밴'),
  // AlphaZero — one algorithm, three boards
  '2017-12': () => { const piece=(x,y,c)=>`<path d="M${x} ${y-10}L${x+8} ${y-5}L${x+10} ${y+9}H${x-10}L${x-8} ${y-5}Z" fill="${c}"/>`;
    return wrap(`
    <g class="mv mv-pulse"><rect x="124" y="16" width="72" height="40" rx="12" fill="${I}"/><text x="160" y="41" text-anchor="middle" font-size="14" font-weight="700" fill="${G}">24h</text></g>
    ${arr(146,60,74,96,B,3)}${arr(160,60,160,94,B,3)}${arr(174,60,246,96,B,3)}
    <rect x="24" y="100" width="76" height="64" rx="8" fill="${G}"/>${goGrid(24,100,76,64,5,5)}
    <circle cx="49" cy="121" r="5" fill="${I}"/><circle cx="62" cy="132" r="5" fill="${G}" stroke="${I}" stroke-width="2"/><circle cx="75" cy="121" r="5" fill="${I}"/>
    <rect x="122" y="100" width="76" height="64" rx="8" fill="${G}"/>${R(16).map(k=>{const i=k%4,j=(k/4)|0;return (i+j)%2?`<rect x="${134+i*13}" y="${106+j*13}" width="13" height="13" fill="${I}" opacity=".8"/>`:'';}).join('')}
    <rect x="220" y="100" width="76" height="64" rx="8" fill="${G}"/>${goGrid(220,100,76,64,5,5)}${piece(246,126,I)}${piece(272,140,Y)}`, '하나의 방법이 바둑·체스·장기로'); },
  // ULMFiT — pretrained layers kept, only the top swapped for the task
  '2018-01': () => wrap(`
    <rect x="34" y="34" width="62" height="88" rx="6" fill="${G}" opacity=".6"/><rect x="28" y="40" width="62" height="88" rx="6" fill="${G}" opacity=".8"/><rect x="22" y="46" width="62" height="88" rx="6" fill="${G}"/>
    ${[40,32,44,28,38].map((w,i)=>`<rect x="32" y="${60+i*14}" width="${w}" height="6" rx="3" fill="${M}" opacity=".5"/>`).join('')}
    ${arr(96,92,118,92,M,3)}
    ${[62,84,106,128].map(y=>`<rect x="128" y="${y}" width="84" height="18" rx="6" fill="${M}" opacity=".55"/>`).join('')}
    <g class="mv mv-flag"><rect x="128" y="34" width="84" height="20" rx="6" fill="${B}"/></g>
    ${arr(220,92,244,92,M,3)}
    <rect x="252" y="58" width="50" height="28" rx="14" fill="${G}"/><text x="277" y="78" text-anchor="middle" font-size="16" font-weight="700" fill="${I}">+</text>
    <rect x="252" y="100" width="50" height="28" rx="14" fill="${I}"/><text x="277" y="120" text-anchor="middle" font-size="16" font-weight="700" fill="${G}">−</text>`, '미리 배운 층 위에 윗층만 바꿔 끼우기'),
  // ELMo — the same word "배" gets different vectors in different sentences
  '2018-02': () => { const row=(y,w3,ops)=>`<rect x="22" y="${y}" width="36" height="32" rx="8" fill="${Y}"/><text x="40" y="${y+21}" text-anchor="middle" font-size="14" font-weight="700" fill="${I}">배</text>
    <rect x="64" y="${y}" width="36" height="32" rx="8" fill="${G}"/><text x="82" y="${y+21}" text-anchor="middle" font-size="14" font-weight="700" fill="${I}">를</text>
    <rect x="106" y="${y}" width="58" height="32" rx="8" fill="${G}"/><text x="135" y="${y+21}" text-anchor="middle" font-size="14" font-weight="700" fill="${I}">${w3}</text>
    ${arr(172,y+16,200,y+16,M,3)}`, strip=(y,ops)=>ops.map((o,i)=>`<rect x="${208+i*15}" y="${y}" width="12" height="32" rx="3" fill="${B}" opacity="${o}"/>`).join('');
    return wrap(`${row(28,'타다')}${row(116,'먹다')}
    <path d="M40 66V110" stroke="${Y}" stroke-width="3" stroke-dasharray="4 5" stroke-linecap="round"/>
    <g class="mv mv-pulse">${strip(28,[1,.3,.7,.2,.9,.5])}${strip(116,[.2,.9,.4,1,.3,.7])}</g>`, '문장마다 달라지는 같은 단어의 숫자 표현'); },
  // human-parity translation claim — a balance between machine and human, with a question
  '2018-03': () => wrap(`
    <text x="160" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="${M}">中→EN</text>
    <path d="M160 52V150" stroke="${I}" stroke-width="4" stroke-linecap="round"/><rect x="124" y="148" width="72" height="12" rx="6" fill="${I}"/>
    <g class="mv mv-r"><path d="M72 52H248" stroke="${I}" stroke-width="4" stroke-linecap="round"/>
    <path d="M72 52L48 96M72 52L96 96M248 52L224 96M248 52L272 96" stroke="${M}" stroke-width="2" stroke-linecap="round"/>
    <path d="M44 96Q72 118 100 96Z" fill="${M}"/><path d="M220 96Q248 118 276 96Z" fill="${M}"/>
    <rect x="58" y="74" width="28" height="22" rx="5" fill="${B}"/><circle cx="66" cy="84" r="2.5" fill="${G}"/><circle cx="78" cy="84" r="2.5" fill="${G}"/>
    <rect x="236" y="70" width="24" height="26" rx="3" fill="${G}"/><path d="M241 78H255M241 84H255M241 90H250" stroke="${M}" stroke-width="2" stroke-linecap="round"/></g>
    <circle cx="160" cy="52" r="10" fill="${Y}"/><text x="160" y="57" text-anchor="middle" font-size="13" font-weight="700" fill="${I}">?</text>`, '기계와 사람 번역을 다는 저울'),
  // OpenAI Charter — a sealed document and a shared circle of benefit
  '2018-04': () => { const ring=R(6).map(k=>{const a=(k*60-90)*Math.PI/180;return [f(248+46*Math.cos(a)),f(90+46*Math.sin(a))];});
    return wrap(`
    <rect x="40" y="20" width="120" height="140" rx="10" fill="${G}"/><rect x="56" y="36" width="60" height="10" rx="5" fill="${I}"/>
    ${[88,72,80,64,76].map((w,i)=>`<rect x="56" y="${60+i*13}" width="${w}" height="6" rx="3" fill="${M}" opacity=".45"/>`).join('')}
    <path d="M56 140H102" stroke="${M}" stroke-width="2" stroke-linecap="round"/>
    <g class="mv mv-pulse"><circle cx="132" cy="132" r="16" fill="${Y}"/><circle cx="132" cy="132" r="9" fill="none" stroke="${I}" stroke-width="2.5"/></g>
    ${ring.map(p=>`<path d="M248 90L${p[0]} ${p[1]}" stroke="${M}" stroke-width="2" opacity=".5"/>`).join('')}
    <circle cx="248" cy="90" r="18" fill="${B}"/><path d="M230 90H266M248 72C238 82 238 98 248 108C258 98 258 82 248 72" fill="none" stroke="${G}" stroke-width="2"/>
    ${ring.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="${I}"/>`).join('')}`, '도장을 찍은 약속 문서와 모두를 잇는 고리'); },
  // AI and Compute — a straight climb on a log axis
  '2018-05': () => { const pts=R(8).map(i=>[f(62+i*30),f(140-i*14.5)]);
    return wrap(`
    ${R(6).map(i=>`<path d="M42 ${36+i*24}H300" stroke="${M}" stroke-width="2" stroke-dasharray="3 6" opacity=".3"/>`).join('')}
    <path d="M40 20V156H302" fill="none" stroke="${M}" stroke-width="2" stroke-linecap="round"/>
    <path d="M${pts[0].join(' ')}L${pts[7].join(' ')}" stroke="${B}" stroke-width="3" stroke-linecap="round"/>
    ${pts.slice(0,7).map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${B}"/>`).join('')}
    <g class="mv mv-pulse"><circle cx="${pts[7][0]}" cy="${pts[7][1]}" r="9" fill="${Y}" stroke="${I}" stroke-width="2.5"/></g>
    <text x="56" y="48" font-size="15" font-weight="700" fill="${I}">×30만</text>`, '로그 눈금에서 곧게 치솟는 계산량'); },
  // GPT-1 — read a library, train a stack, fine-tune to 9 of 12 tasks
  '2018-06': () => wrap(`
    <path d="M24 60Q42 52 58 60V124Q42 116 24 124Z" fill="${G}"/><path d="M58 60Q74 52 92 60V124Q74 116 58 124Z" fill="${G}"/>
    ${[0,1,2,3].map(i=>`<path d="M30 ${74+i*12}H52M64 ${74+i*12}H86" stroke="${M}" stroke-width="2" opacity=".5" stroke-linecap="round"/>`).join('')}
    ${arr(98,92,114,92,M,3)}
    <rect x="120" y="28" width="64" height="124" rx="12" fill="${I}"/>${R(12).map(i=>`<rect x="128" y="${38+i*9}" width="48" height="5" rx="2.5" fill="${G}" opacity=".3"/>`).join('')}
    ${arr(190,92,206,92,M,3)}
    <g class="mv mv-pulse">${R(12).map(k=>{const i=k%3,j=(k/3)|0;return `<rect x="${214+i*28}" y="${36+j*28}" width="22" height="22" rx="6" fill="${[2,7,10].includes(k)?M:B}" opacity="${[2,7,10].includes(k)?.4:1}"/>`;}).join('')}</g>`, '글을 먼저 읽고 12개 중 9개 과제를 해낸 모델'),
  // Dactyl — a robot hand turning a cube, practised in a simulated grid
  '2018-07': () => wrap(`
    ${R(30).map(k=>{const i=k%6,j=(k/6)|0;return `<circle cx="${28+i*18}" cy="${30+j*22}" r="2" fill="${M}" opacity=".4"/>`;}).join('')}
    <text x="64" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="${M}">100년</text>
    <rect x="132" y="78" width="16" height="44" rx="8" fill="${I}"/>
    <rect x="232" y="62" width="16" height="60" rx="8" fill="${I}"/><rect x="252" y="70" width="16" height="52" rx="8" fill="${I}"/>
    <rect x="126" y="108" width="148" height="40" rx="20" fill="${I}"/><rect x="170" y="144" width="60" height="22" rx="6" fill="${I}"/>
    <g class="mv mv-roll"><path d="M190 62L211 74L190 86L169 74Z" fill="${Y}"/><path d="M169 74L190 86V108L169 96Z" fill="${B}"/><path d="M211 74L190 86V108L211 96Z" fill="${G}"/></g>`, '손바닥 위 정육면체를 돌리는 로봇 손'),
  // OpenAI Five — five against five, a win and two losses
  '2018-08': () => wrap(`
    ${R(5).map(i=>`<rect x="26" y="${30+i*26}" width="20" height="20" rx="5" fill="${B}"/><circle cx="290" cy="${40+i*26}" r="10" fill="${I}"/>`).join('')}
    <g class="mv mv-flag"><rect x="96" y="46" width="128" height="36" rx="18" fill="${B}"/><text x="160" y="69" text-anchor="middle" font-size="14" font-weight="700" fill="${G}">준프로 승</text></g>
    <rect x="96" y="100" width="128" height="36" rx="18" fill="${G}"/><text x="160" y="123" text-anchor="middle" font-size="14" font-weight="700" fill="${I}">프로 패·패</text>
    <path d="M58 90H86M234 90H262" stroke="${M}" stroke-width="2" stroke-dasharray="3 5" stroke-linecap="round"/>`, '5대5 팀 대결의 승과 패'),
  // BigGAN — small noise through a huge generator into a picture
  '2018-09': () => wrap(`
    ${R(9).map(k=>{const i=k%3,j=(k/3)|0;return `<rect x="${26+i*14}" y="${70+j*14}" width="10" height="10" rx="2" fill="${B}" opacity="${[.9,.3,.6,.5,1,.2,.7,.4,.8][k]}"/>`;}).join('')}
    <path d="M80 80L180 34V146L80 100Z" fill="${I}"/>
    ${[104,128,152].map(x=>`<path d="M${x} ${f(80-(x-80)*.46)+4}V${f(100+(x-80)*.46)-4}" stroke="${G}" stroke-width="2" opacity=".3" stroke-linecap="round"/>`).join('')}
    <g class="mv mv-pulse"><rect x="192" y="30" width="110" height="120" rx="10" fill="${G}"/><circle cx="276" cy="60" r="10" fill="${Y}"/>
    <path d="M202 140L232 96L252 120L270 100L292 140Z" fill="${M}" opacity=".55"/><path d="M202 140L226 112L248 140Z" fill="${I}"/></g>`, '작은 잡음이 큰 생성기를 지나 그림이 되다'),
  // BERT — a masked word read from both sides
  '2018-10': () => { const cx=i=>45+i*58;
    return wrap(`
    ${qa(cx(0),90,100,28,154,86,B,3)}${qa(cx(1),90,130,54,157,84,B,3)}${qa(cx(3),90,190,54,165,84,B,3)}${qa(cx(4),90,222,28,168,86,B,3)}
    ${[0,1,3,4].map(i=>`<rect x="${cx(i)-25}" y="92" width="50" height="34" rx="8" fill="${G}"/><rect x="${cx(i)-14}" y="106" width="28" height="6" rx="3" fill="${M}" opacity=".55"/>`).join('')}
    <g class="mv mv-pulse"><rect x="${cx(2)-25}" y="92" width="50" height="34" rx="8" fill="${Y}"/><text x="${cx(2)}" y="115" text-anchor="middle" font-size="18" font-weight="700" fill="${I}">?</text></g>
    <path d="M52 152H268" stroke="${I}" stroke-width="4" stroke-linecap="round"/>${hd(272,152,1,0,I)}${hd(48,152,-1,0,I)}`, '빈칸을 양쪽 문맥에서 함께 읽기'); },
  // BERT open-sourced — an open box shipping a model to many laptops in 30 min
  '2018-11': () => wrap(`
    <circle cx="52" cy="54" r="22" fill="${G}"/><path d="M52 54V40M52 54H63" stroke="${I}" stroke-width="3" stroke-linecap="round"/>
    <text x="52" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="${M}">30분</text>
    <path d="M260 56V42a10 10 0 0 1 20 0" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"/><rect x="250" y="56" width="36" height="28" rx="6" fill="${Y}"/><circle cx="268" cy="70" r="3.5" fill="${I}"/>
    <g class="mv mv-flag"><rect x="140" y="36" width="40" height="8" rx="4" fill="${B}"/><rect x="144" y="24" width="32" height="8" rx="4" fill="${B}" opacity=".6"/></g>
    <path d="M124 52L100 40L112 30L134 46Z" fill="${M}"/><path d="M196 52L220 40L208 30L186 46Z" fill="${M}"/>
    <rect x="124" y="50" width="72" height="50" rx="6" fill="${I}"/>
    ${arr(146,106,72,122,M,3)}${arr(160,106,160,120,M,3)}${arr(174,106,248,122,M,3)}
    ${[62,160,258].map(c=>`<rect x="${c-26}" y="126" width="52" height="32" rx="4" fill="${I}"/><rect x="${c-21}" y="130" width="42" height="24" rx="2" fill="${G}"/><rect x="${c-15}" y="138" width="22" height="6" rx="3" fill="${B}"/><rect x="${c-32}" y="158" width="64" height="6" rx="3" fill="${M}"/>`).join('')}`, '열린 상자에서 여러 노트북으로 퍼지는 모델'),
  // AlphaFold — a protein ribbon (helix, loop, strand) and a first-place medal
  '2018-12': () => { let back='',front='';
    for(let k=0;k<5;k++){const x=30+k*24; front+=`<path d="M${x} 76C${x+10} 76 ${x+8} 116 ${x+16} 116" fill="none" stroke="${B}" stroke-width="7" stroke-linecap="round"/>`; back+=`<path d="M${x+16} 116C${x+22} 116 ${x+20} 76 ${x+24} 76" fill="none" stroke="${M}" stroke-width="3" stroke-linecap="round"/>`;}
    return wrap(`
    <g class="mv mv-r">${back}${front}
    <path d="M150 76C196 58 216 118 196 134" fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round"/>
    <path d="M200 132H84V126L62 140L84 154V148H200Z" fill="${I}"/></g>
    <path d="M262 92L254 130L268 122L276 134L282 94Z" fill="${M}" opacity=".6"/>
    <circle cx="272" cy="70" r="26" fill="${Y}"/><text x="272" y="78" text-anchor="middle" font-size="20" font-weight="700" fill="${I}">1위</text>`, '접힌 단백질 리본과 1위 메달'); }
};
window.HGN_ART = Object.assign(window.HGN_ART || {}, A); })();
