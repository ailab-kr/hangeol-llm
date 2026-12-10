/* lesson illustrations (part B): levels 3-5, one per lesson. Theme variables only, so light and dark both work. */
(function () {
  const I = 'var(--ink)', B = 'var(--blue)', M = 'var(--ink2)', Y = 'var(--yel)', G = 'var(--bg)', S = 'var(--bg3)';
  const wrap = (body, label) => `<svg viewBox="0 0 200 130" role="img" aria-label="${label}" class="lvsvg"><rect width="200" height="130" rx="16" fill="${S}"/>${body}</svg>`;
  const dot = (x, y, c, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const A = {
    // 3-1 one neuron: weighted inputs, then a line splitting two groups
    'l-3-1': () => wrap(`
      ${[[30, 4, B, 1], [65, 2.5, M, .7], [100, 1.5, M, .5]].map(([y, w, c, o]) => `<path d="M30 ${y}L66 65" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/><circle cx="26" cy="${y}" r="7" fill="${G}"/>`).join('')}
      <circle cx="78" cy="65" r="17" fill="${I}"/><text x="78" y="71" text-anchor="middle" font-size="16" font-weight="700" fill="${G}">Σ</text>
      <path d="M97 65H112" stroke="${I}" stroke-width="3" stroke-linecap="round"/><path d="M110 59l6 6-6 6" fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="122" y="20" width="64" height="90" rx="10" fill="${G}"/>
      ${[[134, 36], [148, 46], [136, 58], [158, 32]].map(p => dot(p[0], p[1], B)).join('')}
      ${[[170, 92], [156, 98], [174, 72], [148, 88]].map(p => dot(p[0], p[1], M)).join('')}
      <g class="mv mv-r"><path d="M130 96L180 38" stroke="${I}" stroke-width="3" stroke-linecap="round"/></g>`, '가중치를 곱해 더한 뉴런 하나가 선을 긋는다'),
    // 3-2 layers bend the boundary
    'l-3-2': () => wrap(`
      <rect x="18" y="14" width="164" height="102" rx="10" fill="${G}"/>
      <path d="M18 66C56 22 86 24 104 64S150 108 182 56V106a10 10 0 0 1-10 10H28a10 10 0 0 1-10-10Z" fill="${B}" opacity=".12"/>
      ${[[36, 30], [58, 24], [122, 30], [144, 46], [164, 34], [132, 52]].map(p => dot(p[0], p[1], M)).join('')}
      ${[[38, 94], [62, 104], [88, 84], [112, 102], [164, 98], [74, 64]].map(p => dot(p[0], p[1], B)).join('')}
      <g class="mv mv-pulse"><path d="M18 66C56 22 86 24 104 64S150 108 182 56" fill="none" stroke="${I}" stroke-width="3.5" stroke-linecap="round"/></g>`, '층을 쌓아 구부러진 경계'),
    // 3-3 backprop: forward through boxes, blame flows back
    'l-3-3': () => wrap(`
      ${[16, 76].map(x => `<rect x="${x}" y="26" width="46" height="34" rx="9" fill="${G}"/><circle cx="${x + 23}" cy="43" r="6" fill="${M}" opacity=".6"/>`).join('')}
      <rect x="136" y="26" width="48" height="34" rx="9" fill="${I}"/><text x="160" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="${G}">손실</text>
      ${[62, 122].map(x => `<path d="M${x + 2} 43H${x + 11}" stroke="${I}" stroke-width="2.5" stroke-linecap="round"/>`).join('')}
      <g class="mv mv-x">
        <path d="M160 64V90H40V64" fill="none" stroke="${B}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M100 90V64" stroke="${B}" stroke-width="3.5" stroke-linecap="round"/>
        ${[[94, 64], [34, 64]].map(([x, y]) => `<path d="M${x} ${y + 7}l6-7 6 7" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
        ${[[130, 90], [70, 90]].map(([x, y]) => `<path d="M${x + 5} ${y - 6}l-6 6 6 6" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
      </g>
      ${[40, 100].map(x => dot(x, 108, Y, 5)).join('')}`, '손실에서 거꾸로 흐르는 기울기'),
    // 3-4 playground: heat-map field with data dots and a falling learning curve
    'l-3-4': () => { let cells = '';
      for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) { const x = 18 + c * 10, y = 16 + r * 10, d = Math.hypot(x + 5 - 66, y + 5 - 65), o = Math.max(0, Math.min(1, (40 - d) / 22));
        cells += `<rect x="${x}" y="${y}" width="10" height="10" fill="${o > .02 ? B : M}" opacity="${o > .02 ? (.1 + o * .45).toFixed(2) : .1}"/>`; }
      return wrap(`
        <clipPath id="hgLart34"><rect x="18" y="16" width="100" height="100" rx="10"/></clipPath><g clip-path="url(#hgLart34)"><rect x="18" y="16" width="100" height="100" fill="${G}"/>${cells}</g>
        <g class="mv mv-pulse">${[[60, 56], [74, 70], [56, 76], [72, 54], [66, 64]].map(p => dot(p[0], p[1], B, 3.5)).join('')}${[[30, 30], [104, 34], [32, 100], [104, 98], [100, 66], [36, 64]].map(p => dot(p[0], p[1], I, 3.5)).join('')}</g>
        <rect x="128" y="34" width="56" height="64" rx="8" fill="${G}"/>
        <path d="M136 42V90H178" fill="none" stroke="${M}" stroke-width="2" stroke-linecap="round"/>
        <path d="M138 46C146 72 152 80 176 84" fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round"/>`, '색칠된 결정 영역과 내려가는 학습 곡선'); },
    // 4-1 a sentence cut into token chips with ID numbers
    'l-4-1': () => wrap(`
      ${[[16, 52, '안녕'], [80, 46, '하세']].map(([x, w, t]) => `<rect x="${x}" y="38" width="${w}" height="32" rx="9" fill="${G}"/><text x="${x + w / 2}" y="59" text-anchor="middle" font-size="14" font-weight="700" fill="${I}">${t}</text>`).join('')}
      <g class="mv mv-x"><rect x="138" y="38" width="40" height="32" rx="9" fill="${I}"/><text x="158" y="59" text-anchor="middle" font-size="14" font-weight="700" fill="${G}">요</text></g>
      ${[74, 132].map(x => `<path d="M${x} 24V84" stroke="${B}" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="4 5"/>`).join('')}
      ${[[42, '812'], [103, '97'], [158, '5']].map(([x, t]) => `<text x="${x}" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="${M}">${t}</text>`).join('')}`, '토큰 조각과 번호'),
    // 4-2 one context chip and vertical probability bars, correct answer marked
    'l-4-2': () => wrap(`
      <rect x="14" y="48" width="58" height="32" rx="9" fill="${G}"/><text x="43" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="${I}">하늘이</text>
      <path d="M78 64H90" stroke="${M}" stroke-width="2.5" stroke-linecap="round"/><path d="M86 59l5 5-5 5" fill="none" stroke="${M}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M98 108H186" stroke="${M}" stroke-width="2" stroke-linecap="round"/>
      <g class="mv mv-pulse">${[72, 42, 26, 14, 8].map((h, i) => `<rect x="${102 + i * 17}" y="${106 - h}" width="12" height="${h}" rx="3" fill="${i ? M : B}" opacity="${i ? .45 : 1}"/>`).join('')}</g>
      <circle cx="108" cy="24" r="5" fill="${Y}"/>`, '다음 토큰 확률 막대'),
    // 4-3 bigram: a pair-count grid with one hot cell
    'l-4-3': () => { const L = ['가', '나', '다', '라', '마'], v = [[1, 6, 2, 0, 1], [0, 1, 9, 2, 0], [3, 0, 1, 5, 1], [1, 2, 0, 1, 7], [5, 1, 2, 0, 1]]; let g = '';
      v.forEach((row, r) => row.forEach((n, c) => { if (r === 1 && c === 2) return; g += `<rect x="${76 + c * 20}" y="${28 + r * 18}" width="17" height="15" rx="3" fill="${n ? B : G}" opacity="${n ? (.12 + n * .08).toFixed(2) : 1}"/>`; }));
      return wrap(`
        <rect x="14" y="30" width="30" height="26" rx="8" fill="${G}"/><text x="29" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="${I}">나</text>
        <path d="M29 62V76" stroke="${M}" stroke-width="2.5" stroke-linecap="round"/><path d="M24 72l5 5 5-5" fill="none" stroke="${M}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="14" y="84" width="30" height="26" rx="8" fill="${I}"/><text x="29" y="102" text-anchor="middle" font-size="13" font-weight="700" fill="${G}">다</text>
        ${L.map((t, i) => `<text x="${84 + i * 20}" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="${M}">${t}</text><text x="66" y="${40 + i * 18}" text-anchor="middle" font-size="11" font-weight="700" fill="${i === 1 ? I : M}">${t}</text>`).join('')}
        ${g}<g class="mv mv-pulse"><rect x="116" y="46" width="17" height="15" rx="3" fill="${Y}"/></g>`, '글자 쌍을 세는 표'); },
    // 4-4 meaning map: same direction = same change in meaning
    'l-4-4': () => wrap(`
      <rect x="14" y="12" width="172" height="106" rx="10" fill="${G}"/>
      ${[[36, 34], [58, 28], [150, 102], [170, 88], [100, 26]].map(p => dot(p[0], p[1], M, 3)).join('')}
      <g class="mv mv-pulse">${[[48, 92, 88, 54], [118, 98, 158, 60]].map(([a, b, c, d]) => `<path d="M${a} ${b}L${c} ${d}" stroke="${B}" stroke-width="3" stroke-linecap="round"/><path d="M${c - 9} ${d + 1}L${c} ${d}L${c - 1} ${d + 9}" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${dot(a, b, I, 4.5)}${dot(c, d, I, 4.5)}`).join('')}</g>
      <text x="40" y="111" font-size="11" font-weight="700" fill="${I}">남자</text><text x="72" y="46" font-size="11" font-weight="700" fill="${I}">여자</text>
      <text x="128" y="111" font-size="11" font-weight="700" fill="${I}">왕</text><text x="146" y="50" font-size="11" font-weight="700" fill="${I}">여왕</text>`, '뜻의 지도에서 같은 방향의 화살표'),
    // 4-5 attention arcs from the last word back to the others
    'l-4-5': () => { const W = [['강아지', 16, 46], ['가', 68, 24], ['공을', 98, 36], ['물었다', 140, 46]], cx = w => w[1] + w[2] / 2;
      const arc = (w, sw, c, o) => `<path d="M163 78Q${(163 + cx(w)) / 2} ${78 - (163 - cx(w)) * .55} ${cx(w)} 78" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" opacity="${o}"/>`;
      return wrap(`
        <g class="mv mv-pulse">${arc(W[0], 4, B, 1)}${arc(W[2], 3, B, .6)}${arc(W[1], 2, M, .5)}</g>
        ${W.map(([t, x, w], i) => `<rect x="${x}" y="82" width="${w}" height="28" rx="8" fill="${i === 3 ? I : G}"/><text x="${x + w / 2}" y="101" text-anchor="middle" font-size="12" font-weight="700" fill="${i === 3 ? G : I}">${t}</text>`).join('')}`, '단어 사이를 잇는 어텐션 곡선'); },
    // 4-6 a stack of transformer blocks with residual bypasses
    'l-4-6': () => { const blk = y => `<rect x="44" y="${y}" width="92" height="28" rx="8" fill="${G}"/><rect x="52" y="${y + 7}" width="34" height="14" rx="4" fill="${B}"/><rect x="94" y="${y + 7}" width="34" height="14" rx="4" fill="${M}" opacity=".5"/><path d="M136 ${y + 24}H150V${y + 4}H136" fill="none" stroke="${I}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
      return wrap(`
        <path d="M26 112V22" stroke="${M}" stroke-width="2.5" stroke-linecap="round"/><path d="M20 28l6-7 6 7" fill="none" stroke="${M}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        ${blk(84)}${blk(50)}<g class="mv mv-flag">${blk(16)}</g>
        ${[78, 44].map(y => `<path d="M90 ${y + 4}V${y}" stroke="${I}" stroke-width="2.5" stroke-linecap="round"/>`).join('')}
        <circle cx="168" cy="64" r="5" fill="${Y}"/>`, '어텐션과 계산층 블록을 쌓은 트랜스포머'); },
    // 4-7 temperature dial over a flattened distribution
    'l-4-7': () => wrap(`
      <circle cx="50" cy="58" r="30" fill="${G}"/>
      ${[-120, -60, 0, 60, 120].map((a, i) => `<path d="M50 32V37" stroke="${i === 4 ? Y : M}" stroke-width="3" stroke-linecap="round" transform="rotate(${a} 50 58)"/>`).join('')}
      <g class="mv mv-spin"><circle cx="50" cy="58" r="20" fill="none"/><path d="M50 58L64 44" stroke="${I}" stroke-width="4" stroke-linecap="round"/></g><circle cx="50" cy="58" r="5" fill="${I}"/>
      <text x="50" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="${M}">온도</text>
      <path d="M98 108H186" stroke="${M}" stroke-width="2" stroke-linecap="round"/>
      ${[56, 46, 38, 28, 20].map((h, i) => `<rect x="${102 + i * 17}" y="${106 - h}" width="12" height="${h}" rx="3" fill="${i ? M : B}" opacity="${i ? .45 : 1}"/>`).join('')}
      <path d="M100 34C130 36 160 64 186 76" fill="none" stroke="${B}" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 5" opacity=".7"/>`, '온도 다이얼과 평평해진 확률'),
    // 5-1 the huge pretraining hill vs the small fine-tuning step
    'l-5-1': () => wrap(`
      <clipPath id="hgLart51"><path d="M12 112C40 112 50 26 84 26S128 112 156 112Z"/></clipPath>
      <path d="M12 112C40 112 50 26 84 26S128 112 156 112Z" fill="${I}"/>
      <g clip-path="url(#hgLart51)">${[54, 70, 86, 100].map(y => `<path d="M0 ${y}H160" stroke="${G}" stroke-width="2" opacity=".22"/>`).join('')}</g>
      <path d="M8 112H190" stroke="${M}" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="160" y="96" width="26" height="16" rx="3" fill="${B}"/>
      <g class="mv mv-flag"><circle cx="173" cy="86" r="6" fill="${Y}"/></g>`, '큰 사전학습 언덕과 작은 미세조정 계단'),
    // 5-2 LoRA: frozen big W plus thin B x A
    'l-5-2': () => { let grid = ''; for (let i = 1; i < 5; i++) grid += `<path d="M${16 + i * 16} 24V104M16 ${24 + i * 16}H96" stroke="${G}" stroke-width="1" opacity=".18"/>`;
      return wrap(`
        <rect x="16" y="24" width="80" height="80" rx="8" fill="${I}"/>${grid}<text x="56" y="72" text-anchor="middle" font-size="20" font-weight="700" fill="${G}">W</text>
        <path d="M104 64H116M110 58V70" stroke="${M}" stroke-width="3" stroke-linecap="round"/>
        <g class="mv mv-pulse"><rect x="124" y="24" width="10" height="80" rx="3" fill="${B}"/><rect x="142" y="56" width="44" height="10" rx="3" fill="${B}"/></g>
        <text x="129" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="${M}">B</text><text x="164" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="${M}">A</text>
        <circle cx="164" cy="86" r="5" fill="${Y}"/>`, '큰 표 W 옆에 붙인 얇은 B와 A'); },
    // 5-3 quantization: a smooth curve snapped to a few levels
    'l-5-3': () => { const f = x => 66 - 34 * Math.sin((x - 24) / 152 * Math.PI * 1.6), q = y => 32 + Math.round((y - 32) / 17) * 17;
      let smooth = '', step = ''; for (let x = 24; x <= 176; x += 4) smooth += `${x === 24 ? 'M' : 'L'}${x} ${f(x).toFixed(1)}`;
      for (let i = 0; i < 8; i++) { const x0 = 24 + i * 19, y = q(f(x0 + 9.5)); step += `${i ? 'V' : 'M' + x0 + ' '}${y}H${x0 + 19}`; }
      return wrap(`
        <path d="M18 108H182" stroke="${M}" stroke-width="2" stroke-linecap="round"/>
        ${[32, 49, 66, 83, 100].map(y => `<path d="M18 ${y}H182" stroke="${M}" stroke-width="1" opacity=".22"/>`).join('')}
        <path d="${smooth}" fill="none" stroke="${M}" stroke-width="2" stroke-linecap="round" opacity=".7"/>
        <g class="mv mv-pulse"><path d="${step}" fill="none" stroke="${B}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g>
        <text x="182" y="124" text-anchor="end" font-size="12" font-weight="700" fill="${I}">4비트</text>`, '매끈한 곡선을 계단으로 줄인 양자화'); }
  };
  window.HG_LART = Object.assign(window.HG_LART || {}, A);
})();
