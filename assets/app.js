/* 한걸음 LLM: router, views, lesson template, progress */
{
const HG = window.HG, LES = window.HG_LESSONS || {};
const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const KEY = 'hangeol.v1';
let cleanups = [];

/* ---------- data helpers ---------- */
const all = [];
HG.levels.forEach(L => L.lessons.forEach((x, i) => all.push({ id: x[0], title: x[1], q: x[2], min: x[3], diff: x[4], outline: x[5], lv: L, i, ready: !!LES[x[0]] })));
const byId = Object.fromEntries(all.map(l => [l.id, l]));
const gloss = Object.fromEntries(HG.glossary.map(g => [g[0], g]));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
let P = Object.assign({ done: {}, quiz: {}, last: null }, load());
function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { } }
const doneCount = () => Object.keys(P.done).filter(k => byId[k]).length;
function nextLesson() {
  const ready = all.filter(l => l.ready);
  return ready.find(l => !P.done[l.id]) || (P.last && byId[P.last]) || ready[0] || all[0];
}
function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; t.setAttribute('role', 'status');
  document.body.appendChild(t); setTimeout(() => t.remove(), 2200);
}
function ro(el, fn) { const o = new ResizeObserver(() => fn()); o.observe(el); cleanups.push(() => o.disconnect()); fn(); }
const diffDots = d => '●'.repeat(d) + '○'.repeat(3 - d);
const diffName = d => ['', '쉬움', '보통', '도전'][d];

/* ---------- route map (the home picture) ---------- */
function drawRoute(box, opts = {}) {
  const svg = box.querySelector('svg'), tip = box.querySelector('.tip');
  const draw = () => {
    const W = box.clientWidth; if (!W) return;
    const narrow = W < 620, gut = narrow ? 0 : 168, rowH = narrow ? 70 : 62, r = rowH / 2;
    const n = HG.levels.length, H = n * rowH + 24; box.style.height = H + 'px';
    const x0 = gut + r + 6, x1 = W - r - 10, cur = nextLesson().id;
    let path = [], st = '', lab = '';
    HG.levels.forEach((L, i) => {
      const y = 12 + i * rowH + (narrow ? 44 : r), ltr = i % 2 === 0, m = L.lessons.length;
      const a = ltr ? x0 : x1, b = ltr ? x1 : x0;
      path.push(`<path d="M${a} ${y}H${b}" stroke="${L.c}" stroke-width="8" stroke-linecap="round" fill="none"/>`);
      if (i < n - 1) {
        const ny = 12 + (i + 1) * rowH + (narrow ? 44 : r), nx = b, sw = ltr ? 1 : 0;
        path.push(`<path d="M${nx} ${y}A${(ny - y) / 2} ${(ny - y) / 2} 0 0 ${sw} ${nx} ${ny}" stroke="${L.c}" stroke-width="8" fill="none" opacity=".55"/>`);
      }
      const ly = narrow ? y - 26 : y + 5;
      lab += narrow
        ? `<text x="${ltr ? x0 - 4 : x1 + 4}" y="${ly}" text-anchor="${ltr ? 'start' : 'end'}" class="lv" fill="${L.c}">${L.id}. ${esc(L.name)}</text>`
        : `<circle cx="16" cy="${y}" r="13" fill="${L.c}"/><text x="16" y="${y + 5}" text-anchor="middle" class="lv" fill="#fff">${L.id}</text><text x="38" y="${ly}" class="lv" fill="currentColor">${esc(L.name)}</text>`;
      L.lessons.forEach((x, j) => {
        const id = x[0], t = (j + .5) / m, cx = a + (b - a) * t, l = byId[id], done = !!P.done[id];
        const fill = done ? L.c : 'var(--bg)', inner = l.ready && !done ? `<circle cx="${cx}" cy="${y}" r="4" fill="${L.c}"/>` : '';
        const pul = id === cur ? `<circle class="pulse" cx="${cx}" cy="${y}" r="11" fill="${L.c}"/>` : '';
        const num = narrow ? '' : `<text x="${cx}" y="${y + 27}" text-anchor="middle" class="num" fill="var(--ink2)">${L.id}-${j + 1}</text>`;
        st += `<g class="st" tabindex="0" role="link" aria-label="${esc(L.id + '-' + (j + 1) + ' ' + x[1])}" data-id="${id}" data-x="${cx}" data-y="${y}">${pul}<circle class="o" cx="${cx}" cy="${y}" r="${id === cur ? 12 : 10}" fill="${fill}" stroke="${L.c}" stroke-width="4"/>${inner}${num}</g>`;
      });
    });
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = path.join('') + st + lab;
  };
  ro(box, draw);
  const go = g => { if (g) location.hash = g.dataset.id; };
  const show = g => { if (!g) { tip.classList.remove('on'); return; } const l = byId[g.dataset.id]; tip.textContent = `${l.lv.id}-${l.i + 1} ${l.title}${l.ready ? '' : ' (준비 중)'}`; tip.style.left = g.dataset.x + 'px'; tip.style.top = g.dataset.y + 'px'; tip.classList.add('on'); };
  svg.addEventListener('click', e => go(e.target.closest('.st')));
  svg.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(e.target.closest('.st')); } });
  svg.addEventListener('pointerover', e => show(e.target.closest('.st')));
  svg.addEventListener('pointerout', () => show(null));
  svg.addEventListener('focusin', e => show(e.target.closest('.st')));
  svg.addEventListener('focusout', () => show(null));
}

/* ---------- views ---------- */
function vHome() {
  const nx = nextLesson(), readyN = all.filter(l => l.ready).length;
  app.innerHTML = `
  <section class="wrap">
    <div class="hero">
      <div><h1>고등학생부터 LLM 실무까지,<br>한 걸음씩 타고 가는 노선도</h1>
      <p class="lead">함수와 기울기에서 출발해, 언어 모델이 어떻게 배우는지 이해하고, 마지막엔 작은 모델을 직접 학습시키고 정직하게 평가합니다. 모든 레슨에 직접 움직여 보는 실험이 있어요.</p></div>
      <div class="stat"><div><b>8</b><span>노선(레벨)</span></div><div><b>${all.length}</b><span>역(레슨)</span></div><div><b>${readyN}</b><span>지금 탈 수 있는 역</span></div></div>
    </div>
    <div class="mapbox">
      <div class="mapbar"><div class="seg" role="group" aria-label="노선도 보기 방식"><button id="v3d" aria-pressed="true">3D 나선 노선</button><button id="v2d" aria-pressed="false">평면 노선도</button></div>
        <span class="small" id="maphint">끌어서 돌려 보세요. 역을 누르면 레슨으로 가요.</span></div>
      <div class="fig hero3d" id="hero3d" aria-label="레슨 역이 나선형으로 올라가는 3D 노선" role="img"></div>
      <div class="fig route" id="route" hidden><svg role="img" aria-label="레벨과 레슨 노선도"></svg><div class="tip"></div></div>
      <p class="small" style="margin:8px 4px 0">채워진 역은 마친 레슨, 흰 역은 지금 공부할 수 있는 레슨, 노란 표지 아래가 다음 걸음이에요. 아래에서 시작해 꼭대기의 실무까지 올라가요.</p></div>
    <div class="homegrid">
      <div class="card cont"><span class="small">${P.last ? '이어서 하기' : '첫 걸음'}</span><h3>${nx.lv.id}-${nx.i + 1}. ${esc(nx.title)}</h3><p>${esc(nx.q)} · 약 ${nx.min}분</p><a class="btn" href="#${nx.id}">레슨 시작하기 →</a>
        <p class="small" style="margin:14px 0 0">마친 레슨 ${doneCount()} / ${all.length}</p></div>
      <div class="legend">${HG.levels.map(L => `<a class="lg" href="#map-${L.id}">${window.HG_ART ? `<span class="lgart">${HG_ART(L.id)}</span>` : `<i>${L.id}</i>`}<div><b>${esc(L.name)}</b><span>${esc(L.q)}</span></div></a>`).join('')}</div>
    </div>
  </section>
  <section class="band"><div class="wrap">
    <h2 style="margin-bottom:22px">이렇게 배워요</h2>
    <div class="why">
      <div><svg viewBox="0 0 56 56"><circle cx="28" cy="28" r="26" fill="var(--bg3)"/><path d="M17 33l7-12 6 8 5-6 6 10z" fill="var(--ink)"/></svg><h3>먼저 예측해요</h3><p>실험마다 "어떻게 될 것 같아요?"를 먼저 고르고, 직접 움직여 확인합니다. 틀린 예측이 가장 오래 기억에 남아요.</p></div>
      <div><svg viewBox="0 0 56 56"><circle cx="28" cy="28" r="26" fill="var(--bg3)"/><rect x="14" y="30" width="28" height="4" rx="2" fill="var(--ink)"/><circle cx="22" cy="32" r="6" fill="var(--blue)"/></svg><h3>손으로 움직여요</h3><p>슬라이더를 끌고 버튼을 눌러 결과가 바뀌는 걸 봅니다. 수식은 마지막에, 원하면 펼쳐 봐요.</p></div>
      <div><svg viewBox="0 0 56 56"><circle cx="28" cy="28" r="26" fill="var(--bg3)"/><path d="M18 20h20v4H18zm0 8h20v4H18zm0 8h13v4H18z" fill="var(--ink)"/></svg><h3>현장 이야기를 들어요</h3><p>실제 LLM 학습 실험에서 겪은 성공과 실수를 기록(학습 원장)에서 가져와 보여 줍니다. 출처 번호도 함께요.</p></div>
      <div><svg viewBox="0 0 56 56"><circle cx="28" cy="28" r="26" fill="var(--ink)"/><path d="M17 29l7 7 15-16" stroke="var(--bg)" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><h3>결과를 의심해요</h3><p>점수가 올랐다고 바로 믿지 않아요. 기준선, 대조군, 잡음까지 확인하는 "실험하는 법"을 따로 배웁니다.</p></div>
    </div></div></section>`;
  const h3 = $('#hero3d'), r2 = $('#route'), b3 = $('#v3d'), b2 = $('#v2d');
  let drawn2 = false;
  const show = three => {
    h3.hidden = !three; r2.hidden = three; b3.setAttribute('aria-pressed', three); b2.setAttribute('aria-pressed', !three);
    $('#maphint').textContent = three ? '끌어서 돌려 보세요. 역을 누르면 레슨으로 가요.' : '역을 누르면 레슨으로 가요.';
    if (!three && !drawn2) { drawn2 = true; drawRoute(r2); }
  };
  const has3d = window.HG3D && HG3D.hero(h3, { all, levels: HG.levels, done: P.done, cur: nx.id, onPick: id => { location.hash = id; } });
  if (!has3d) { $('.mapbar .seg').hidden = true; show(false); } else show(true);
  b3.addEventListener('click', () => show(true)); b2.addEventListener('click', () => show(false));
}

function vMap(focus) {
  app.innerHTML = `<section class="wrap" style="padding-top:28px"><h1>전체 노선도</h1>
  <p class="lead" style="color:var(--ink2);max-width:42em;margin:12px 0 18px">레벨 0부터 순서대로 가는 것을 추천해요. 이미 아는 레벨은 퀴즈로 확인하고 건너뛰어도 됩니다.</p>
  ${HG.levels.map(L => `<div class="lvsec" id="map-${L.id}"><div class="lvhead">${window.HG_ART ? `<div class="lvart">${HG_ART(L.id)}</div>` : ''}<span class="chip" style="background:${L.c}"><i>${L.id}</i>레벨 ${L.id}</span><h2>${esc(L.name)}</h2><p>${esc(L.q)}</p>
    <p class="small">${L.lessons.filter(x => P.done[x[0]]).length} / ${L.lessons.length} 완료</p></div>
    <div class="lessons">${L.lessons.map((x, j) => { const l = byId[x[0]]; return `<a class="lc" style="--c:${L.c}" href="#${x[0]}">${window.HG_LART && HG_LART[x[0]] ? `<span class="lcart">${HG_LART[x[0]]()}</span>` : ''}<span class="no">${L.id}-${j + 1}</span><b>${esc(x[1])}</b><span class="small">${esc(x[2])}</span><span class="meta"><span>약 ${x[3]}분</span><span title="${diffName(x[4])}">${diffDots(x[4])}</span>${P.done[x[0]] ? '<span class="tag done">완료</span>' : l.ready ? '<span class="tag ready">공개</span>' : '<span class="tag">준비 중</span>'}</span></a>`; }).join('')}</div></div>`).join('')}
  </section>`;
  if (focus) { const el = document.getElementById(focus); if (el) el.scrollIntoView(); }
}

function terms(html) {
  return html.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, t, shown) => { const g = gloss[t]; return `<span class="term" tabindex="0" title="${g ? esc(g[0] + ' (' + g[1] + '): ' + g[2]) : ''}">${shown || t}</span>`; });
}

function vLesson(id) {
  const l = byId[id]; if (!l) return vHome();
  const L = l.lv, D = LES[id], pos = all.indexOf(l), nxt = all[pos + 1], prv = all[pos - 1];
  P.last = id; save();
  const lart = window.HG_LART && HG_LART[id] ? `<div class="lheadart">${HG_LART[id]()}</div>` : '';
  const head = `${lart}<div class="crumb"><a href="#map-${L.id}">레벨 ${L.id} · ${esc(L.name)}</a><span>›</span><span>${L.id}-${l.i + 1}</span></div>
    <h1>${esc(l.title)}</h1><p class="q">${esc(l.q)}</p>
    <div class="lmeta"><span class="tag">약 ${l.min}분</span><span class="tag">${diffDots(l.diff)} ${diffName(l.diff)}</span>${P.done[id] ? '<span class="tag done">완료</span>' : ''}</div>`;
  const nextCard = nxt ? `<div class="next${window.HG_LART && HG_LART[nxt.id] ? ' hasart' : ''}">${window.HG_LART && HG_LART[nxt.id] ? `<span class="nextart">${HG_LART[nxt.id]()}</span>` : ''}<div><span class="small">다음 걸음</span><h3 style="margin-top:4px">${nxt.lv.id}-${nxt.i + 1}. ${esc(nxt.title)}</h3><span class="small">${esc(nxt.q)}${nxt.ready ? '' : ' · 준비 중'}</span></div><div class="row">${D ? `<button id="done" class="btn ${P.done[id] ? '' : 'pri'}">${P.done[id] ? '완료함 ✓' : '이 레슨 완료'}</button>` : ''}<a class="btn" href="#${nxt.id}">다음 →</a></div></div>` : '';
  if (!D) {
    app.innerHTML = `<div class="wrap les" style="--c:${L.c}"><nav class="toc">${window.HG_ART ? `<div class="lvart sm">${HG_ART(L.id)}</div>` : ''}<div class="lvl">레벨 ${L.id} · ${esc(L.name)}</div>${L.lessons.map((x, j) => `<a href="#${x[0]}" ${x[0] === id ? 'style="color:var(--ink);border-color:var(--c);font-weight:600"' : ''}>${L.id}-${j + 1} ${esc(x[1])}</a>`).join('')}</nav>
    <article class="body"><header class="lhead">${head}</header>
    <div class="wip"><h3>이 역은 공사 중이에요</h3><p style="margin-top:8px">이 레슨에서 다룰 내용:</p><ol>${(l.outline || []).map(o => `<li>${esc(o)}</li>`).join('')}</ol>
    <p class="small" style="margin-top:14px">지금 공개된 레슨: ${all.filter(x => x.ready).map(x => `<a href="#${x.id}">${x.lv.id}-${x.i + 1} ${esc(x.title)}</a>`).join(', ')}</p></div>
    ${nextCard}</article></div>`;
    return;
  }
  const S = [['goal', '목표'], D.story && ['story', '이야기로 시작'], ...D.concept.map((c, i) => ['c' + i, c.h]), ['lab', '직접 해보기'], ...(D.concept2 || []).map((c, i) => ['d' + i, c.h]), D.lab2 && ['lab2', '한 걸음 더: ' + D.lab2.title], ['field', '현장 노하우'], ['quiz', '확인 퀴즈'], ['sum', '핵심 정리']].filter(Boolean);
  const depth = [['story', '그림으로', '일상 비유'], ['c0', '말로', '쉬운 개념'], ['lab', '손으로', '직접 실험'], ['field', '현장으로', '실제 사례'], ['sum', '깊게', '정리·수식·코드']].filter(x => x[0] !== 'story' || D.story);
  app.innerHTML = `<div class="wrap les" style="--c:${L.c}"><nav class="toc" aria-label="레슨 목차">${window.HG_ART ? `<div class="lvart sm">${HG_ART(L.id)}</div>` : ''}<div class="lvl">${L.id}-${l.i + 1} ${esc(l.title)}</div>${S.map(s => `<a href="#${id}" data-go="${s[0]}">${esc(s[1])}</a>`).join('')}</nav>
  <article class="body"><header class="lhead">${head}
    <nav class="depth" aria-label="이 레슨의 깊이 단계">${depth.map((x, i) => `<a href="#${id}" data-go="${x[0]}"><b>${i + 1}</b><span>${x[1]}<small>${x[2]}</small></span></a>`).join('')}</nav></header>
  <section class="goals" id="s-goal"><h3>이 레슨을 마치면</h3><ul>${D.goals.map(g => `<li>${terms(g)}</li>`).join('')}</ul></section>
  ${D.story ? `<section class="sec" id="s-story"><h2>이야기로 시작</h2><div class="story"><div>${terms(D.story.html)}</div>${D.story.art || ''}</div></section>` : ''}
  ${D.concept.map((c, i) => `<section class="sec" id="s-c${i}"><h2>${esc(c.h)}</h2>${terms(c.html)}</section>`).join('')}
  <section class="lab" id="s-lab"><div class="labhd"><h2>직접 해보기 · ${esc(D.lab.title)}</h2><span>${esc(D.lab.sub || '')}</span></div><div class="labin">
    <div class="predict"><b>먼저 예측해 보세요. ${esc(D.lab.predict.q)}</b><div class="opts">${D.lab.predict.o.map((o, i) => `<button data-p="${i}">${esc(o)}</button>`).join('')}</div></div>
    <div id="labmount"></div>
    <div class="observe" id="observe" hidden>${terms(D.lab.observe)}</div></div></section>
  ${(D.concept2 || []).map((c, i) => `<section class="sec" id="s-d${i}"><h2>${esc(c.h)}</h2>${terms(c.html)}</section>`).join('')}
  ${D.lab2 ? `<section class="lab" id="s-lab2"><div class="labhd"><h2>한 걸음 더 · ${esc(D.lab2.title)}</h2><span>${esc(D.lab2.sub || '')}</span></div><div class="labin">
    ${D.lab2.lead ? `<p>${terms(D.lab2.lead)}</p>` : ''}<div id="labmount2"></div><div class="observe" id="observe2" hidden>${terms(D.lab2.observe || '')}</div></div></section>` : ''}
  <section class="field" id="s-field"><div class="k">현장 노하우</div><h3>${esc(D.field.title)}</h3>${D.field.html}<div class="src">출처: 학습 원장 ${esc(D.field.src)}</div></section>
  <section class="sec" id="s-quiz"><h2>확인 퀴즈</h2><div class="quiz">${D.quiz.map((q, qi) => `<div class="qc" data-q="${qi}"><div class="qq">${qi + 1}. ${esc(q.q)}</div><div class="qo">${q.o.map((o, oi) => `<button data-o="${oi}">${esc(o)}</button>`).join('')}</div><div class="ex" hidden></div></div>`).join('')}</div>
    <p class="qscore" id="qscore" aria-live="polite"></p></section>
  <section class="sec" id="s-sum"><h2>핵심 정리</h2><div class="sum"><ol>${D.summary.map(s => `<li>${terms(s)}</li>`).join('')}</ol></div>
    ${D.more ? `<details><summary>더 알아보기 (수식과 코드)</summary>${D.more}</details>` : ''}</section>
  ${nextCard}</article></div>`;
  // toc
  app.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); document.getElementById('s-' + a.dataset.go).scrollIntoView({ behavior: 'smooth' }); }));
  // lab
  const obs = $('#observe');
  const api = { reveal: () => { obs.hidden = false; }, ro, toast };
  app.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { app.querySelectorAll('[data-p]').forEach(x => x.classList.toggle('pick', x === b)); api.pick = +b.dataset.p; toast('예측을 기억해 둘게요. 이제 직접 움직여 보세요.'); }));
  D.lab.mount($('#labmount'), api);
  if (D.lab2) { const o2 = $('#observe2'); D.lab2.mount($('#labmount2'), { reveal: () => { o2.hidden = false; }, ro, toast }); }
  // quiz
  const res = {};
  app.querySelectorAll('.qc').forEach(card => {
    const q = D.quiz[+card.dataset.q], ex = card.querySelector('.ex');
    card.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => {
      const o = +b.dataset.o, ok = o === q.a;
      if (!(card.dataset.q in res)) res[card.dataset.q] = ok;
      card.querySelectorAll('[data-o]').forEach(x => x.classList.remove('right', 'wrong'));
      b.classList.add(ok ? 'right' : 'wrong');
      ex.hidden = false; ex.innerHTML = (ok ? '<b>맞아요.</b> ' : '<b>다시 생각해 봐요.</b> ') + esc(Array.isArray(q.ex) ? q.ex[o] : q.ex);
      const n = Object.keys(res).length;
      if (n === D.quiz.length) { const c = Object.values(res).filter(Boolean).length; P.quiz[id] = { c, t: n }; save(); $('#qscore').textContent = `첫 시도 기준 ${c} / ${n} 정답. ${c === n ? '완벽해요!' : '틀린 문제의 해설을 한 번 더 읽어 보세요.'}`; }
    }));
  });
  const dn = $('#done');
  if (dn) dn.addEventListener('click', () => { P.done[id] = Date.now(); save(); dn.textContent = '완료함 ✓'; dn.classList.remove('pri'); toast('한 걸음 전진! 노선도에 표시했어요.'); setBar(); });
}

function vGlossary() {
  app.innerHTML = `<section class="wrap" style="padding-top:28px"><h1>용어집</h1>
  <div class="gsearch"><label for="gq" class="small" style="flex-basis:100%">용어나 영어 이름으로 찾기</label><input id="gq" type="search" placeholder="예: 손실, learning rate" autocomplete="off"></div>
  <div class="glist" id="gl"></div><p class="small" id="gn" style="margin-top:14px"></p></section>`;
  const list = $('#gl'), q = $('#gq');
  const render = () => {
    const k = q.value.trim().toLowerCase();
    const items = HG.glossary.filter(g => !k || (g[0] + g[1] + g[2]).toLowerCase().includes(k)).sort((a, b) => a[0].localeCompare(b[0], 'ko'));
    list.innerHTML = items.map(g => { const l = byId[g[3]]; const art = l && window.HG_LART && HG_LART[l.id] ? `<a class="giart" href="#${l.id}" tabindex="-1" aria-hidden="true">${HG_LART[l.id]()}</a>` : ''; return `<div class="gi${art ? ' hasart' : ''}">${art}<div class="gtx"><b>${esc(g[0])}</b><span class="en">${esc(g[1])}</span><p>${esc(g[2])}</p>${l ? `<a href="#${l.id}">${l.lv.id}-${l.i + 1} ${esc(l.title)}에서 배워요</a>` : ''}</div></div>`; }).join('');
    $('#gn').textContent = items.length ? `${items.length}개 용어` : '찾는 용어가 없어요. 다른 말로 찾아보세요.';
  };
  q.addEventListener('input', render); render();
}

function vProgress() {
  const qs = Object.values(P.quiz), qc = qs.reduce((s, x) => s + x.c, 0), qt = qs.reduce((s, x) => s + x.t, 0);
  app.innerHTML = `<section class="wrap" style="padding-top:28px"><h1>내 진도</h1>
  <p class="lead" style="color:var(--ink2);margin:12px 0 22px">진도는 이 브라우저에만 저장돼요. 다른 기기에서는 처음부터 보입니다.</p>
  <div class="stat" style="margin-bottom:22px"><div><b>${doneCount()}</b><span>마친 레슨</span></div><div><b>${qt ? Math.round(qc / qt * 100) + '%' : '-'}</b><span>퀴즈 첫 시도 정답률</span></div><div><b>${HG.levels.filter(L => L.lessons.every(x => P.done[x[0]])).length}</b><span>완주한 노선</span></div></div>
  ${HG.levels.map(L => { const d = L.lessons.filter(x => P.done[x[0]]).length; return `<div class="prow"><a href="#map-${L.id}" style="color:var(--ink);font-weight:600;text-decoration:none">${L.id}. ${esc(L.name)}</a><div class="bar"><i style="width:${d / L.lessons.length * 100}%;background:${L.c}"></i></div><span class="n">${d} / ${L.lessons.length}</span></div>`; }).join('')}
  <div class="row" style="margin-top:24px"><a class="btn pri" href="#${nextLesson().id}">다음 레슨으로</a><button id="reset">진도 초기화</button></div></section>`;
  $('#reset').addEventListener('click', () => {
    const d = document.createElement('div'); d.className = 'dialog';
    d.innerHTML = `<div class="card" role="dialog" aria-modal="true" aria-labelledby="dt"><h3 id="dt">진도를 모두 지울까요?</h3><p style="margin:10px 0 16px" class="small">마친 레슨과 퀴즈 기록이 사라지고 되돌릴 수 없어요.</p><div class="row"><button class="btn pri" id="yes">지우기</button><button id="no">취소</button></div></div>`;
    document.body.appendChild(d); $('#no', d).focus();
    $('#no', d).onclick = () => d.remove();
    $('#yes', d).onclick = () => { P = { done: {}, quiz: {}, last: null }; save(); d.remove(); setBar(); vProgress(); toast('진도를 초기화했어요.'); };
  });
}

/* ---------- router ---------- */
function setBar() { $('#pbar').style.width = (doneCount() / all.length * 100) + '%'; }
function route() {
  cleanups.forEach(f => f()); cleanups = [];
  const h = location.hash.slice(1);
  document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + (h.startsWith('map') ? 'map' : /^(news|n-)/.test(h) ? 'news' : h)));
  if (window.HGN && HGN.test(h)) { window.HG_LESSON_TITLE = Object.fromEntries(all.map(l => [l.id, `${l.lv.id}-${l.i + 1} ${l.title}`])); HGN.route(h, app); }
  else if (/^l-\d-\d+$/.test(h)) vLesson(h);
  else if (h === 'map' || /^map-\d$/.test(h)) vMap(h.length > 3 ? h : null);
  else if (h === 'glossary') vGlossary();
  else if (h === 'progress') vProgress();
  else vHome();
  if (!/^map-\d$/.test(h)) window.scrollTo(0, 0);
  setBar();
}
window.addEventListener('hashchange', route);
route();
}
