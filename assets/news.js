/* 한걸음 LLM · LLM News: overview (3D river + calendar), era pages, month pages, ahead page. Data: window.NEWS, window.NEWS_AHEAD */
window.HGN = (function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ERAS = [
    { id: 'rl', name: '스스로 연습하는 기계', q: '기계가 스스로 연습해 사람을 넘을 수 있을까?' },
    { id: 'transformer', name: '트랜스포머의 등장', q: '문장을 한꺼번에 보는 구조가 언어를 바꿀까?' },
    { id: 'scale', name: '크게, 더 크게', q: '크게 만들면 새로운 능력이 생길까?' },
    { id: 'chat', name: '모두의 AI', q: '모두가 쓰는 AI가 되면 무엇이 바뀔까?' },
    { id: 'open-agents', name: '공개 모델과 도구', q: '공개 모델과 도구 사용은 어디까지 갈까?' },
    { id: 'reasoning', name: '생각하는 모델', q: '더 오래 생각하면 더 똑똑해질까?' },
    { id: 'agentic', name: '일을 끝내는 AI', q: 'AI가 일을 스스로 끝까지 하면 무엇이 달라질까?' }];
  const CAT = { research: '연구', model: '모델', product: '제품', open: '공개 모델', hardware: '하드웨어', policy: '정책', safety: '안전', industry: '산업', science: '과학' };
  const MON = m => `${+m}월`;
  const fmt = v => { if (v == null || isNaN(v)) return String(v); const a = Math.abs(v); if (a >= 1e12) return +(v / 1e12).toFixed(a >= 1e13 ? 0 : 1) + '조'; if (a >= 1e8) return +(v / 1e8).toFixed(a >= 1e9 ? 0 : 1) + '억'; if (a >= 1e4) return +(v / 1e4).toFixed(a >= 1e5 ? 0 : 1) + '만'; return (+v.toFixed(2)).toLocaleString('ko-KR'); };
  let N = [], byId = {}, cleanup = [], deg = {};
  const load = () => {
    N = (window.NEWS || []).slice().sort((a, b) => a.id.localeCompare(b.id)); byId = Object.fromEntries(N.map(x => [x.id, x]));
    deg = {}; N.forEach(x => ((x.context && x.context.links) || []).forEach(l => { if (byId[l] && l !== x.id) { deg[l] = (deg[l] || 0) + 1; deg[x.id] = (deg[x.id] || 0) + 1; } }));
  };
  const eraOf = id => ERAS.find(e => e.id === id) || { id, name: id, q: '' };
  const dot = id => id.replace('-', '.');
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const first = s => { const m = String(s || '').match(/^[\s\S]*?[.!?](?=\s|$)/); return (m ? m[0] : String(s || '')).trim(); };
  const art = id => (window.HGN_ART || {})[id] ? HGN_ART[id]() : '';
  const eraMonths = id => N.filter(x => x.era === id);
  const liveEras = () => ERAS.filter(e => N.some(x => x.era === e.id));
  const topLessons = (xs, k) => { const c = {}; xs.forEach(x => (x.lessons || []).forEach(l => c[l] = (c[l] || 0) + 1)); return Object.keys(c).sort((a, b) => c[b] - c[a] || a.localeCompare(b)).slice(0, k); };
  const lessonLinks = ls => { const T = window.HG_LESSON_TITLE || {}; return ls.map(l => `<a class="btn" href="#${esc(l)}">${esc(T[l] || l)}</a>`).join(''); };
  // era rail: the seven eras as one strip of links, widths follow the number of months
  const eraRail = cur => `<nav class="nerail" aria-label="시대 고르기">${liveEras().map(e => { const xs = eraMonths(e.id), k = ERAS.indexOf(e); return `<a href="#news-era-${e.id}" style="flex-grow:${xs.length}"${e.id === cur ? ' aria-current="page"' : ''}><i>${k + 1}시대</i><b>${esc(e.name)}</b><span>${dot(xs[0].id)} ~ ${dot(xs[xs.length - 1].id)} · ${xs.length}장면</span></a>`; }).join('')}</nav>`;
  const ro = (el, fn) => { const o = new ResizeObserver(() => fn()); o.observe(el); cleanup.push(() => o.disconnect()); fn(); };

  /* ---------- 3D river of months ---------- */
  function river(el, onPick, focusId) {
    if (!(window.HG3D && HG3D.ok && HG3D.ok())) return false;
    const T = THREE, r = new T.WebGLRenderer({ antialias: true, alpha: true });
    r.setPixelRatio(Math.min(2, devicePixelRatio || 1)); r.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:pan-y';
    el.appendChild(r.domElement);
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(38, 1, 0.1, 400);
    scene.add(new T.HemisphereLight(0xffffff, 0x404858, 1.0)); const sun = new T.DirectionalLight(0xffffff, .6); sun.position.set(10, 20, 10); scene.add(sun);
    const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
    const ink = new T.Color(matchMedia('(prefers-color-scheme: dark)').matches && !document.documentElement.dataset.theme ? '#eef0f4' : '#0e1116'), blue = new T.Color('#3451ff'), yel = new T.Color('#f5c542');
    const n = N.length, L = Math.max(60, n * 0.9);
    const P = i => { const t = i / Math.max(1, n - 1), x = (t - .5) * L, z = Math.sin(t * Math.PI * 3) * 6, y = 0; return new T.Vector3(x, y, z); };
    const pts = N.map((_, i) => P(i)); const curve = new T.CatmullRomCurve3(pts.length > 1 ? pts : [new T.Vector3(-1, 0, 0), new T.Vector3(1, 0, 0)]);
    const tube = new T.Mesh(new T.TubeGeometry(curve, Math.max(60, n * 6), .28, 8, false), new T.MeshStandardMaterial({ color: blue, roughness: .5, transparent: true, opacity: .55 }));
    scene.add(tube);
    const group = new T.Group(); scene.add(group); const pick = [];
    let eraPrev = null;
    N.forEach((x, i) => {
      const p = P(i), yr = +x.id.slice(0, 4), h = 1.2 + (x.sources ? Math.min(4, x.sources.length) : 1) * .55 + (x.id.endsWith('-01') ? .8 : 0);
      const stem = new T.Mesh(new T.CylinderGeometry(.04, .04, h, 6), new T.MeshStandardMaterial({ color: ink, transparent: true, opacity: .35 })); stem.position.set(p.x, h / 2, p.z); group.add(stem);
      const m = new T.Mesh(new T.SphereGeometry(x.id === focusId ? .55 : .36, 20, 14), new T.MeshStandardMaterial({ color: x.id === focusId ? yel : (x.era !== eraPrev ? blue : 0xffffff), roughness: .35, emissive: x.id === focusId ? yel : 0x000000, emissiveIntensity: .35 }));
      m.position.set(p.x, h, p.z); m.userData = { id: x.id }; group.add(m); pick.push(m); eraPrev = x.era;
    });
    // year labels as HTML
    const tags = []; N.forEach((x, i) => { if (x.id.endsWith('-01') || i === 0) { const s = document.createElement('span'); s.className = 'tag3d'; s.textContent = x.id.slice(0, 4); s.style.setProperty('--c', 'var(--blue)'); el.appendChild(s); tags.push({ s, p: P(i).clone().add(new T.Vector3(0, -1.1, 0)) }); } });
    const tip = document.createElement('div'); tip.className = 'tip'; el.appendChild(tip);
    const rig = { yaw: .0, pitch: .42, dist: L * .62, tx: 0 };
    if (focusId && byId[focusId]) rig.tx = P(N.indexOf(byId[focusId])).x;
    const place = () => { const c = Math.cos(rig.pitch); cam.position.set(rig.tx + rig.dist * c * Math.sin(rig.yaw), rig.dist * Math.sin(rig.pitch), rig.dist * c * Math.cos(rig.yaw)); cam.lookAt(rig.tx, 1, 0); };
    let drag = null, moved = 0;
    const cv = r.domElement;
    cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY }; moved = 0; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => {
      if (drag) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; moved += Math.abs(dx) + Math.abs(dy); rig.tx = Math.max(-L / 2, Math.min(L / 2, rig.tx - dx * .06 * (rig.dist / 40))); rig.pitch = Math.max(.12, Math.min(1.3, rig.pitch + dy * .005)); drag = { x: e.clientX, y: e.clientY }; place(); return; }
      const o = hit(e); cv.style.cursor = o ? 'pointer' : 'grab';
      if (o) { const x = byId[o.userData.id], b = cv.getBoundingClientRect(); tip.textContent = `${x.id.replace('-', '.')} ${x.title}`; tip.style.left = (e.clientX - b.left) + 'px'; tip.style.top = (e.clientY - b.top) + 'px'; tip.classList.add('on'); } else tip.classList.remove('on');
    });
    cv.addEventListener('pointerup', e => { drag = null; if (moved < 6) { const o = hit(e); if (o) onPick(o.userData.id); } });
    cv.addEventListener('pointerleave', () => tip.classList.remove('on'));
    cv.addEventListener('wheel', e => { if (!e.ctrlKey && !e.altKey && !e.shiftKey) return; e.preventDefault(); rig.dist = Math.max(14, Math.min(L * 1.1, rig.dist * (1 + Math.sign(e.deltaY) * .08))); place(); }, { passive: false });
    const ray = new T.Raycaster(), mv = new T.Vector2();
    function hit(e) { const b = cv.getBoundingClientRect(); mv.set((e.clientX - b.left) / b.width * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1); ray.setFromCamera(mv, cam); const h = ray.intersectObjects(pick)[0]; return h && h.object; }
    const size = () => { const W = el.clientWidth, H = el.clientHeight; if (!W) return; r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); };
    ro(el, size); place();
    const v = new T.Vector3(); let raf = 0, dead = false;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frame = t => {
      if (dead) return; if (!el.isConnected) return kill();
      if (!drag && !still) { rig.yaw = Math.sin(t / 9000) * .25; place(); }
      const b = el.getBoundingClientRect(); tags.forEach(o => { v.copy(o.p).project(cam); o.s.style.transform = `translate(${(v.x + 1) / 2 * b.width}px,${(1 - v.y) / 2 * b.height}px) translate(-50%,0)`; o.s.style.opacity = v.z < 1 && Math.abs(v.x) < 1.05 ? 1 : 0; });
      r.render(scene, cam); raf = requestAnimationFrame(frame);
    };
    function kill() { dead = true; cancelAnimationFrame(raf); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); r.dispose(); }
    cleanup.push(kill); raf = requestAnimationFrame(frame);
    return { pan: d => { rig.tx = Math.max(-L / 2, Math.min(L / 2, rig.tx + d)); place(); }, zoom: k => { rig.dist = Math.max(14, Math.min(L * 1.1, rig.dist * k)); place(); } };
  }

  /* ---------- visualisation library ---------- */
  const V = {};
  const svgBox = (el, h, draw) => { el.innerHTML = `<div class="fig nviz" style="min-height:${h}px"><svg></svg></div>`; const box = el.firstChild, s = box.querySelector('svg'); ro(box, () => { const W = box.clientWidth, H = box.clientHeight; s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = draw(W, H); }); return box; };
  V.scale = (el, d) => {
    const items = (d.items || []).filter(x => x.value > 0); if (!items.length) return V.none(el);
    let log = d.log !== false; const max = Math.max(...items.map(x => x.value)), min = Math.min(...items.map(x => x.value));
    el.innerHTML = `<div class="row nvctl"><button aria-pressed="${log}" data-k="log">로그 눈금</button><button aria-pressed="${!log}" data-k="lin">보통 눈금</button>${window.THREE ? '<button data-k="3d" aria-pressed="false">3D 크기</button>' : ''}<span class="small">${esc(d.unit || '')}</span></div><div class="nvbody"></div>`;
    const body = el.querySelector('.nvbody');
    const bars = () => { body.innerHTML = `<div class="nbars">${items.map(x => { const w = log ? (Math.log10(x.value) - Math.log10(min) * .98) / (Math.log10(max) - Math.log10(min) * .98) : x.value / max; return `<div class="nbar${x.name === d.highlight ? ' hi' : ''}"><span class="nl">${esc(x.name)}${x.year ? ` <small>${esc(x.year)}</small>` : ''}</span><span class="nt"><i style="width:${Math.max(1.5, w * 100)}%"></i></span><b>${fmt(x.value)}</b></div>`; }).join('')}</div><p class="small">${log ? '로그 눈금: 칸 하나가 10배예요. 보통 눈금으로 바꿔 보면 차이가 얼마나 큰지 실감나요.' : '보통 눈금: 작은 것은 거의 보이지 않을 만큼 차이가 커요.'}</p>`; };
    const cubes = () => {
      body.innerHTML = '<div class="fig" style="height:320px;border-radius:14px;overflow:hidden;background:var(--bg2)"></div><p class="small">부피가 값에 비례하도록 공의 크기를 정했어요. 끌어서 돌려 보세요.</p>';
      const box = body.firstChild, T = THREE, r = new T.WebGLRenderer({ antialias: true, alpha: true }); r.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; box.appendChild(r.domElement);
      const sc = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, .1, 500); sc.add(new T.HemisphereLight(0xffffff, 0x445066, 1)); const dl = new T.DirectionalLight(0xffffff, .7); dl.position.set(5, 9, 6); sc.add(dl);
      const rad = items.map(x => Math.cbrt(x.value / max) * 4); let x0 = 0; const xs = rad.map((rr, i) => { const c = x0 + rr; x0 = c + rr + .6; return c; }); const mid = x0 / 2;
      items.forEach((it, i) => { const m = new T.Mesh(new T.SphereGeometry(Math.max(.05, rad[i]), 32, 20), new T.MeshStandardMaterial({ color: it.name === d.highlight ? 0xf5c542 : 0x3451ff, roughness: .4 })); m.position.set(xs[i] - mid, rad[i], 0); sc.add(m); });
      let yaw = .5, dr = null; const place = () => { cam.position.set(Math.sin(yaw) * (x0 * .9 + 6), x0 * .35 + 2, Math.cos(yaw) * (x0 * .9 + 6)); cam.lookAt(0, 1.5, 0); };
      r.domElement.addEventListener('pointerdown', e => { dr = e.clientX; }); r.domElement.addEventListener('pointermove', e => { if (dr == null) return; yaw -= (e.clientX - dr) * .01; dr = e.clientX; place(); }); r.domElement.addEventListener('pointerup', () => dr = null);
      ro(box, () => { const W = box.clientWidth, H = box.clientHeight; r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); place(); });
      let dead = false; const f = () => { if (dead || !box.isConnected) { dead = true; r.dispose(); return; } r.render(sc, cam); requestAnimationFrame(f); }; f(); cleanup.push(() => { dead = true; });
    };
    el.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => { el.querySelectorAll('[data-k]').forEach(x => x.setAttribute('aria-pressed', x === b)); if (b.dataset.k === '3d') cubes(); else { log = b.dataset.k === 'log'; bars(); } }));
    bars();
  };
  V.compare = (el, d) => { const it = d.items || []; const max = Math.max(...it.map(x => +x.value || 0)) || 1; el.innerHTML = `<div class="nbars">${it.map(x => `<div class="nbar${x.hi ? ' hi' : ''}"><span class="nl">${esc(x.name)}</span><span class="nt"><i style="width:${Math.max(1.5, (+x.value || 0) / max * 100)}%"></i></span><b>${fmt(+x.value)}${esc(d.unit || '')}</b></div>`).join('')}</div>${d.note ? `<p class="small">${esc(d.note)}</p>` : ''}`; };
  V.benchmark = (el, d) => {
    const it = d.items || [], max = Math.max(d.human || 0, ...it.map(x => +x.value || 0)) || 100;
    el.innerHTML = `<p class="small" style="margin-bottom:8px">${esc(d.metric || '')}</p><div class="nbars">${it.map((x, i) => `<div class="nbar${i === it.length - 1 ? ' hi' : ''}"><span class="nl">${esc(x.name)}${x.date ? ` <small>${esc(x.date)}</small>` : ''}</span><span class="nt"><i style="width:${(+x.value || 0) / max * 100}%"></i>${d.human ? `<em style="left:${d.human / max * 100}%" title="사람"></em>` : ''}</span><b>${fmt(+x.value)}${esc(d.unit || '')}</b></div>`).join('')}</div>${d.human ? `<p class="small">세로선: 사람 기준 ${fmt(d.human)}${esc(d.unit || '')}</p>` : ''}`;
  };
  const lineChart = (el, d, logY) => {
    const pts = (d.points || []).map(p => ({ t: +new Date(p.t), v: +p.value, name: p.name })).filter(p => !isNaN(p.t) && p.v > 0).sort((a, b) => a.t - b.t); if (pts.length < 1) return V.none(el);
    const box = svgBox(el, 300, (W, H) => {
      const L = 54, R = 16, T = 18, B = 34, t0 = pts[0].t, t1 = pts[pts.length - 1].t + 1, vs = pts.map(p => p.v);
      const nice = m => { const s0 = m / 4, p = 10 ** Math.floor(Math.log10(s0)), q = s0 / p; return 4 * p * (q <= 1 ? 1 : q <= 2 ? 2 : q <= 2.5 ? 2.5 : q <= 5 ? 5 : 10); };
      const lo = logY ? Math.log10(Math.min(...vs)) - .2 : 0, hi = logY ? Math.log10(Math.max(...vs)) + .2 : nice(Math.max(...vs) * 1.05);
      const sx = t => L + (t - t0) / (t1 - t0) * (W - L - R), sy = v => T + (1 - ((logY ? Math.log10(v) : v) - lo) / (hi - lo)) * (H - T - B);
      let g = ''; for (let k = 0; k <= 4; k++) { const vv = logY ? 10 ** (lo + (hi - lo) * k / 4) : hi * k / 4, y = sy(vv); g += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" stroke="var(--line)"/><text x="${L - 6}" y="${y + 4}" text-anchor="end" font-size="12" fill="var(--ink2)">${fmt(vv)}</text>`; }
      const path = pts.map((p, i) => `${i ? 'L' : 'M'}${sx(p.t).toFixed(1)} ${sy(p.v).toFixed(1)}`).join('');
      const dots = pts.map((p, i) => `<circle cx="${sx(p.t)}" cy="${sy(p.v)}" r="5" fill="${i === pts.length - 1 ? 'var(--yel)' : 'var(--blue)'}" stroke="var(--bg)" stroke-width="2"/>${p.name && (W > 520 || i === pts.length - 1 || i === 0) ? `<text x="${sx(p.t)}" y="${sy(p.v) - 10}" text-anchor="${i === pts.length - 1 ? 'end' : i === 0 ? 'start' : 'middle'}" font-size="12" font-weight="600" fill="var(--ink)">${esc(p.name)}</text>` : ''}`).join('');
      const y0 = new Date(t0).getFullYear(), y1 = new Date(t1).getFullYear();
      let xa = ''; for (let y = y0; y <= y1; y++) { const t = +new Date(y, 0, 1); if (t >= t0 && t <= t1) xa += `<text x="${sx(t)}" y="${H - 10}" text-anchor="middle" font-size="12" fill="var(--ink2)">${y}</text>`; }
      if (!xa) xa = `<text x="${L}" y="${H - 10}" font-size="12" fill="var(--ink2)">${new Date(t0).toISOString().slice(0, 10)}</text><text x="${W - R}" y="${H - 10}" text-anchor="end" font-size="12" fill="var(--ink2)">${new Date(t1 - 1).toISOString().slice(0, 10)}</text>`;
      return g + xa + `<path d="${path}" fill="none" stroke="var(--blue)" stroke-width="3" stroke-linejoin="round"/>` + dots;
    });
    const p = document.createElement('p'); p.className = 'small'; p.textContent = (d.unit ? `단위: ${d.unit}` : '') + (logY ? ' · 세로는 로그 눈금(한 칸이 10배)' : ''); el.appendChild(p);
  };
  V.adoption = (el, d) => lineChart(el, d, false);
  V.cost = (el, d) => lineChart(el, d, true);
  V.timeline = (el, d) => {
    const ev = d.events || []; let k = ev.length;
    el.innerHTML = `<div class="ntl">${ev.map((e, i) => `<div class="ntle" data-i="${i}"><span class="nd">${esc(e.date || '')}</span><span class="dot"></span><span>${esc(e.label || '')}</span></div>`).join('')}</div><div class="row"><button class="btn pri" data-play>처음부터 재생</button></div>`;
    const show = n => el.querySelectorAll('.ntle').forEach((r, i) => r.classList.toggle('dim', i >= n));
    el.querySelector('[data-play]').addEventListener('click', () => { k = 0; show(0); const iv = setInterval(() => { if (!el.isConnected || k >= ev.length) return clearInterval(iv); show(++k); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 10 : 700); });
  };
  V.flow = (el, d) => {
    const st = d.steps || []; let k = 0;
    el.innerHTML = `<div class="nflow">${st.map((s, i) => `<div class="nfs" data-i="${i}"><b>${i + 1}</b><span>${esc(s)}</span></div>`).join('<i class="nfa">→</i>')}</div><div class="row"><button data-step class="btn pri">한 단계씩</button><button data-all>전체 보기</button></div>`;
    const show = n => el.querySelectorAll('.nfs').forEach((r, i) => r.classList.toggle('on', i === n));
    show(0); el.querySelector('[data-step]').addEventListener('click', () => { k = (k + 1) % st.length; show(k); }); el.querySelector('[data-all]').addEventListener('click', () => el.querySelectorAll('.nfs').forEach(r => r.classList.add('on')));
  };
  V.map = (el, d) => { el.innerHTML = `<div class="nmap">${(d.regions || []).map(r => `<div class="nreg"><b>${esc(r.name)}</b><span class="tag">${esc(r.status || '')}</span><p class="small">${esc(r.note || '')}</p></div>`).join('')}</div>`; };
  V.quote = (el, d, x) => { const q = x.quote || d; el.innerHTML = `<blockquote class="nq">“${esc(q.text || '')}”<cite>${esc(q.who || '')}</cite></blockquote>`; };
  V.board = (el, d, x) => {
    // A 19×19 Go board: click to place stones; the highlighted fifth-line point evokes the famous move 37 shoulder hit (illustrative).
    el.innerHTML = `<div class="fig nviz" style="min-height:360px"><svg></svg></div><div class="row"><button data-k="37" class="btn pri">5선 어깨짚기 보기</button><button data-k="clr">판 비우기</button><span class="small">교차점을 눌러 돌을 놓아 보세요 (단순화한 예시)</span></div>`;
    const box = el.firstChild, s = box.querySelector('svg'); let stones = [], hl = null, turn = 0;
    const draw = () => { const W = box.clientWidth, H = box.clientHeight, S = Math.min(W, H) - 24, g = S / 18, ox = (W - S) / 2, oy = (H - S) / 2;
      let o = `<rect x="${ox - g / 2}" y="${oy - g / 2}" width="${S + g}" height="${S + g}" rx="10" fill="var(--bg2)"/>`;
      for (let i = 0; i < 19; i++) o += `<line x1="${ox}" y1="${oy + i * g}" x2="${ox + S}" y2="${oy + i * g}" stroke="var(--ink2)" stroke-width="1"/><line x1="${ox + i * g}" y1="${oy}" x2="${ox + i * g}" y2="${oy + S}" stroke="var(--ink2)" stroke-width="1"/>`;
      [3, 9, 15].forEach(a => [3, 9, 15].forEach(b => o += `<circle cx="${ox + a * g}" cy="${oy + b * g}" r="3" fill="var(--ink)"/>`));
      stones.forEach(([a, b, c]) => o += `<circle cx="${ox + a * g}" cy="${oy + b * g}" r="${g * .45}" fill="${c ? '#f4f5f7' : '#0e1116'}" stroke="#0e1116" stroke-width="1.2"/>`);
      if (hl) o += `<circle cx="${ox + hl[0] * g}" cy="${oy + hl[1] * g}" r="${g * .7}" fill="none" stroke="var(--yel)" stroke-width="4"/><text x="${ox + hl[0] * g}" y="${oy + hl[1] * g - g}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">5선</text>`;
      s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = o; s.onclick = e => { const bb = s.getBoundingClientRect(), a = Math.round((e.clientX - bb.left - ox) / g), b = Math.round((e.clientY - bb.top - oy) / g); if (a < 0 || b < 0 || a > 18 || b > 18 || stones.some(q => q[0] === a && q[1] === b)) return; stones.push([a, b, turn]); turn ^= 1; draw(); }; };
    ro(box, draw);
    el.querySelector('[data-k="37"]').addEventListener('click', () => { stones = [[2, 3, 0], [3, 2, 1], [15, 3, 0], [16, 15, 1], [2, 16, 0], [13, 2, 1], [9, 2, 1], [14, 4, 1], [10, 3, 0]]; hl = [13, 4]; stones.push([13, 4, 0]); draw(); });
    el.querySelector('[data-k="clr"]').addEventListener('click', () => { stones = []; hl = null; turn = 0; draw(); });
  };
  V.none = el => { el.innerHTML = ''; };

  /* ---------- views ---------- */
  function overview(app) {
    const years = [...new Set(N.map(x => x.id.slice(0, 4)))];
    const cats = [...new Set(N.map(x => x.category).filter(Boolean))];
    app.innerHTML = `<section class="wrap" style="padding-top:28px">
      <div class="nhero"><div><h1>알파고부터 지금까지,<br>한 달에 한 장면</h1><p class="lead" style="color:var(--ink2);margin:14px 0 0;max-width:40em">2016년 3월 바둑판 위의 한 수부터 오늘까지, 매달 가장 굵직한 AI 소식을 하나씩 골라 깊게 들여다봐요. 무슨 일이 있었고, 왜 중요했고, 어떤 흐름 위에 있고, 그래서 우리는 어디로 가야 할지.</p></div>
      <div class="stat"><div><b>${N.length}</b><span>장면</span></div><div><b>${years.length}</b><span>년</span></div><div><b>${ERAS.filter(e => N.some(x => x.era === e.id)).length}</b><span>시대</span></div></div></div>
      <div class="neraw"><div class="small" id="nerl">시대별로 보기 · 시대를 누르면 그 시대의 질문과 흐름을 한 장에 정리해 보여 줘요</div>${eraRail('')}</div>
      <div class="mapbox" style="margin-top:22px"><div class="mapbar"><div class="seg" role="group" aria-label="보기 방식"><button id="nv3" aria-pressed="true">3D 시간의 강</button><button id="nv2" aria-pressed="false">달력으로 보기</button></div><span class="small" id="nhint">끌어서 시간을 따라가 보세요. 구슬을 누르면 그 달로 가요.</span></div>
        <div class="fig hero3d" id="nriver" style="height:clamp(340px,44vw,480px)"></div>
        <div class="row" id="nrctl" style="margin-top:10px"><button data-p="-12">◀ 1년 전</button><button data-p="12">1년 뒤 ▶</button><button data-z=".85">가까이</button><button data-z="1.18">멀리</button></div>
        <div id="ncal" hidden></div></div>
      <div class="gsearch" style="margin-top:24px"><label for="nq" class="small" style="flex-basis:100%">장면 찾기</label><input id="nq" type="search" placeholder="예: 트랜스포머, ChatGPT, 규제" autocomplete="off"></div>
      <div class="row" id="ncat"><button aria-pressed="true" data-c="">전체</button>${cats.map(c => `<button data-c="${c}" aria-pressed="false">${esc(CAT[c] || c)}</button>`).join('')}</div>
      <div id="neras"></div>
      <div class="next" style="margin-top:30px"><div><span class="small">흐름 종합</span><h3 style="margin-top:4px">10년의 흐름이 가리키는 방향</h3><span class="small">긴 줄기 몇 가닥과, 학생·연구자·사회가 가야 할 방향</span></div><a class="btn pri" href="#news-ahead">종합 보기 →</a></div>
    </section>`;
    const rv = document.getElementById('nriver'), cal = document.getElementById('ncal');
    const r = N.length ? river(rv, id => { location.hash = 'n-' + id; }) : false;
    const setV = three => { rv.hidden = !three; document.getElementById('nrctl').hidden = !three; cal.hidden = three; document.getElementById('nv3').setAttribute('aria-pressed', three); document.getElementById('nv2').setAttribute('aria-pressed', !three); document.getElementById('nhint').textContent = three ? '끌어서 시간을 따라가 보세요. 구슬을 누르면 그 달로 가요.' : '칸을 누르면 그 달로 가요.'; };
    cal.innerHTML = `<div class="scroll"><table class="ncal"><thead><tr><th></th>${[...Array(12)].map((_, i) => `<th>${i + 1}</th>`).join('')}</tr></thead><tbody>${years.map(y => `<tr><th>${y}</th>${[...Array(12)].map((_, i) => { const id = `${y}-${String(i + 1).padStart(2, '0')}`, x = byId[id]; return `<td>${x ? `<a href="#n-${id}" title="${esc(x.title)}" class="nc"><span>${esc(x.title)}</span></a>` : ''}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>`;
    document.getElementById('nv3').onclick = () => setV(true); document.getElementById('nv2').onclick = () => setV(false);
    if (!r) { document.querySelector('.mapbar .seg').hidden = true; setV(false); } else {
      document.querySelectorAll('#nrctl [data-p]').forEach(b => b.onclick = () => r.pan(+b.dataset.p * .9)); document.querySelectorAll('#nrctl [data-z]').forEach(b => b.onclick = () => r.zoom(+b.dataset.z)); }
    let cat = '', q = '';
    const list = () => {
      const k = q.trim().toLowerCase(), f = N.filter(x => (!cat || x.category === cat) && (!k || (x.title + x.headline + (x.what || []).join(' ')).toLowerCase().includes(k)));
      document.getElementById('neras').innerHTML = ERAS.map(e => { const xs = f.filter(x => x.era === e.id); if (!xs.length) return ''; return `<div class="lvsec"><div class="lvhead"><a class="chip" href="#news-era-${e.id}"><i>${ERAS.indexOf(e) + 1}</i>시대</a><h2>${esc(e.name)}</h2><p>${esc(e.q)}</p><p class="small">${xs[0].id.replace('-', '.')} ~ ${xs[xs.length - 1].id.replace('-', '.')} · ${xs.length}장면</p><a class="nemore" href="#news-era-${e.id}">시대 한눈에 보기 →</a></div>
        <div class="lessons">${xs.map(x => `<a class="lc" href="#n-${x.id}">${(window.HGN_ART || {})[x.id] ? `<span class="lcart">${HGN_ART[x.id]()}</span>` : ''}<span class="no">${x.id.replace('-', '.')} · ${esc(CAT[x.category] || x.category || '')}</span><b>${esc(x.title)}</b><span class="small">${esc(x.headline || '')}</span></a>`).join('')}</div></div>`; }).join('') || '<p class="small">찾는 장면이 없어요.</p>';
    };
    document.getElementById('nq').addEventListener('input', e => { q = e.target.value; list(); });
    document.querySelectorAll('#ncat button').forEach(b => b.addEventListener('click', () => { cat = b.dataset.c; document.querySelectorAll('#ncat button').forEach(x => x.setAttribute('aria-pressed', x === b)); list(); }));
    list();
  }

  function month(app, id) {
    const x = byId[id]; if (!x) { location.hash = 'news'; return; }
    const i = N.indexOf(x), prv = N[i - 1], nxt = N[i + 1], e = eraOf(x.era), y = x.id.slice(0, 4), m = x.id.slice(5);
    const links = [...new Set(((x.context && x.context.links) || []).filter(l => byId[l] && l !== id))];
    const back = N.filter(o => o.context && (o.context.links || []).includes(id) && o.id !== id).map(o => o.id);
    const LES = window.HG_LESSON_TITLE || {};
    app.innerHTML = `<div class="wrap" style="padding-top:22px"><article class="nart">
      <div class="crumb"><a href="#news">LLM News</a><span>›</span><a href="#news-era-${esc(e.id)}">${esc(e.name)}</a><span>›</span><span>${y}년 ${MON(m)}</span></div>
      ${(window.HGN_ART || {})[x.id] ? `<div class="nheadart">${HGN_ART[x.id]()}</div>` : ''}<header class="nhead"><div class="nym"><b>${y}</b><span>${+m}월</span></div><div><h1>${esc(x.title)}</h1><p class="q" style="font-size:20px;color:var(--ink2);margin:10px 0 12px">${esc(x.headline || '')}</p>
        <div class="lmeta"><span class="tag">${esc(CAT[x.category] || x.category || '')}</span><span class="tag">${esc(e.name)}</span>${x.confidence === 'medium' ? '<span class="tag">출처 일부 제한</span>' : ''}${x.date ? `<span class="tag">${esc(x.date)}</span>` : ''}</div></div></header>
      <nav class="depth" aria-label="이 장면의 순서">${[['scene', '장면', '직접 보기'], ['what', '사실', '무슨 일이'], ['why', '인사이트', '왜 중요했나'], ['ctx', '맥락', '흐름 속에서'], ['ahead', '방향', '앞으로']].map((s, k) => `<a href="#n-${id}" data-go="${s[0]}"><b>${k + 1}</b><span>${s[1]}<small>${s[2]}</small></span></a>`).join('')}</nav>
      <section class="lab nscene" id="s-scene"><div class="labhd"><h2>장면 · ${esc((x.viz && x.viz.title) || x.title)}</h2><span>${x.viz && x.viz.type === 'board' ? '단순화한 예시' : '출처의 숫자로 그린 그림'}</span></div><div class="labin"><div id="nvz"></div></div></section>
      <section class="sec" id="s-what"><h2>무슨 일이 있었나</h2><ol class="nwhat">${(x.what || []).map(w => `<li>${esc(w)}</li>`).join('')}</ol></section>
      ${(x.numbers || []).length ? `<section class="sec"><h2>숫자로 보기</h2><div class="nnums">${x.numbers.map(n => `<div class="nn"><b>${typeof n.value === 'number' ? fmt(n.value) : esc(n.value)}<small>${esc(n.unit || '')}</small></b><span>${esc(n.label || '')}</span>${n.note ? `<em>${esc(n.note)}</em>` : ''}</div>`).join('')}</div></section>` : ''}
      <section class="field" id="s-why"><div class="k">인사이트</div><h3>왜 중요했나</h3><p>${esc(x.insight || '')}</p>${x.quote && x.quote.text ? `<blockquote class="nq sm">“${esc(x.quote.text)}”<cite>${esc(x.quote.who || '')}</cite></blockquote>` : ''}</section>
      <section class="sec" id="s-ctx"><h2>흐름 속에서</h2><div class="nctx"><div><h3>무엇이 이것을 낳았나</h3><p>${esc((x.context && x.context.before) || '')}</p></div><div><h3>무엇을 낳았나</h3><p>${esc((x.context && x.context.after) || '')}</p></div></div>
        <div class="fig nthread" id="nthr" style="min-height:120px"><svg></svg></div>
        ${links.length || back.length ? `<div class="row" style="margin-top:10px">${[...new Set([...back, ...links])].sort().map(l => `<a class="btn" href="#n-${l}">${l.replace('-', '.')} ${esc(byId[l].title)}</a>`).join('')}</div>` : ''}</section>
      <section class="sec" id="s-ahead"><h2>앞으로</h2><div class="sum"><p style="margin:0">${esc(x.direction || '')}</p></div>
        ${(x.lessons || []).length ? `<p class="small" style="margin-top:12px">관련 레슨: ${x.lessons.map(l => `<a href="#${esc(l)}">${esc(LES[l] || l)}</a>`).join(' · ')}</p>` : ''}</section>
      <section class="sec"><h2>출처</h2><ol class="nsrc">${(x.sources || []).map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title || s.url)}</a> <span class="small">${esc(s.publisher || '')}${s.date ? ' · ' + esc(s.date) : ''}</span></li>`).join('')}</ol></section>
      <div class="nprevnext">${prv ? `<a class="next" href="#n-${prv.id}"><div><span class="small">← 이전 달 ${prv.id.replace('-', '.')}</span><h3 style="margin-top:4px">${esc(prv.title)}</h3></div></a>` : '<span></span>'}${nxt ? `<a class="next" href="#n-${nxt.id}" style="text-align:right"><div><span class="small">다음 달 ${nxt.id.replace('-', '.')} →</span><h3 style="margin-top:4px">${esc(nxt.title)}</h3></div></a>` : '<span></span>'}</div>
    </article></div>`;
    app.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', ev => { ev.preventDefault(); document.getElementById('s-' + a.dataset.go).scrollIntoView({ behavior: 'smooth' }); }));
    const vz = document.getElementById('nvz'), t = (x.viz && x.viz.type) || 'none', SP = window.HGN_SPECIAL || {};
    try {
      if (SP[x.id]) { SP[x.id](vz, x, { ro, cleanup: f => cleanup.push(f), fmt, esc }); const hd = document.querySelector('#s-scene .labhd span'); if (hd && SP[x.id].note) hd.textContent = SP[x.id].note; const h2 = document.querySelector('#s-scene .labhd h2'); if (h2 && SP[x.id].title) h2.textContent = '장면 · ' + SP[x.id].title; }
      else (V[t] || V.none)(vz, (x.viz && x.viz.data) || {}, x);
    } catch (err) { vz.innerHTML = '<p class="small">그림을 그리지 못했어요.</p>'; }
    // thread: this month on a mini timeline with its links
    const thr = document.getElementById('nthr'), s = thr.querySelector('svg'), rel = [...new Set([...back, ...links, id])].filter(k => byId[k]).sort();
    ro(thr, () => { const W = thr.clientWidth, H = thr.clientHeight, a = N[0].id, b = N[N.length - 1].id, idx = k => N.indexOf(byId[k]), sx = k => 20 + idx(k) / Math.max(1, N.length - 1) * (W - 40);
      let o = `<line x1="20" x2="${W - 20}" y1="${H - 34}" y2="${H - 34}" stroke="var(--line)" stroke-width="3"/>`;
      ['2016', '2018', '2020', '2022', '2024', '2026'].forEach(yy => { const k = N.find(q => q.id.startsWith(yy)); if (k) o += `<text x="${sx(k.id)}" y="${H - 12}" text-anchor="middle" font-size="12" fill="var(--ink2)">${yy}</text>`; });
      rel.forEach(k => { if (k === id) return; const x1 = sx(k), x2 = sx(id), mid = (x1 + x2) / 2, hgt = Math.min(H - 50, 20 + Math.abs(x2 - x1) * .35); o += `<path d="M${x1} ${H - 34}Q${mid} ${H - 34 - hgt * 2} ${x2} ${H - 34}" fill="none" stroke="var(--blue)" stroke-width="2" opacity=".7"/><circle cx="${x1}" cy="${H - 34}" r="5" fill="var(--blue)"/>`; });
      o += `<circle cx="${sx(id)}" cy="${H - 34}" r="8" fill="var(--yel)" stroke="var(--ink)" stroke-width="2"/>`;
      s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = o; });
  }

  /* ---------- era page ---------- */
  function era(app, id) {
    const e = ERAS.find(o => o.id === id), xs = e ? eraMonths(id) : [];
    if (!xs.length) { location.hash = 'news'; return; }
    const live = liveEras(), k = live.indexOf(e), pe = live[k - 1], ne = live[k + 1], no = ERAS.indexOf(e) + 1;
    const a = xs[0], z = xs[xs.length - 1], nf = ne ? eraMonths(ne.id)[0] : null;
    // representative months = most linked within the whole flow, shown in time order
    const reps = xs.slice().sort((p, q) => (deg[q.id] || 0) - (deg[p.id] || 0) || p.id.localeCompare(q.id)).slice(0, Math.min(5, xs.length)).sort((p, q) => p.id.localeCompare(q.id));
    const numOf = x => { const ns = x.numbers || []; return ns.find(n => typeof n.value === 'number') || ns[0]; };
    const pick = (arr, m) => arr.length <= m ? arr : [...Array(m)].map((_, i) => arr[Math.round(i * (arr.length - 1) / (m - 1))]);
    const withNum = xs.filter(numOf), few = pick(withNum, 8);
    const chip = x => { const n = numOf(x); return `<a class="nechip" href="#n-${x.id}"><b>${typeof n.value === 'number' ? fmt(n.value) : esc(n.value)}<small>${esc(n.unit || '')}</small></b><span>${esc(n.label || '')}</span><em>${dot(x.id)} ${esc(x.title)}</em></a>`; };
    const les = topLessons(xs, 4);
    app.innerHTML = `<div class="wrap" style="padding-top:22px"><div class="crumb"><a href="#news">LLM News</a><span>›</span><span>${no}시대 · ${esc(e.name)}</span></div>
      <header class="nehead"><div class="nym"><b>${no}</b><span>시대</span></div><div><p class="small" style="margin:0 0 6px">${dot(a.id)} ~ ${dot(z.id)} · ${xs.length}장면</p><h1>${esc(e.name)}</h1><p class="neq">“${esc(e.q)}”</p></div></header>
      ${eraRail(id)}
      <section class="sec" style="margin-top:26px"><div class="nesh"><h2>이 시대의 달들</h2><div class="row"><button data-sc="-1" aria-label="앞쪽 달 보기">◀</button><button data-sc="1" aria-label="뒤쪽 달 보기">▶</button></div></div>
        <div class="nestrip" id="nestrip" role="list" aria-label="${esc(e.name)}의 달들 (좌우 화살표로 이동)">${xs.map(x => `<a role="listitem" href="#n-${x.id}" data-id="${x.id}"${reps.includes(x) ? ' class="rep"' : ''}>${art(x.id) ? `<span class="neart">${art(x.id)}</span>` : ''}<span class="d">${dot(x.id)}${reps.includes(x) ? ' · 대표' : ''}</span><span class="t">${esc(x.title)}</span></a>`).join('')}</div>
        <div class="nepv" id="nepv" aria-live="polite"></div></section>
      <section class="sec"><h2>무엇이 바뀌었나</h2><p class="small" style="margin:-6px 0 14px">다른 달과 가장 많이 이어진 ${reps.length}개 장면의 요약과 인사이트 첫 문장을 시간 순서로 엮었어요.</p>
        <ol class="nestory">${reps.map(x => `<li><a href="#n-${x.id}"><span class="d">${dot(x.id)}</span><b>${esc(x.headline || x.title)}</b><span>${esc(first(x.insight))}</span></a></li>`).join('')}</ol>
        <details class="neall"><summary>이 시대 ${xs.length}장면 한 줄씩 모두 보기</summary><ul>${xs.map(x => `<li><a href="#n-${x.id}">${dot(x.id)} ${esc(x.title)}</a> <span class="small">${esc(x.headline || '')}</span></li>`).join('')}</ul></details></section>
      ${few.length ? `<section class="sec"><h2>숫자로 보는 이 시대</h2><div class="nechips" id="nechips">${few.map(chip).join('')}</div>${withNum.length > few.length ? `<button id="nemorenum" aria-expanded="false" style="margin-top:12px">숫자 ${withNum.length}개 모두 보기</button>` : ''}</section>` : ''}
      <section class="sec"><h2>${ne ? '이 시대는 어떻게 다음으로 넘어갔나' : '이 시대는 지금도 이어지고 있어요'}</h2><div class="nctx">
        <div><h3>마지막 장면이 남긴 것 <span class="small">${dot(z.id)}</span></h3><p>${esc((z.context && z.context.after) || z.headline || '')}</p><a href="#n-${z.id}">${esc(z.title)} →</a></div>
        ${nf ? `<div><h3>다음 시대를 연 배경 <span class="small">${dot(nf.id)}</span></h3><p>${esc((nf.context && nf.context.before) || nf.headline || '')}</p><a href="#n-${nf.id}">${esc(nf.title)} →</a></div>` : `<div><h3>그다음은?</h3><p>아직 끝나지 않은 시대예요. 10년의 줄기를 이어 보면 어디로 향하는지 짐작해 볼 수 있어요.</p><a href="#news-ahead">흐름 종합 보기 →</a></div>`}</div></section>
      ${les.length ? `<section class="sec"><h2>이 시대와 이어지는 레슨</h2><div class="row">${lessonLinks(les)}</div></section>` : ''}
      <div class="nprevnext">${pe ? `<a class="next" href="#news-era-${pe.id}"><div><span class="small">← 이전 시대</span><h3 style="margin-top:4px">${esc(pe.name)}</h3></div></a>` : '<a class="next" href="#news"><div><span class="small">← 처음으로</span><h3 style="margin-top:4px">LLM News 전체 흐름</h3></div></a>'}${ne ? `<a class="next" href="#news-era-${ne.id}" style="text-align:right"><div><span class="small">다음 시대 →</span><h3 style="margin-top:4px">${esc(ne.name)}</h3></div></a>` : '<a class="next" href="#news-ahead" style="text-align:right"><div><span class="small">흐름 종합 →</span><h3 style="margin-top:4px">10년의 흐름이 가리키는 방향</h3></div></a>'}</div></div>`;
    const strip = document.getElementById('nestrip'), pv = document.getElementById('nepv'), items = [...strip.querySelectorAll('a')];
    const show = sid => { const x = byId[sid]; if (!x) return; items.forEach(o => o.classList.toggle('on', o.dataset.id === sid)); pv.innerHTML = `<span class="small">${dot(x.id)} · ${esc(CAT[x.category] || x.category || '')}</span><b>${esc(x.title)}</b><p>${esc(x.headline || '')}</p><a href="#n-${x.id}">이 달 자세히 보기 →</a>`; };
    const hov = ev => { const t = ev.target.closest('a[data-id]'); if (t) show(t.dataset.id); };
    strip.addEventListener('pointerover', hov); strip.addEventListener('focusin', hov);
    strip.addEventListener('keydown', ev => { const i = items.indexOf(document.activeElement); if (i < 0) return; const j = ev.key === 'ArrowRight' ? i + 1 : ev.key === 'ArrowLeft' ? i - 1 : ev.key === 'Home' ? 0 : ev.key === 'End' ? items.length - 1 : -2; if (j === -2) return; ev.preventDefault(); const t = items[Math.max(0, Math.min(items.length - 1, j))]; t.focus(); t.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: still() ? 'auto' : 'smooth' }); });
    app.querySelectorAll('[data-sc]').forEach(b => b.addEventListener('click', () => strip.scrollBy({ left: +b.dataset.sc * strip.clientWidth * .8, behavior: still() ? 'auto' : 'smooth' })));
    show(reps[0].id);
    const mb = document.getElementById('nemorenum');
    if (mb) mb.addEventListener('click', () => { const on = mb.getAttribute('aria-expanded') !== 'true'; mb.setAttribute('aria-expanded', on); mb.textContent = on ? '대표 숫자만 보기' : `숫자 ${withNum.length}개 모두 보기`; document.getElementById('nechips').innerHTML = (on ? withNum : few).map(chip).join(''); });
  }

  /* ---------- ahead page: threads across the timeline ---------- */
  function ahead(app) {
    const A = window.NEWS_AHEAD || { themes: [], directions: {} };
    const D = A.directions || {}, TH = A.themes || [];
    const mi = id => (+id.slice(0, 4)) * 12 + (+id.slice(5) - 1), m0 = mi(N[0].id), span = mi(N[N.length - 1].id) - m0 + 1;
    const pos = id => ((mi(id) - m0 + .5) / span * 100).toFixed(2);
    const live = liveEras();
    const bands = 'linear-gradient(90deg,' + live.map((e, k) => { const xs = eraMonths(e.id), c = k % 2 ? 'transparent' : 'color-mix(in srgb,var(--ink) 5%,transparent)', l = ((mi(xs[0].id) - m0) / span * 100).toFixed(2), r = ((mi(xs[xs.length - 1].id) - m0 + 1) / span * 100).toFixed(2); return `${c} ${l}%,${c} ${r}%`; }).join(',') + ')';
    const years = [...new Set(N.map(x => x.id.slice(0, 4)))];
    const ev = t => (t.evidence || []).filter(e => byId[e]).sort();
    const short = t => String(t.title || '').split(/[:：]/)[0].trim();
    const tagged = s => { const m = String(s).match(/^(전망|제안)\s*[:：]\s*/); return m ? `<span class="tag nedir${m[1] === '전망' ? ' f' : ''}">${m[1]}</span> ${esc(s.slice(m[0].length))}` : esc(s); };
    const allEv = [...new Set(TH.flatMap(ev))], les = topLessons(allEv.map(e => byId[e]), 6);
    app.innerHTML = `<div class="wrap" style="padding-top:28px"><div class="crumb"><a href="#news">LLM News</a><span>›</span><span>흐름 종합</span></div>
      <h1 style="margin-top:12px">10년의 흐름이 가리키는 방향</h1><p class="lead" style="color:var(--ink2);max-width:42em;margin:12px 0 22px">${N.length}개 장면을 이어 보면 ${TH.length}가닥의 긴 줄기가 보여요. 아래 그림에서 줄기마다 증거가 된 달이 점으로 찍혀 있어요. 점을 누르면 그 달로 가요.</p>
      <section class="nlwrap" aria-label="줄기 그림"><div class="nlanes" id="nlanes">
        <div class="nlrow nlaxis" aria-hidden="true"><span class="small">시간 →</span><div class="nltrack" style="background:${bands}">${live.map(e => { const xs = eraMonths(e.id), c = ((mi(xs[0].id) + mi(xs[xs.length - 1].id) + 1) / 2 - m0) / span * 100; return `<span class="nlera" style="left:${c.toFixed(2)}%" title="${esc(e.name)}">${ERAS.indexOf(e) + 1}</span>`; }).join('')}${years.map((y, i) => `<span class="nlyr${i % 2 ? ' odd' : ''}" style="left:${((Math.max(m0, +y * 12) - m0) / span * 100).toFixed(2)}%">${y}</span>`).join('')}</div></div>
        ${TH.map((t, k) => { const es = ev(t); const l = es.length ? pos(es[0]) : 0, r = es.length ? pos(es[es.length - 1]) : 0; return `<div class="nlrow nlane" data-k="${k}"><button class="nllab" data-k="${k}" aria-pressed="false" aria-describedby="nlpv"><i>${k + 1}</i><span>${esc(short(t))}</span></button><div class="nltrack" style="background:${bands}"><i class="nlspan" style="left:${l}%;width:${(r - l).toFixed(2)}%"></i>${es.map((e, i) => `<a class="nldot${i % 2 && pos(e) - pos(es[i - 1]) < 2.2 ? ' lift' : ''}" href="#n-${e}" data-id="${e}" style="left:${pos(e)}%" aria-label="줄기 ${k + 1} 증거: ${dot(e)} ${esc(byId[e].title)}"></a>`).join('')}</div></div>`; }).join('')}
      </div><div class="nlpv" id="nlpv" aria-live="polite"></div>
      <p class="small" style="margin-top:8px">세로 띠는 시대(1~${live.length})예요. 줄기 이름을 누르면 그 줄기를 고정해 볼 수 있어요. 키보드: Tab으로 줄기와 점을 차례로 옮겨 다녀요.</p></section>
      <h2 style="margin:34px 0 14px">줄기 자세히</h2>
      <div class="nthemes">${TH.map((t, k) => `<section class="nth" id="nth-${k}" tabindex="-1"><span class="no">줄기 ${k + 1}</span><h2>${esc(t.title)}</h2><p>${esc(t.summary)}</p><div class="row">${ev(t).map(e => `<a class="btn" href="#n-${e}">${dot(e)} ${esc(byId[e].title)}</a>`).join('')}</div></section>`).join('')}</div>
      <section class="nedirs"><div class="nedirh"><span class="tag nedir f">전망·제안</span><h2>그래서 어디로 가야 할까</h2></div><p class="small" style="margin:6px 0 14px">여기부터는 사실이 아니라, 위의 줄기에서 끌어낸 <b>전망</b>(앞으로 이럴 것이다)과 <b>제안</b>(이렇게 해 보자)이에요.</p>
      <div class="nctx three">${[['students', '학생에게'], ['researchers', '연구자에게'], ['society', '사회에게']].map(([k, h]) => `<div><h3>${h}</h3><ol>${(D[k] || []).map(t => `<li>${tagged(t)}</li>`).join('')}</ol></div>`).join('')}</div></section>
      <div class="next necta"><div><span class="small">이제 직접 해 볼 차례</span><h3 style="margin-top:4px">10년의 원리를 한 걸음씩 손으로 익혀 보세요</h3>${les.length ? `<p class="small" style="margin:8px 0 10px">이 줄기들과 가장 많이 이어진 레슨</p><div class="row">${lessonLinks(les)}</div>` : ''}</div><a class="btn pri" href="#map">학습 노선도 보기 →</a></div>
      ${(A.sources || []).length ? `<h2 style="margin:10px 0 10px">출처</h2><ol class="nsrc">${A.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title || s.url)}</a> <span class="small">${esc(s.publisher || '')}</span></li>`).join('')}</ol>` : ''}
      <div style="height:60px"></div></div>`;
    const wrapEl = app.querySelector('.nlwrap'), box = document.getElementById('nlanes'), pv = document.getElementById('nlpv'), lanes = [...box.querySelectorAll('.nlane')];
    let pin = -1, cur = -2, shown = '';
    const hint = '줄기에 마우스를 올리거나 Tab으로 옮겨 보세요. 점을 누르면 그 달로 가요.';
    const setLane = k => { if (k === cur) return; cur = k; box.classList.toggle('dim', k >= 0); lanes.forEach((l, i) => l.classList.toggle('on', i === k)); };
    const laneInfo = k => { if (shown === 'l' + k) return; shown = 'l' + k; const t = TH[k]; pv.innerHTML = `<span class="small">줄기 ${k + 1} · 증거 ${ev(t).length}개 달</span><b>${esc(t.title)}</b><p>${esc(first(t.summary))}</p><button data-more="${k}">줄기 자세히 보기 ↓</button>`; };
    const dotInfo = (id, k) => { if (shown === 'd' + k + id) return; shown = 'd' + k + id; const x = byId[id]; pv.innerHTML = `<span class="small">줄기 ${k + 1} · ${dot(id)} · ${esc(eraOf(x.era).name)}</span><b>${esc(x.title)}</b><p>${esc(x.headline || '')}</p><a href="#n-${id}">이 달 보기 →</a>`; };
    const rest = () => { setLane(pin); if (pin >= 0) laneInfo(pin); else { shown = ''; pv.innerHTML = `<p class="small" style="margin:0">${hint}</p>`; } };
    const enter = ev => { const ln = ev.target.closest('.nlane'); if (!ln) return; const k = +ln.dataset.k, d = ev.target.closest('.nldot'); setLane(k); if (d) dotInfo(d.dataset.id, k); else laneInfo(k); };
    box.addEventListener('pointerover', enter); box.addEventListener('focusin', enter);
    wrapEl.addEventListener('pointerleave', () => { if (!wrapEl.contains(document.activeElement)) rest(); });
    wrapEl.addEventListener('focusout', ev => { if (!wrapEl.contains(ev.relatedTarget)) rest(); });
    box.querySelectorAll('.nllab').forEach(b => b.addEventListener('click', () => { const k = +b.dataset.k; pin = pin === k ? -1 : k; box.querySelectorAll('.nllab').forEach(o => o.setAttribute('aria-pressed', +o.dataset.k === pin)); cur = -2; setLane(pin >= 0 ? pin : k); laneInfo(k); }));
    pv.addEventListener('click', ev => { const b = ev.target.closest('[data-more]'); if (!b) return; const s = document.getElementById('nth-' + b.dataset.more); s.scrollIntoView({ behavior: still() ? 'auto' : 'smooth', block: 'start' }); s.focus({ preventScroll: true }); });
    rest();
  }

  function route(h, app) {
    cleanup.forEach(f => { try { f(); } catch (e) { } }); cleanup = []; load();
    if (!N.length) { app.innerHTML = '<section class="wrap" style="padding:40px 0"><h1>LLM News</h1><p class="lead" style="color:var(--ink2)">장면을 준비하고 있어요. 곧 열려요.</p></section>'; return; }
    if (h === 'news-ahead') return ahead(app);
    if (/^news-era-[a-z0-9-]+$/.test(h)) return era(app, h.slice(9));
    if (/^n-\d{4}-\d{2}$/.test(h)) return month(app, h.slice(2));
    overview(app);
  }
  return { route, test: h => /^(news|news-ahead|news-era-[a-z0-9-]+|n-\d{4}-\d{2})$/.test(h) };
})();
