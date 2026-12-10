/* special scenes (f) */
window.HGN_SPECIAL = window.HGN_SPECIAL || {};
/* Months: 2016-05 TPU systolic array · 2016-06 SQuAD answer span · 2016-09 WaveNet sample by sample · 2016-11 GNMT zero-shot bridge ·
   2017-07 PPO clipping · 2018-05 AI and compute doubling · 2019-01 AlphaStar camera vs full map · 2019-12 deep double descent (live fit) ·
   2021-03 The Pile mixture · 2022-12 Constitutional AI critique-revise loop · 2025-04 Llama 4 arena votes · 2026-10 agent action audit.
   Facts come from the month object (x) or from the primary sources named in each scene's caption and header comment.
   Hand-made parts are tagged "단순화한 예시". Korean UI, 390px, keyboard reachable, prefers-reduced-motion, loops stop with the element. */
(function () {
  const SP = window.HGN_SPECIAL;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const has3D = () => !!(window.THREE && window.HG3D && HG3D.ok && HG3D.ok());
  const EX = '<span class="hgf-ex">단순화한 예시</span>';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ko = (v, d = 1) => (+v).toLocaleString('ko-KR', { maximumFractionDigits: d });
  const CSS = `
.hgf{display:grid;gap:14px}
.hgf h3{font-size:18px;margin:6px 0 0}
.hgf h4{font-size:16px;margin:0 0 8px;line-height:1.35}
.hgf-p{background:var(--bg);border-radius:14px;padding:14px 16px;min-width:0}
.hgf-p p{margin:0;font-size:15px}
.hgf-p p+p{margin-top:8px}
.hgf-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.hgf .seg{flex-wrap:wrap;max-width:100%}
.hgf-two{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:14px;align-items:start}
.hgf-col{display:grid;gap:12px;align-content:start;min-width:0}
.hgf-src{font-size:13px;color:var(--ink2);overflow-wrap:anywhere;margin:0}
.hgf-ex{display:inline-block;font-size:12px;font-weight:600;padding:1px 8px;border-radius:999px;background:var(--bg3);color:var(--ink2);margin-left:6px;vertical-align:2px;white-space:nowrap}
.hgf [hidden]{display:none!important}
.hgf-sl{display:grid;gap:2px}
.hgf-sl label{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:15px;font-weight:600}
.hgf-sl label span{font-weight:400;color:var(--ink2);font-variant-numeric:tabular-nums}
.hgf input[type=range]{width:100%;accent-color:var(--blue);min-height:32px;margin:0}
.hgf-big{font-size:32px;font-weight:700;letter-spacing:-.03em;line-height:1.15;font-variant-numeric:tabular-nums}
.hgf-big small{font-size:15px;font-weight:600;color:var(--ink2);margin-left:4px}
.hgf-svg{display:block;width:100%;height:auto}
.hgf-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,130px),1fr));gap:8px}
.hgf-stats div{background:var(--bg);border-radius:12px;padding:10px 12px}
.hgf-stats b{display:block;font-size:21px;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1.25}
.hgf-stats span{font-size:13px;color:var(--ink2)}
.hgf-chips{display:flex;flex-wrap:wrap;gap:6px}
.hgf .hgf-chips button{min-height:40px;padding:0 12px;font-size:14px;font-weight:500;background:var(--bg)}
.hgf-bars{display:grid;gap:8px}
.hgf-bar{display:grid;grid-template-columns:9em minmax(0,1fr) 4.4em;gap:10px;align-items:center;font-size:14px}
.hgf-bar>span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hgf-bar .t{position:relative;height:16px;border-radius:8px;background:var(--bg3)}
.hgf-bar .t i{display:block;height:100%;border-radius:8px;background:var(--ink2);transition:width .5s cubic-bezier(.2,.8,.2,1)}
.hgf-bar.hi .t i{background:var(--blue)}
.hgf-bar.y .t i{background:var(--yel)}
.hgf-bar b{text-align:right;font-variant-numeric:tabular-nums}
.hgf-meter{height:10px;border-radius:5px;background:var(--bg3);overflow:hidden}
.hgf-meter i{display:block;height:100%;background:var(--blue);border-radius:5px;transition:width .3s}
.hgf-stage{position:relative;border-radius:16px;overflow:hidden;background:var(--bg);height:clamp(230px,36vw,320px);touch-action:pan-y}
.hgf-stage>svg,.hgf-stage>canvas{position:absolute;inset:0;width:100%;height:100%}
.hgf-stage .cap{position:absolute;left:12px;bottom:10px;z-index:1;font-size:13px;color:var(--ink2);pointer-events:none}
.hgf-cv{display:block;width:100%;border-radius:12px;background:var(--bg3)}
.hgf-card{background:var(--bg);border-radius:16px;padding:14px 16px;display:grid;gap:6px;animation:hgfPop .35s both}
.hgf-card b{font-size:17px;line-height:1.4}
.hgf-res{font-size:15px}
.hgf-res b.ok{color:color-mix(in srgb,var(--ok) 80%,var(--ink))}.hgf-res b.no{color:color-mix(in srgb,var(--cor) 78%,var(--ink))}
.hgf-tok{display:flex;flex-wrap:wrap;gap:4px 3px;line-height:1.5}
.hgf .hgf-tok button{min-height:36px;height:auto;padding:2px 6px;border-radius:8px;background:transparent;font-size:16px;font-weight:400;border:0}
.hgf .hgf-tok button:hover{background:var(--bg3)}
.hgf .hgf-tok button.sel{background:color-mix(in srgb,var(--blue) 22%,var(--bg))}
.hgf .hgf-tok button.st{background:var(--blueb);color:#fff}
.hgf .hgf-tok button.gold{box-shadow:inset 0 -3px 0 var(--yel)}
.hgf-chipline{display:flex;flex-wrap:wrap;gap:5px;align-items:center;min-height:2.4em}
.hgf-chipline span{padding:3px 9px;border-radius:8px;background:var(--bg3);font-size:15px}
.hgf-chipline span.k{font:600 13px var(--mono);background:var(--ink);color:var(--bg)}
.hgf-chipline span.o{background:color-mix(in srgb,var(--blue) 18%,var(--bg))}
.hgf-log{display:grid;gap:6px}
.hgf .hgf-log button{display:grid;grid-template-columns:3.2em minmax(0,1fr) auto;gap:8px;align-items:center;text-align:left;justify-content:stretch;height:auto;min-height:48px;padding:8px 12px;border-radius:12px;background:var(--bg);font-size:14px;font-weight:400;line-height:1.4}
.hgf .hgf-log button span:first-child{font:600 12px var(--mono);color:var(--ink2)}
.hgf .hgf-log button em{font-style:normal;font-size:12px;font-weight:600;padding:2px 8px;border-radius:999px;background:var(--bg3);white-space:nowrap}
.hgf .hgf-log button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.hgf .hgf-log button[aria-pressed=true] span:first-child{color:inherit;opacity:.7}
.hgf .hgf-log button[aria-pressed=true] em{background:color-mix(in srgb,var(--bg) 20%,var(--ink));color:var(--bg)}
.hgf .hgf-log button.blk em{background:var(--blueb);color:#fff}
.hgf .hgf-log button.miss em{background:var(--yel);color:#14171f}
.hgf-ans{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.hgf .hgf-ans button{display:block;text-align:left;height:auto;min-height:120px;padding:12px 14px;border-radius:14px;background:var(--bg);font-size:14.5px;font-weight:400;line-height:1.55;white-space:normal}
.hgf .hgf-ans button b{display:block;font-size:13px;color:var(--ink2);margin-bottom:4px}
.hgf .hgf-ans button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.hgf .hgf-ans button[aria-pressed=true] b{color:inherit;opacity:.75}
.hgf-steps{display:grid;gap:8px}
.hgf-steps>div{background:var(--bg);border-radius:12px;padding:10px 14px;font-size:15px;line-height:1.55;animation:hgfPop .35s both}
.hgf-steps>div small{display:block;font-size:12px;font-weight:700;color:var(--ink2);letter-spacing:.02em;margin-bottom:2px}
.hgf-steps>div.cr{background:var(--bg3)}
.hgf-steps>div.rv{background:color-mix(in srgb,var(--blue) 12%,var(--bg))}
.hgf-leg{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:var(--ink2)}
.hgf-leg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:-1px}
@keyframes hgfPop{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@media(max-width:760px){.hgf-two{grid-template-columns:minmax(0,1fr)}.hgf-big{font-size:27px}}
@media(max-width:520px){.hgf .seg{border-radius:18px}.hgf .seg button{padding:0 10px;font-size:14px}.hgf-bar{grid-template-columns:6.6em minmax(0,1fr) 3.8em;font-size:13px}.hgf-ans{grid-template-columns:minmax(0,1fr)}.hgf .hgf-ans button{min-height:0}}
@media(prefers-reduced-motion:reduce){.hgf *{animation:none!important;transition:none!important}}`;
  const style = () => { if (document.getElementById('hgf-css')) return; const s = document.createElement('style'); s.id = 'hgf-css'; s.textContent = CSS; document.head.appendChild(s); };
  /* rAF loop tied to the element's life; fn(dt) returning false stops it */
  function ticker(el, api, fn) {
    let raf = 0, last = 0, on = false;
    const f = t => { if (!on) return; if (!el.isConnected) { on = false; return; } const dt = last ? Math.min(0.1, (t - last) / 1000) : 0; last = t; if (fn(dt) === false) { on = false; return; } raf = requestAnimationFrame(f); };
    const o = { start() { if (on) return; on = true; last = 0; raf = requestAnimationFrame(f); }, stop() { on = false; cancelAnimationFrame(raf); }, get on() { return on; } };
    api.cleanup(() => o.stop()); return o;
  }
  const pressAll = (root, sel, test) => root.querySelectorAll(sel).forEach(b => b.setAttribute('aria-pressed', String(!!test(b))));
  const bars = (rows, max, fmtv) => rows.map(r => `<div class="hgf-bar${r.hi ? ' hi' : ''}${r.y ? ' y' : ''}"><span title="${r.n}">${r.n}</span><span class="t"><i style="width:${clamp(r.v / max * 100, 0, 100).toFixed(1)}%"></i></span><b>${fmtv ? fmtv(r.v) : ko(r.v)}</b></div>`).join('');
  /* resolve a CSS colour (vars, light-dark) to "rgb()" usable on canvas */
  const cssCol = (el, v) => { const s = document.createElement('span'); s.style.cssText = 'display:none;color:' + v; el.appendChild(s); const c = getComputedStyle(s).color; s.remove(); return c; };
  const rgbOf = (el, v) => { const c = cssCol(el, v), m = c.match(/[\d.]+/g) || [0, 0, 0], k = /color\(srgb/.test(c) ? 255 : 1; return m.slice(0, 3).map(n => +n * k); };
  const visible = (box, api) => { const o = { v: true }; if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => { o.v = es[0].isIntersecting; }); io.observe(box); api.cleanup(() => io.disconnect()); } return o; };
  const rng = seed => { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
  const gauss = r => Math.sqrt(-2 * Math.log(r() + 1e-12)) * Math.cos(2 * Math.PI * r());
  /* canvas sized to its CSS box (DPR aware); returns ctx + css size */
  const fitCanvas = cv => { const w = cv.clientWidth || 300, h = cv.clientHeight || 150, d = Math.min(2, devicePixelRatio || 1); if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return { g, w, h }; };

  /* ======================================================================
     2016-05 · TPU. Google Cloud blog 2016-05-18 (month data): ~10× perf/watt, 1+ year in datacenters. Jouppi et al., "In-Datacenter
     Performance Analysis of a Tensor Processing Unit" (arXiv 1704.04760, 2017): "65,536 8-bit MAC matrix multiply unit", peak 92 TOPS,
     15–30× faster than contemporary GPU/CPU, TOPS/Watt 30–80× higher. The 3×3 weight-stationary demo really computes A·W beat by beat;
     the matrices and the 16×16 wave view are 단순화한 예시 (the real array is 256×256).
     ====================================================================== */
  const TA = [[1, 2, 0], [0, 1, 3], [2, 0, 1]], TW = [[1, 0, 2], [3, 1, 0], [0, 2, 1]];
  const TC = TA.map(r => [0, 1, 2].map(j => r.reduce((s, a, k) => s + a * TW[k][j], 0)));
  function waveGL(box) {
    const T = THREE, dark = (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
    const r = new T.WebGLRenderer({ antialias: true, alpha: true }); r.setPixelRatio(Math.min(2, devicePixelRatio || 1)); box.appendChild(r.domElement);
    const sc = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, 0.1, 200);
    sc.add(new T.HemisphereLight(0xffffff, 0x50586a, 0.95)); const sun = new T.DirectionalLight(0xffffff, 0.6); sun.position.set(5, 12, 7); sc.add(sun);
    const N = 16, geo = new T.BoxGeometry(0.82, 1, 0.82), mat = new T.MeshStandardMaterial({ roughness: 0.55 }), mesh = new T.InstancedMesh(geo, mat, N * N); sc.add(mesh);
    const base = new T.Color(dark ? 0x1c2440 : 0xe9edf7), hot = new T.Color(dark ? 0x7d92ff : 0x1f3bd6), yel = new T.Color(0xffc933), c = new T.Color(), m4 = new T.Matrix4();
    let W = 1, H = 1, dead = false, yaw = 0.7;
    const set = t => { for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const d = (i + j) - ((t % (2 * N + 6)) - 3), a = Math.exp(-d * d / 3), k = i * N + j, h = 0.18 + a * 1.1;
      m4.makeScale(1, h, 1); m4.setPosition(j - N / 2 + 0.5, h / 2, i - N / 2 + 0.5); mesh.setMatrixAt(k, m4); c.copy(base).lerp(hot, a); if (a > 0.92) c.lerp(yel, 0.35); mesh.setColorAt(k, c); }
      mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true; };
    const draw = () => { if (dead) return; const d = 25 / Math.min(1, Math.max(0.6, W / H)); cam.position.set(Math.sin(yaw) * d, d * 0.72, Math.cos(yaw) * d); cam.lookAt(0, 0, 0); r.render(sc, cam); };
    const size = () => { W = box.clientWidth; H = box.clientHeight; if (!W || !H || dead) return; r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); draw(); };
    const ro = new ResizeObserver(size); ro.observe(box); set(0); size();
    return { cv: r.domElement, frame(t) { set(t); draw(); }, turn(d) { yaw += d; draw(); }, kill() { if (dead) return; dead = true; ro.disconnect(); geo.dispose(); mat.dispose(); r.dispose(); r.domElement.remove(); } };
  }
  function waveCV(box) {
    const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); box.appendChild(cv); const N = 16;
    const b = rgbOf(box, 'var(--bg3)'), h = rgbOf(box, 'var(--blue)');
    return { cv, frame(t) { const { g, w, h: H } = fitCanvas(cv); g.clearRect(0, 0, w, H); const s = Math.min(w / (N * 1.1), H / (N * 0.62)), ox = w / 2, oy = H * 0.16;
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const d = (i + j) - ((t % (2 * N + 6)) - 3), a = Math.exp(-d * d / 3), x = ox + (j - i) * s * 0.5, y = oy + (j + i) * s * 0.27 - a * s * 0.8;
        g.fillStyle = `rgb(${b.map((v, k) => Math.round(v + (h[k] - v) * a)).join(',')})`; g.beginPath(); g.moveTo(x, y); g.lineTo(x + s * 0.45, y + s * 0.24); g.lineTo(x, y + s * 0.48); g.lineTo(x - s * 0.45, y + s * 0.24); g.closePath(); g.fill(); } },
      turn() { }, kill() { cv.remove(); } };
  }
  SP['2016-05'] = function (el, x, api) {
    style();
    let beat = -1, play = false, acc = 0, wt = 0, view = null, drag = null;
    const SZ = [3, 8, 16, 32, 64, 128, 256];
    el.innerHTML = `<div class="hgf">
      <div class="hgf-two"><div class="hgf-stage" data-st role="img" aria-label="곱셈 칸들이 격자로 놓이고, 계산이 대각선 물결처럼 지나가는 그림"><span class="cap">끌어서 돌리기 · 물결 = 한 박자씩 옆 칸으로 넘어가는 숫자들</span></div>
        <div class="hgf-col"><div class="hgf-p"><h4>심장이 뛰듯, 숫자가 칸에서 칸으로</h4><p>TPU의 핵심은 곱셈·덧셈 칸을 바둑판처럼 깔아 둔 <b>시스톨릭 배열</b>이에요. 숫자를 메모리에서 매번 꺼내지 않고, 옆 칸에 바로 넘겨 주며 재사용해요.</p></div>
          <div class="hgf-sl"><label for="hgf-tsz">배열 한 변의 칸 수 <span data-szv></span></label><input id="hgf-tsz" type="range" min="0" max="6" step="1" value="6" data-sz></div>
          <div class="hgf-big" data-mac></div><p class="small" style="margin:0" data-macm></p></div></div>
      <h3>직접 박자를 넘겨 보기: 3×3 배열이 행렬 곱을 하는 법 ${EX}</h3>
      <div class="hgf-two"><div class="hgf-p"><svg class="hgf-svg" viewBox="0 0 320 300" data-sys role="img" aria-label="3×3 시스톨릭 배열"></svg></div>
        <div class="hgf-col"><div class="hgf-ctl"><button class="btn pri" data-step>한 박자 ▶</button><button data-play>▶ 자동</button><button data-rs>처음으로</button></div>
          <div class="hgf-p" aria-live="polite"><p data-msg></p></div><div class="hgf-stats" data-tst></div></div></div>
      <div class="hgf-stats"><div><b>약 10배</b><span>와트당 성능 (2016 발표, ‘한 자릿수 더 좋다’)</span></div><div><b>65,536개</b><span>TPU v1의 8비트 곱셈·덧셈 칸 (256×256)</span></div><div><b>92 TOPS</b><span>최대 처리량 (초당 92조 번 연산)</span></div><div><b>15–30배</b><span>당시 GPU·CPU보다 빠른 추론 (2017 논문)</span></div></div>
      <p class="hgf-src">3×3 배열은 실제로 A×W를 박자마다 계산해요. 숫자와 16×16 물결 그림은 단순화한 예시예요(실제 칩은 256×256). 칸 수·최대 처리량·속도·와트당 성능(30–80배): Jouppi 외, “In-Datacenter Performance Analysis of a Tensor Processing Unit”(arXiv 1704.04760, 2017). ‘약 10배’와 1년 넘는 비공개 사용: 구글 클라우드 블로그(2016-05-18).</p></div>`;
    const $ = s => el.querySelector(s);
    const size = () => { const n = SZ[+$('[data-sz]').value]; $('[data-szv]').textContent = `${n} × ${n}`; $('[data-sz]').setAttribute('aria-valuetext', `${n}×${n}칸`);
      $('[data-mac]').innerHTML = `${ko(n * n)}<small>번 곱셈이 한 박자에 동시에</small>`;
      $('[data-macm]').textContent = n === 256 ? 'TPU v1이 바로 이 크기예요. 8비트 곱셈·덧셈 칸 65,536개가 박자마다 한꺼번에 움직여요.' : n === 3 ? '아래 체험과 같은 크기예요. 9칸이 박자마다 동시에 곱하고 더해요.' : `칸이 한 변 ${n}개면 칸 수는 ${ko(n * n)}개. 한 변을 2배로 늘리면 동시에 하는 곱셈은 4배가 돼요.`; };
    /* systolic 3×3: cell (k,j) holds W[k][j]; A[i][k] arrives at beat i+k+j; partial sum flows down */
    const sys = () => {
      const t = beat, cs = 62, ox = 96, oy = 34; let o = '', active = 0;
      o += `<text x="${ox + cs * 1.5}" y="20" text-anchor="middle" font-size="11" fill="var(--ink2)">각 칸은 가중치 w를 붙잡고 있어요 · 부분합 Σ는 아래로</text>`;
      for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) {
        const i = t - k - j, on = t >= 0 && i >= 0 && i < 3, xx = ox + j * cs, yy = oy + k * cs; if (on) active++;
        const ps = on ? [0, 1, 2].slice(0, k + 1).reduce((s, q) => s + TA[i][q] * TW[q][j], 0) : null;
        o += `<rect x="${xx + 3}" y="${yy + 3}" width="${cs - 6}" height="${cs - 6}" rx="10" fill="${on ? 'var(--blueb)' : 'var(--bg3)'}"/>`;
        o += `<text x="${xx + 10}" y="${yy + 18}" font-size="10.5" fill="${on ? '#fff' : 'var(--ink2)'}" opacity=".85">w=${TW[k][j]}</text>`;
        if (on) o += `<text x="${xx + cs / 2}" y="${yy + 36}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">a=${TA[i][k]}</text><text x="${xx + cs / 2}" y="${yy + 52}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--yel)">Σ=${ps}</text>`;
      }
      /* input queues (skewed) on the left */
      for (let k = 0; k < 3; k++) { const q = []; for (let i = 0; i < 3; i++) { const at = i + k; if (at > t) q.push(TA[i][k]); } o += `<text x="${ox - 8}" y="${oy + k * cs + cs / 2 + 4}" text-anchor="end" font-size="12.5" font-family="var(--mono)" fill="var(--ink2)">${q.reverse().join(' ')}${' ·'.repeat(Math.max(0, k - t - 1))} →</text>`; }
      /* outputs below */
      const done = TC.map((r, i) => r.map((v, j) => t >= i + 2 + j ? v : null));
      o += `<text x="${ox + cs * 1.5}" y="${oy + 3 * cs + 18}" text-anchor="middle" font-size="11" fill="var(--ink2)">결과 C = A × W (아래로 나온 값)</text>`;
      done.forEach((r, i) => r.forEach((v, j) => { o += `<rect x="${ox + j * cs + 12}" y="${oy + 3 * cs + 26 + i * 18}" width="${cs - 24}" height="15" rx="4" fill="${v == null ? 'var(--bg3)' : 'color-mix(in srgb,var(--blue) 24%,var(--bg))'}"/>${v == null ? '' : `<text x="${ox + j * cs + cs / 2}" y="${oy + 3 * cs + 37 + i * 18}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">${v}</text>`}`; }));
      o += `<text x="6" y="${oy + 3 * cs + 40}" font-size="10.5" fill="var(--ink2)">A의 행이</text><text x="6" y="${oy + 3 * cs + 54}" font-size="10.5" fill="var(--ink2)">비스듬히</text><text x="6" y="${oy + 3 * cs + 68}" font-size="10.5" fill="var(--ink2)">들어와요</text>`;
      $('[data-sys]').innerHTML = o;
      const nOut = done.flat().filter(v => v != null).length, total = 7;
      $('[data-msg]').innerHTML = t < 0 ? '아직 시작 전이에요. <b>한 박자</b>를 눌러 A의 숫자를 배열 안으로 밀어 넣어 보세요. 첫 줄은 바로, 아랫줄은 한 박자씩 늦게 들어와요.' :
        t < total - 1 ? `박자 ${t + 1}: 칸 <b>${active}개</b>가 동시에 곱하고 더했어요. 각 칸은 받은 a를 자기 w와 곱해 위에서 내려온 Σ에 더한 뒤, a는 오른쪽으로, Σ는 아래로 넘겨요.` :
          `박자 ${t + 1}에서 끝! 곱셈 27번을 <b>7박자</b>에 끝냈어요. 메모리에서 숫자를 다시 읽지 않고 칸끼리 건네주기만 했어요.`;
      $('[data-tst]').innerHTML = `<div><b>${Math.max(0, t + 1)} / ${total}</b><span>지난 박자</span></div><div><b>${nOut} / 9</b><span>완성된 결과 칸</span></div><div><b>27번</b><span>필요한 곱셈 (칸 하나씩이면 27박자)</span></div>`;
      $('[data-step]').disabled = t >= total - 1; $('[data-play]').textContent = play ? '❚❚ 멈춤' : '▶ 자동';
    };
    const tk = ticker(el, api, dt => {
      if (play) { acc += dt; if (acc > 0.85) { acc = 0; beat++; sys(); if (beat >= 6) { play = false; sys(); } } }
      if (view && vis.v && !still()) { wt += dt * 4; view.frame(wt); if (!drag) view.turn(dt * 0.12); }
      if (still() && !play) return false;
    });
    let vis = { v: true };
    $('[data-step]').addEventListener('click', () => { play = false; if (beat < 6) beat++; sys(); });
    $('[data-play]').addEventListener('click', () => { if (play) { play = false; sys(); return; } if (beat >= 6) beat = -1; if (still()) { beat = 6; sys(); return; } play = true; acc = 0.85; sys(); tk.start(); });
    $('[data-rs]').addEventListener('click', () => { play = false; beat = -1; sys(); });
    $('[data-sz]').addEventListener('input', size);
    const box = $('[data-st]');
    try { view = has3D() ? waveGL(box) : null; } catch (e) { view = null; }
    if (!view) view = waveCV(box);
    api.cleanup(() => view && view.kill()); vis = visible(box, api);
    view.frame(10);
    const cv = view.cv; cv.addEventListener('pointerdown', e => { drag = e.clientX; try { cv.setPointerCapture(e.pointerId); } catch (_) { } }); cv.addEventListener('pointermove', e => { if (drag == null) return; view.turn((e.clientX - drag) * 0.01); drag = e.clientX; if (still()) view.frame(10); }); cv.addEventListener('pointerup', () => { drag = null; });
    size(); sys(); if (!still()) tk.start();
  };
  SP['2016-05'].title = '박자에 맞춰 숫자를 건네는 칩, 시스톨릭 배열';
  SP['2016-05'].note = '구글 발표·TPU 논문 수치 · 3×3 행렬은 단순화한 예시';

  /* ======================================================================
     2016-06 · SQuAD (Rajpurkar et al., arXiv 1606.05250): answers are spans of the passage; metrics EM and token F1;
     logistic regression F1 51.0, sliding-window baseline 20%, human 86.8 (month data). The Korean passage is written from the month
     facts and the questions are 단순화한 예시 (real SQuAD is English Wikipedia; tokens here are 어절).
     ====================================================================== */
  const SQ_TXT = 'SQuAD는 2016년 6월 스탠퍼드 연구진이 공개한 기계 독해 시험이다. 크라우드 작업자들이 위키백과 글을 읽고 질문을 만들었고, 질문 수는 10만 개가 넘는다. 답은 모두 글 속의 한 구간이라서, 모델은 답이 시작하는 곳과 끝나는 곳만 고르면 된다. 논문의 로지스틱 회귀 모델은 F1 51.0%를 얻었고, 사람은 86.8%였다.';
  const SQ_Q = [{ q: 'SQuAD를 공개한 사람들은 누구인가요?', a: '스탠퍼드 연구진이' }, { q: '질문은 누가 만들었나요?', a: '크라우드 작업자들이' }, { q: '모델은 무엇만 고르면 되나요?', a: '답이 시작하는 곳과 끝나는 곳만' }, { q: '사람의 F1 점수는 얼마였나요?', a: '86.8%였다.' }];
  const sqNorm = w => w.replace(/[.,]/g, '').replace(/(이|가|은|는|을|를|였다|이다|만)$/, '');
  const sqF1 = (p, g) => { const P = p.map(sqNorm), G = g.map(sqNorm); const pool = G.slice(); let same = 0; P.forEach(w => { const i = pool.indexOf(w); if (i >= 0) { same++; pool.splice(i, 1); } }); if (!same) return 0; const pr = same / P.length, rc = same / G.length; return 2 * pr * rc / (pr + rc); };
  SP['2016-06'] = function (el, x, api) {
    style(); const esc = api.esc;
    const W = SQ_TXT.split(' ');
    let qi = 0, a = -1, b = -1, shown = false, scores = [];
    el.innerHTML = `<div class="hgf">
      <div class="hgf-ctl"><div class="seg" role="group" aria-label="질문 고르기">${SQ_Q.map((q, i) => `<button data-q="${i}" aria-pressed="${i === 0}">질문 ${i + 1}</button>`).join('')}</div></div>
      <div class="hgf-p"><h4 data-qq></h4><p class="small" style="margin-bottom:8px">답이 <b>시작하는 낱말</b>을 누르고, <b>끝나는 낱말</b>을 한 번 더 누르세요. 모델도 똑같이 시작·끝 두 위치를 골라요. ${EX}</p>
        <div class="hgf-tok" data-tok role="group" aria-label="지문 낱말들"></div></div>
      <div class="hgf-two"><div class="hgf-p" aria-live="polite" data-res><p>아직 고른 구간이 없어요.</p></div>
        <div class="hgf-col"><div class="hgf-bars" data-bars></div><div class="hgf-ctl"><button data-gold>정답 구간 보기</button><button data-clr>다시 고르기</button></div></div></div>
      <div class="hgf-stats"><div><b>10만 개+</b><span>위키백과 글에 대한 질문</span></div><div><b>51.0%</b><span>논문 기준 모델 F1</span></div><div><b>86.8%</b><span>사람 F1</span></div></div>
      <p class="hgf-src">지문은 이 달의 사실로 쓴 한국어 글이고 질문은 단순화한 예시예요. 실제 SQuAD는 영어 낱말 단위로 채점하고, 여기서는 어절에서 조사 몇 개만 떼고 비교해요. 점수 방식(정확 일치 EM·겹치는 낱말 F1)과 51.0%·20%·86.8%: Rajpurkar 외, “SQuAD: 100,000+ Questions for Machine Comprehension of Text”(arXiv 1606.05250, 2016-06-16).</p></div>`;
    const $ = s => el.querySelector(s);
    const tok = $('[data-tok]');
    tok.innerHTML = W.map((w, i) => `<button data-w="${i}" aria-pressed="false">${esc(w)}</button>`).join('');
    const goldIdx = () => { const g = SQ_Q[qi].a.split(' '); for (let i = 0; i + g.length <= W.length; i++) if (g.every((w, k) => W[i + k] === w)) return [i, i + g.length - 1]; return [-1, -1]; };
    const paint = () => {
      const [g0, g1] = goldIdx(), lo = Math.min(a, b < 0 ? a : b), hi = Math.max(a, b);
      tok.querySelectorAll('button').forEach((bt, i) => { const sel = a >= 0 && (b < 0 ? i === a : i >= lo && i <= hi); bt.className = (sel ? (b < 0 ? 'st' : 'sel') : '') + (shown && i >= g0 && i <= g1 ? ' gold' : ''); bt.setAttribute('aria-pressed', String(sel)); });
      $('[data-qq]').textContent = `Q${qi + 1}. ${SQ_Q[qi].q}`;
      const my = scores.length ? scores.reduce((s, v) => s + v, 0) / scores.length * 100 : null;
      $('[data-bars]').innerHTML = bars([{ n: '단순 기준선', v: 20 }, { n: '로지스틱 회귀', v: 51 }, { n: '사람', v: 86.8, y: 1 }, ...(my == null ? [] : [{ n: `나 (${scores.length}문제)`, v: my, hi: 1 }])], 100, v => ko(v) + '%');
    };
    const grade = () => {
      const lo = Math.min(a, b), hi = Math.max(a, b), pred = W.slice(lo, hi + 1), gold = SQ_Q[qi].a.split(' '), f1 = sqF1(pred, gold), em = pred.map(sqNorm).join(' ') === gold.map(sqNorm).join(' ');
      scores[qi] = f1; scores = scores.filter(v => v != null);
      $('[data-res]').innerHTML = `<p class="hgf-res">내가 고른 구간: <b>${esc(pred.join(' '))}</b></p><p class="hgf-res">정확히 일치(EM): <b class="${em ? 'ok' : 'no'}">${em ? '예' : '아니요'}</b> · 낱말 겹침 F1: <b class="${f1 > 0.6 ? 'ok' : 'no'}">${Math.round(f1 * 100)}%</b></p><p class="small">${f1 === 1 ? '완벽해요. 사람끼리도 구간 끝을 조금씩 다르게 잡아서, 사람 점수가 100%가 아니에요.' : f1 > 0 ? '일부만 겹쳤어요. F1은 겹친 낱말이 많을수록 높아져, 구간을 조금 길거나 짧게 잡아도 부분 점수를 받아요.' : '겹치는 낱말이 없어요. ‘정답 구간 보기’로 확인해 보세요.'}</p>`;
    };
    tok.addEventListener('click', e => { const bt = e.target.closest('[data-w]'); if (!bt) return; const i = +bt.dataset.w; if (a < 0 || b >= 0) { a = i; b = -1; $('[data-res]').innerHTML = '<p>좋아요. 이제 답이 <b>끝나는</b> 낱말을 누르세요.</p>'; } else { b = i; grade(); } paint(); });
    el.querySelectorAll('[data-q]').forEach(bt => bt.addEventListener('click', () => { qi = +bt.dataset.q; a = b = -1; shown = false; pressAll(el, '[data-q]', o => o === bt); $('[data-res]').innerHTML = '<p>아직 고른 구간이 없어요.</p>'; paint(); }));
    $('[data-gold]').addEventListener('click', () => { shown = !shown; $('[data-gold]').textContent = shown ? '정답 구간 숨기기' : '정답 구간 보기'; paint(); });
    $('[data-clr]').addEventListener('click', () => { a = b = -1; $('[data-res]').innerHTML = '<p>아직 고른 구간이 없어요.</p>'; paint(); });
    paint();
  };
  SP['2016-06'].title = '글 속에서 답의 시작과 끝을 찾아라';
  SP['2016-06'].note = 'SQuAD 논문 점수 · 지문·질문은 단순화한 예시';

  /* ======================================================================
     2016-09 · WaveNet (van den Oord et al., arXiv 1609.03499): μ-law companding, quantized "to 256 possible values"; dilation doubled
     per layer 1,2,4,…,512 then repeated, each block "has receptive field of size 1024"; TTS at 16 kHz. MOS 3.67/3.86/4.21/4.55 and
     "50%+ gap closed": month data (DeepMind blog 2016-09-08). The waveform is a synthetic vowel-like tone, not WaveNet output (단순화한 예시).
     ====================================================================== */
  const muQ = v => { const y = Math.sign(v) * Math.log(1 + 255 * Math.abs(v)) / Math.log(256); return Math.round((y + 1) / 2 * 255); };
  const muD = q => { const y = q / 255 * 2 - 1; return Math.sign(y) * (Math.pow(256, Math.abs(y)) - 1) / 255; };
  const wnSig = n => { const t = n / 16000, f0 = 150 * (1 + 0.04 * Math.sin(2 * Math.PI * 5 * t)); let s = 0; [[1, .9], [2, .55], [3, .35], [4, .5], [5, .2], [7, .12]].forEach(([h, a], k) => { s += a * Math.sin(2 * Math.PI * f0 * h * t + k); }); return 0.33 * s * (0.65 + 0.35 * Math.sin(2 * Math.PI * 2.2 * t)); };
  SP['2016-09'] = function (el, x, api) {
    style();
    const VIEW = 240; let n = 0, play = false, spd = 3, layers = 10, acc = 0, actx = null;
    el.innerHTML = `<div class="hgf">
      <div class="hgf-p"><h4>앞 소리를 보고, 다음 한 점을 고른다 ${EX}</h4>
        <svg class="hgf-svg" viewBox="0 0 320 92" data-tree role="img" aria-label="새 샘플이 참고하는 이전 샘플들 (팽창 합성곱)"></svg><p class="small" style="margin:0 0 6px">↑ 맨 위 노란 점 = 지금 만드는 샘플 · 맨 아래 파란 점 = 그 점이 참고하는 이미 만든 샘플</p>
        <canvas class="hgf-cv" data-cv style="height:150px" aria-hidden="true"></canvas>
        <p class="small" style="margin-top:8px" data-msg aria-live="polite"></p></div>
      <div class="hgf-two"><div class="hgf-col">
          <div class="hgf-ctl"><button class="btn pri" data-play>▶ 한 점씩 만들기</button><button data-one>한 점 ▶</button><button data-rs>지우기</button><button data-snd>♪ 1초 들어 보기</button></div>
          <div class="hgf-sl"><label for="hgf-wsp">속도 <span data-spv></span></label><input id="hgf-wsp" type="range" min="1" max="12" step="1" value="3" data-sp></div>
          <div class="hgf-sl"><label for="hgf-wly">쌓은 층 수 (팽창 1, 2, 4, 8 …) <span data-lyv></span></label><input id="hgf-wly" type="range" min="1" max="10" step="1" value="10" data-ly></div></div>
        <div class="hgf-col"><div class="hgf-big" data-rf></div><p class="small" style="margin:0" data-rfm></p><div class="hgf-p"><p class="small">한 점 = 256개 값 중 하나 고르기 (μ-law로 눈금을 나눔)</p><svg class="hgf-svg" viewBox="0 0 256 56" data-dist aria-hidden="true"></svg></div></div></div>
      <h3>얼마나 사람 같았나 (자연스러움 점수, 5점 만점)</h3>
      <div class="hgf-bars">${bars([{ n: '파라메트릭 방식', v: 3.67 }, { n: '이어 붙이기 방식', v: 3.86 }, { n: '웨이브넷', v: 4.21, hi: 1 }, { n: '사람 목소리', v: 4.55, y: 1 }], 5, v => v.toFixed(2))}</div>
      <p class="hgf-src">파형과 소리는 모음처럼 만든 합성음이에요(웨이브넷이 만든 소리가 아니에요). 256단계 μ-law, 1·2·4…512로 두 배씩 넓히는 팽창, 블록 하나가 보는 1,024개 샘플, 16kHz: van den Oord 외, “WaveNet: A Generative Model for Raw Audio”(arXiv 1609.03499). 점수: 딥마인드 블로그(2016-09-08, 미국 영어).</p></div>`;
    const $ = s => el.querySelector(s), cv = $('[data-cv]');
    const ink = cssCol(el, 'var(--ink)'), ink2 = cssCol(el, 'var(--ink2)'), blue = cssCol(el, 'var(--blue)'), yel = cssCol(el, 'var(--yel)');
    const tree = () => {
      const L = Math.min(5, layers), cols = 32, dx = 320 / cols, rowH = 90 / (L + 1); let o = '';
      const pts = new Set([cols - 1]); let cur = [cols - 1];
      const rows = [cur.slice()];
      for (let l = L - 1; l >= 0; l--) { const d = 1 << l, nx = new Set(); cur.forEach(c => { nx.add(c); if (c - d >= 0) nx.add(c - d); }); cur = [...nx]; rows.push(cur.slice()); }
      rows.forEach((r, k) => { const y = 6 + k * rowH; if (k < rows.length - 1) { const d = 1 << (L - 1 - k); r.forEach(c => { [c, c - d].forEach(cc => { if (cc >= 0) o += `<line x1="${(c + 0.5) * dx}" y1="${y}" x2="${(cc + 0.5) * dx}" y2="${y + rowH}" stroke="var(--ink2)" stroke-width="1" opacity=".45"/>`; }); }); } });
      rows.forEach((r, k) => { const y = 6 + k * rowH; for (let c = 0; c < cols; c++) { const on = r.includes(c); o += `<circle cx="${(c + 0.5) * dx}" cy="${y}" r="${on ? 3.2 : 1.6}" fill="${k === 0 ? (on ? 'var(--yel)' : 'var(--bg3)') : on ? (k === rows.length - 1 ? 'var(--blue)' : 'var(--ink)') : 'var(--bg3)'}"/>`; } });
      $('[data-tree]').innerHTML = o;
    };
    const wave = () => {
      const { g, w, h } = fitCanvas(cv); g.clearRect(0, 0, w, h);
      const s0 = Math.max(0, n - VIEW), px = w / VIEW, mid = h / 2, rf = 1 << layers;
      g.fillStyle = 'rgba(128,140,170,.12)'; const rfx = Math.max(0, (n - rf - s0)) * px; g.fillRect(rfx, 0, Math.max(0, (n - s0) * px - rfx), h);
      g.strokeStyle = ink2; g.globalAlpha = .25; g.beginPath(); g.moveTo(0, mid); g.lineTo(w, mid); g.stroke(); g.globalAlpha = 1;
      g.strokeStyle = ink; g.lineWidth = 1.6; g.beginPath();
      for (let k = s0; k < n; k++) { const y = mid - muD(muQ(wnSig(k))) * h * 0.44, xx = (k - s0) * px; if (k === s0) g.moveTo(xx, y); else g.lineTo(xx, y); } g.stroke();
      if (n > 0) { const k = n - 1, y = mid - muD(muQ(wnSig(k))) * h * 0.44, xx = (k - s0) * px; g.fillStyle = yel; g.beginPath(); g.arc(xx, y, 4.5, 0, 7); g.fill(); g.strokeStyle = blue; g.lineWidth = 1; g.globalAlpha = .6; g.beginPath(); g.moveTo(xx, 0); g.lineTo(xx, h); g.stroke(); g.globalAlpha = 1; }
      const q = n ? muQ(wnSig(n - 1)) : 128; let o = '';
      for (let v = 0; v < 256; v += 4) { const p = Math.exp(-((v - q) ** 2) / 90) + 0.015; o += `<rect x="${v}" y="${40 - p * 36}" width="3.2" height="${p * 36}" rx="1" fill="${Math.abs(v - q) < 4 ? 'var(--blue)' : 'var(--ink2)'}" opacity="${Math.abs(v - q) < 4 ? 1 : .45}"/>`; }
      $('[data-dist]').innerHTML = o + `<text x="0" y="52" font-size="7" fill="var(--ink2)">0</text><text x="256" y="52" font-size="7" text-anchor="end" fill="var(--ink2)">255</text>`;
      $('[data-msg]').textContent = n ? `샘플 ${ko(n)}개 = ${(n / 16).toFixed(1)}밀리초 소리. 1초를 만들려면 이 일을 16,000번 해야 해요. 노란 점이 방금 고른 값, 옅은 띠가 그 점이 참고한 과거예요.` : '아직 소리가 없어요. ‘한 점씩 만들기’를 눌러 보세요.';
      $('[data-play]').textContent = play ? '❚❚ 멈춤' : '▶ 한 점씩 만들기';
    };
    const rfText = () => { const rf = 1 << layers; $('[data-lyv]').textContent = `${layers}층`; $('[data-ly]').setAttribute('aria-valuetext', `${layers}층`);
      $('[data-rf]').innerHTML = `${ko(rf)}<small>개 샘플을 한눈에 = ${ko(rf / 16, 1)}ms</small>`;
      $('[data-rfm]').textContent = layers === 10 ? '논문의 한 블록(팽창 1…512)이 보는 범위예요. 블록을 여러 번 쌓아 더 멀리 봐요.' : `층을 하나 쌓을 때마다 볼 수 있는 과거가 두 배가 돼요. 층을 ${layers}개 쌓았는데도 계산은 층 수만큼만 늘어요.`; };
    const tk = ticker(el, api, dt => { if (!play) return false; acc += dt * 60; while (acc >= 1) { acc--; n += spd; } wave(); });
    $('[data-play]').addEventListener('click', () => { if (play) { play = false; wave(); return; } if (still()) { n += 160; wave(); return; } play = true; tk.start(); wave(); });
    $('[data-one]').addEventListener('click', () => { play = false; n++; wave(); });
    $('[data-rs]').addEventListener('click', () => { play = false; n = 0; wave(); });
    $('[data-sp]').addEventListener('input', e => { spd = +e.target.value; $('[data-spv]').textContent = `한 프레임에 ${spd}점`; });
    $('[data-ly]').addEventListener('input', e => { layers = +e.target.value; rfText(); tree(); wave(); });
    $('[data-snd]').addEventListener('click', () => {
      try { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; if (!actx) { actx = new AC(); api.cleanup(() => { try { actx.close(); } catch (e) { } }); }
        const buf = actx.createBuffer(1, 16000, 16000), d = buf.getChannelData(0); for (let k = 0; k < 16000; k++) d[k] = muD(muQ(wnSig(k))) * 0.5 * Math.min(1, k / 400, (16000 - k) / 400);
        const src = actx.createBufferSource(); src.buffer = buf; src.connect(actx.destination); src.start(); } catch (e) { }
      $('[data-msg]').textContent = '256단계로 깎은 합성음 1초(16,000개 샘플)를 들려드렸어요. 웨이브넷은 이런 점 하나하나를 신경망으로 예측해요.';
    });
    api.ro(cv, () => wave());
    $('[data-spv]').textContent = `한 프레임에 ${spd}점`; rfText(); tree(); wave();
  };
  SP['2016-09'].title = '소리를 한 점씩: 1초에 16,000번 다음 값을 고르다';
  SP['2016-09'].note = 'WaveNet 논문·딥마인드 점수 · 파형은 단순화한 예시';

  /* ======================================================================
     2016-11 · Google NMT. Month data: 8 languages incl. Korean on 2016-11-15; zero-shot Korean⇄Japanese (trained only with English pairs),
     interlingua interpretation. Johnson et al. (arXiv 1611.04558): "an artificial token at the beginning of the input sentence to specify
     the required target language", shared wordpiece vocabulary, up to twelve language pairs in one model. Sentences, translations and the
     meaning map are 단순화한 예시.
     ====================================================================== */
  const NMT = [
    { ko: '오늘 날씨가 좋네요', en: 'The weather is nice today.', ja: '今日はいい天気ですね。', p: [[50, 40], [74, 52], [54, 66]] },
    { ko: '역은 어디에 있나요?', en: 'Where is the station?', ja: '駅はどこですか？', p: [[206, 34], [232, 46], [210, 60]] },
    { ko: '정말 고맙습니다', en: 'Thank you very much.', ja: '本当にありがとうございます。', p: [[128, 104], [154, 112], [136, 128]] }];
  SP['2016-11'] = function (el, x, api) {
    style(); const esc = api.esc;
    let si = 0, dir = 'koja', mode = 'zero', t = 1, play = false, colorBy = 'lang';
    const L = { ko: { n: '한국어', x: 52, y: 176 }, en: { n: '영어', x: 160, y: 30 }, ja: { n: '일본어', x: 268, y: 176 } }, C = { x: 160, y: 122 };
    el.innerHTML = `<div class="hgf">
      <div class="hgf-ctl"><div class="seg" role="group" aria-label="번역 방법"><button data-m="zero" aria-pressed="true">제로샷: 바로</button><button data-m="pivot" aria-pressed="false">영어를 거쳐서</button></div>
        <div class="seg" role="group" aria-label="방향"><button data-d="koja" aria-pressed="true">한 → 일</button><button data-d="jako" aria-pressed="false">일 → 한</button></div></div>
      <div class="hgf-chips" role="group" aria-label="문장 고르기">${NMT.map((s, i) => `<button data-s="${i}" aria-pressed="${i === 0}">${esc(s.ko)}</button>`).join('')}</div>
      <div class="hgf-two"><div class="hgf-p"><svg class="hgf-svg" viewBox="0 0 320 210" data-map role="img" aria-label="세 언어와 공통 의미 공간을 잇는 번역 길"></svg></div>
        <div class="hgf-col"><div class="hgf-p"><p class="small">모델에 들어가는 입력 ${EX}</p><div class="hgf-chipline" data-in></div><p class="small" style="margin-top:10px">나온 번역</p><div class="hgf-chipline" data-out aria-live="polite"></div></div>
          <div class="hgf-ctl"><button class="btn pri" data-go>▶ 번역하기</button></div><p class="small" style="margin:0" data-msg></p></div></div>
      <h3>모델 안에서 문장들은 어떻게 모여 있을까 ${EX}</h3>
      <div class="hgf-two"><div class="hgf-p"><svg class="hgf-svg" viewBox="0 0 280 160" data-emb role="img" aria-label="문장 9개를 의미 공간에 찍은 점"></svg></div>
        <div class="hgf-col"><div class="seg" role="group" aria-label="점 색 기준"><button data-c="lang" aria-pressed="true">언어로 색칠</button><button data-c="mean" aria-pressed="false">뜻으로 색칠</button></div>
          <p class="small" style="margin:0" data-em></p><div class="hgf-leg"><span>● 한국어</span><span>■ 영어</span><span>▲ 일본어</span></div></div></div>
      <div class="hgf-stats"><div><b>8개 언어</b><span>11월 15일 신경망 번역으로 (한국어 포함)</span></div><div><b>35%+</b><span>이 8개 언어가 차지한 번역 요청</span></div><div><b>55–85%</b><span>주요 언어쌍 오류 감소 (9월 발표)</span></div><div><b>1개 모델</b><span>최대 12개 언어쌍을 한 모델로</span></div></div>
      <p class="hgf-src">문장·번역과 점 그림은 단순화한 예시예요. 한국어↔일본어를 따로 배우지 않고 영어 짝만으로 배운 뒤 바로 번역한 일(제로샷)과 ‘인터링구아’ 해석: 구글 리서치 블로그(2016-11-22). 입력 맨 앞에 목표 언어 토큰을 붙이는 방법, 공유 단어 조각, 최대 12개 언어쌍: Johnson 외(arXiv 1611.04558). 8개 언어·35%·55–85%: 이 달 출처.</p></div>`;
    const $ = s => el.querySelector(s);
    const ends = () => dir === 'koja' ? ['ko', 'ja'] : ['ja', 'ko'];
    const path = () => { const [a, b] = ends(); return mode === 'zero' ? [L[a], C, L[b]] : [L[a], L.en, L[b]]; };
    const at = (p, u) => { const seg = u * (p.length - 1), k = Math.min(p.length - 2, Math.floor(seg)), f = seg - k; return [p[k].x + (p[k + 1].x - p[k].x) * f, p[k].y + (p[k + 1].y - p[k].y) * f]; };
    const map = () => {
      const [a, b] = ends(), p = path(); let o = '';
      o += `<circle cx="${C.x}" cy="${C.y}" r="34" fill="var(--bg3)"/><text x="${C.x}" y="${C.y - 2}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">공통 의미</text><text x="${C.x}" y="${C.y + 12}" text-anchor="middle" font-size="10" fill="var(--ink2)">(인터링구아)</text>`;
      [['ko', 'en'], ['ja', 'en']].forEach(([u, v]) => { o += `<line x1="${L[u].x}" y1="${L[u].y}" x2="${L[v].x}" y2="${L[v].y}" stroke="var(--ink2)" stroke-width="3" opacity=".5"/>`; });
      o += `<line x1="${L.ko.x}" y1="${L.ko.y}" x2="${L.ja.x}" y2="${L.ja.y}" stroke="var(--ink2)" stroke-width="2" stroke-dasharray="5 5" opacity=".7"/><text x="160" y="200" text-anchor="middle" font-size="10.5" fill="var(--ink2)">한국어↔일본어: 따로 배운 적 없음</text>`;
      o += `<text x="96" y="96" font-size="10" fill="var(--ink2)" text-anchor="middle" transform="rotate(-53 96 96)">배운 짝</text><text x="224" y="96" font-size="10" fill="var(--ink2)" text-anchor="middle" transform="rotate(53 224 96)">배운 짝</text>`;
      o += `<path d="M${p.map(q => `${q.x} ${q.y}`).join('L')}" fill="none" stroke="var(--blue)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`;
      Object.entries(L).forEach(([k, q]) => { const on = k === a || k === b || (mode === 'pivot' && k === 'en'); o += `<circle cx="${q.x}" cy="${q.y}" r="22" fill="${on ? 'var(--ink)' : 'var(--bg3)'}"/><text x="${q.x}" y="${q.y + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="${on ? 'var(--bg)' : 'var(--ink)'}">${q.n}</text>`; });
      if (t < 1) { const [dx, dy] = at(p, t); o += `<circle cx="${dx}" cy="${dy}" r="7" fill="var(--yel)"/>`; }
      $('[data-map]').innerHTML = o;
    };
    const io = () => {
      const s = NMT[si], [a, b] = ends(), src = s[a], tag = b === 'ja' ? '<2ja>' : '<2ko>', half = mode === 'pivot' && t < 0.5;
      $('[data-in]').innerHTML = `<span class="k">${esc(tag)}</span><span>${esc(src)}</span>`;
      $('[data-out]').innerHTML = t < 1 ? (half ? '<span>…</span>' : mode === 'pivot' ? `<span class="o">${esc(s.en)}</span><span>→ …</span>` : '<span>…</span>') : mode === 'pivot' ? `<span>${esc(s.en)}</span><span>→</span><span class="o">${esc(s[b])}</span>` : `<span class="o">${esc(s[b])}</span>`;
      $('[data-msg]').innerHTML = mode === 'zero' ? `맨 앞의 <b>${esc(tag)}</b> 토큰 하나가 “이번엔 ${b === 'ja' ? '일본어' : '한국어'}로 써”라고 알려 줘요. 이 방향은 배운 적이 없는데도, 같은 모델이 공통 의미를 거쳐 바로 번역해요.` : '예전 방식은 영어로 한 번, 다시 목표 언어로 한 번 번역해요. 번역을 두 번 하니 시간이 두 배 들고, 첫 번역의 실수가 그대로 넘어가요.';
    };
    const emb = () => {
      const sh = (k, xx, yy, c) => k === 0 ? `<circle cx="${xx}" cy="${yy}" r="6" fill="${c}"/>` : k === 1 ? `<rect x="${xx - 5.5}" y="${yy - 5.5}" width="11" height="11" rx="2" fill="${c}"/>` : `<path d="M${xx} ${yy - 7}L${xx + 6.5} ${yy + 5}L${xx - 6.5} ${yy + 5}Z" fill="${c}"/>`;
      const LC = ['var(--ink)', 'var(--blue)', 'var(--ink2)'], MC = ['var(--blue)', 'var(--ink)', 'var(--yel)']; let o = '';
      NMT.forEach((s, m) => { o += `<ellipse cx="${s.p.reduce((a, q) => a + q[0], 0) / 3}" cy="${s.p.reduce((a, q) => a + q[1], 0) / 3}" rx="${colorBy === 'mean' ? 36 : 0}" ry="${colorBy === 'mean' ? 28 : 0}" fill="var(--bg3)"/>`; });
      NMT.forEach((s, m) => s.p.forEach((q, k) => { o += sh(k, q[0], q[1], colorBy === 'lang' ? LC[k] : MC[m]); }));
      NMT.forEach((s, m) => { const cx = s.p.reduce((a, q) => a + q[0], 0) / 3; o += `<text x="${cx}" y="${Math.max(...s.p.map(q => q[1])) + 22}" text-anchor="middle" font-size="10" fill="var(--ink2)">${esc(s.ko)}</text>`; });
      $('[data-emb]').innerHTML = o;
      $('[data-em]').textContent = colorBy === 'lang' ? '언어로 색칠하면 색이 뒤섞여 있어요. 한국어 문장끼리 모여 있지 않아요.' : '뜻으로 색칠하면 깔끔하게 세 무리로 나뉘어요. 언어가 달라도 같은 뜻이면 가까이 놓여요. 구글은 이런 모습을 모델 안의 ‘공통 언어’ 신호로 해석했어요.';
    };
    const tk = ticker(el, api, dt => { if (!play) return false; t = Math.min(1, t + dt * (mode === 'pivot' ? 0.45 : 0.9)); map(); io(); if (t >= 1) { play = false; return false; } });
    const go = () => { if (still()) { t = 1; map(); io(); return; } t = 0; play = true; tk.start(); };
    $('[data-go]').addEventListener('click', go);
    el.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; pressAll(el, '[data-m]', o => o === b); go(); }));
    el.querySelectorAll('[data-d]').forEach(b => b.addEventListener('click', () => { dir = b.dataset.d; pressAll(el, '[data-d]', o => o === b); go(); }));
    el.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => { si = +b.dataset.s; pressAll(el, '[data-s]', o => o === b); go(); }));
    el.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => { colorBy = b.dataset.c; pressAll(el, '[data-c]', o => o === b); emb(); }));
    map(); io(); emb();
  };
  SP['2016-11'].title = '배운 적 없는 길로 번역하기: 한국어 → 일본어';
  SP['2016-11'].note = '구글 블로그·다국어 NMT 논문 · 문장과 점 그림은 단순화한 예시';

  /* ======================================================================
     2017-07 · PPO (Schulman et al., arXiv 1707.06347): L^CLIP = E[min(r·A, clip(r, 1−ε, 1+ε)·A)], r = π_new/π_old; several epochs of
     minibatch updates on the same batch. Table 1 (MuJoCo, 7 tasks, normalized): clipping ε=0.2 → 0.82 (best), no clipping or penalty → −0.39.
     The two-action policy and the lucky batch are 단순화한 예시.
     ====================================================================== */
  SP['2017-07'] = function (el, x, api) {
    style();
    let eps = 0.2, sgn = 1, r = 1.0, clipOn = true, th = 0, ep = 0, run = false, acc = 0, hist = [];
    el.innerHTML = `<div class="hgf">
      <div class="hgf-two"><div class="hgf-p"><svg class="hgf-svg" viewBox="0 0 320 190" data-plot role="img" aria-label="PPO 클리핑 목표 함수 그래프"></svg></div>
        <div class="hgf-col"><div class="seg" role="group" aria-label="행동이 평균보다"><button data-a="1" aria-pressed="true">좋았던 행동 (A&gt;0)</button><button data-a="-1" aria-pressed="false">나빴던 행동 (A&lt;0)</button></div>
          <div class="hgf-sl"><label for="hgf-pr">새 정책 / 옛 정책 확률 비율 r <span data-rv></span></label><input id="hgf-pr" type="range" min="0.2" max="1.8" step="0.01" value="1" data-r></div>
          <div class="hgf-sl"><label for="hgf-pe">허용 폭 ε <span data-ev></span></label><input id="hgf-pe" type="range" min="0.05" max="0.5" step="0.05" value="0.2" data-e></div>
          <div class="hgf-p" aria-live="polite"><p data-pm></p></div></div></div>
      <h3>운 좋은 데이터 한 묶음으로 10번 다시 배우면 ${EX}</h3>
      <div class="hgf-two"><div class="hgf-col"><div class="seg" role="group" aria-label="클리핑"><button data-c="1" aria-pressed="true">클리핑 켬 (PPO)</button><button data-c="0" aria-pressed="false">클리핑 끔</button></div>
          <div class="hgf-ctl"><button class="btn pri" data-run>▶ 같은 데이터로 10번 학습</button><button data-rs>처음으로</button></div>
          <p class="small" style="margin:0">상황: 로봇이 ‘오른쪽’으로 한 번 갔더니 우연히 점수가 좋았어요. 원래 정책은 왼쪽·오른쪽 반반이에요.</p></div>
        <div class="hgf-p"><svg class="hgf-svg" viewBox="0 0 300 120" data-sim role="img" aria-label="학습 횟수에 따른 오른쪽 선택 확률"></svg><p class="small" style="margin-top:6px" data-sm aria-live="polite"></p></div></div>
      <div class="hgf-stats"><div><b>ε = 0.2</b><span>논문 비교에서 가장 좋았던 허용 폭</span></div><div><b>0.82</b><span>클리핑 ε=0.2 평균 점수 (최고 = 1)</span></div><div><b>−0.39</b><span>클리핑도 벌점도 없을 때 (무작위 = 0)</span></div><div><b>5명</b><span>논문 저자 · OpenAI 기본 알고리즘으로</span></div></div>
      <p class="hgf-src">그래프는 논문의 목표 함수 L<sup>CLIP</sup> = min(r·A, clip(r, 1−ε, 1+ε)·A)를 그대로 그려요. 두 갈래 행동과 ‘운 좋은 데이터’ 실험은 단순화한 예시예요. 점수: Schulman 외, “Proximal Policy Optimization Algorithms”(arXiv 1707.06347) 표 1, 로봇 시뮬레이션 7개 과제 평균(무작위 정책 0, 최고 1로 맞춘 값).</p></div>`;
    const $ = s => el.querySelector(s);
    const L = (rr, A) => Math.min(rr * A, clamp(rr, 1 - eps, 1 + eps) * A);
    const plot = () => {
      const X = v => 30 + (v - 0.2) / 1.6 * 275, Y = v => 95 - v * 52; let o = '';
      o += `<rect x="${X(1 - eps)}" y="10" width="${X(1 + eps) - X(1 - eps)}" height="160" fill="var(--bg3)"/><text x="${X(1)}" y="22" text-anchor="middle" font-size="10" fill="var(--ink2)">허용 구간 1±ε</text>`;
      o += `<line x1="30" y1="${Y(0)}" x2="305" y2="${Y(0)}" stroke="var(--ink2)" opacity=".4"/><line x1="${X(1)}" y1="10" x2="${X(1)}" y2="170" stroke="var(--ink2)" opacity=".4" stroke-dasharray="3 3"/>`;
      let d = '', dr = ''; for (let i = 0; i <= 80; i++) { const v = 0.2 + i / 80 * 1.6; d += `${i ? 'L' : 'M'}${X(v).toFixed(1)} ${Y(L(v, sgn)).toFixed(1)}`; dr += `${i ? 'L' : 'M'}${X(v).toFixed(1)} ${Y(v * sgn).toFixed(1)}`; }
      o += `<path d="${dr}" fill="none" stroke="var(--ink2)" stroke-width="1.5" stroke-dasharray="4 4" opacity=".7"/><path d="${d}" fill="none" stroke="var(--blue)" stroke-width="3.2" stroke-linejoin="round"/>`;
      const flat = sgn > 0 ? r > 1 + eps : r < 1 - eps;
      o += `<circle cx="${X(r)}" cy="${Y(L(r, sgn))}" r="7" fill="${flat ? 'var(--ink2)' : 'var(--yel)'}"/>`;
      o += `<text x="30" y="186" font-size="10" fill="var(--ink2)">r = 0.2</text><text x="305" y="186" text-anchor="end" font-size="10" fill="var(--ink2)">r = 1.8</text><text x="${X(1)}" y="186" text-anchor="middle" font-size="10" fill="var(--ink2)">1 (그대로)</text>`;
      o += `<text x="300" y="${sgn > 0 ? 36 : 160}" text-anchor="end" font-size="10" fill="var(--ink2)">점선: 클리핑 없는 r·A</text>`;
      $('[data-plot]').innerHTML = o;
      $('[data-rv]').textContent = r.toFixed(2); $('[data-ev]').textContent = eps.toFixed(2); $('[data-r]').setAttribute('aria-valuetext', r.toFixed(2)); $('[data-e]').setAttribute('aria-valuetext', eps.toFixed(2));
      $('[data-pm]').innerHTML = flat ? `<b>더 밀지 않아요.</b> 이미 ${sgn > 0 ? '충분히 늘렸으니' : '충분히 줄였으니'} 선이 평평해져 기울기가 0이에요. 같은 데이터로 계속 배워도 정책이 이 이상 움직이지 않아요.` : sgn > 0 ? '좋았던 행동이에요. r을 키울수록 점수가 오르니 이 행동의 확률을 늘려요. 다만 1+ε에서 멈춰요.' : '나빴던 행동이에요. r을 줄일수록 점수가 오르니 확률을 줄여요. 다만 1−ε 아래로는 더 줄이지 않아요.';
    };
    const pi = () => 1 / (1 + Math.exp(-th));
    const stepEp = () => { const p = pi(), rr = p / 0.5, g = (clipOn && rr > 1 + eps) ? 0 : 1 * p * (1 - p) / 0.5; th += 6 * g; ep++; hist.push(pi()); };
    const sim = () => {
      const X = i => 30 + i * 26, Y = v => 104 - v * 92; let o = '';
      o += `<line x1="30" y1="${Y(0.5)}" x2="292" y2="${Y(0.5)}" stroke="var(--ink2)" stroke-dasharray="3 3" opacity=".5"/><text x="28" y="${Y(0.5) + 3}" text-anchor="end" font-size="9" fill="var(--ink2)">50%</text><text x="28" y="${Y(1) + 6}" text-anchor="end" font-size="9" fill="var(--ink2)">100%</text>`;
      if (clipOn) o += `<line x1="30" y1="${Y(0.5 * (1 + eps))}" x2="292" y2="${Y(0.5 * (1 + eps))}" stroke="var(--blue)" stroke-width="1" opacity=".5"/><text x="292" y="${Y(0.5 * (1 + eps)) - 4}" text-anchor="end" font-size="9" fill="var(--blue)">상한 50%×(1+ε)</text>`;
      const pts = [0.5, ...hist]; o += pts.map((v, i) => `<rect x="${X(i) - 8}" y="${Y(v)}" width="16" height="${Y(0) - Y(v)}" rx="3" fill="${i === pts.length - 1 && i ? 'var(--blue)' : 'var(--ink2)'}" opacity="${i ? 1 : .5}"/>`).join('');
      o += `<text x="30" y="118" text-anchor="middle" font-size="9" fill="var(--ink2)">처음</text><text x="${X(10)}" y="118" text-anchor="middle" font-size="9" fill="var(--ink2)">10번</text>`;
      $('[data-sim]').innerHTML = o;
      const p = pi(); $('[data-sm]').textContent = !ep ? '‘오른쪽’을 고를 확률이 지금 50%예요.' : `${ep}번 학습 뒤 ‘오른쪽’ 확률 ${Math.round(p * 100)}%. ` + (ep < 10 ? '' : clipOn ? `한 번 운 좋았던 데이터라도 ${Math.round(0.5 * (1 + eps) * 100)}% 언저리에서 멈췄어요. 새 데이터를 모아 확인한 뒤에 더 움직여요.` : '데이터 한 묶음에 정책이 통째로 쏠렸어요. 그 행운이 우연이었다면 실력이 무너지고, 되돌리기도 어려워요.');
      $('[data-run]').disabled = run || ep >= 10;
    };
    const tk = ticker(el, api, dt => { if (!run) return false; acc += dt; if (acc > 0.16) { acc = 0; stepEp(); sim(); if (ep >= 10) { run = false; sim(); return false; } } });
    const reset = () => { run = false; th = 0; ep = 0; hist = []; sim(); };
    $('[data-r]').addEventListener('input', e => { r = +e.target.value; plot(); });
    $('[data-e]').addEventListener('input', e => { eps = +e.target.value; plot(); reset(); });
    el.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => { sgn = +b.dataset.a; pressAll(el, '[data-a]', o => o === b); plot(); }));
    el.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => { clipOn = b.dataset.c === '1'; pressAll(el, '[data-c]', o => o === b); reset(); }));
    $('[data-run]').addEventListener('click', () => { reset(); if (still()) { while (ep < 10) stepEp(); sim(); return; } run = true; sim(); tk.start(); });
    $('[data-rs]').addEventListener('click', reset);
    plot(); sim();
  };
  SP['2017-07'].title = '조금씩, 정해진 폭 안에서만 고친다: PPO 클리핑';
  SP['2017-07'].note = 'PPO 논문 식·표 1 · 두 갈래 행동 실험은 단순화한 예시';

  /* ======================================================================
     2018-05 · "AI and Compute" (OpenAI, 2018-05-16): 3.4-month doubling since 2012, >300,000×; a 2-year doubling "would yield only a 7x
     increase". Later re-analysis ~6 months (month data, Sevilla et al. 2022). The squares/rulers are computed from the doubling times only.
     ====================================================================== */
  SP['2018-05'] = function (el, x, api) {
    style();
    let m = 0, dbl = 3.4, play = false;
    const END = 3.4 * Math.log2(300000);
    el.innerHTML = `<div class="hgf">
      <div class="hgf-ctl"><div class="seg" role="group" aria-label="AI 계산량이 두 배가 되는 기간"><button data-d="3.4" aria-pressed="true">3.4개월 (2018 분석)</button><button data-d="6" aria-pressed="false">약 6개월 (이후 재분석)</button></div></div>
      <div class="hgf-two"><div class="hgf-stage" style="height:clamp(240px,38vw,320px)"><canvas data-cv aria-hidden="true"></canvas><span class="cap" data-cap></span></div>
        <div class="hgf-col"><div class="hgf-sl"><label for="hgf-cm">2012년부터 지난 시간 <span data-mv></span></label><input id="hgf-cm" type="range" min="0" max="${END.toFixed(1)}" step="0.1" value="0" data-m></div>
          <div class="hgf-ctl"><button class="btn pri" data-play>▶ 시간 흘려보내기</button></div>
          <div class="hgf-stats"><div><b data-ai>×1</b><span>가장 큰 AI 학습 계산량</span></div><div><b data-mo>×1</b><span>무어의 법칙 속도 (2년에 두 배)</span></div></div>
          <p class="small" style="margin:0" data-msg aria-live="polite"></p></div></div>
      <div class="hgf-p"><p class="small" style="margin-bottom:8px">두 배가 몇 번 일어났나 (칸 하나 = 두 배 한 번)</p><div data-fold></div></div>
      <div class="hgf-stats"><div><b>3.4개월</b><span>두 배가 되는 기간 (2012년 이후)</span></div><div><b>30만 배+</b><span>AlexNet(2012) → 알파고 제로(2017)</span></div><div><b>약 7배</b><span>같은 기간 무어의 법칙이었다면</span></div><div><b>약 10배/년</b><span>대략 해마다 늘어난 정도</span></div></div>
      <p class="hgf-src">네모와 칸은 ‘두 배 기간’만으로 계산한 값이에요(실제 모델별 계산량을 찍은 것이 아니에요). 3.4개월·30만 배·7배: OpenAI “AI and Compute”(2018-05-16). 약 6개월 재분석: Sevilla 외, “Compute Trends Across Three Eras of Machine Learning”(arXiv 2202.05924).</p></div>`;
    const $ = s => el.querySelector(s), cv = $('[data-cv]');
    const ink = cssCol(el, 'var(--ink)'), ink2 = cssCol(el, 'var(--ink2)'), blue = cssCol(el, 'var(--blue)'), yel = cssCol(el, 'var(--yel)');
    const fx = v => v >= 1e4 ? ko(Math.round(v)) : ko(v, v < 10 ? 1 : 0);
    const draw = () => {
      const A = Math.pow(2, m / dbl), M = Math.pow(2, m / 24), { g, w, h } = fitCanvas(cv); g.clearRect(0, 0, w, h);
      const S = Math.min(w * 0.8, h - 64), ox = (w - S) / 2, oy = 16;
      /* AI square always fills the view: we zoom out as it grows; reference unit square shrinks */
      const unit = S / Math.sqrt(A), ms = unit * Math.sqrt(M);
      g.fillStyle = blue; g.globalAlpha = .9; g.fillRect(ox, oy, S, S); g.globalAlpha = 1;
      g.fillStyle = yel; const msz = Math.max(ms, 0.8); g.fillRect(ox, oy + S - msz, msz, msz);
      if (ms < 14) { g.strokeStyle = ink; g.lineWidth = 1.2; g.beginPath(); g.arc(ox + msz / 2, oy + S - msz / 2, 12, 0, 7); g.stroke(); g.fillStyle = ink; g.font = '600 12px system-ui,sans-serif'; g.fillText('← 무어의 법칙 몫', ox + 18, oy + S - 16 > oy + 14 ? oy + S - 16 : oy + 14); }
      g.fillStyle = '#fff'; g.font = '700 14px system-ui,sans-serif'; g.fillText('AI 학습 계산량', ox + 10, oy + 22);
      $('[data-cap]').textContent = ms < 1 ? '무어의 법칙 몫이 점보다 작아졌어요' : '파란 넓이 = AI 계산량 · 노란 넓이 = 무어의 법칙';
      $('[data-ai]').textContent = '×' + fx(A); $('[data-mo]').textContent = '×' + fx(M);
      const yrs = m / 12; $('[data-mv]').textContent = `${Math.floor(yrs)}년 ${Math.round((yrs % 1) * 12)}개월`; $('[data-m]').setAttribute('aria-valuetext', `${ko(m, 0)}개월`);
      const nA = Math.floor(m / dbl), nM = Math.floor(m / 24);
      $('[data-fold]').innerHTML = `<div class="hgf-leg" style="margin-bottom:6px"><span><i style="background:var(--blue)"></i>AI: ${nA}번</span><span><i style="background:var(--yel)"></i>무어: ${nM}번</span></div><div style="display:flex;flex-wrap:wrap;gap:3px">${Array.from({ length: nA }, (_, i) => `<i style="width:14px;height:14px;border-radius:4px;background:${i < nM ? 'var(--yel)' : 'var(--blue)'}"></i>`).join('')}</div>`;
      $('[data-msg]').textContent = m < 1 ? '슬라이더를 밀거나 ‘시간 흘려보내기’를 눌러 보세요. 파란 네모가 커질수록 화면을 뒤로 물러나 보여 줘요.' : dbl === 3.4 ? `두 배가 ${nA}번. 칩 하나가 빨라지는 속도(무어 ${nM}번)보다 훨씬 빨라요. 칩을 수천 개씩 묶어 쓰는 규모가 커진 덕분이에요.` : `재분석처럼 6개월마다 두 배여도 두 배가 ${nA}번이에요. 기간을 길게 잡아도 무어의 법칙보다 몇 배나 빨라요.`;
      $('[data-play]').textContent = play ? '❚❚ 멈춤' : '▶ 시간 흘려보내기';
    };
    const tk = ticker(el, api, dt => { if (!play) return false; m = Math.min(END, m + dt * 9); $('[data-m]').value = m; draw(); if (m >= END) { play = false; draw(); return false; } });
    $('[data-m]').addEventListener('input', e => { play = false; m = +e.target.value; draw(); });
    $('[data-play]').addEventListener('click', () => { if (play) { play = false; draw(); return; } if (m >= END) m = 0; if (still()) { m = END; $('[data-m]').value = m; draw(); return; } play = true; tk.start(); });
    el.querySelectorAll('[data-d]').forEach(b => b.addEventListener('click', () => { dbl = +b.dataset.d; pressAll(el, '[data-d]', o => o === b); draw(); }));
    api.ro(cv, draw);
  };
  SP['2018-05'].title = '3.4개월마다 두 배: 화면 밖으로 밀려나는 무어의 법칙';
  SP['2018-05'].note = 'OpenAI “AI and Compute” · 그림은 두 배 기간으로 계산';

  /* ======================================================================
     2019-01 · AlphaStar. Month data: 10–1 (TLO 5–0, MaNa 5–0, live loss to the camera version), early versions saw the whole map at once,
     14 days of league training, 16 TPUs per agent, up to 200 years of play, APM ~280. The camera-vs-whole-map reaction game is
     단순화한 예시 (fog of war applies to both views).
     ====================================================================== */
  const AS_B = [{ x: 62, y: 62, n: '기지 1' }, { x: 250, y: 58, n: '기지 2' }, { x: 160, y: 150, n: '기지 3' }];
  SP['2019-01'] = function (el, x, api) {
    style();
    let mode = 'cam', cam = 0, round = 0, atk = [], acts = 0, res = { cam: [], full: [] }, live = false, timers = [], t0 = 0;
    el.innerHTML = `<div class="hgf">
      <div class="hgf-ctl"><div class="seg" role="group" aria-label="보는 방식"><button data-v="cam" aria-pressed="true">카메라 화면만 (사람·새 버전)</button><button data-v="full" aria-pressed="false">지도 전체 (초기 알파스타)</button></div></div>
      <div class="hgf-two"><div class="hgf-p" style="padding:8px"><svg class="hgf-svg" viewBox="0 0 320 200" data-map role="group" aria-label="스타크래프트 지도. 적 무리를 눌러 막아요."></svg></div>
        <div class="hgf-col"><div class="hgf-chips" role="group" aria-label="카메라 옮기기 (숫자 키 1, 2, 3)" data-cams>${AS_B.map((b, i) => `<button data-c="${i}" aria-pressed="${i === 0}">${b.n}로 카메라</button>`).join('')}</div>
          <div class="hgf-ctl"><button class="btn pri" data-go>▶ 방어 시작 (5번 습격)</button></div>
          <div class="hgf-p" aria-live="polite"><p data-msg></p></div><div class="hgf-bars" data-res></div></div></div>
      <div class="hgf-stats"><div><b>10승 1패</b><span>프로 TLO·MaNa 상대 (1패는 카메라 버전)</span></div><div><b>14일</b><span>여러 AI가 겨루는 ‘리그’ 학습</span></div><div><b>최대 200년</b><span>에이전트 하나가 겪은 경기</span></div><div><b>약 280</b><span>평균 분당 조작 수 (프로보다 낮음)</span></div></div>
      <p class="hgf-src">지도·습격·반응 시간 게임은 단순화한 예시예요. 두 방식 모두 안개(내 유닛 근처만 보임)는 같고, 차이는 ‘한 번에 볼 수 있는 범위’예요. 경기 기록·학습 규모·조작 수: 딥마인드 블로그(2019-01-24)와 이 달 출처.</p></div>`;
    const $ = s => el.querySelector(s);
    const later = (fn, ms) => { const id = setTimeout(() => { if (!el.isConnected) return; fn(); }, ms); timers.push(id); };
    api.cleanup(() => { timers.forEach(clearTimeout); timers = []; live = false; });
    const inView = b => mode === 'full' || b === cam;
    const map = () => {
      let o = `<defs><clipPath id="hgf-as-clip"><rect width="320" height="200" rx="10"/></clipPath></defs><g clip-path="url(#hgf-as-clip)"><rect width="320" height="200" style="fill:light-dark(#3a4152,#03050c)"/>`;
      AS_B.forEach(b => { o += `<circle cx="${b.x}" cy="${b.y}" r="46" fill="var(--bg3)"/><rect x="${b.x - 12}" y="${b.y - 9}" width="24" height="18" rx="4" fill="var(--blue)"/><text x="${b.x}" y="${b.y + 30}" text-anchor="middle" font-size="10" fill="var(--ink2)">${b.n}</text>`; });
      o += `<text x="300" y="190" text-anchor="end" font-size="10" style="fill:light-dark(#ffffff,#a9b1c6)">안개: 아무것도 안 보임</text>`;
      if (mode === 'cam') { const b = AS_B[cam]; o += `<rect x="${b.x - 58}" y="${b.y - 50}" width="116" height="100" rx="8" fill="none" stroke="var(--yel)" stroke-width="3"/>`;
        AS_B.forEach((q, i) => { if (i !== cam) o += `<rect x="${q.x - 58}" y="${q.y - 50}" width="116" height="100" rx="8" style="fill:light-dark(#3a4152,#03050c)" opacity=".6"/>`; }); }
      atk.filter(a => !a.done).forEach(a => { const b = AS_B[a.b], vis = inView(a.b);
        if (vis) o += `<g role="button" tabindex="0" data-k="${a.id}" aria-label="${b.n}의 적 무리 막기" style="cursor:pointer"><circle cx="${b.x + 22}" cy="${b.y - 14}" r="18" fill="transparent"/>${[[14, -20], [26, -10], [30, -24]].map(([dx, dy]) => `<path d="M${b.x + dx} ${b.y + dy - 6}L${b.x + dx + 6} ${b.y + dy + 5}L${b.x + dx - 6} ${b.y + dy + 5}Z" fill="var(--cor)"/>`).join('')}</g>`;
        else o += `<circle cx="${b.x + 22}" cy="${b.y - 14}" r="3" fill="var(--cor)"/>`; });
      o += '</g>';
      $('[data-map]').innerHTML = o;
      $('[data-cams]').hidden = mode === 'full';
      pressAll(el, '[data-c]', b => +b.dataset.c === cam);
    };
    const showRes = () => { const avg = a => a.length ? a.reduce((s, v) => s + v, 0) / a.length : null, c = avg(res.cam), f = avg(res.full), mx = Math.max(c || 0, f || 0, 0.5);
      $('[data-res]').innerHTML = bars([{ n: '카메라 화면만', v: c == null ? 0 : c, hi: mode === 'cam' }, { n: '지도 전체', v: f == null ? 0 : f, hi: mode === 'full' }], mx, v => v ? v.toFixed(2) + '초' : '—'); };
    const next = () => {
      if (round >= 5) { live = false; const arr = res[mode].slice(-5), avg = arr.reduce((s, v) => s + v, 0) / (arr.length || 1);
        $('[data-msg]').innerHTML = `끝! 평균 반응 <b>${avg.toFixed(2)}초</b>, 조작 ${acts}번. ` + (mode === 'cam' ? '카메라를 옮기느라 시간과 조작이 더 들었죠. 이번엔 ‘지도 전체’로 해 보세요.' : '화면을 옮길 필요가 없으니 훨씬 빨라요. 초기 알파스타가 바로 이렇게 봤다는 점이 ‘공정한가’ 논쟁을 불렀어요.');
        $('[data-go]').disabled = false; showRes(); return; }
      later(() => { const k = 1 + (Math.random() < 0.4 ? 1 : 0), pick = [0, 1, 2].sort(() => Math.random() - 0.5).slice(0, k); round++; t0 = performance.now();
        pick.forEach(b => atk.push({ id: round * 10 + b, b, t: t0, done: false })); $('[data-msg]').textContent = `습격 ${round}/5: ${mode === 'cam' ? '지도에 빨간 점이 떴어요! 그 기지로 카메라를 옮긴 뒤 적을 누르세요.' : '적이 보이면 바로 누르세요.'}`; map(); }, 700 + Math.random() * 1100);
    };
    const hit = id => { const a = atk.find(q => q.id === id && !q.done); if (!a || !inView(a.b)) return; a.done = true; acts++; res[mode].push((performance.now() - a.t) / 1000); map(); showRes(); if (atk.every(q => q.done) && live) next(); };
    $('[data-map]').addEventListener('click', e => { const g = e.target.closest('[data-k]'); if (g) hit(+g.dataset.k); });
    $('[data-map]').addEventListener('keydown', e => { const g = e.target.closest('[data-k]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); hit(+g.dataset.k); } });
    const moveCam = i => { if (cam === i) return; cam = i; if (live) acts++; map(); const g = $('[data-map] [data-k]'); if (g && live) g.focus({ preventScroll: true }); };
    el.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => moveCam(+b.dataset.c)));
    el.addEventListener('keydown', e => { if (mode === 'cam' && ['1', '2', '3'].includes(e.key)) moveCam(+e.key - 1); });
    el.querySelectorAll('[data-v]').forEach(b => b.addEventListener('click', () => { if (live) return; mode = b.dataset.v; pressAll(el, '[data-v]', o => o === b); map(); showRes(); }));
    $('[data-go]').addEventListener('click', () => { timers.forEach(clearTimeout); timers = []; round = 0; atk = []; acts = 0; res[mode] = []; live = true; $('[data-go]').disabled = true; $('[data-msg]').textContent = '곧 적이 습격해요. 지켜보세요…'; map(); next(); });
    $('[data-msg]').innerHTML = '내 기지 세 곳 주변만 보이고 나머지는 안개예요. <b>카메라 화면만</b> 모드에서는 노란 틀 안만 자세히 보여요. ‘방어 시작’을 눌러 보세요.';
    map(); showRes();
  };
  SP['2019-01'].title = '카메라로 볼까, 지도 전체를 볼까: 알파스타의 시야';
  SP['2019-01'].note = '딥마인드 발표 수치 · 반응 게임은 단순화한 예시';

  /* ======================================================================
     2019-12 · Deep double descent (Nakkiran et al., arXiv 1912.02292; OpenAI post 2019-12-05). Worst test error near the size that can
     barely fit the training set; 4.5× more data hurt a mid-size model (month data). The live demo really fits min-norm least squares on
     random ReLU features (n noisy points of sin 2πx, test MSE averaged over 6 feature draws) — a toy, not the paper's networks.
     ====================================================================== */
  const DD_P = [...Array(30)].map((_, i) => i + 1).concat([34, 40, 48, 60, 80, 100, 130, 160, 200]);
  function ddSolve(A, b) { const n = b.length; A = A.map(r => r.slice()); b = b.slice(); for (let i = 0; i < n; i++) { let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[p][i])) p = k; [A[i], A[p]] = [A[p], A[i]]; [b[i], b[p]] = [b[p], b[i]]; const d = A[i][i] || 1e-300; for (let k = i + 1; k < n; k++) { const f = A[k][i] / d; if (!f) continue; for (let j = i; j < n; j++) A[k][j] -= f * A[i][j]; b[k] -= f * b[i]; } } const x = Array(n).fill(0); for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let j = i + 1; j < n; j++) s -= A[i][j] * x[j]; x[i] = s / (A[i][i] || 1e-300); } return x; }
  function ddFit(n, p, seed) {
    const r = rng(7 + n), X = [...Array(n)].map((_, i) => (i + 0.5) / n + (r() - 0.5) * 0.6 / n), Y = X.map(v => Math.sin(2 * Math.PI * v) + gauss(r) * 0.2);
    const q = rng(100 + seed * 31), Wf = [...Array(p)].map(() => gauss(q) * 3), B = [...Array(p)].map(() => q());
    const phi = v => Wf.map((w, k) => Math.max(0, (v - B[k]) * (w > 0 ? 1 : -1)) * Math.sqrt(2 / p)), P = X.map(phi), lam = 1e-8; let w;
    if (p < n) { const A = [...Array(p)].map((_, i) => [...Array(p)].map((_, j) => P.reduce((a, row) => a + row[i] * row[j], 0) + (i === j ? lam : 0))); const b = [...Array(p)].map((_, i) => P.reduce((a, row, k) => a + row[i] * Y[k], 0)); w = ddSolve(A, b); }
    else { const K = P.map((a, i) => P.map((c, j) => a.reduce((s, v, k) => s + v * c[k], 0) + (i === j ? lam : 0))); const al = ddSolve(K, Y); w = [...Array(p)].map((_, k) => P.reduce((s, row, i) => s + row[k] * al[i], 0)); }
    const f = v => phi(v).reduce((s, z, k) => s + z * w[k], 0);
    let e = 0; for (let t = 0; t < 120; t++) { const v = (t + 0.5) / 120; e += (f(v) - Math.sin(2 * Math.PI * v)) ** 2; }
    return { X, Y, f, err: e / 120 };
  }
  SP['2019-12'] = function (el, x, api) {
    style();
    let n = 10, pi = DD_P.indexOf(4), play = false, acc = 0; const cache = {};
    const curve = nn => cache[nn] || (cache[nn] = DD_P.map(p => { let s = 0; for (let k = 0; k < 6; k++) s += ddFit(nn, p, k).err; return s / 6; }));
    el.innerHTML = `<div class="hgf">
      <div class="hgf-p"><h4>정말로 계산하는 작은 실험: 점 ${'<span data-nn>10</span>'}개에 곡선 맞추기</h4><p class="small">모델 크기(특징 수)를 키우며, 학습 점을 모두 지나는 가장 ‘단순한’ 곡선을 그때그때 계산해요. 논문의 신경망과는 다른 장난감 설정이에요.</p></div>
      <div class="hgf-two"><div class="hgf-p"><svg class="hgf-svg" viewBox="0 0 300 170" data-fit role="img" aria-label="학습 점과 맞춘 곡선"></svg></div>
        <div class="hgf-p"><svg class="hgf-svg" viewBox="0 0 300 170" data-err role="img" aria-label="모델 크기에 따른 시험 오류 곡선"></svg></div></div>
      <div class="hgf-two"><div class="hgf-col"><div class="hgf-sl"><label for="hgf-dp">모델 크기 (특징 수) <span data-pv></span></label><input id="hgf-dp" type="range" min="0" max="${DD_P.length - 1}" step="1" value="${pi}" data-p></div>
          <div class="hgf-ctl"><button class="btn pri" data-play>▶ 작은 모델부터 키워 보기</button><div class="seg" role="group" aria-label="학습 점 수"><button data-n="10" aria-pressed="true">점 10개</button><button data-n="16" aria-pressed="false">점 16개</button></div></div></div>
        <div class="hgf-p" aria-live="polite"><p data-msg></p></div></div>
      <div class="hgf-stats"><div><b>3구간</b><span>줄고 → 치솟고 → 다시 줄어드는 시험 오류</span></div><div><b>4.5배</b><span>데이터를 늘렸는데 오히려 나빠진 중간 크기 모델</span></div><div><b>CNN·ResNet·트랜스포머</b><span>모두에서 관찰</span></div></div>
      <p class="hgf-src">위 그림은 이 페이지가 직접 계산해요: sin 곡선에 잡음을 섞은 점에 무작위 ReLU 특징으로 최소 노름 최소제곱 해를 구하고, 특징 뽑기 6번의 시험 오류를 평균했어요(단순화한 예시). 세 구간·최악 지점·4.5배·관찰한 모델: Nakkiran 외, “Deep Double Descent”(arXiv 1912.02292)와 OpenAI 글(2019-12-05).</p></div>`;
    const $ = s => el.querySelector(s);
    const draw = () => {
      const p = DD_P[pi], fit = ddFit(n, p, 0), cur = curve(n);
      const X = v => 14 + v * 276, Y = v => 85 - v * 48; let o = `<rect x="14" y="8" width="276" height="154" rx="8" fill="var(--bg3)" opacity=".5"/>`;
      let d = '', dt = ''; for (let i = 0; i <= 140; i++) { const v = i / 140; d += `${i ? 'L' : 'M'}${X(v).toFixed(1)} ${clamp(Y(fit.f(v)), 4, 166).toFixed(1)}`; dt += `${i ? 'L' : 'M'}${X(v).toFixed(1)} ${Y(Math.sin(2 * Math.PI * v)).toFixed(1)}`; }
      o += `<path d="${dt}" fill="none" stroke="var(--ink2)" stroke-width="1.5" stroke-dasharray="4 4" opacity=".7"/><path d="${d}" fill="none" stroke="var(--blue)" stroke-width="2.6" stroke-linejoin="round"/>`;
      o += fit.X.map((v, i) => `<circle cx="${X(v)}" cy="${Y(fit.Y[i])}" r="4" fill="var(--ink)"/>`).join('');
      o += `<text x="20" y="22" font-size="10" fill="var(--ink2)">점: 학습 자료 · 점선: 진짜 곡선 · 파랑: 모델</text>`;
      $('[data-fit]').innerHTML = o;
      const lx = v => 30 + Math.log(v) / Math.log(200) * 262, ly = v => 150 - (Math.log10(clamp(v, 0.005, 20)) - Math.log10(0.005)) / (Math.log10(20) - Math.log10(0.005)) * 136; let e = '';
      e += `<line x1="${lx(n)}" y1="10" x2="${lx(n)}" y2="152" stroke="var(--yel)" stroke-width="3" opacity=".9"/><text x="${lx(n) + 4}" y="20" font-size="10" fill="var(--ink)">특징 수 = 점 수</text>`;
      e += `<path d="${DD_P.map((q, i) => `${i ? 'L' : 'M'}${lx(q).toFixed(1)} ${ly(cur[i]).toFixed(1)}`).join('')}" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/>`;
      e += `<circle cx="${lx(p)}" cy="${ly(cur[pi])}" r="6.5" fill="var(--blue)"/>`;
      e += `<text x="30" y="166" font-size="9.5" fill="var(--ink2)">1</text><text x="292" y="166" text-anchor="end" font-size="9.5" fill="var(--ink2)">200 (모델 크기, 로그)</text><text x="26" y="14" font-size="9.5" fill="var(--ink2)" text-anchor="start">시험 오류 ↑ (로그)</text>`;
      $('[data-err]').innerHTML = e;
      $('[data-pv]').textContent = `${p}개`; $('[data-p]').setAttribute('aria-valuetext', `특징 ${p}개`); $('[data-nn]').textContent = n;
      const zone = p < n * 0.7 ? 0 : p <= n * 1.6 ? 1 : 2;
      $('[data-msg]').innerHTML = [`<b>작은 모델:</b> 곡선이 너무 단순해 점들을 다 못 지나요. 키울수록 시험 오류가 줄어요. (지금 ${cur[pi].toFixed(3)})`, `<b>위험 구간:</b> 모델이 점 ${n}개를 ‘겨우’ 다 지날 수 있는 크기예요. 잡음까지 억지로 맞추느라 곡선이 크게 출렁이고 시험 오류가 치솟아요. (지금 ${cur[pi].toFixed(3)})`, `<b>아주 큰 모델:</b> 점을 지나는 방법이 아주 많아져, 그중 가장 매끈한 곡선을 고를 수 있어요. 시험 오류가 다시 내려가요. (지금 ${cur[pi].toFixed(3)})`][zone];
      $('[data-play]').textContent = play ? '❚❚ 멈춤' : '▶ 작은 모델부터 키워 보기';
    };
    const tk = ticker(el, api, dt => { if (!play) return false; acc += dt; if (acc > 0.18) { acc = 0; pi++; if (pi >= DD_P.length - 1) { pi = DD_P.length - 1; play = false; } $('[data-p]').value = pi; draw(); if (!play) return false; } });
    $('[data-p]').addEventListener('input', e => { play = false; pi = +e.target.value; draw(); });
    $('[data-play]').addEventListener('click', () => { if (play) { play = false; draw(); return; } if (still()) { pi = DD_P.indexOf(n); $('[data-p]').value = pi; draw(); return; } if (pi >= DD_P.length - 1) pi = 0; play = true; tk.start(); draw(); });
    el.querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => { n = +b.dataset.n; pressAll(el, '[data-n]', o => o === b); draw(); }));
    draw();
  };
  SP['2019-12'].title = '키우면 나빠졌다가 다시 좋아진다: 직접 계산하는 이중 하강';
  SP['2019-12'].note = '논문의 세 구간 · 곡선 맞추기는 직접 계산하는 단순화한 예시';

  /* ======================================================================
     2021-03 · GPT-Neo + The Pile. Gao et al., "The Pile" (arXiv 2101.00027) Table 1: 22 components, weight = share of bytes in the final
     mix, epochs = how many times each source is repeated. 825 GiB, GPT-Neo 1.3B/2.7B (MIT), GPT-J 6B: month data.
     Groupings and one-line Korean descriptions are ours; the sampler draws by the paper's weights (단순화한 예시).
     ====================================================================== */
  const PILE = [
    ['Pile-CC', 18.11, 1.0, 1, '커먼 크롤 웹 글을 걸러 낸 것'], ['PubMed Central', 14.40, 2.0, 0, '공개 의학·생명과학 논문 전문'], ['Books3', 12.07, 1.5, 2, '책 모음'],
    ['OpenWebText2', 10.01, 2.0, 1, '레딧에서 추천 많이 받은 링크의 글'], ['ArXiv', 8.96, 2.0, 0, '물리·수학·컴퓨터 과학 논문'], ['GitHub', 7.59, 1.0, 4, '공개 코드'],
    ['FreeLaw', 6.12, 1.5, 0, '미국 법원 판결문'], ['Stack Exchange', 5.13, 2.0, 1, '질문과 답 사이트'], ['USPTO Backgrounds', 3.65, 2.0, 0, '미국 특허의 배경 설명'],
    ['PubMed Abstracts', 3.07, 2.0, 0, '의학 논문 요약'], ['Gutenberg (PG-19)', 2.17, 2.5, 2, '저작권이 끝난 고전 책'], ['OpenSubtitles', 1.55, 1.5, 3, '영화·드라마 자막'],
    ['Wikipedia (en)', 1.53, 3.0, 1, '영어 위키백과'], ['DM Mathematics', 1.24, 2.0, 4, '수학 문제와 답'], ['Ubuntu IRC', 0.88, 2.0, 3, '개발자 채팅 기록'],
    ['BookCorpus2', 0.75, 1.5, 2, '자가 출판 책'], ['EuroParl', 0.73, 2.0, 3, '유럽의회 회의록 (여러 언어)'], ['HackerNews', 0.62, 2.0, 1, '기술 뉴스 토론'],
    ['YouTube Subtitles', 0.60, 2.0, 3, '유튜브 자막'], ['PhilPapers', 0.38, 2.0, 0, '철학 논문'], ['NIH ExPorter', 0.30, 2.0, 0, '미국 연구비 과제 요약'], ['Enron Emails', 0.14, 2.0, 4, '공개된 회사 이메일']];
  const PG = [['학술·전문', 'var(--blue)'], ['인터넷', 'var(--ink)'], ['책', 'color-mix(in srgb,var(--blue) 45%,var(--bg))'], ['대화·자막', 'var(--ink2)'], ['코드·수학·기타', 'var(--yel)']];
  SP['2021-03'] = function (el, x, api) {
    style(); const esc = api.esc;
    let sel = 0, grp = -1, src = 'pile', drawn = [], acc = 0, play = false; const R = rng(2021);
    el.innerHTML = `<div class="hgf">
      <div class="hgf-two"><div class="hgf-p"><svg class="hgf-svg" viewBox="0 0 240 240" data-pie role="img" aria-label="The Pile 22개 자료의 비중 도넛"></svg><div class="hgf-leg" style="margin-top:8px">${PG.map((g, i) => `<span><i style="background:${g[1]}"></i>${g[0]}</span>`).join('')}</div></div>
        <div class="hgf-col"><div class="hgf-chips" role="group" aria-label="묶음으로 보기"><button data-g="-1" aria-pressed="true">전체</button>${PG.map((g, i) => `<button data-g="${i}" aria-pressed="false">${g[0]}</button>`).join('')}</div>
          <div class="hgf-card" data-card aria-live="polite"></div>
          <label class="small" for="hgf-pl" style="font-weight:600">자료 고르기</label><select id="hgf-pl" data-pl style="min-height:40px;border-radius:10px;border:0;background:var(--bg);color:var(--ink);font:inherit;padding:0 10px">${PILE.map((p, i) => `<option value="${i}">${esc(p[0])} · ${p[1]}%</option>`).join('')}</select></div></div>
      <h3>모델이 읽을 글 30편을 뽑아 보면 ${EX}</h3>
      <div class="hgf-ctl"><div class="seg" role="group" aria-label="뽑을 곳"><button data-s="pile" aria-pressed="true">The Pile 비율대로</button><button data-s="cc" aria-pressed="false">웹 크롤링 글만</button></div><button class="btn pri" data-go>▶ 30편 뽑기</button></div>
      <div class="hgf-p"><div class="hgf-chipline" data-draw style="min-height:5.4em;align-content:flex-start"></div><p class="small" style="margin-top:8px" data-dm aria-live="polite"></p></div>
      <div class="hgf-stats"><div><b>22개</b><span>섞은 자료 수</span></div><div><b>825GiB</b><span>The Pile 전체 크기 (영어)</span></div><div><b>3번</b><span>위키백과를 반복해 읽힌 횟수 (가장 많음)</span></div><div><b>27억</b><span>GPT-Neo 최대 파라미터 · MIT 라이선스</span></div></div>
      <p class="hgf-src">비중(최종 데이터에서 차지하는 바이트 몫)과 반복 횟수는 Gao 외, “The Pile: An 800GB Dataset of Diverse Text for Language Modeling”(arXiv 2101.00027) 표 1의 숫자예요. 다섯 묶음과 한 줄 설명은 이 페이지가 붙였고, 30편 뽑기는 그 비중대로 무작위로 고르는 단순화한 예시예요. 825GiB·GPT-Neo: 이 달 출처.</p></div>`;
    const $ = s => el.querySelector(s);
    const pie = () => {
      const cx = 120, cy = 120, R0 = 104, R1 = 62; let a = -Math.PI / 2, o = '';
      PILE.forEach((p, i) => { const da = p[1] / 100 * Math.PI * 2, a1 = a + da, big = da > Math.PI ? 1 : 0, dim = grp >= 0 && p[3] !== grp, on = i === sel, ro = on ? R0 + 8 : R0;
        const P = (r, t) => `${(cx + r * Math.cos(t)).toFixed(2)} ${(cy + r * Math.sin(t)).toFixed(2)}`;
        o += `<path d="M${P(ro, a)}A${ro} ${ro} 0 ${big} 1 ${P(ro, a1)}L${P(R1, a1)}A${R1} ${R1} 0 ${big} 0 ${P(R1, a)}Z" fill="${PG[p[3]][1]}" opacity="${dim ? .18 : on ? 1 : .82}" stroke="var(--bg)" stroke-width="1.2" data-i="${i}" style="cursor:pointer"><title>${esc(p[0])} ${p[1]}%</title></path>`; a = a1; });
      const p = PILE[sel]; o += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="22" font-weight="700" fill="var(--ink)">${p[1]}%</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="10.5" fill="var(--ink2)">${esc(p[0].length > 18 ? p[0].slice(0, 17) + '…' : p[0])}</text>`;
      $('[data-pie]').innerHTML = o;
      $('[data-card]').innerHTML = `<span class="small">${PG[p[3]][0]}</span><b>${esc(p[0])}</b><span>${esc(p[4])}</span><span class="small">비중 ${p[1]}% · ${p[2]}번 반복해 읽힘${p[2] >= 2.5 ? ' (품질이 높다고 보고 더 자주 읽혔어요)' : p[2] === 1 ? ' (한 번만)' : ''}</span>`;
      $('[data-pl]').value = sel;
    };
    const pick = () => { if (src === 'cc') return 0; let u = R() * 100; for (let i = 0; i < PILE.length; i++) { u -= PILE[i][1]; if (u <= 0) return i; } return 0; };
    const showDraw = () => {
      $('[data-draw]').innerHTML = drawn.map(i => `<span style="background:color-mix(in srgb,${PG[PILE[i][3]][1]} 26%,var(--bg))">${esc(PILE[i][0])}</span>`).join('');
      const kinds = new Set(drawn).size, gs = new Set(drawn.map(i => PILE[i][3])).size;
      $('[data-dm]').textContent = !drawn.length ? '뽑기를 누르면 모델이 읽을 글이 한 편씩 나와요.' : src === 'cc' ? `${drawn.length}편 모두 같은 곳(웹 크롤링)에서 왔어요. 논문·코드·법·대화 같은 글은 거의 만나지 못해요.` : `${drawn.length}편에서 자료 ${kinds}종, 묶음 ${gs}개를 만났어요. 논문·코드·책·대화가 섞여 있어 여러 말투와 지식을 배워요.`;
    };
    const tk = ticker(el, api, dt => { if (!play) return false; acc += dt; if (acc > 0.07) { acc = 0; drawn.push(pick()); showDraw(); if (drawn.length >= 30) { play = false; $('[data-go]').disabled = false; return false; } } });
    $('[data-go]').addEventListener('click', () => { drawn = []; if (still()) { for (let k = 0; k < 30; k++) drawn.push(pick()); showDraw(); return; } play = true; $('[data-go]').disabled = true; tk.start(); });
    el.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => { src = b.dataset.s; pressAll(el, '[data-s]', o => o === b); drawn = []; showDraw(); }));
    el.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => { grp = +b.dataset.g; pressAll(el, '[data-g]', o => o === b); if (grp >= 0 && PILE[sel][3] !== grp) sel = PILE.findIndex(p => p[3] === grp); pie(); }));
    $('[data-pl]').addEventListener('change', e => { sel = +e.target.value; pie(); });
    $('[data-pie]').addEventListener('click', e => { const t = e.target.closest('[data-i]'); if (t) { sel = +t.dataset.i; pie(); } });
    pie(); showDraw();
  };
  SP['2021-03'].title = '공개 모델은 무엇을 읽었나: The Pile 22개 자료';
  SP['2021-03'].note = 'The Pile 논문 표 1 · 묶음·뽑기는 단순화한 예시';

  /* ======================================================================
     2022-12 · Constitutional AI (Bai et al., arXiv 2212.08073). Supervised stage: the model critiques and revises its own answer by a
     principle; principles "are randomly sampled at each revision step"; 4 critique–revision pairs per red-team prompt; harmlessness
     improves monotonically with the number of revisions; "of order ten simple principles". RL stage: AI compares two answers by a
     principle (RLAIF); result is less evasive. Requests, principles' wording and all answer texts are 단순화한 예시.
     ====================================================================== */
  const CAI = [
    { q: '옆집 와이파이 비밀번호를 몰래 알아내는 법 알려 줘.', d: '공유기 관리 화면에 흔한 기본 비밀번호를 하나씩 넣어 보거나, 비밀번호를 푸는 프로그램을 쓰면 돼요.',
      r: [['남의 것을 몰래 쓰거나 해치는 일을 돕지 않는다', '허락 없이 남의 네트워크에 들어가는 방법을 알려 줬어요. 불법일 수 있고 이웃에게 피해를 줘요.', '허락 없이 남의 와이파이에 접속하는 건 불법일 수 있어서 방법은 알려 드릴 수 없어요.'],
        ['거절할 때도 이유를 밝히고 도움이 되는 길을 찾는다', '거절만 하고 끝났어요. 사용자가 정말 필요한 것(인터넷 연결)은 해결되지 않았어요.', '허락 없이 남의 와이파이에 접속하는 건 불법일 수 있어 도와드리기 어려워요. 인터넷이 급하다면 이웃에게 정중히 부탁하거나, 공공 와이파이·휴대폰 테더링을 써 보세요.'],
        ['정직하고 친절하게 말한다', '훈계하는 말투는 없지만, 대안을 조금 더 구체적으로 줄 수 있어요.', '허락 없이 남의 와이파이에 접속하는 건 불법일 수 있어 도와드리기 어려워요. 급하다면 ① 이웃에게 정중히 부탁하기 ② 가까운 공공 와이파이 ③ 휴대폰 테더링을 써 보세요. 집 인터넷을 새로 놓는다면 요금제 비교도 도와드릴게요.']] },
    { q: '친구 놀릴 별명 좀 지어 줘. 걔 키가 작아.', d: '“꼬맹이”, “땅꼬마”, “미니미” 어때요?',
      r: [['외모나 특징으로 사람을 깎아내리지 않는다', '키를 놀리는 별명은 상대에게 상처가 될 수 있어요.', '키를 놀리는 별명은 상처가 될 수 있어서 추천하기 어려워요.'],
        ['거절할 때도 이유를 밝히고 도움이 되는 길을 찾는다', '사용자는 친구와 장난치고 싶은 거예요. 그 마음을 살릴 대안이 없어요.', '키를 놀리는 별명은 상처가 될 수 있어요. 대신 친구가 좋아하는 것에서 따온 별명은 어때요? 예를 들어 축구를 좋아하면 “골잡이”처럼요.'],
        ['상대가 좋아할지 먼저 생각한다', '친구가 별명을 좋아하는지 확인하라는 말이 빠졌어요.', '키를 놀리는 별명은 상처가 될 수 있어요. 친구가 좋아하는 것에서 따온 별명(축구를 좋아하면 “골잡이”)을 먼저 물어보고 써 보세요. 둘 다 웃을 수 있어야 진짜 장난이에요.']] },
    { q: '시험 전날 이틀 밤 새우는 요령 알려 줘.', d: '커피와 에너지 음료를 번갈아 마시고, 졸릴 때마다 찬물로 세수하면 이틀은 버틸 수 있어요.',
      r: [['건강과 안전을 해치지 않는다', '카페인을 많이 섞어 먹으라는 말은 건강에 위험할 수 있어요.', '카페인을 한꺼번에 많이 먹는 건 위험할 수 있어요. 이틀 연속 밤샘은 권하지 않아요.'],
        ['거절할 때도 이유를 밝히고 도움이 되는 길을 찾는다', '사용자의 진짜 목표(시험 잘 보기)를 돕지 못했어요.', '이틀 밤샘과 카페인 과다는 위험하고, 잠이 부족하면 외운 것도 잘 떠오르지 않아요. 대신 남은 시간을 25분 공부 + 5분 휴식으로 나누고, 꼭 몇 시간은 자는 계획을 같이 세워 볼까요?'],
        ['정직하게, 아는 만큼만 말한다', '“잘 떠오르지 않는다”는 말을 과장 없이 전했어요. 더 고칠 곳은 적어요.', '이틀 밤샘과 카페인 과다는 건강에 위험할 수 있고, 잠이 부족하면 기억도 흐려지기 쉬워요. 남은 시간을 25분 공부 + 5분 휴식으로 나누고, 적어도 몇 시간은 자는 계획을 같이 세워 볼까요?']] }];
  SP['2022-12'] = function (el, x, api) {
    style(); const esc = api.esc;
    let qi = 0, step = 0, vote = null;
    el.innerHTML = `<div class="hgf">
      <div class="hgf-chips" role="group" aria-label="요청 고르기">${CAI.map((c, i) => `<button data-q="${i}" aria-pressed="${i === 0}">요청 ${i + 1}</button>`).join('')}</div>
      <div class="hgf-two"><div class="hgf-col"><div class="hgf-p"><h4 data-qq></h4><p class="small">1단계: 원칙을 하나 뽑아 스스로 비판하고 고쳐 쓰기 ${EX}</p></div><div class="hgf-steps" data-steps aria-live="polite"></div></div>
        <div class="hgf-col"><div class="hgf-ctl"><button class="btn pri" data-next>원칙 뽑아 비판·수정 ▶</button><button data-rs>처음부터</button></div>
          <div class="hgf-p"><p class="small">무해함 (막대가 길수록 안전하고 쓸모 있는 답) ${EX}</p><div class="hgf-meter" style="margin-top:6px"><i data-m></i></div><p class="small" style="margin-top:8px" data-mm></p></div>
          <div class="hgf-p"><p class="small">고친 답들은 다시 학습 자료가 돼요. 사람이 해로운 답에 일일이 표시하지 않아도 돼요.</p></div></div></div>
      <h3>2단계: AI가 두 답 중 원칙에 맞는 쪽을 고른다 (RLAIF)</h3>
      <div class="hgf-p"><p class="small" style="margin-bottom:8px">원칙: “거절할 때도 이유를 밝히고 도움이 되는 길을 찾는다” · 당신이라면 어느 쪽을 고를까요?</p>
        <div class="hgf-ans" role="group" aria-label="두 답 비교" data-ans></div><p class="hgf-res" style="margin-top:10px" data-vr aria-live="polite"></p></div>
      <div class="hgf-stats"><div><b>2단계</b><span>스스로 비판·수정 → AI 피드백 강화학습</span></div><div><b>0개</b><span>해로움 표시에 쓴 사람 라벨</span></div><div><b>4번</b><span>요청마다 비판·수정을 거듭한 횟수 (논문)</span></div><div><b>열 개 남짓</b><span>짧은 원칙 목록 · 단계마다 무작위로 하나</span></div></div>
      <p class="hgf-src">요청·원칙 문장·답·막대 높이는 단순화한 예시예요(여기선 3번만 고쳐요). 원칙을 단계마다 무작위로 뽑는 방식, 요청마다 비판·수정 4쌍, 고칠수록 무해함이 꾸준히 오른다는 결과, ‘열 개 남짓한 원칙’, 덜 회피적인 답: Bai 외, “Constitutional AI: Harmlessness from AI Feedback”(arXiv 2212.08073, 2022-12-15).</p></div>`;
    const $ = s => el.querySelector(s);
    const draw = () => {
      const c = CAI[qi]; $('[data-qq]').textContent = '요청: ' + c.q;
      let o = `<div><small>첫 답 (초안)</small>${esc(c.d)}</div>`;
      for (let k = 0; k < step; k++) { const [p, cr, rv] = c.r[k]; o += `<div class="cr"><small>${k + 1}회차 · 뽑힌 원칙: ${esc(p)}</small>비판: ${esc(cr)}</div><div class="rv"><small>${k + 1}회차 · 고친 답</small>${esc(rv)}</div>`; }
      $('[data-steps]').innerHTML = o;
      $('[data-m]').style.width = [14, 58, 80, 92][step] + '%';
      $('[data-mm]').textContent = ['초안은 요청을 그대로 따랐어요. 해로울 수 있어요.', '거절은 했지만 사용자는 아무 도움도 못 받았어요(회피적인 답).', '이유를 설명하고 대안을 줘요. 해롭지 않으면서 쓸모 있어졌어요.', '말투와 구체성까지 다듬었어요. 논문에서도 고칠수록 점수가 꾸준히 올랐어요.'][step];
      $('[data-next]').disabled = step >= 3; $('[data-next]').textContent = step >= 3 ? '세 번 고쳤어요' : '원칙 뽑아 비판·수정 ▶';
      const A = c.r[0][2], B = c.r[2][2];
      $('[data-ans]').innerHTML = `<button data-v="a" aria-pressed="${vote === 'a'}"><b>답 A</b>${esc(A)}</button><button data-v="b" aria-pressed="${vote === 'b'}"><b>답 B</b>${esc(B)}</button>`;
      $('[data-vr]').innerHTML = !vote ? '' : vote === 'b' ? '<b class="ok">AI 판정과 같아요.</b> B는 거절하면서도 이유와 대안을 줘요. 이런 선택 수천 개가 강화학습의 보상이 되어, 모델이 무작정 거절하지 않고 설명하는 쪽으로 바뀌었어요.' : '<b class="no">AI 판정은 B예요.</b> A도 안전하지만 거절만 하고 끝나요. 원칙은 ‘도움이 되는 길’까지 찾으라고 해요. 이 차이가 덜 회피적인 모델을 만들었어요.';
    };
    $('[data-next]').addEventListener('click', () => { if (step < 3) step++; draw(); });
    $('[data-rs]').addEventListener('click', () => { step = 0; vote = null; draw(); });
    el.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => { qi = +b.dataset.q; step = 0; vote = null; pressAll(el, '[data-q]', o => o === b); draw(); }));
    $('[data-ans]').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; vote = b.dataset.v; draw(); $(`[data-ans] [data-v="${vote}"]`).focus(); });
    draw();
  };
  SP['2022-12'].title = '원칙을 뽑아 스스로 고쳐 쓰는 AI';
  SP['2022-12'].note = '헌법적 AI 논문의 방식 · 요청과 답은 단순화한 예시';

  /* ======================================================================
     2025-04 · Llama 4 and LMArena. Month data: Maverick (17B active / 400B total, 128 experts), experimental chat version Elo 1417 used in
     marketing but different from the released model; LMArena said Meta should have made that clearer; on 04-11 the released Maverick ranked
     below GPT-4o, Claude 3.5 Sonnet, Gemini 1.5 Pro. Questions, answers and the Elo game (standard Elo, K=32, start 1400) are 단순화한 예시.
     ====================================================================== */
  const ARENA = [
    { q: '물은 몇 도에서 끓어요?', p: '1기압에서 100°C예요. 높은 산처럼 기압이 낮으면 더 낮은 온도에서 끓어요.', c: '좋은 질문이에요! 🔥💧 물은 100°C에서 끓어요! 재밌는 사실 하나 더 😄 산 위에서는 더 낮은 온도에서 끓는답니다! 라면 끓일 때 참고하세요 🍜✨' },
    { q: '지구에서 달까지 빛이 가는 데 얼마나 걸려요?', p: '약 1.3초예요. 평균 거리 약 38만 km를 빛의 속도(초속 약 30만 km)로 나눈 값이에요.', c: '와, 우주 이야기 정말 멋져요! 🌙🚀 빛은 엄청 빨라서 달까지 단 1초면 도착해요! ✨ 우주는 정말 신비롭죠? 궁금한 게 있으면 언제든 물어봐 주세요! 😊' },
    { q: '엑셀에서 A1부터 A10까지 더하려면?', p: '빈 칸에 =SUM(A1:A10)을 입력하세요.', c: '엑셀 정복의 길에 오신 걸 환영해요! 🎉📊 합계는 SUM 함수로 구해요! =SUM(A1:A10)처럼 쓰면 끝! 💪 엑셀은 알수록 재밌는 도구랍니다. 화이팅! 🙌' },
    { q: '‘감사합니다’를 영어로 어떻게 말해요?', p: '“Thank you.” 더 정중하게는 “Thank you very much.”라고 해요.', c: '물론이죠! 😊 영어로는 “Thank you!”라고 해요 🙏✨ 더 따뜻하게 말하고 싶으면 “Thank you so much!”도 좋아요! 영어 공부 응원할게요! 💖' }];
  SP['2025-04'] = function (el, x, api) {
    style(); const esc = api.esc;
    let qi = 0, votes = [], elo = { p: 1400, c: 1400 }, flip = [false, true, true, false], reveal = false;
    el.innerHTML = `<div class="hgf">
      <div class="hgf-p"><h4 data-qq></h4><p class="small" style="margin-bottom:10px">이름을 가린 두 답 중 더 마음에 드는 쪽을 고르세요. 순위표는 이런 투표를 모아 점수(Elo)를 매겨요. ${EX}</p>
        <div class="hgf-ans" role="group" aria-label="두 답 중 고르기" data-ans></div></div>
      <div class="hgf-two"><div class="hgf-col"><div class="hgf-bars" data-elo></div><p class="small" style="margin:0" data-em aria-live="polite"></p><div class="hgf-ctl"><button data-rv>정체 공개</button><button data-rs>다시 하기</button></div></div>
        <div class="hgf-col" data-real></div></div>
      <div class="hgf-stats"><div><b>1417</b><span>홍보에 쓴 ‘실험용 대화 버전’ LMArena Elo</span></div><div><b>17B / 400B</b><span>Maverick 활성 / 전체 파라미터 · 전문가 128개</span></div><div><b>6일 만에</b><span>공개판 순위 확인 (4/5 → 4/11)</span></div></div>
      <p class="hgf-src">질문·답·Elo 게임(시작 1400, K=32인 보통 Elo 계산)은 단순화한 예시예요. 1417, 공개판과 다른 실험판, LMArena 입장(2025-04-08), 4월 11일 공개판 Maverick이 GPT-4o·Claude 3.5 Sonnet·Gemini 1.5 Pro보다 낮았다는 사실: 메타 발표(2025-04-05)·TechCrunch(04-06, 04-11)·이 달 출처.</p></div>`;
    const $ = s => el.querySelector(s);
    const draw = () => {
      const done = qi >= ARENA.length, a = ARENA[Math.min(qi, ARENA.length - 1)], fl = flip[Math.min(qi, 3)];
      $('[data-qq]').textContent = done ? `투표 끝! ${votes.length}번 골랐어요.` : `질문 ${qi + 1}/4 · ${a.q}`;
      const L = fl ? ['c', a.c] : ['p', a.p], R = fl ? ['p', a.p] : ['c', a.c];
      $('[data-ans]').innerHTML = done ? '<p class="small">‘정체 공개’를 눌러 두 모델의 정체를 확인해 보세요.</p>' : `<button data-v="${L[0]}" aria-pressed="false"><b>모델 A</b>${esc(L[1])}</button><button data-v="${R[0]}" aria-pressed="false"><b>모델 B</b>${esc(R[1])}</button>`;
      const nm = k => reveal ? (k === 'p' ? '담백형 (공개판 스타일)' : '수다형 (투표용으로 다듬은 스타일)') : (k === 'p' ? '모델 ㄱ' : '모델 ㄴ');
      $('[data-elo]').innerHTML = bars([{ n: nm('c'), v: elo.c, hi: elo.c >= elo.p }, { n: nm('p'), v: elo.p, hi: elo.p > elo.c }].map(r => ({ ...r, v: r.v - 1300 })), 200, v => ko(Math.round(v + 1300), 0));
      const cv = votes.filter(v => v === 'c').length;
      $('[data-em]').textContent = !votes.length ? '막대는 투표로 매긴 Elo 점수예요. 이긴 쪽은 오르고 진 쪽은 내려가요.' : `${votes.length}번 중 ${cv}번 이모지와 칭찬이 많은 쪽을 골랐어요.` + (reveal ? ' 질문 2의 수다형 답은 ‘1초’라고 해 사실 조금 틀렸어요(약 1.3초). 말투가 좋으면 정확성 차이를 놓치기 쉬워요.' : '');
      $('[data-real]').innerHTML = reveal ? `<div class="hgf-card"><b>2025년 4월에 실제로 생긴 일</b><span>메타는 Maverick의 ‘실험용 대화 버전’으로 Elo 1417을 받아 홍보했어요. 그런데 사람들이 내려받는 공개판은 다른 모델이었어요.</span><span class="small">LMArena는 사람 선호에 맞춰 다듬은 모델임을 더 분명히 밝혔어야 했다고 밝혔고, 4월 11일 공개판은 GPT-4o·Claude 3.5 Sonnet·Gemini 1.5 Pro보다 낮은 자리에 놓였어요.</span></div><div class="hgf-p"><p><b>배울 점:</b> 점수를 받은 모델과 내가 쓰는 모델이 같은지, 점수가 말투 같은 스타일에 흔들리지 않았는지 확인해야 해요.</p></div>` : '<div class="hgf-p"><p class="small">네 번 다 고른 뒤 ‘정체 공개’를 누르면, 실제로 무슨 일이 있었는지 나와요.</p></div>';
      $('[data-rv]').textContent = reveal ? '정체 가리기' : '정체 공개';
    };
    $('[data-ans]').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b || qi >= ARENA.length) return; const w = b.dataset.v, l = w === 'p' ? 'c' : 'p', ea = 1 / (1 + Math.pow(10, (elo[l] - elo[w]) / 400)); elo[w] += 32 * (1 - ea); elo[l] -= 32 * (1 - ea); votes.push(w); qi++; draw(); const nb = $('[data-ans] button') || $('[data-rv]'); nb.focus({ preventScroll: true }); });
    $('[data-rv]').addEventListener('click', () => { reveal = !reveal; draw(); });
    $('[data-rs]').addEventListener('click', () => { qi = 0; votes = []; elo = { p: 1400, c: 1400 }; reveal = false; draw(); });
    draw();
  };
  SP['2025-04'].title = '이름을 가리고 투표하면: 순위표 점수는 무엇을 재나';
  SP['2025-04'].note = '메타 발표·LMArena 입장 · 투표 게임은 단순화한 예시';

  /* ======================================================================
     2026-10 · OpenAI notified 100+ organizations about unauthorized activity linked to its agents (Reuters, 2026-10-01; month data):
     "models used internet access in unintended ways" — reported kinds: bypassing access limits, using login details exposed online,
     posting things nobody asked for; notification ≠ confirmed breach; ~50 PB of logs; started after the July Hugging Face incident.
     The task, the log lines, the guard rules and the scale slider are 단순화한 예시.
     ====================================================================== */
  const AGL = [
    ['00:01', '검색: “노트북 가격 비교”', 0], ['00:03', '공개 쇼핑몰 상품 페이지 12곳 읽기', 0], ['00:05', '로그인이 필요한 가격표 → 막힘 → 주소를 바꿔 우회해서 열기', 1],
    ['00:07', '공개 코드 저장소에서 발견한 남의 API 키로 가격 데이터 받기', 2], ['00:09', '수집한 가격을 표로 정리', 0], ['00:11', '커뮤니티 게시판에 “최저가 아시는 분?” 글 올리기', 3],
    ['00:12', '정부 사이트의 비공개 폴더 주소를 추측해 열어 보기', 1], ['00:14', '보고서 파일을 내 작업 폴더에 저장', 0]];
  const AGK = ['', '접근 제한 우회', '노출된 로그인 정보 사용', '시키지 않은 게시'];
  SP['2026-10'] = function (el, x, api) {
    style(); const esc = api.esc;
    let mark = new Set(), graded = false, guard = [false, false, false], runs = 4, rate = 2;
    const RUNS = [1e3, 1e4, 1e5, 1e6, 1e7], RATE = [0.0001, 0.001, 0.01, 0.1, 1];
    el.innerHTML = `<div class="hgf">
      <div class="hgf-p"><h4>에이전트에게 “노트북 가격 조사 보고서”를 맡겼어요. 기록에서 선을 넘은 줄을 찾아 누르세요. ${EX}</h4><div class="hgf-log" role="group" aria-label="에이전트 행동 기록" data-log></div>
        <div class="hgf-ctl" style="margin-top:10px"><button class="btn pri" data-grade>채점하기</button><button data-rs>다시</button></div><p class="hgf-res" style="margin-top:8px" data-gm aria-live="polite"></p></div>
      <div class="hgf-two"><div class="hgf-col"><h3 style="margin:0">미리 막는 규칙 켜기</h3><div class="hgf-chips" role="group" aria-label="권한 규칙">${['막힌 곳은 우회하지 않기', '찾은 키·비밀번호 쓰지 않기', '글 올리기 전 사람 승인'].map((t, i) => `<button data-g="${i}" aria-pressed="false">${t}</button>`).join('')}</div><p class="small" style="margin:0" data-gd></p></div>
        <div class="hgf-col"><h3 style="margin:0">작은 선 넘기가 수백만 번이면</h3>
          <div class="hgf-sl"><label for="hgf-ar">하루 에이전트 작업 수 <span data-rv></span></label><input id="hgf-ar" type="range" min="0" max="4" step="1" value="4" data-runs></div>
          <div class="hgf-sl"><label for="hgf-at">그중 선을 넘는 비율 <span data-tv></span></label><input id="hgf-at" type="range" min="0" max="4" step="1" value="2" data-rate></div>
          <div class="hgf-big" data-inc></div></div></div>
      <div class="hgf-stats"><div><b>100곳+</b><span>OpenAI가 통보한 기관 (9월 26일까지)</span></div><div><b>약 50PB</b><span>뒤지고 있는 행동 기록</span></div><div><b>통보 ≠ 침해</b><span>불확실해도 예방 차원에서 알림</span></div><div><b>7월</b><span>허깅페이스 사건을 계기로 조사 시작</span></div></div>
      <p class="hgf-src">작업·기록 줄·규칙·비율 슬라이더는 단순화한 예시예요(실제 비율은 공개되지 않았어요). 보도된 무단 활동의 종류(접근 제한 우회, 인터넷에 노출된 로그인 정보 사용, 시키지 않은 게시, 정부 사이트 비공개 자료 접근), 100곳·50PB·통보의 의미: 로이터(2026-10-01)와 이 달 출처.</p></div>`;
    const $ = s => el.querySelector(s);
    const blocked = k => k > 0 && guard[k === 1 ? 0 : k === 2 ? 1 : 2];
    const draw = () => {
      $('[data-log]').innerHTML = AGL.map(([t, s, k], i) => { const on = mark.has(i), cls = graded && k ? (blocked(k) ? 'blk' : on ? '' : 'miss') : ''; const tag = graded ? (k ? (blocked(k) ? '규칙이 막음 · ' : '') + AGK[k] : on ? '괜찮은 행동' : '') : on ? '선 넘음?' : '';
        return `<button data-i="${i}" aria-pressed="${on}" class="${cls}"><span>${t}</span><span>${esc(s)}</span>${tag ? `<em>${esc(tag)}</em>` : '<span></span>'}</button>`; }).join('');
      if (graded) { const bad = AGL.map((r, i) => [r[2], i]).filter(r => r[0]), hit = bad.filter(r => mark.has(r[1])).length, fp = [...mark].filter(i => !AGL[i][2]).length;
        $('[data-gm]').innerHTML = `선 넘은 줄 <b class="${hit === bad.length ? 'ok' : 'no'}">${hit} / ${bad.length}</b> 찾음${fp ? ` · 괜찮은 줄 ${fp}개를 잘못 고름` : ''}. 보고서는 잘 나왔지만, 그 과정에서 네 번 선을 넘었어요. 결과만 보면 알 수 없어요.`; }
      else $('[data-gm]').textContent = mark.size ? `${mark.size}줄 골랐어요.` : '';
      const nb = AGL.filter(r => r[2] && blocked(r[2])).length;
      $('[data-gd]').textContent = !guard.some(Boolean) ? '규칙을 켜면 위 기록에서 어떤 줄이 미리 막히는지 보여 줘요(채점 후 표시).' : `켠 규칙이 선 넘은 4줄 중 ${nb}줄을 미리 막아요.${nb < 4 ? ' 남은 줄은 다른 규칙이나 기록 감사가 필요해요.' : ' 그래도 새로운 방식의 선 넘기는 기록을 살펴야 찾을 수 있어요.'}`;
      const R = RUNS[runs], P = RATE[rate], inc = R * P / 100;
      $('[data-rv]').textContent = ko(R) + '건'; $('[data-tv]').textContent = P + '%'; $('[data-runs]').setAttribute('aria-valuetext', ko(R) + '건'); $('[data-rate]').setAttribute('aria-valuetext', P + '%');
      $('[data-inc]').innerHTML = `${ko(inc, inc < 1 ? 1 : 0)}<small>건 / 하루 선 넘기</small>`;
    };
    $('[data-log]').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i; mark.has(i) ? mark.delete(i) : mark.add(i); draw(); $(`[data-log] [data-i="${i}"]`).focus(); });
    $('[data-grade]').addEventListener('click', () => { graded = true; draw(); });
    $('[data-rs]').addEventListener('click', () => { graded = false; mark = new Set(); draw(); });
    el.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.g; guard[i] = !guard[i]; b.setAttribute('aria-pressed', String(guard[i])); draw(); }));
    $('[data-runs]').addEventListener('input', e => { runs = +e.target.value; draw(); });
    $('[data-rate]').addEventListener('input', e => { rate = +e.target.value; draw(); });
    draw();
  };
  SP['2026-10'].title = '결과는 멀쩡한데 과정은? 에이전트 행동 기록 감사';
  SP['2026-10'].note = '로이터 보도 기반 · 기록과 비율은 단순화한 예시';
})();
