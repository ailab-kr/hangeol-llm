/* 한걸음 LLM: one illustration per level (route line). Drawn with theme variables so light and dark both work. */
window.HG_ART = (function () {
  const I = 'var(--ink)', B = 'var(--blue)', S = 'var(--bg3)', M = 'var(--ink2)', Y = 'var(--yel)', G = 'var(--bg)';
  const wrap = (body, label) => `<svg viewBox="0 0 200 130" role="img" aria-label="${label}" class="lvsvg"><rect width="200" height="130" rx="16" fill="${S}"/>${body}</svg>`;
  const A = {
    // 0 출발: a train leaving the first station
    0: () => wrap(`
      <path d="M0 98H200" stroke="${M}" stroke-width="3"/>${[...Array(13)].map((_, i) => `<rect x="${6 + i * 15}" y="94" width="7" height="8" rx="1.5" fill="${M}" opacity=".45"/>`).join('')}
      <rect x="18" y="46" width="34" height="48" rx="4" fill="${G}"/><path d="M14 48l21-14 21 14z" fill="${I}"/><rect x="28" y="66" width="14" height="28" rx="2" fill="${S}"/>
      <g class="mv mv-x"><rect x="86" y="60" width="74" height="30" rx="9" fill="${Y}"/><rect x="96" y="66" width="22" height="11" rx="3" fill="${I}"/><rect x="124" y="66" width="22" height="11" rx="3" fill="${I}"/><circle cx="100" cy="92" r="5" fill="${I}"/><circle cx="146" cy="92" r="5" fill="${I}"/></g>
      ${[0, 1, 2].map(i => `<circle cx="${170 + i * 10}" cy="75" r="2.5" fill="${B}" opacity="${1 - i * .3}"/>`).join('')}`, '첫 역을 떠나는 열차'),
    // 1 수학 감각: a curve and its tangent
    1: () => wrap(`
      <path d="M26 110V20M20 104H184" stroke="${M}" stroke-width="2"/>
      <path d="M30 100C70 100 90 30 130 30S170 60 180 74" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"/>
      <g class="mv mv-r"><path d="M58 104L150 34" stroke="${B}" stroke-width="3" stroke-dasharray="6 5"/><circle cx="100" cy="72" r="7" fill="${Y}" stroke="${I}" stroke-width="2.5"/></g>
      <text x="152" y="26" font-size="13" font-weight="700" fill="${B}">기울기</text>`, '곡선과 접선'),
    // 2 배운다는 것: a ball rolling into the valley
    2: () => wrap(`
      <path d="M10 24C50 24 54 106 100 106S150 40 190 34" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"/>
      <path d="M10 24C50 24 54 106 100 106S150 40 190 34V130H10Z" fill="${B}" opacity=".12"/>
      ${[[38, 40], [56, 70], [74, 92]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${B}"/>`).join('')}
      <g class="mv mv-roll"><circle cx="96" cy="94" r="11" fill="${Y}" stroke="${I}" stroke-width="2.5"/></g>
      <text x="112" y="122" font-size="12" font-weight="700" fill="${M}">손실 ↓</text>`, '골짜기로 굴러가는 공'),
    // 3 신경망: three layers of neurons
    3: () => { const L = [[40, [36, 65, 94]], [100, [24, 52, 80, 108]], [160, [45, 85]]]; let e = '', n = '';
      for (let a = 0; a < 2; a++) L[a][1].forEach(y1 => L[a + 1][1].forEach(y2 => { const hot = (a === 0 && y1 === 65 && y2 === 52) || (a === 1 && y1 === 52 && y2 === 45); e += `<line x1="${L[a][0]}" y1="${y1}" x2="${L[a + 1][0]}" y2="${y2}" stroke="${hot ? B : M}" stroke-width="${hot ? 3.5 : 1.2}" opacity="${hot ? 1 : .45}"/>`; }));
      L.forEach(([x, ys], li) => ys.forEach(y => { const hot = (li === 0 && y === 65) || (li === 1 && y === 52) || (li === 2 && y === 45); n += `<circle cx="${x}" cy="${y}" r="9" fill="${hot ? B : G}" stroke="${I}" stroke-width="2.5"/>`; }));
      return wrap(`${e}<g class="mv mv-pulse">${n}</g>`, '층으로 연결된 뉴런'); },
    // 4 언어 모델: tokens and the next-token probabilities
    4: () => wrap(`
      ${['오늘', '은', '맑'].map((t, i) => `<rect x="${16 + i * 46}" y="20" width="${i === 0 ? 40 : 38}" height="26" rx="8" fill="${G}"/><text x="${(16 + i * 46) + (i === 0 ? 20 : 19)}" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="${I}">${t}</text>`).join('')}
      <rect x="154" y="20" width="32" height="26" rx="8" fill="${I}"/><text x="170" y="38" text-anchor="middle" font-size="14" font-weight="700" fill="${G}">?</text>
      ${[['아', 70], ['고', 44], ['네', 20]].map((r, i) => `<text x="22" y="${74 + i * 20}" font-size="12" font-weight="600" fill="${I}">${r[0]}</text><rect x="40" y="${64 + i * 20}" width="140" height="11" rx="5.5" fill="${G}"/><rect class="mv mv-bar" style="--w:${r[1]}" x="40" y="${64 + i * 20}" width="${r[1] * 1.4}" height="11" rx="5.5" fill="${i ? M : B}"/>`).join('')}`, '다음 토큰의 확률'),
    // 5 LLM 실무: a GPU card filling up with memory blocks
    5: () => wrap(`
      <rect x="20" y="30" width="160" height="70" rx="10" fill="${I}"/>
      <circle cx="58" cy="65" r="22" fill="none" stroke="${M}" stroke-width="3"/><g class="mv mv-spin" style="transform-origin:58px 65px">${[0, 60, 120, 180, 240, 300].map(a => `<path d="M58 65L58 47" stroke="${M}" stroke-width="4" stroke-linecap="round" transform="rotate(${a} 58 65)"/>`).join('')}</g>
      ${[[0, B], [1, B], [2, 'var(--l3)'], [3, 'var(--l2)'], [4, S]].map(([i, c]) => `<rect x="${96 + i * 16}" y="44" width="12" height="42" rx="3" fill="${c}"/>`).join('')}
      <path d="M92 40H180" stroke="${Y}" stroke-width="2.5" stroke-dasharray="4 3"/><text x="180" y="122" text-anchor="end" font-size="11" font-weight="700" fill="${M}">안전선 15GB</text>
      ${[...Array(9)].map((_, i) => `<rect x="${30 + i * 13}" y="100" width="8" height="6" fill="${Y}" opacity=".85"/>`).join('')}`, '메모리가 차오르는 GPU 카드'),
    // 6 실험하는 법: comparing two results with error bars under a magnifier
    6: () => wrap(`
      <path d="M24 104H150" stroke="${M}" stroke-width="2"/>
      <rect x="40" y="58" width="30" height="46" rx="4" fill="${M}" opacity=".55"/><rect x="92" y="44" width="30" height="60" rx="4" fill="${B}"/>
      <path d="M55 46V70M49 46h12M49 70h12M107 30V62M101 30h12M101 62h12" stroke="${I}" stroke-width="2.5"/>
      <g class="mv mv-x"><circle cx="150" cy="54" r="24" fill="none" stroke="${I}" stroke-width="5"/><circle cx="150" cy="54" r="24" fill="${Y}" opacity=".18"/><path d="M167 71l17 17" stroke="${I}" stroke-width="8" stroke-linecap="round"/></g>`, '오차 막대를 돋보기로 확인'),
    // 7 캡스톤: the summit with a flag
    7: () => wrap(`
      <path d="M0 118L60 52L88 80L122 34L200 118Z" fill="${I}"/><path d="M122 34L138 56L128 52L118 60L108 52Z" fill="${G}" opacity=".9"/>
      <path d="M30 118C70 100 70 88 96 84S120 62 122 40" fill="none" stroke="${Y}" stroke-width="3" stroke-dasharray="5 5"/>
      <g class="mv mv-flag"><path d="M122 34V8" stroke="${G}" stroke-width="3"/><path d="M123 9h26l-7 7 7 7h-26z" fill="${B}"/></g>`, '정상에 꽂은 깃발')
  };
  return id => (A[id] ? A[id]() : '');
})();
