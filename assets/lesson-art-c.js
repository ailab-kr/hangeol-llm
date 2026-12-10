/* lesson illustrations (part C) */
(function(){ const I='var(--ink)',B='var(--blue)',M='var(--ink2)',Y='var(--yel)',G='var(--bg)',S='var(--bg3)';
const wrap=(body,label)=>`<svg viewBox="0 0 200 130" role="img" aria-label="${label}" class="lvsvg"><rect width="200" height="130" rx="16" fill="${S}"/>${body}</svg>`;
const arrow=(x1,x2,y,c)=>`<path d="M${x1} ${y}H${x2}M${x2-6} ${y-6}l6 6-6 6" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
const tick=(x,y,c,w)=>`<path d="M${x} ${y}l4 4 8-9" fill="none" stroke="${c}" stroke-width="${w||3}" stroke-linecap="round" stroke-linejoin="round"/>`;
const A = {
  // 5-4 GPU 메모리: a memory tower with a safety line, the overflow sent to RAM
  'l-5-4': () => wrap(`
    <rect x="28" y="16" width="50" height="100" rx="8" fill="${G}"/>
    <rect x="33" y="72" width="40" height="38" rx="4" fill="${I}"/>
    <rect x="33" y="62" width="40" height="8" rx="3" fill="${B}"/>
    <g class="mv mv-pulse"><rect x="33" y="44" width="40" height="16" rx="3" fill="${M}" opacity=".7"/></g>
    <path d="M22 32H84" stroke="${Y}" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round"/>
    <text x="90" y="36" font-size="11" font-weight="700" fill="${M}">16GB</text>
    ${arrow(86, 112, 80, B)}
    <rect x="118" y="56" width="64" height="50" rx="9" fill="${G}"/>
    ${[0, 1, 2].map(i => `<rect x="${127 + i * 17}" y="64" width="12" height="18" rx="3" fill="${M}" opacity=".6"/>`).join('')}
    <text x="150" y="99" text-anchor="middle" font-size="11" font-weight="700" fill="${I}">RAM</text>`, '안전선 아래로 쌓은 메모리 탑과 RAM으로 보낸 나머지'),
  // 5-5 MoE: a router waking only two of nine experts
  'l-5-5': () => { const xs = [118, 148, 178], ys = [30, 65, 100]; const lit = (x, y) => x === 118 && (y === 30 || y === 100); let d = '', l = '';
    xs.forEach(x => ys.forEach(y => { if (lit(x, y)) l += `<circle cx="${x}" cy="${y}" r="11" fill="${B}" stroke="${I}" stroke-width="2.5"/>`; else d += `<circle cx="${x}" cy="${y}" r="10" fill="${G}" stroke="${M}" stroke-width="2" opacity=".7"/>`; }));
    return wrap(`
    <rect x="12" y="58" width="14" height="14" rx="3" fill="${Y}"/><path d="M28 65H46" stroke="${I}" stroke-width="3" stroke-linecap="round"/>
    <path d="M62 65L107 32M62 65L107 98" stroke="${B}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="62" cy="65" r="15" fill="${I}"/><circle cx="62" cy="65" r="5" fill="${G}"/>
    ${d}<g class="mv mv-pulse">${l}</g>`, '라우터가 아홉 전문가 중 둘만 깨운다'); },
  // 5-6 배치: padded rows with wasted blanks vs one packed run with boundary walls
  'l-5-6': () => wrap(`
    ${[110, 60, 90].map((w, i) => `<rect x="20" y="${14 + i * 16}" width="160" height="11" rx="5.5" fill="${M}" opacity=".22"/><rect x="20" y="${14 + i * 16}" width="${w}" height="11" rx="5.5" fill="${I}"/>`).join('')}
    <path d="M94 68l6 6 6-6" fill="none" stroke="${M}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="mv mv-x">
      <rect x="16" y="84" width="110" height="11" rx="5.5" fill="${I}"/><rect x="128" y="84" width="48" height="11" rx="5.5" fill="${B}"/>
      <rect x="16" y="100" width="10" height="11" rx="4" fill="${B}"/><rect x="28" y="100" width="90" height="11" rx="5.5" fill="${I}"/><rect x="120" y="100" width="56" height="11" rx="5.5" fill="${M}"/>
      ${[[127, 82], [27, 98], [119, 98]].map(p => `<rect x="${p[0] - 1.5}" y="${p[1]}" width="3" height="15" rx="1.5" fill="${Y}"/>`).join('')}
    </g>`, '빈칸 낀 패딩 줄과 경계를 지키며 이어 붙인 줄'),
  // 5-7 서빙: a request queue into an engine holding KV blocks, tokens streaming out
  'l-5-7': () => wrap(`
    <g class="mv mv-x">${[0, 1, 2].map(i => `<rect x="${14 + i * 17}" y="56" width="12" height="18" rx="3" fill="${B}" opacity="${.45 + i * .27}"/>`).join('')}</g>
    ${arrow(64, 76, 65, M)}
    <rect x="82" y="20" width="66" height="90" rx="10" fill="${I}"/>
    ${[...Array(12)].map((_, k) => { const c = k % 3, r = Math.floor(k / 3), f = k < 7 ? B : k < 9 ? M : G; return `<rect x="${92 + c * 17}" y="${30 + r * 14}" width="13" height="10" rx="2.5" fill="${f}" opacity="${k < 9 ? 1 : .25}"/>`; }).join('')}
    <text x="115" y="101" text-anchor="middle" font-size="11" font-weight="700" fill="${G}">KV</text>
    ${[0, 1, 2].map(i => `<circle cx="${160 + i * 11}" cy="65" r="3.5" fill="${i ? B : Y}" opacity="${1 - i * .25}"/>`).join('')}`, '요청 줄과 KV 블록을 품은 추론 엔진'),
  // 6-1 사전 등록: a prediction card sealed in an envelope before the result
  'l-6-1': () => wrap(`
    <g class="mv mv-flag"><rect x="62" y="16" width="76" height="56" rx="6" fill="${G}"/>
      <path d="M72 30H124" stroke="${M}" stroke-width="3" stroke-linecap="round"/><path d="M72 41H110" stroke="${B}" stroke-width="3" stroke-linecap="round"/></g>
    <rect x="44" y="52" width="112" height="64" rx="8" fill="${I}"/>
    <path d="M48 56L100 88L152 56" fill="none" stroke="${G}" stroke-width="2.5" stroke-linejoin="round" opacity=".35"/>
    <circle cx="100" cy="88" r="10" fill="${Y}" stroke="${I}" stroke-width="2.5"/>`, '봉투에 봉인한 예측 카드'),
  // 6-2 공정 비교: two identical panels, only one knob differs
  'l-6-2': () => { const knob = (x, y, a, hot) => `<circle cx="${x}" cy="${y}" r="12" fill="${hot ? B : S}" stroke="${I}" stroke-width="2.5"/><path d="M${x} ${y}V${y - 8}" stroke="${hot ? G : I}" stroke-width="3" stroke-linecap="round" transform="rotate(${a} ${x} ${y})"/>`;
    return wrap(`
    <rect x="18" y="14" width="164" height="46" rx="10" fill="${G}"/><rect x="18" y="70" width="164" height="46" rx="10" fill="${G}"/>
    <text x="34" y="42" font-size="14" font-weight="700" fill="${M}">A</text><text x="34" y="98" font-size="14" font-weight="700" fill="${M}">B</text>
    ${knob(76, 37, -40)}${knob(116, 37, 0)}${knob(156, 37, 50)}
    ${knob(76, 93, -40)}<circle cx="116" cy="93" r="17" fill="${Y}" opacity=".35"/><g class="mv mv-r">${knob(116, 93, 75, 1)}</g>${knob(156, 93, 50)}`, '조건은 같고 손잡이 하나만 다른 두 실험'); },
  // 6-3 속지 않는 평가: a magnifier finds the test question copied in training
  'l-6-3': () => wrap(`
    <rect x="22" y="14" width="94" height="104" rx="8" fill="${G}"/>
    <text x="64" y="50" text-anchor="middle" font-size="26" font-weight="700" fill="${I}">100</text>
    ${[70, 86, 102].map(y => `${tick(34, y - 4, B)}<path d="M54 ${y}H${y === 86 ? 92 : 100}" stroke="${M}" stroke-width="3" stroke-linecap="round" opacity=".6"/>`).join('')}
    <g class="mv mv-x"><circle cx="142" cy="58" r="27" fill="${Y}" opacity=".2"/>
      <rect x="124" y="48" width="13" height="18" rx="2.5" fill="${I}"/><rect x="147" y="48" width="13" height="18" rx="2.5" fill="${I}"/>
      <path d="M140 54h4M140 60h4" stroke="${B}" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="142" cy="58" r="27" fill="none" stroke="${I}" stroke-width="5"/><path d="M161 77l16 16" stroke="${I}" stroke-width="8" stroke-linecap="round"/></g>`, '100점을 돋보기로 보니 시험 문제가 학습 자료에 있었다'),
  // 6-4 신뢰구간: repeated runs give dancing intervals, one crosses zero
  'l-6-4': () => wrap(`
    <path d="M20 112H182" stroke="${M}" stroke-width="2"/><path d="M70 14V112" stroke="${M}" stroke-width="2" stroke-dasharray="4 4"/>
    <text x="70" y="125" text-anchor="middle" font-size="11" font-weight="700" fill="${M}">0</text>
    <path d="M122 14V106" stroke="${Y}" stroke-width="2.5" stroke-linecap="round"/>
    <g class="mv mv-x">${[[120, 26], [108, 22], [136, 30], [88, 26], [128, 20], [114, 28]].map(([c, h], i) => { const z = c - h < 70; return `<path d="M${c - h} ${24 + i * 14}H${c + h}" stroke="${z ? M : I}" stroke-width="3" stroke-linecap="round"/><circle cx="${c}" cy="${24 + i * 14}" r="4" fill="${z ? M : B}"/>`; }).join('')}</g>`, '실행마다 흔들리는 신뢰구간, 하나는 0을 포함'),
  // 6-5 학습 원장: a ledger book and the confidence ladder a lesson climbs
  'l-6-5': () => wrap(`
    <rect x="12" y="24" width="102" height="86" rx="7" fill="${I}"/>
    <rect x="17" y="29" width="45" height="76" rx="3" fill="${G}"/><rect x="64" y="29" width="45" height="76" rx="3" fill="${G}"/>
    ${[42, 54, 66, 78, 90].map((y, i) => `<path d="M24 ${y}H${i % 2 ? 48 : 54}" stroke="${M}" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>`).join('')}
    ${[42, 60, 78].map((y, i) => `<rect x="71" y="${y - 5}" width="10" height="10" rx="2" fill="${i === 1 ? B : M}"/><path d="M86 ${y}H101" stroke="${M}" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>`).join('')}
    ${[18, 36, 54, 72].map((h, i) => `<rect x="${124 + i * 17}" y="${108 - h}" width="14" height="${h}" rx="3" fill="${i === 3 ? B : M}" opacity="${i === 3 ? 1 : .35 + i * .2}"/>`).join('')}
    <g class="mv mv-flag"><rect x="174" y="23" width="16" height="10" rx="2.5" fill="${Y}"/></g>`, '학습 원장과 교훈이 오르는 신뢰 단계'),
  // 6-6 스스로 공부: the model writes its own quiz cards and checks them
  'l-6-6': () => wrap(`
    <rect x="16" y="34" width="58" height="58" rx="14" fill="${I}"/>
    <circle cx="35" cy="57" r="5" fill="${G}"/><circle cx="55" cy="57" r="5" fill="${G}"/><path d="M37 74H53" stroke="${G}" stroke-width="3" stroke-linecap="round"/>
    <g class="mv mv-r"><path d="M80 74L98 58" stroke="${B}" stroke-width="5" stroke-linecap="round"/><circle cx="98" cy="58" r="3" fill="${Y}"/></g>
    <rect x="104" y="20" width="38" height="48" rx="6" fill="${G}"/><text x="123" y="52" text-anchor="middle" font-size="22" font-weight="700" fill="${B}">?</text>
    <rect x="148" y="30" width="38" height="48" rx="6" fill="${G}"/>${tick(160, 52, I, 3.5)}
    <path d="M167 84C167 116 45 116 45 100" fill="none" stroke="${M}" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round"/>
    <path d="M39 104l6-7 6 7" fill="none" stroke="${M}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`, '모델이 스스로 문제 카드를 쓰고 검증한다'),
  // 7-1 실습 준비: a laptop running a checklist, linked to a cloud GPU
  'l-7-1': () => wrap(`
    <rect x="18" y="32" width="86" height="60" rx="6" fill="${I}"/><rect x="24" y="38" width="74" height="48" rx="3" fill="${G}"/>
    <path d="M10 94H112l-7 9H17z" fill="${M}"/>
    ${[49, 62].map(y => `${tick(30, y - 4, B)}<path d="M50 ${y}H88" stroke="${M}" stroke-width="3" stroke-linecap="round" opacity=".6"/>`).join('')}
    <rect x="31" y="70" width="11" height="11" rx="2.5" fill="${Y}"/><path d="M50 75H80" stroke="${M}" stroke-width="3" stroke-linecap="round" opacity=".6"/>
    <path d="M108 54C116 44 122 44 128 50" fill="none" stroke="${B}" stroke-width="2.5" stroke-dasharray="4 4" stroke-linecap="round"/>
    <g class="mv mv-flag"><circle cx="140" cy="58" r="13" fill="${G}"/><circle cx="158" cy="47" r="17" fill="${G}"/><circle cx="174" cy="59" r="11" fill="${G}"/><rect x="140" y="52" width="34" height="18" fill="${G}"/>
      <text x="157" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="${B}">GPU</text></g>`, '점검표를 띄운 노트북과 클라우드 GPU'),
  // 7-2 LoRA 학습: data → training → checkpoint, with a falling loss curve
  'l-7-2': () => wrap(`
    <rect x="20" y="36" width="30" height="38" rx="4" fill="${M}" opacity=".5"/><rect x="14" y="42" width="30" height="38" rx="4" fill="${G}"/>
    ${[52, 60, 68].map(y => `<path d="M20 ${y}H38" stroke="${M}" stroke-width="2.5" stroke-linecap="round"/>`).join('')}
    ${arrow(52, 70, 60, M)}
    <g class="mv mv-spin" style="transform-origin:100px 60px">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<rect x="96" y="37" width="8" height="10" rx="2" fill="${I}" transform="rotate(${a} 100 60)"/>`).join('')}<circle cx="100" cy="60" r="17" fill="${I}"/><circle cx="100" cy="60" r="6" fill="${S}"/></g>
    ${arrow(130, 146, 60, M)}
    <rect x="152" y="41" width="34" height="38" rx="5" fill="${B}"/><rect x="160" y="41" width="18" height="11" rx="2" fill="${G}"/><rect x="158" y="62" width="22" height="12" rx="2" fill="${G}" opacity=".85"/>
    <path d="M18 96C60 114 100 116 180 117" fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round"/><circle cx="180" cy="117" r="4" fill="${Y}"/>`, '자료에서 학습, 체크포인트까지 이어지는 파이프라인'),
  // 7-3 정직한 평가: a worksheet with baseline/control/study bars, a CI clear of zero, a locked rule
  'l-7-3': () => wrap(`
    <rect x="34" y="16" width="100" height="106" rx="8" fill="${I}"/><rect x="42" y="26" width="84" height="90" rx="4" fill="${G}"/>
    <rect x="68" y="11" width="32" height="12" rx="4" fill="${M}"/>
    <rect x="52" y="36" width="30" height="8" rx="4" fill="${M}"/><rect x="52" y="50" width="38" height="8" rx="4" fill="${M}" opacity=".55"/><rect x="52" y="64" width="62" height="8" rx="4" fill="${B}"/>
    <path d="M52 98H118" stroke="${M}" stroke-width="2"/><path d="M62 90V106" stroke="${I}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M80 98H112M80 93V103M112 93V103" stroke="${B}" stroke-width="3.5" stroke-linecap="round"/><circle cx="96" cy="98" r="4" fill="${Y}" stroke="${I}" stroke-width="2"/>
    <g class="mv mv-r"><path d="M154 64V56a10 10 0 0 1 20 0V64" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"/><rect x="148" y="62" width="32" height="28" rx="5" fill="${Y}"/><circle cx="164" cy="74" r="3.5" fill="${I}"/><path d="M164 76V82" stroke="${I}" stroke-width="3" stroke-linecap="round"/></g>`, '기준선·대조·공부 막대와 0을 비켜 간 신뢰구간, 잠근 판정 규칙'),
  // 7-4 발표: a slide showing the run card and the result, with a pointer
  'l-7-4': () => wrap(`
    <path d="M100 98V108M100 106L84 122M100 106L116 122" stroke="${M}" stroke-width="3" stroke-linecap="round"/>
    <rect x="24" y="12" width="152" height="86" rx="8" fill="${I}"/><rect x="31" y="19" width="138" height="72" rx="4" fill="${G}"/>
    <rect x="40" y="28" width="54" height="54" rx="5" fill="${S}"/>
    <path d="M48 40H84" stroke="${I}" stroke-width="3" stroke-linecap="round"/><path d="M48 52H78M48 63H82" stroke="${M}" stroke-width="2.5" stroke-linecap="round"/><rect x="48" y="70" width="18" height="6" rx="3" fill="${Y}"/>
    ${[[108, 20, M], [126, 34, M], [144, 48, B]].map(([x, h, c]) => `<rect x="${x}" y="${82 - h}" width="14" height="${h}" rx="3" fill="${c}"/>`).join('')}
    <g class="mv mv-r"><path d="M188 118L163 30" stroke="${I}" stroke-width="3" stroke-linecap="round" opacity=".85"/><circle cx="163" cy="30" r="4" fill="${Y}"/></g>`, '실행 카드와 결과를 띄운 발표 슬라이드')
};
window.HG_LART = Object.assign(window.HG_LART || {}, A); })();
