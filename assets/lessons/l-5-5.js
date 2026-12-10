/* 5-5 MoE: 전문가 나눠 쓰기 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-5-5'] = {
  goals: [
    '[[라우터]]가 토큰마다 전문가 몇 개만 골라 계산하는 과정을 설명할 수 있다.',
    '전체 파라미터와 [[활성 파라미터]]를 계산하고, 메모리와 계산이 각각 어느 쪽을 따르는지 말할 수 있다.',
    '[[부하 균형]]이 왜 필요한지, 전문가를 RAM에 두면 무엇을 얻고 잃는지 설명할 수 있다.'
  ],
  story: {
    html: `<p>큰 종합병원에 의사가 64명 있어요. 그런데 배가 아픈 환자 한 명이 64명을 다 만나지는 않아요. 입구의 <b>접수처</b>가 증상을 듣고 "3번, 7번 선생님께 가세요" 하고 <b>두 명만</b> 골라 줘요.</p>
    <p style="margin:0">병원 전체는 크고 아는 것이 많지만, 환자 한 명에게 드는 수고는 의사 두 명 몫이에요. MoE도 똑같아요. 접수처가 <b>라우터</b>, 의사가 <b>전문가</b>, 환자가 <b>토큰</b>이에요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="22" y="14" width="176" height="128" rx="10" fill="var(--bg)"/>${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => { const on = (r === 0 && c === 2) || (r === 1 && c === 0); return `<rect x="${34 + c * 40}" y="${24 + r * 30}" width="32" height="22" rx="5" fill="${on ? 'var(--blue)' : 'var(--bg3)'}"/>`; }).join('')).join('')}<rect x="92" y="114" width="36" height="28" rx="6" fill="var(--ink)"/><text x="110" y="133" text-anchor="middle" font-size="11" font-weight="700" fill="var(--bg)">접수</text><path d="M110 112C110 90 130 70 130 48M104 112C90 96 54 92 50 82" fill="none" stroke="var(--blue)" stroke-width="2.5" stroke-dasharray="5 4"/><circle cx="110" cy="158" r="8" fill="var(--ink)"/></svg>`
  },
  concept: [
    { h: '라우터: 토큰마다 전문가 고르기', html: `<p><a href="#l-4-6">4-6</a>에서 본 계산층(피드포워드)을 여러 개로 나눈 것이 <b>전문가</b>예요. 그 앞에 아주 작은 층인 [[라우터]]가 있어요. 라우터는 토큰 벡터를 보고 전문가마다 "얼마나 어울리는지" 점수를 매겨요. <a href="#l-1-5">1-5</a>의 내적과 같은 계산이에요.</p>
      <p>예를 들어 토큰 '삼각형'의 점수가 E1 0.2, <b>E2 1.9</b>, E3 −0.4, <b>E4 1.1</b>이라면, 위에서 두 개(E2, E4)만 골라요. 두 점수를 [[소프트맥스]]로 바꾸면 0.69와 0.31이에요. 두 전문가가 계산한 결과를 이 비율로 섞어요.</p>
      <p class="eq">출력 = 0.69 × E2(삼각형) + 0.31 × E4(삼각형)</p>
      <p>나머지 전문가는 이 토큰에 대해 아무 계산도 하지 않아요. 한 가지 주의할 점: 실제 전문가는 "수학 담당"처럼 사람이 이름 붙일 만큼 깔끔하게 나뉘지 않아요. 학습하면서 저절로 역할이 갈려요.</p>` },
    { h: '전체 파라미터와 활성 파라미터', html: `<p>단순화한 예시로 계산해 봐요. 어텐션 같은 공통 부분이 10억 개, 전문가 하나가 1억 개, 전문가가 64개, 토큰마다 2개를 골라요.</p>
      <p class="eq">전체 = 10억 + 64 × 1억 = 74억 &nbsp;·&nbsp; 활성 = 10억 + 2 × 1억 = 12억</p>
      <p>토큰 하나가 실제로 쓰는 [[활성 파라미터]]는 12억뿐이에요. 그래서 계산 시간은 12억짜리 모델과 비슷해요. 그런데 다음 토큰이 어느 전문가를 부를지 미리 모르니, 74억 개가 <b>모두</b> 메모리에 있어야 해요.</p>
      <p><b>메모리는 전체를, 계산은 활성을 따라요.</b> Qwen4-35B-A3B라는 이름이 이걸 그대로 말해요. 전체 약 350억(35B), 토큰당 활성 약 30억(A3B)이에요.</p>` }
  ],
  lab: {
    title: '전문가 병원', sub: '3D · 끌어서 돌리기 · 단순화한 예시(공통 10억 + 전문가 하나 1억)',
    predict: { q: '전문가를 8개에서 64개로 늘리고, 토큰마다 고르는 수는 2개 그대로 두면 토큰 하나의 계산(활성 파라미터)은?', o: ['8배로 늘어난다', '거의 그대로다', '8분의 1로 준다'] },
    observe: `전문가를 64개로 늘려도 활성은 <b>12억 그대로</b>예요. 늘어난 건 전체(18억 → 74억), 즉 메모리예요. 고르는 수 k를 늘려야 계산이 늘어요. 또 부하 균형을 끈 채 계속 보내면 몇몇 건물만 높아지죠? 인기 있는 전문가가 더 자주 뽑히고, 그래서 더 인기가 많아지는 쏠림이에요. 그 전문가는 병목이 되고 나머지는 메모리만 차지하며 놀아요. 균형을 켜면 라우터가 바쁜 전문가의 점수를 조금씩 깎아서 높이가 다시 고르게 돌아와요.`,
    mount(el, api) {
      const $ = q => el.querySelector(q);
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const css = v => { let s = v.startsWith('var(') ? getComputedStyle(el).getPropertyValue(v.slice(4, -1)).trim() : v; const m = /light-dark\(\s*([^,]+),\s*([^)]+)\)/.exec(s); if (m) { const th = document.documentElement.dataset.theme, dark = th === 'dark' || (th !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches); s = dark ? m[2] : m[1]; } return s.trim() || '#888'; };
      const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      const TOP = [['삼각형', '각도', '방정식', '제곱', '분수', '넓이'], ['양파', '볶음', '간장', '냄비', '소금', '반죽'], ['은', '를', '에서', '하고', '이다', '에게'], ['print', 'for', '변수', '함수', 'return', '리스트']];
      const DIM = 6, unit = v => { const n = Math.hypot(...v) || 1; return v.map(x => x / n); };
      const R0 = rng(55), CEN = TOP.map(() => unit(Array.from({ length: DIM }, () => R0() * 2 - 1)));
      let N = 16, K = 2, bal = false, run = false, touched = false, keys = [], bias = [], load = [], hot = [], hcur = [], last = null, tokR = rng(7), sent = 0;
      const ringR = () => N <= 8 ? 3.0 : N <= 16 ? 3.9 : 5.3;
      const setN = n => { N = n; const r = rng(100 + n); keys = Array.from({ length: N }, () => unit(Array.from({ length: DIM }, () => r() * 2 - 1))); bias = Array(N).fill(0); load = Array(N).fill(K / N); hot = Array(N).fill(0); hcur = Array(N).fill(1.15); last = null; sent = 0; };
      const height = e => 0.25 + 0.9 * Math.min(5, load[e] / (K / N));
      el.innerHTML = `<div class="labgrid"><div>
          <div class="fig" id="h55" style="height:clamp(300px,56vw,440px);background:var(--bg);border-radius:14px;overflow:hidden;touch-action:pan-y"><svg role="img" aria-label="라우터와 전문가 배치를 위에서 본 그림"></svg><div id="g55" style="position:absolute;inset:0" hidden></div></div>
          <div class="row" style="margin-top:10px"><button id="rl55" aria-label="왼쪽으로 돌리기">◀ 돌리기</button><button id="rr55" aria-label="오른쪽으로 돌리기">돌리기 ▶</button><button id="tp55" aria-pressed="false">위에서 보기</button></div>
          <p id="lg55" aria-live="polite" style="min-height:3.2em;margin:12px 0 0;font-size:16px"></p>
        </div>
        <div class="ctrls">
          <div class="row" style="gap:22px"><div><div class="bigl">전체 파라미터</div><div class="big" id="tot55">-</div></div><div><div class="bigl">토큰당 활성</div><div class="big" id="act55" style="color:var(--blue)">-</div></div></div>
          <div class="small" id="rt55"></div>
          <div><div class="bigl">전문가 수 N</div><div class="seg" role="group" aria-label="전문가 수" id="n55">${[8, 16, 64].map(n => `<button data-n="${n}">${n}개</button>`).join('')}</div></div>
          <div><div class="bigl">토큰마다 고르는 수 k</div><div class="seg" role="group" aria-label="고르는 수" id="k55">${[1, 2, 4].map(k => `<button data-k="${k}">${k}개</button>`).join('')}</div></div>
          <div class="row"><button class="btn pri" id="go55">토큰 1개 보내기</button><button id="run55" aria-pressed="false">계속 보내기</button></div>
          <button id="bal55" aria-pressed="false" style="justify-content:flex-start">부하 균형: 꺼짐</button>
          <div><div class="bigl">쏠림 (가장 바쁜 전문가 ÷ 평균)</div><div class="big" id="sk55" style="font-size:34px">1.0배</div></div>
          <button id="rs55">처음으로</button>
        </div></div>`;
      const box = $('#h55'), svg = box.querySelector('svg'), gl = $('#g55');
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const eok = n => n >= 1e8 ? Math.round(n / 1e8) + '억' : n;
      // ---- 라우팅 ----
      const sendToken = () => {
        const tp = Math.floor(tokR() * 4), w = TOP[tp][Math.floor(tokR() * 6)];
        const x = unit(CEN[tp].map(c => c + (tokR() * 2 - 1) * 0.45));
        const sc = keys.map((k, e) => 2 * k.reduce((s, v, i) => s + v * x[i], 0) + bias[e]);
        const top = sc.map((s, e) => [s, e]).sort((a, b) => b[0] - a[0]).slice(0, K), m = top[0][0], ex = top.map(t => Math.exp(t[0] - m)), Z = ex.reduce((a, b) => a + b);
        const pick = top.map((t, i) => [t[1], ex[i] / Z]), fair = K / N, on = new Set(pick.map(p => p[0]));
        for (let e = 0; e < N; e++) {
          load[e] = load[e] * 0.98 + 0.02 * (on.has(e) ? 1 : 0);
          // 균형 없음: 바쁜 전문가가 더 뽑히는 쏠림 / 균형: 바쁜 전문가 점수를 깎기 (부호만 반대)
          bias[e] = Math.max(-3, Math.min(3, bias[e] + (bal ? -0.08 : 0.04) * (load[e] - fair) / fair));
        }
        sent++; last = { w, pick, t0: performance.now() };
        if (G && !reduce) flights.push({ w, pick, t0: performance.now() }); else pick.forEach(([e]) => { hot[e] = 1; });
        stats(); kick();
      };
      const stats = () => {
        const tot = 10e8 + N * 1e8, act = 10e8 + K * 1e8;
        $('#tot55').textContent = eok(tot); $('#act55').textContent = eok(act);
        $('#rt55').innerHTML = `토큰 하나가 쓰는 비율 <b style="color:var(--ink)">${Math.round(act / tot * 100)}%</b> · 메모리에는 전체 ${eok(tot)}가 다 있어야 해요.`;
        const mx = Math.max(...load) / (K / N);
        $('#sk55').textContent = mx.toFixed(1) + '배';
        $('#lg55').innerHTML = last ? `<b>‘${last.w}’</b> → ${last.pick.map(([e, g]) => `E${e + 1} <span style="color:var(--ink2)">(${g.toFixed(2)})</span>`).join(', ')} · 보낸 토큰 ${sent}개${mx > 2.5 && !bal ? ' · <b>쏠림이 심해요</b>' : ''}` : '토큰을 보내 보세요. 라우터가 전문가를 고를 때마다 그 전문가의 건물이 밝아지고, 높이는 최근에 맡은 토큰 수를 뜻해요.';
        el.querySelectorAll('#n55 button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.n === N));
        el.querySelectorAll('#k55 button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === K));
        $('#bal55').setAttribute('aria-pressed', bal); $('#bal55').textContent = bal ? '부하 균형: 켜짐 (바쁜 전문가 점수 깎기)' : '부하 균형: 꺼짐';
        $('#run55').setAttribute('aria-pressed', run); $('#run55').textContent = run ? '멈추기' : '계속 보내기';
      };
      // ---- 3D ----
      let G = null, raf = 0, yaw = 0.5, pitch = 0.62, flights = [], lastAuto = 0, drag = null, watch = 0;
      const glOK = () => { try { if (!window.THREE) return false; const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } };
      const dispose = () => { if (!G) return; cancelAnimationFrame(raf); raf = 0; clearInterval(watch); G.ex.forEach(o => o.material.dispose()); G.trash.forEach(o => o.dispose()); G.r.dispose(); gl.innerHTML = ''; G = null; };
      const init3 = () => {
        const T = window.THREE; let r; try { r = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return null; }
        r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
        r.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:pan-y'; r.domElement.setAttribute('aria-hidden', 'true');
        const lab = document.createElement('div'); lab.style.cssText = 'position:absolute;inset:0;pointer-events:none';
        gl.appendChild(r.domElement); gl.appendChild(lab);
        const scene = new T.Scene(), cam = new T.PerspectiveCamera(38, 1, 0.1, 100), trash = [];
        scene.add(new T.HemisphereLight(0xffffff, 0x445066, 0.95)); const sun = new T.DirectionalLight(0xffffff, 0.7); sun.position.set(5, 10, 6); scene.add(sun);
        const C = { idle: new T.Color(css('var(--bg3)')).lerp(new T.Color(css('var(--ink2)')), 0.35), blue: new T.Color(css('var(--blue)')), ink: new T.Color(css('var(--ink)')) };
        const mk = (geo, col) => { const m = new T.MeshStandardMaterial({ color: col, roughness: 0.55 }); trash.push(geo, m); return new T.Mesh(geo, m); };
        const floor = mk(new T.CylinderGeometry(6.4, 6.4, 0.16, 64), new T.Color(css('var(--bg2)'))); floor.position.y = -0.08; scene.add(floor);
        const router = mk(new T.CylinderGeometry(0.75, 0.85, 0.36, 40), C.ink); router.position.y = 0.18; scene.add(router);
        const boxGeo = new T.BoxGeometry(1, 1, 1), ballGeo = new T.SphereGeometry(0.2, 20, 14), fragGeo = new T.SphereGeometry(0.12, 14, 10);
        const tokMat = new T.MeshStandardMaterial({ color: C.ink, roughness: 0.4 }), fragMat = new T.MeshStandardMaterial({ color: C.blue, roughness: 0.4, emissive: C.blue, emissiveIntensity: 0.25 });
        trash.push(boxGeo, ballGeo, fragGeo, tokMat, fragMat);
        const tags = [0, 1, 2, 3].map(() => { const s = document.createElement('span'); s.style.cssText = 'position:absolute;left:0;top:0;font-size:12px;font-weight:700;color:var(--ink);background:color-mix(in srgb,var(--bg) 88%,transparent);padding:1px 6px;border-radius:999px;white-space:nowrap;display:none'; lab.appendChild(s); return s; });
        const word = document.createElement('span'); word.style.cssText = 'position:absolute;left:0;top:0;font-size:14px;font-weight:700;color:var(--bg);background:var(--ink);padding:2px 9px;border-radius:999px;white-space:nowrap;display:none'; lab.appendChild(word);
        return { T, r, scene, cam, C, boxGeo, ballGeo, fragGeo, tokMat, fragMat, trash, ex: [], balls: [], tags, word, W: 0, H: 0 };
      };
      const build3 = () => {
        if (!G) return; const T = G.T;
        G.ex.forEach(o => { G.scene.remove(o); o.material.dispose(); }); G.ex = [];
        const R = ringR(), s = Math.min(0.95, 2 * Math.PI * R / N * 0.6);
        for (let e = 0; e < N; e++) { const a = e / N * Math.PI * 2, m = new T.Mesh(G.boxGeo, new T.MeshStandardMaterial({ color: G.C.idle.clone(), roughness: 0.6 })); m.userData = { x: R * Math.sin(a), z: R * Math.cos(a), s }; G.scene.add(m); G.ex.push(m); }
        G.balls.forEach(b => G.scene.remove(b)); G.balls = []; flights = [];
      };
      const ball = (i, frag) => { while (G.balls.length <= i) { const b = new G.T.Mesh(G.fragGeo, G.fragMat); G.scene.add(b); G.balls.push(b); } const b = G.balls[i]; b.geometry = frag ? G.fragGeo : G.ballGeo; b.material = frag ? G.fragMat : G.tokMat; b.visible = true; return b; };
      const render3 = now => {
        const W = box.clientWidth, H = box.clientHeight; if (!W || !H) return;
        if (W !== G.W || H !== G.H) { G.W = W; G.H = H; G.r.setSize(W, H, false); G.cam.aspect = W / H; G.cam.updateProjectionMatrix(); }
        const dist = (N >= 64 ? 20 : N >= 16 ? 15 : 12.5) / Math.min(1, Math.pow(W / H * 1.05, 0.85)), cp = Math.cos(pitch);
        G.cam.position.set(dist * cp * Math.sin(yaw), dist * Math.sin(pitch) + 0.5, dist * cp * Math.cos(yaw)); G.cam.lookAt(0, 0.9, 0);
        const on = new Set(last && !flights.length ? last.pick.map(p => p[0]) : []);
        G.ex.forEach((m, e) => { const u = m.userData; m.scale.set(u.s, hcur[e], u.s); m.position.set(u.x, hcur[e] / 2, u.z); m.material.color.copy(G.C.idle).lerp(G.C.blue, Math.max(hot[e], on.has(e) ? 1 : 0)); });
        let bi = 0; G.word.style.display = 'none';
        flights.forEach(f => {
          const p = Math.min(1, (now - f.t0) / 950);
          if (p < 0.4) { const q = p / 0.4, b = ball(bi++, false); b.position.set(0, 4.6 - 4.1 * q * q, 0); placeTag(G.word, [0, 5 - 4.1 * q * q, 0], f.w); }
          else { const q = (p - 0.4) / 0.6; f.pick.forEach(([e]) => { const u = G.ex[e].userData, b = ball(bi++, true), y = hcur[e] + 0.25; b.position.set(u.x * q, 0.5 + (y - 0.5) * q + Math.sin(q * Math.PI) * 1.6, u.z * q); }); }
        });
        for (let i = bi; i < G.balls.length; i++) G.balls[i].visible = false;
        G.tags.forEach((s, i) => { const p = !flights.length && last && last.pick[i]; if (!p) { s.style.display = 'none'; return; } const u = G.ex[p[0]] && G.ex[p[0]].userData; if (!u) { s.style.display = 'none'; return; } placeTag(s, [u.x, hcur[p[0]] + 0.55, u.z], `E${p[0] + 1} ${p[1].toFixed(2)}`); });
        G.r.render(G.scene, G.cam);
      };
      const placeTag = (s, p, txt) => { const v = new G.T.Vector3(...p).project(G.cam); s.textContent = txt; s.style.display = v.z < 1 ? '' : 'none'; s.style.transform = `translate(${((v.x + 1) / 2 * G.W).toFixed(1)}px,${((1 - v.y) / 2 * G.H).toFixed(1)}px) translate(-50%,-100%)`; };
      // ---- SVG 대체 그림 (WebGL 없음) ----
      const drawSVG = () => {
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        const cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.3, on = new Set(last ? last.pick.map(p => p[0]) : []), s = Math.max(3, Math.min(13, Math.PI * R / N * 0.7));
        let g = `<circle cx="${cx}" cy="${cy}" r="${R * 0.28}" fill="var(--ink)"/><text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--bg)">${last ? last.w : '라우터'}</text>`;
        for (let e = 0; e < N; e++) {
          const a = e / N * Math.PI * 2, x = cx + R * Math.sin(a), y = cy - R * Math.cos(a), L = (height(e) - 0.25) * R * 0.14, x2 = cx + (R + 8 + L) * Math.sin(a), y2 = cy - (R + 8 + L) * Math.cos(a);
          if (on.has(e)) g += `<path d="M${cx} ${cy}L${x} ${y}" stroke="var(--blue)" stroke-width="2" stroke-dasharray="4 3"/>`;
          g += `<path d="M${cx + (R + 8) * Math.sin(a)} ${cy - (R + 8) * Math.cos(a)}L${x2} ${y2}" stroke="var(--ink2)" stroke-width="${Math.max(2, s * 0.6)}" stroke-linecap="round" opacity=".5"/><circle cx="${x}" cy="${y}" r="${s}" fill="${on.has(e) ? 'var(--blue)' : 'var(--bg3)'}"/>`;
        }
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = g + `<text x="10" y="${H - 10}" font-size="12" fill="var(--ink2)">위에서 본 그림 · 바깥 막대 = 최근에 맡은 토큰 수</text>`;
      };
      // ---- 그리기 반복 ----
      const frame = now => {
        raf = 0; if (!el.isConnected) return dispose();
        if (run && now - lastAuto > 260) { lastAuto = now; sendToken(); }
        let busy = run || !!drag;
        flights = flights.filter(f => { if (now - f.t0 >= 950) { f.pick.forEach(([e]) => { hot[e] = 1; }); return false; } return true; });
        if (flights.length) busy = true;
        const on = new Set(last && !flights.length ? last.pick.map(p => p[0]) : []);
        for (let e = 0; e < N; e++) {
          const t = height(e); if (reduce) hcur[e] = t; else { hcur[e] += (t - hcur[e]) * 0.14; if (Math.abs(t - hcur[e]) > 0.01) busy = true; }
          if (!on.has(e) && hot[e] > 0.01) { hot[e] *= reduce ? 0 : 0.9; busy = true; } else if (!on.has(e)) hot[e] = 0;
        }
        if (G) render3(now); else drawSVG();
        if (busy) raf = requestAnimationFrame(frame);
      };
      const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
      // ---- 조작 ----
      $('#go55').addEventListener('click', () => { touch(); sendToken(); });
      $('#run55').addEventListener('click', () => { touch(); run = !run; stats(); kick(); });
      $('#bal55').addEventListener('click', () => { touch(); bal = !bal; stats(); });
      $('#rs55').addEventListener('click', () => { run = false; setN(N); build3(); stats(); kick(); });
      el.querySelectorAll('#n55 button').forEach(b => b.addEventListener('click', () => { touch(); setN(+b.dataset.n); build3(); stats(); kick(); }));
      el.querySelectorAll('#k55 button').forEach(b => b.addEventListener('click', () => { touch(); K = +b.dataset.k; load = Array(N).fill(K / N); bias = Array(N).fill(0); last = null; stats(); kick(); }));
      $('#rl55').addEventListener('click', () => { yaw -= 0.4; kick(); });
      $('#rr55').addEventListener('click', () => { yaw += 0.4; kick(); });
      $('#tp55').addEventListener('click', () => { const top = pitch < 1.2; pitch = top ? 1.35 : 0.62; $('#tp55').setAttribute('aria-pressed', top); kick(); });
      box.addEventListener('pointerdown', e => { if (!G) return; drag = [e.clientX, e.clientY]; try { box.setPointerCapture(e.pointerId); } catch (x) { } touch(); kick(); });
      box.addEventListener('pointermove', e => { if (!drag) return; yaw -= (e.clientX - drag[0]) * 0.009; pitch = Math.max(0.15, Math.min(1.4, pitch + (e.clientY - drag[1]) * 0.006)); drag = [e.clientX, e.clientY]; kick(); });
      const up = () => { drag = null; }; box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
      setN(16);
      if (glOK()) { G = init3(); if (G) { gl.hidden = false; svg.style.display = 'none'; build3(); watch = setInterval(() => { if (!el.isConnected) dispose(); }, 1000); } }
      if (!G) { $('#rl55').hidden = $('#rr55').hidden = $('#tp55').hidden = true; }
      api.ro(box, () => { if (!raf) frame(performance.now()); });
      stats(); kick();
    }
  },
  concept2: [
    { h: '부하 균형: 한 전문가에게 몰리지 않게', html: `<p>실험에서 본 쏠림은 실제 학습에서도 생겨요. 처음에 조금 더 뽑힌 전문가가 조금 더 배우고, 그래서 점수가 더 높아져 또 뽑혀요. 이대로 두면 전문가 몇 개만 일하고 나머지는 거의 배우지 못한 채 메모리만 차지해요. 일이 한 전문가에게 몰리면 그 계산이 끝날 때까지 다른 계산이 기다려야 하니 속도도 느려져요.</p>
      <p>그래서 [[부하 균형]] 장치를 달아요. 방법은 크게 두 가지예요.</p>
      <ul><li><b>벌점 더하기</b>: 손실에 "전문가를 고르게 써라" 항을 더해요. 쏠리면 손실이 커져요.</li><li><b>점수 조정</b>: 최근에 바빴던 전문가의 라우터 점수를 조금 깎고, 한가했던 전문가는 조금 올려요. 실험의 균형 버튼이 이 방식이에요.</li></ul>` },
    { h: '전문가를 RAM에 두기', html: `<p>메모리는 전체를 따르니, MoE는 GPU 메모리를 많이 먹어요(<a href="#l-5-4">5-4</a>에서 계산해 봤죠). GPU가 작으면 전문가를 컴퓨터의 RAM에 두고, 그 층 차례가 왔을 때만 GPU로 옮기는 방법이 있어요. 이것을 <b>오프로드(offload)</b>라고 불러요.</p>
      <p>얼마나 옮겨야 할까요? 그건 한 번에 처리하는 토큰 수에 달려 있어요. 대답을 만들 때는 토큰이 하나씩 나오니, 층마다 고른 전문가 몇 개만 옮기면 돼요. 학습 때는 토큰 수천 개를 한꺼번에 다뤄요. 토큰마다 고르는 전문가가 달라서, 합치면 거의 <b>모든</b> 전문가가 불려 나와요. 아래 실험에서 직접 확인해 봐요.</p>` }
  ],
  lab2: {
    title: '몇 명이나 불려 나올까', sub: '전문가 256개 중 8개를 고르는 모델 · 라우터가 고르게 뽑는다고 단순화',
    lead: '한 층에 전문가가 256개 있고 토큰마다 8개를 골라요(Qwen4-35B-A3B와 같은 모양). 한 번에 처리하는 토큰 수를 바꿔 보세요. 파랗게 칠해진 칸이 이번에 한 번이라도 불려 나온 전문가예요. 진할수록 많은 토큰을 맡았어요.',
    observe: '토큰 1개일 때는 256개 중 <b>8개</b>(3%)만 불려 나와요. 그런데 토큰이 수백 개만 돼도 거의 <b>전부</b>가 불려 나오죠. 그래서 전문가를 RAM에 두는 방식은 대답 만들기에는 쓸 만하지만, 학습에서는 매 단계 거의 모든 전문가를 옮겨야 해서 느려요. 계산 방식도 중요해요. 전문가를 하나씩 돌면 작은 계산을 수백 번 시작하느라 시간이 새요. 같은 전문가로 가는 토큰끼리 모아 한꺼번에 계산하면 그 낭비가 줄어요.',
    mount(el, api) {
      const $ = q => el.querySelector(q);
      const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      const NE = 256, KE = 8, LAYERS = 40, GB_LAYER = 0.43, BW = 5.1;
      el.innerHTML = `<div class="labgrid"><div>
          <div class="fig" id="w55" style="height:clamp(260px,46vw,340px);background:var(--bg);border-radius:14px"><svg role="img" aria-label="전문가 256개 중 불려 나온 전문가를 칠한 격자"></svg></div>
          <div class="fig" id="tl55" style="height:118px;background:var(--bg);border-radius:14px;margin-top:12px"><svg role="img" aria-label="계산 방식에 따른 계산 시작 횟수 그림"></svg></div>
        </div>
        <div class="ctrls">
          <div class="ctl"><label for="T55">한 번에 처리하는 토큰 <output id="To55"></output></label><input type="range" id="T55" min="0" max="12" step="1" value="0"></div>
          <div class="row" id="Tp55"><button data-t="0">대답 만들기 (1개)</button><button data-t="11">학습 (2,048개)</button></div>
          <div><div class="bigl">이 층에서 불려 나온 전문가</div><div class="big" id="u55">-</div></div>
          <div class="small" id="mv55" style="background:var(--bg);border-radius:10px;padding:10px 12px;line-height:1.55"></div>
          <div><div class="bigl">계산 방식</div><div class="seg" role="group" aria-label="계산 방식" id="gm55"><button data-g="0">하나씩</button><button data-g="1">모아서 한꺼번에</button></div></div>
          <p class="small" id="gx55" style="margin:0"></p>
        </div></div>`;
      const wb = $('#w55'), ws = wb.querySelector('svg'), tb = $('#tl55'), ts = tb.querySelector('svg'), TS = $('#T55');
      let grp = 0, touched = false, cnt = [];
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const T = () => 2 ** +TS.value;
      const sim = () => { const r = rng(1000 + +TS.value), n = T(); cnt = Array(NE).fill(0); for (let t = 0; t < n; t++) { const s = new Set(); while (s.size < KE) s.add(Math.floor(r() * NE)); s.forEach(e => cnt[e]++); } };
      const drawGrid = () => {
        const W = wb.clientWidth, H = wb.clientHeight; if (!W) return;
        const side = Math.min(W - 24, H - 24), c = side / 16, x0 = (W - side) / 2, y0 = (H - side) / 2, mx = Math.max(1, ...cnt);
        let g = '';
        for (let e = 0; e < NE; e++) { const x = x0 + (e % 16) * c, y = y0 + Math.floor(e / 16) * c, v = cnt[e];
          g += `<rect x="${(x + 1).toFixed(1)}" y="${(y + 1).toFixed(1)}" width="${(c - 2).toFixed(1)}" height="${(c - 2).toFixed(1)}" rx="${Math.min(4, c / 5).toFixed(1)}" fill="${v ? `color-mix(in srgb,var(--blue) ${Math.round(35 + 65 * v / mx)}%,var(--bg))` : 'var(--bg3)'}"/>`; }
        ws.setAttribute('viewBox', `0 0 ${W} ${H}`); ws.innerHTML = g;
      };
      const drawTL = () => {
        const W = tb.clientWidth, H = tb.clientHeight; if (!W) return;
        const used = cnt.filter(v => v).map(v => v), n = T(), L = 12, R = 12, span = W - L - R;
        let g = `<text x="${L}" y="20" font-size="13" font-weight="600" fill="var(--ink)">${grp ? '모아서: 토큰을 전문가별로 정렬한 뒤 계산 한 번' : `하나씩: 전문가 ${used.length}개마다 계산을 따로 시작`}</text>`;
        if (grp) {
          const sortW = Math.max(6, span * 0.06);
          g += `<rect x="${L}" y="40" width="${sortW}" height="34" rx="5" fill="var(--ink2)" opacity=".55"/><rect x="${L + sortW + 4}" y="40" width="${Math.max(10, span * 0.55 * Math.min(1, 0.25 + Math.log2(n + 1) / 16))}" height="34" rx="5" fill="var(--blue)"/>`;
        } else {
          const gap = 0.08, unitW = span / (used.length * (1 + gap) + 1e-9), tot = used.reduce((a, b) => a + b, 0);
          let x = L; used.forEach(v => { const w = Math.max(1, unitW * (0.3 + 0.7 * v / (tot / used.length))); g += `<rect x="${x.toFixed(1)}" y="40" width="${Math.max(0.8, w - 1).toFixed(1)}" height="34" rx="${w > 6 ? 3 : 0}" fill="var(--blue)"/>`; x += w + unitW * gap; });
        }
        g += `<text x="${L}" y="${H - 14}" font-size="12" fill="var(--ink2)">그림은 단순화 · 칸 하나 = 계산 한 번 시작</text>`;
        ts.setAttribute('viewBox', `0 0 ${W} ${H}`); ts.innerHTML = g;
      };
      const render = () => {
        const n = T(), used = cnt.filter(v => v).length, gb = used * LAYERS * GB_LAYER / NE;
        $('#To55').textContent = n.toLocaleString('ko-KR') + '개';
        $('#u55').textContent = `${used} / ${NE}`;
        $('#mv55').innerHTML = `RAM에 둔 전문가를 GPU로 옮길 양(앞으로 한 번, ${LAYERS}층): <b style="color:var(--ink)">약 ${gb < 1 ? gb.toFixed(2) : gb.toFixed(1)} GB</b><br>초당 5.1 GB로 옮기면 약 <b style="color:var(--ink)">${(gb / BW).toFixed(gb / BW < 1 ? 2 : 1)}초</b> · 기대값 ${(NE * (1 - (1 - KE / NE) ** n)).toFixed(0)}개`;
        $('#gx55').innerHTML = grp ? '실제 측정(GPU 2장, 학습 한 단계): 하나씩 6.45초 → 모아서 <b style="color:var(--ink)">2.52초</b>, 2.6배 빨라졌어요.' : '전문가마다 작은 계산을 따로 시작해요. 시작할 때마다 드는 고정 비용이 쌓여요.';
        el.querySelectorAll('#gm55 button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.g === grp));
        el.querySelectorAll('#Tp55 button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === TS.value));
        drawGrid(); drawTL();
      };
      TS.addEventListener('input', () => { sim(); render(); touch(); });
      el.querySelectorAll('#Tp55 button').forEach(b => b.addEventListener('click', () => { TS.value = b.dataset.t; sim(); render(); touch(); }));
      el.querySelectorAll('#gm55 button').forEach(b => b.addEventListener('click', () => { grp = +b.dataset.g; render(); touch(); }));
      sim(); api.ro(wb, drawGrid); api.ro(tb, drawTL); render();
    }
  },
  field: {
    title: 'GPU 한 장으로 35B MoE 학습하기',
    html: `<p>우리 팀은 Qwen4-35B-A3B(층마다 전문가 256개 중 8개 + 공유 전문가)를 16GB GPU에서 LoRA로 학습시켜요. GPU 두 장이면 층을 반씩 나눠 올리면 되지만, 한 장으로도 해 봤어요. 4비트로 줄인 전문가(층마다 약 0.43GB)를 컴퓨터 RAM에 두고, 그 층 차례에만 GPU로 옮기는 방식이에요.</p>
      <p>GPU 메모리는 최대 <b>8.4GiB</b>로 넉넉했고, 손실 곡선도 두 장일 때와 거의 같았어요. 대신 63단계에 <b>612초</b>가 걸렸어요(두 장은 262초, <b>2.3배</b> 느림). 학습 한 단계(토큰 2,048개)마다 RAM에서 GPU로 <b>34.2GB</b>를 옮겼거든요. 학습 배치에서는 256개 전문가가 거의 다 불려 나와 옮길 양이 줄지 않아요. 위 실험의 "학습" 버튼이 바로 이 상황이에요.</p>
      <p>속도를 크게 바꾼 건 계산 방식이었어요. 전문가를 하나씩 돌면 한 단계 6.45초, 같은 전문가로 가는 토큰을 모아 한꺼번에 계산하면 2.52초. <b>2.6배</b> 차이였어요. 한 장 방식은 다른 GPU를 평가나 서비스용으로 비워 둬야 할 때 써요.</p>`,
    src: 'R-0131, C-0019, C-0021 (2026-12-10)'
  },
  quiz: [
    { q: '전문가 64개 중 4개를 고르는 MoE예요. 전문가를 128개로 늘리고 4개 고르기는 그대로 두면?', o: ['전체 파라미터와 활성 파라미터가 모두 2배가 된다', '전체 파라미터는 늘지만, 토큰 하나의 계산은 거의 그대로다', '메모리는 그대로고 계산만 늘어난다'], a: 1,
      ex: ['활성은 고르는 수(4개)로 정해져요. 전문가 수를 늘려도 토큰 하나가 계산하는 양은 같아요.', '맞아요. 메모리는 전체를, 계산은 활성을 따라요. 전문가를 늘리면 메모리가 무거워져요.', '반대예요. 늘어나는 건 메모리(전체)이고, 계산(활성)은 그대로예요.'] },
    { q: '부하 균형 없이 학습했더니 전문가 3개가 토큰 대부분을 받아요. 무엇이 문제일까요?', o: ['문제없다. 잘하는 전문가가 일하는 게 좋다', '바쁜 전문가가 병목이 되고, 나머지는 메모리만 차지하며 거의 배우지 못한다', '전체 파라미터가 저절로 줄어든다'], a: 1,
      ex: ['전문가를 많이 둔 이유가 사라져요. 사실상 작은 모델이 돼요.', '맞아요. 그래서 벌점이나 점수 조정으로 고르게 쓰도록 만들어요.', '파라미터 수는 그대로예요. 쓰이지 않을 뿐이라 메모리는 똑같이 차지해요.'] },
    { q: '전문가를 RAM에 두고 필요할 때 옮기는 방식이 학습에서 특히 느렸던 까닭은?', o: ['학습은 토큰 수천 개를 한꺼번에 다뤄서, 거의 모든 전문가가 불려 나오기 때문', 'RAM에 두면 계산 결과가 틀려지기 때문', '학습 중에는 라우터가 꺼지기 때문'], a: 0,
      ex: ['맞아요. 토큰 2,048개면 256개 전문가가 사실상 다 불려 나와요. 그래서 단계마다 34.2GB를 옮겼어요.', '결과는 같았어요. 손실 곡선이 두 장일 때와 거의 일치했어요. 달라진 건 시간이에요.', '라우터는 학습 때도 토큰마다 전문가를 골라요.'] }
  ],
  summary: ['[[라우터]]가 토큰마다 전문가 몇 개만 골라 계산하고, 그 결과를 [[소프트맥스]] 비율대로 섞어요.', '메모리는 전체 파라미터를, 계산은 [[활성 파라미터]]를 따라요. MoE는 계산은 가볍고 메모리는 무거운 구조예요.', '[[부하 균형]]으로 쏠림을 막아요. GPU가 작으면 전문가를 RAM에 둘 수 있지만, 학습처럼 토큰이 많으면 거의 다 옮겨야 해서 느려요.'],
  more: `<p style="margin-top:10px">토큰 벡터 x, 라우터 행렬 W<sub>r</sub>, 전문가 E<sub>1</sub>…E<sub>N</sub>, 고르는 수 k일 때</p>
    <p style="text-align:center;font-size:17px"><code>s = W<sub>r</sub> x</code>, &nbsp; <code>T = top-k(s)</code>, &nbsp; <code>g<sub>i</sub> = softmax(s<sub>T</sub>)<sub>i</sub></code>, &nbsp; <code>y = Σ<sub>i∈T</sub> g<sub>i</sub> · E<sub>i</sub>(x)</code></p>
    <p>공통 파라미터 S, 전문가 하나 P<sub>e</sub>일 때 전체 = S + N·P<sub>e</sub>, 활성 = S + k·P<sub>e</sub>. 토큰 T개가 각자 고르게 k개를 뽑는다면, 한 번 이상 불려 나오는 전문가 수의 기대값은 <code>N · (1 − (1 − k/N)<sup>T</sup>)</code>예요. N = 256, k = 8이면 T = 1에서 8개, T = 128에서 약 251개예요.</p>
    <pre><code>import numpy as np
rng = np.random.default_rng(0)
N, k, d, T = 16, 2, 8, 32
Wr = rng.normal(size=(N, d))                  # 라우터
X  = rng.normal(size=(T, d))                  # 토큰 32개
s  = X @ Wr.T                                 # 토큰 × 전문가 점수
top = np.argsort(-s, axis=1)[:, :k]           # 토큰마다 상위 k개
g = np.take_along_axis(s, top, 1)
g = np.exp(g - g.max(1, keepdims=True)); g /= g.sum(1, keepdims=True)

# 모아서 계산: 같은 전문가로 가는 토큰을 한 묶음으로
for e in range(N):
    rows, slot = np.nonzero(top == e)
    if len(rows): print(f"E{e+1}: 토큰 {len(rows)}개를 한 번에 계산")
print("불려 나온 전문가", len(np.unique(top)), "/", N)</code></pre>`
};
