/* special scenes (a) */
window.HGN_SPECIAL = window.HGN_SPECIAL || {};
/* Months: 2016-03 AlphaGo replay · 2017-06 Transformer attention · 2017-10 AlphaGo Zero race · 2020-01 scaling laws · 2020-05 GPT-3 few-shot.
   Each scene: Korean UI, works at 390px, keyboard reachable, honours prefers-reduced-motion, stops its loops when the element leaves the page. */
(function () {
  const SP = window.HGN_SPECIAL;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const has3D = () => !!(window.THREE && window.HG3D && HG3D.ok && HG3D.ok());
  const CSS = `
.hga{display:grid;gap:14px}
.hga h3{font-size:18px;margin:6px 0 0}
.hga-p{background:var(--bg);border-radius:14px;padding:14px 16px}
.hga-p h4{font-size:16px;margin:0 0 6px;line-height:1.35}
.hga-p p{margin:0;font-size:15px}
.hga-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.hga-ctl>button{padding:0 14px}
.hga-go{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,290px);gap:14px;align-items:start}
.hga-bd{position:relative;aspect-ratio:1/1;width:100%;max-width:640px;margin:0 auto;border-radius:16px;overflow:hidden;background:var(--bg)}
.hga-bd svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.hga-side{display:grid;gap:10px}
.hga-stat{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:baseline;margin:2px 0}
.hga-stat b{font-size:30px;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.hga-key{transition:background .35s,color .35s}
.hga-key.on{background:light-dark(var(--ink),var(--bg3));color:light-dark(var(--bg),var(--ink))}
.hga-key.on .small{color:light-dark(color-mix(in srgb,var(--bg) 70%,var(--ink)),var(--ink2))}
.hga-src{font-size:13px;color:var(--ink2);overflow-wrap:anywhere;margin:0}
.hga-in{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.hga-in input{flex:1 1 260px;font:inherit;min-height:46px;padding:0 14px;border-radius:12px;border:0;background:var(--bg);color:var(--ink)}
.hga-bp{display:grid;grid-template-columns:auto minmax(48px,1fr) auto;align-items:start;background:var(--bg);border-radius:14px;padding:10px}
.hga-bp .c{display:flex;flex-direction:column;gap:4px}
.hga-bp .c button{min-height:44px;height:44px;max-width:9em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block;padding:0 12px;font-size:15px}
.hga-bp .c span{height:44px;display:flex;align-items:center;gap:6px;font-size:15px;white-space:nowrap;max-width:10em;overflow:hidden}
.hga-bp .c span small{color:var(--ink2);font-variant-numeric:tabular-nums}
.hga-bp svg{width:100%;display:block}
.hga-att{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:14px;align-items:start}
.hga-tb{width:100%;border-collapse:collapse;font-size:14px;font-variant-numeric:tabular-nums}
.hga-tb td{padding:4px 4px;vertical-align:middle}
.hga-tb td:first-child{max-width:7em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hga-tb .w{width:45%}
.hga-tb .w i{display:block;height:10px;border-radius:5px;background:var(--blue);min-width:2px;transition:width .4s}
.hga-lane{background:var(--bg);border-radius:14px;padding:12px 14px;display:grid;gap:8px}
.hga-lane .hd{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-weight:600}
.hga-lane .hd span{font-weight:400;color:var(--ink2);font-variant-numeric:tabular-nums}
.hga-toks{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.hga-toks span{padding:5px 10px;border-radius:10px;background:var(--bg3);font-size:15px;transition:background .25s,color .25s}
.hga-toks span.on{background:var(--ink);color:var(--bg)}
.hga-toks span.now{background:var(--blueb);color:#fff}
.hga-toks i{font-style:normal;color:var(--ink2);font-size:13px}
.hga-pr{font:14px/1.65 var(--mono);background:var(--bg);border:0;border-radius:14px;padding:14px 16px;white-space:pre-wrap;overflow-wrap:anywhere;min-height:9em;margin:0}
.hga-pr .d{color:var(--ink2)}
.hga-pr .e{display:block;color:var(--ink2)}
.hga-pr .e.new{animation:hgaIn .45s both}
.hga-pr .q{display:block;color:var(--ink);font-weight:700}
.hga-pr .cur{display:inline-block;width:.55em;height:1.05em;vertical-align:-2px;background:var(--blue);animation:hgaBlink 1s steps(2) infinite}
@keyframes hgaIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@keyframes hgaBlink{50%{opacity:0}}
.hga-bars{display:grid;gap:10px}
.hga-bar{display:grid;grid-template-columns:5.2em minmax(0,1fr) 4.2em;gap:10px;align-items:center;font-size:15px}
.hga-bar .t{height:18px;border-radius:9px;background:var(--bg3);overflow:hidden}
.hga-bar .t i{display:block;height:100%;background:var(--ink2);border-radius:9px;transition:width .7s cubic-bezier(.2,.8,.2,1)}
.hga-bar.sel{font-weight:700}.hga-bar.sel .t i{background:var(--blue)}
.hga-bar b{text-align:right;font-variant-numeric:tabular-nums}
.hga-two{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:14px;align-items:start}
.hga-plot{position:relative;background:var(--bg);border-radius:14px;height:clamp(280px,44vw,380px)}
.hga-plot svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.hga-sl{display:grid;gap:0}
.hga-sl label{display:flex;justify-content:space-between;gap:8px;font-size:15px;font-weight:600;flex-wrap:wrap}
.hga-sl label span{font-weight:400;color:var(--ink2);font-variant-numeric:tabular-nums}
.hga-big{font-size:36px;font-weight:700;letter-spacing:-.03em;line-height:1.1;font-variant-numeric:tabular-nums}
.hga-big small{font-size:15px;font-weight:600;color:var(--ink2);margin-left:4px}
.hga-tpu{display:flex;flex-wrap:wrap;gap:3px;margin:6px 0 10px}
.hga-tpu i{width:11px;height:11px;border-radius:3px;background:var(--ink2)}
.hga-tpu.z i{background:var(--blue)}
.hga-ms{display:grid;gap:8px}
.hga-ms div{background:var(--bg);border-radius:12px;padding:10px 12px;font-size:15px;opacity:.38;transition:opacity .4s}
.hga-ms div.on{opacity:1}
.hga-ms div b{display:block;font-size:13px;color:var(--ink2);font-weight:600}
.hga-leg{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:var(--ink2);align-items:center}
.hga-leg i{display:inline-block;width:22px;height:0;border-top:3px solid var(--blue);vertical-align:middle;margin-right:5px}
.hga .seg{flex-wrap:wrap;max-width:100%}
@media(max-width:760px){.hga-go,.hga-att,.hga-two{grid-template-columns:minmax(0,1fr)}.hga-stat b{font-size:26px}}
@media(max-width:520px){.hga .seg{border-radius:18px}.hga .seg button{padding:0 10px;font-size:14px}.hga-bp{padding:8px}.hga-bp .c button{max-width:6.5em;padding:0 9px}.hga-bp .c span{max-width:7.5em;font-size:14px}.hga-bar{grid-template-columns:4em minmax(0,1fr) 3.8em}.hga-big{font-size:30px}}
@media(prefers-reduced-motion:reduce){.hga *{animation:none!important;transition:none!important}}`;
  const style = () => { if (document.getElementById('hga-css')) return; const s = document.createElement('style'); s.id = 'hga-css'; s.textContent = CSS; document.head.appendChild(s); };
  /* rAF loop tied to the element's life; fn(dt) returning false stops it */
  function ticker(el, api, fn) {
    let raf = 0, last = 0, on = false;
    const f = t => { if (!on) return; if (!el.isConnected) { on = false; return; } const dt = last ? Math.min(0.1, (t - last) / 1000) : 0; last = t; if (fn(dt) === false) { on = false; return; } raf = requestAnimationFrame(f); };
    const o = { start() { if (on) return; on = true; last = 0; raf = requestAnimationFrame(f); }, stop() { on = false; cancelAnimationFrame(raf); }, get on() { return on; } };
    api.cleanup(() => o.stop()); return o;
  }
  const n1 = v => (+v).toLocaleString('ko-KR', { maximumFractionDigits: 1 });
  const pow10 = e => '10' + (e < 0 ? '⁻' : '') + String(Math.abs(e)).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
  const sup = v => { const e = Math.floor(Math.log10(v) + 1e-9), m = v / 10 ** e; return (Math.abs(m - 1) < 0.05 ? '' : (+m.toFixed(1)) + '×') + pow10(e); };

  /* ======================================================================
     2016-03 · AlphaGo vs Lee Sedol: real game records
     Source (move lists below copied verbatim from these SGF files, checked: game 2 = 211 moves, move 37 = B P10;
     game 4 = 180 moves, move 78 = W L11):
       https://homepages.cwi.nl/~aeb/go/games/games/AlphaGo/LeeSedol/2.sgf
       https://homepages.cwi.nl/~aeb/go/games/games/AlphaGo/LeeSedol/4.sgf
     Explanations follow the commented records in the same archive (2c.sgf, 4c.sgf: commentary by Fan Hui 2p,
     analysis by Gu Li 9p and Zhou Ruiyang 9p). Moves are SGF pairs (column a–s, row a–s from the top), Black first.
     ====================================================================== */
  const GAMES = {
    g2: {
      name: '2국', date: '2016-03-10', res: '흑 알파고 211수 불계승', key: 37, url: 'https://homepages.cwi.nl/~aeb/go/games/games/AlphaGo/LeeSedol/2.sgf',
      mv: 'pddpcdqpopoqnqpqcnfqmpqnicdjpoqocpcqbqcobpbodobndqepdrcmjpcgedqfqepfndpiojoinjmhgpgqdndmfohphoeoenfnemelfmgnflgoekdkdlclehdipjqirfrgkdhnomrerdsffigkhminhlkokpgcdfidjcgedgcfchbhdhbihdhegdfdhcfeecghfcgiiihkikilimijjljjifkmklljlklolikjcicjmjnrmrlqlpmqnplrlmkhhgqcqdrcpcsdggcebdqbhijghjobpbpanbdeeegjhhejnfmfmerkfhelnhnglglhmgogkgnijhnakimijincmbodmcockrmsioipjojnirhrqlrlqmrmaobmlnknmobeaeafadmalaoaddbglbpnonercrfpiqhqqjrjks',
      kt: '37수 · 흑(알파고)의 5선 어깨짚기',
      kx: '오른쪽 백 돌(Q11)을 다섯째 줄에서 비스듬히 누른 수예요. 화면에 처음 나왔을 때 많은 기사가 돌을 잘못 놓은 줄 알았을 만큼 낯선 자리였어요. 이 돌은 아래쪽 흑과 이어져 가운데에 보이지 않는 그물을 쳤고, 알파고는 이 판을 이겼어요. 판후이 2단은 알파고의 데이터에서도 “사람이라면 거의 두지 않을 수”로 나왔다고 전해요.'
    },
    g4: {
      name: '4국', date: '2016-03-13', res: '백 이세돌 180수 불계승', key: 78, url: 'https://homepages.cwi.nl/~aeb/go/games/games/AlphaGo/LeeSedol/4.sgf',
      mv: 'pddpcdqpopoqnqpqcnfqmppoiqechdcgedcjdcbpncqiepeodkfpckdjejeifiehfhbjfkfgggffgfmcmdlcnbidhcjgpjpiojoininhmhngmgminjmflinendmjlfmkmenflhqjkkikjighhjgehefdfckijjljkhjhmlnkolokpkplqknlkjiirkompgqlcpcooerlskrjhgijkmgifjjlklglflgmcheeebbgdgegenfodfdhimhkbnifgdfehfihbhcihogoorrgdncqprqrrfqgqfjcgrsfsesgrdblbkakclhninhpfreresdsahaikdiekckbgkibqhrhqsrsohslofsjninjoojp',
      kt: '78수 · 백(이세돌)의 가운데 끼우기',
      kx: '흑이 두텁게 둘러싼 가운데(L11)에 쐐기처럼 끼워 넣은 수예요. 중계하던 구리 9단은 “신의 한 수”라고 외쳤다고 해요. 이 뒤로 알파고가 엉뚱한 수를 이어 두며 형세가 뒤집혔고, 이세돌 9단이 180수 만에 이겼어요. 나중 분석에서는 흑이 정확히 받으면 78수가 통하지 않는다는 견해도 나왔지만, 알파고는 그 대응을 찾지 못했어요.'
    }
  };
  const COLS = 'ABCDEFGHJKLMNOPQRST';
  const coord = p => COLS[p % 19] + (19 - ((p / 19) | 0));
  function replay(mv) {
    const n = mv.length / 2, b = new Int16Array(361), st = [b.slice()], cap = [[0, 0]], at = [-1]; let cb = 0, cw = 0;
    const nb = p => { const x = p % 19, y = (p / 19) | 0, r = []; if (x) r.push(p - 1); if (x < 18) r.push(p + 1); if (y) r.push(p - 19); if (y < 18) r.push(p + 19); return r; };
    const group = p => { const s = Math.sign(b[p]), seen = new Set([p]), q = [p]; let lib = 0; while (q.length) { const c = q.pop(); for (const m of nb(c)) { if (!b[m]) lib++; else if (Math.sign(b[m]) === s && !seen.has(m)) { seen.add(m); q.push(m); } } } return { stones: [...seen], lib }; };
    for (let i = 0; i < n; i++) {
      const p = (mv.charCodeAt(2 * i + 1) - 97) * 19 + (mv.charCodeAt(2 * i) - 97), s = i % 2 ? -1 : 1;
      b[p] = s * (i + 1);
      for (const m of nb(p)) if (b[m] && Math.sign(b[m]) === -s) { const g = group(m); if (!g.lib) { g.stones.forEach(q => { b[q] = 0; }); if (s > 0) cb += g.stones.length; else cw += g.stones.length; } }
      st.push(b.slice()); cap.push([cb, cw]); at.push(p);
    }
    return { n, st, cap, at };
  }
  /* tilted 3D board (three.js r128); renders on demand only */
  function board3d(box, api) {
    const T = THREE, r = new T.WebGLRenderer({ antialias: true, alpha: true });
    r.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    r.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:pan-y';
    box.appendChild(r.domElement);
    const sc = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, 0.1, 200);
    sc.add(new T.HemisphereLight(0xffffff, 0x4a5262, 0.85)); const sun = new T.DirectionalLight(0xffffff, 0.8); sun.position.set(-7, 18, 9); sc.add(sun);
    const bd = new T.Mesh(new T.BoxGeometry(20.4, 0.9, 20.4), new T.MeshStandardMaterial({ color: 0xe2e5ec, roughness: 0.85 })); bd.position.y = -0.45; sc.add(bd);
    const lp = []; for (let i = 0; i < 19; i++) { const a = i - 9; lp.push(-9, 0.01, a, 9, 0.01, a, a, 0.01, -9, a, 0.01, 9); }
    const lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(lp, 3)); sc.add(new T.LineSegments(lg, new T.LineBasicMaterial({ color: 0x5a6273 })));
    const starG = new T.CircleGeometry(0.13, 16), starM = new T.MeshBasicMaterial({ color: 0x3a4152 });
    [3, 9, 15].forEach(a => [3, 9, 15].forEach(c => { const m = new T.Mesh(starG, starM); m.rotation.x = -Math.PI / 2; m.position.set(a - 9, 0.015, c - 9); sc.add(m); }));
    const sg = new T.SphereGeometry(0.47, 28, 16), mB = new T.MeshStandardMaterial({ color: 0x14171f, roughness: 0.32 }), mW = new T.MeshStandardMaterial({ color: 0xf7f8fb, roughness: 0.45 });
    const pool = []; for (let p = 0; p < 361; p++) { const m = new T.Mesh(sg, mB); m.scale.y = 0.42; m.position.set(p % 19 - 9, 0.2, ((p / 19) | 0) - 9); m.visible = false; sc.add(m); pool.push(m); }
    const mark = new T.Mesh(new T.CylinderGeometry(0.17, 0.17, 0.06, 20), new T.MeshBasicMaterial({ color: 0x3451ff })); sc.add(mark);
    const ring = new T.Mesh(new T.TorusGeometry(0.68, 0.07, 10, 40), new T.MeshBasicMaterial({ color: 0xffc933 })); ring.rotation.x = -Math.PI / 2; sc.add(ring);
    const rig = { yaw: 0, pitch: 0.98, dist: 31 };
    const place = () => { const c = Math.cos(rig.pitch); cam.position.set(rig.dist * c * Math.sin(rig.yaw), rig.dist * Math.sin(rig.pitch), rig.dist * c * Math.cos(rig.yaw)); cam.lookAt(0, -0.6, 0.6); };
    let dead = false, dirty = true, drop = -1, dropT = 0, drag = null;
    const cv = r.domElement;
    cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; });
    cv.addEventListener('pointermove', e => { if (!drag) return; rig.yaw = Math.max(-1.2, Math.min(1.2, rig.yaw - (e.clientX - drag.x) * 0.007)); rig.pitch = Math.max(0.45, Math.min(1.45, rig.pitch + (e.clientY - drag.y) * 0.005)); drag = { x: e.clientX, y: e.clientY }; place(); go(); });
    cv.addEventListener('pointerup', () => { drag = null; cv.style.cursor = 'grab'; });
    const size = () => { if (dead) return; const W = box.clientWidth, H = box.clientHeight; if (!W || !H) return; r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); dirty = true; go(); };
    const ro = new ResizeObserver(size); ro.observe(box);
    const tk = ticker(box, api, dt => {
      if (dead) return false;
      if (drop >= 0) { dropT += dt; const k = Math.min(1, dropT / 0.32), m = pool[drop]; m.position.y = 0.2 + 3.2 * (1 - k) * (1 - k); if (k >= 1) drop = -1; dirty = true; }
      if (dirty) { r.render(sc, cam); dirty = false; }
      return drop >= 0;
    });
    const go = () => { dirty = true; tk.start(); };
    function kill() { if (dead) return; dead = true; tk.stop(); ro.disconnect(); sc.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => m.dispose()); }); r.dispose(); r.domElement.remove(); }
    api.cleanup(kill); place(); size();
    return {
      kill,
      set(b, last, key, anim) {
        for (let p = 0; p < 361; p++) { const v = b[p], m = pool[p]; m.visible = !!v; if (v) { m.material = v > 0 ? mB : mW; m.position.y = 0.2; } }
        mark.visible = last >= 0; if (last >= 0) mark.position.set(last % 19 - 9, 0.43, ((last / 19) | 0) - 9);
        ring.visible = key >= 0; if (key >= 0) ring.position.set(key % 19 - 9, 0.22, ((key / 19) | 0) - 9);
        if (anim && last >= 0 && !still()) { drop = last; dropT = 0; pool[last].position.y = 3.4; } else drop = -1;
        go();
      }
    };
  }
  SP['2016-03'] = function (el, x, api) {
    style();
    let gk = 'g2', G = GAMES[gk], R = replay(G.mv), k = G.key, nums = false, gl = null, playT = 0;
    el.innerHTML = `<div class="hga">
      <div class="hga-ctl"><div class="seg" role="group" aria-label="대국 고르기">${Object.keys(GAMES).map(g => `<button data-g="${g}" aria-pressed="${g === gk}">${GAMES[g].name} · ${GAMES[g].key}수</button>`).join('')}</div>
        <div class="seg" role="group" aria-label="보기 방식"${has3D() ? '' : ' hidden'}><button data-v="2d" aria-pressed="true">평면</button><button data-v="3d" aria-pressed="false">3D 기울이기</button></div>
        <button data-nums aria-pressed="false">수 번호</button></div>
      <div class="hga-go"><div class="hga-bd" role="img" aria-label="바둑판"><svg viewBox="0 0 400 400" aria-hidden="true"></svg></div>
        <div class="hga-side"><div class="hga-p"><div class="small" data-gm></div><div class="hga-stat"><b data-mn></b><span data-mw></span></div><div class="small" data-cap></div></div>
          <div class="hga-p hga-key" data-key aria-live="polite"></div></div></div>
      <input type="range" min="0" step="1" data-sl aria-label="몇 번째 수까지 볼지 고르기">
      <div class="hga-ctl"><button data-a="first">처음</button><button data-a="prev" aria-label="한 수 뒤로">◀</button><button data-a="play" class="btn pri" data-play>▶ 재생</button><button data-a="next" aria-label="한 수 앞으로">▶</button><button data-a="last">끝</button><button data-a="key" data-keybtn></button></div>
      <p class="hga-src" data-src></p></div>`;
    const $ = s => el.querySelector(s), box = $('.hga-bd'), svg = box.querySelector('svg'), sl = $('[data-sl]'), playB = $('[data-play]');
    const M = 22, S = 400 - 2 * M, g = S / 18, P = i => M + i * g;
    let grid = `<defs><radialGradient id="hgaB" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#4b5263"/><stop offset="1" stop-color="#0c0f15"/></radialGradient><radialGradient id="hgaW" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9dde6"/></radialGradient></defs>
      <rect x="0" y="0" width="400" height="400" fill="#e2e5ec"/>`;
    for (let i = 0; i < 19; i++) grid += `<line x1="${P(0)}" y1="${P(i)}" x2="${P(18)}" y2="${P(i)}" stroke="#5a6273" stroke-width=".8"/><line x1="${P(i)}" y1="${P(0)}" x2="${P(i)}" y2="${P(18)}" stroke="#5a6273" stroke-width=".8"/>`
      + `<text x="${P(i)}" y="12" font-size="9" text-anchor="middle" fill="#5a6273">${COLS[i]}</text><text x="10" y="${P(i) + 3}" font-size="9" text-anchor="middle" fill="#5a6273">${19 - i}</text>`;
    [3, 9, 15].forEach(a => [3, 9, 15].forEach(c => { grid += `<circle cx="${P(a)}" cy="${P(c)}" r="2.4" fill="#3a4152"/>`; }));
    const keyPos = () => { if (k < G.key) return -1; const p = R.at[G.key]; return Math.abs(R.st[k][p]) === G.key ? p : -1; };
    const draw2d = (b, last, kp) => {
      let o = grid;
      for (let p = 0; p < 361; p++) { const v = b[p]; if (!v) continue; const cx = P(p % 19), cy = P((p / 19) | 0);
        o += `<circle cx="${cx + .6}" cy="${cy + 1.2}" r="${g * .47}" fill="rgba(0,0,0,.18)"/><circle cx="${cx}" cy="${cy}" r="${g * .47}" fill="url(#hga${v > 0 ? 'B' : 'W'})"/>`;
        if (nums) o += `<text x="${cx}" y="${cy + 3}" font-size="${Math.abs(v) > 99 ? 7 : 8.5}" text-anchor="middle" font-weight="600" fill="${v > 0 ? '#eef0f4' : '#14171f'}">${Math.abs(v)}</text>`; }
      if (last >= 0 && !nums) o += `<circle cx="${P(last % 19)}" cy="${P((last / 19) | 0)}" r="${g * .17}" fill="#3451ff" stroke="#fff" stroke-width="1"/>`;
      if (kp >= 0) { const cx = P(kp % 19), cy = P((kp / 19) | 0); o += `<circle cx="${cx}" cy="${cy}" r="${g * .72}" fill="none" stroke="#ffc933" stroke-width="3"/><rect x="${cx - 14}" y="${cy - g * .72 - 17}" width="28" height="14" rx="7" fill="#14171f"/><text x="${cx}" y="${cy - g * .72 - 6.5}" font-size="9.5" font-weight="700" text-anchor="middle" fill="#fff">${G.key}</text>`; }
      svg.innerHTML = o;
    };
    const upd = anim => {
      const b = R.st[k], last = R.at[k], kp = keyPos(), black = k % 2 === 1;
      sl.max = R.n; sl.value = k; sl.setAttribute('aria-valuetext', k ? `${k}수째` : '첫 수 전');
      $('[data-gm]').textContent = `${G.name} · ${G.date} · 흑 알파고 대 백 이세돌`;
      $('[data-mn]').textContent = `${k}수`; $('[data-mw]').textContent = k ? `${black ? '흑 알파고' : '백 이세돌'} · ${coord(last)}` : `총 ${R.n}수`;
      const c = R.cap[k]; $('[data-cap]').textContent = `따낸 돌 · 흑 ${c[0]} · 백 ${c[1]}${k === R.n ? ` · 결과: ${G.res}` : ''}`;
      const kb = $('[data-key]'), on = k >= G.key;
      kb.classList.toggle('on', on);
      kb.innerHTML = on ? `<h4>${G.kt}</h4><p>${G.kx}</p>` : `<h4>${G.kt.split(' · ')[0]}까지 ${G.key - k}수</h4><p class="small">재생하거나 ‘${G.key}수로 가기’를 눌러 보세요. 노란 고리가 그 수예요.</p>`;
      box.setAttribute('aria-label', `바둑판: ${G.name} ${k}수째${k ? ` (${black ? '흑' : '백'} ${coord(last)})` : ''}`);
      if (gl) gl.set(b, last, kp, anim); else draw2d(b, last, kp);
    };
    const tk = ticker(el, api, dt => {
      playT += dt; if (playT < 0.32) return; playT = 0;
      if (k >= R.n) { stop(); return false; }
      k++; upd(true);
      if (k === G.key || k >= R.n) { stop(); return false; }
    });
    const stop = () => { tk.stop(); playB.textContent = '▶ 재생'; playB.setAttribute('aria-pressed', 'false'); };
    const play = () => { if (tk.on) return stop(); if (k >= R.n) k = 0; playT = 0; playB.textContent = '❚❚ 멈춤'; playB.setAttribute('aria-pressed', 'true'); tk.start(); };
    const setGame = id => { stop(); gk = id; G = GAMES[id]; R = replay(G.mv); k = G.key; el.querySelectorAll('[data-g]').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === id));
      $('[data-keybtn]').textContent = `${G.key}수로 가기`;
      $('[data-src]').innerHTML = `기보: <a href="${api.esc(G.url)}" target="_blank" rel="noopener">${api.esc(G.url)}</a> (CWI 바둑 기보 보관소, 수순 그대로 재생) · 해설 요지: 같은 보관소의 해설 기보(판후이 2단 해설, 구리·저우루이양 9단 분석)`;
      upd(false); };
    sl.addEventListener('input', () => { stop(); k = +sl.value; upd(false); });
    el.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => { const a = b.dataset.a;
      if (a === 'play') return play(); stop();
      if (a === 'first') k = 0; else if (a === 'last') k = R.n; else if (a === 'prev') k = Math.max(0, k - 1); else if (a === 'next') k = Math.min(R.n, k + 1); else if (a === 'key') k = G.key;
      upd(a === 'next' || a === 'key'); }));
    el.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => setGame(b.dataset.g)));
    $('[data-nums]').addEventListener('click', e => { nums = !nums; e.currentTarget.setAttribute('aria-pressed', nums); if (!gl) upd(false); });
    el.querySelectorAll('[data-v]').forEach(b => b.addEventListener('click', () => {
      const three = b.dataset.v === '3d'; el.querySelectorAll('[data-v]').forEach(o => o.setAttribute('aria-pressed', o === b));
      if (three && !gl) { try { gl = board3d(box, api); svg.style.display = 'none'; } catch (err) { gl = null; } }
      if (!three && gl) { gl.kill(); gl = null; svg.style.display = ''; }
      $('[data-nums]').hidden = !!gl; upd(false);
    }));
    setGame('g2');
  };
  SP['2016-03'].note = '실제 기보 재생 · CWI 기보 보관소';

  /* ======================================================================
     2017-06 · Transformer: toy self-attention + RNN vs Transformer race (단순화한 예시)
     Each token gets a hand-made 6-number embedding [생물, 음식, 가리키는 말, 동작, 상태, 장소·사물].
     Every head scores q·k, then softmax. Real models learn these vectors; here they are written by hand.
     ====================================================================== */
  const FEAT = [
    ['고양이', '강아지', '사람', '학생', '아이', '엄마', '친구', '동생', '선생', 'cat', 'dog', 'animal', 'student', 'child', 'kid', 'mom', 'friend', 'bird', 'man', 'woman', 'boy', 'girl', 'teacher'],
    ['생선', '밥', '사과', '빵', '우유', '과자', '물을', '물이', 'fish', 'food', 'bread', 'apple', 'milk', 'rice', 'cake', 'water', 'cookie'],
    ['그것', '그는', '그가', '그녀', '이것', '걔', 'it', 'he', 'she', 'they', 'him', 'them'],
    ['먹', '마시', '달리', '뛰', '읽', '보았', '봤', '샀', '갔', '앉', '쫓', 'ate', 'eat', 'eats', 'drank', 'ran', 'run', 'read', 'saw', 'sat', 'chased', 'bought', 'went', 'cross', 'crossed'],
    ['배가', '배고', '고팠', '고프', '피곤', '졸', '행복', '슬펐', '슬프', '아파', '아팠', '배불', 'hungry', 'tired', 'happy', 'sad', 'sleepy', 'full', 'sick'],
    ['학교', '집', '길', '공원', '책', '소파', '거리', 'school', 'home', 'street', 'park', 'book', 'sofa', 'house', 'road']
  ];
  const FN = ['생물', '음식', '가리키는 말', '동작', '상태', '장소·사물'];
  const feat = w => { const lw = w.toLowerCase(), f = [0, 0, 0, 0, 0, 0]; FEAT.forEach((L, d) => { if (L.some(s => /[a-z]/.test(s) ? lw === s : lw.startsWith(s))) f[d] = 1; }); return f; };
  /* head 3 relation: what each kind of word looks for (row = query kind, column = key kind) */
  const REL = [[0, .3, 0, .8, .8, 0], [0, 0, 0, 1, 0, 0], [1, 0, 0, 0, 0, 0], [1, .8, 0, 0, 0, .5], [1, 0, 0, 0, 0, 0], [.3, 0, 0, .8, 0, 0]];
  const HEADS = [
    { name: '머리 1 · 비슷한 뜻', what: '같은 종류의 단어끼리 서로 봐요 (q = k = 단어 벡터).', q: (t) => t.f, k: (t) => t.f, self: .6 },
    { name: '머리 2 · 바로 앞 단어', what: '자기 바로 앞 단어를 봐요 (위치 벡터를 한 칸 밀어서 곱함).', q: (t, n) => { const v = Array(n).fill(0); if (t.i) v[t.i - 1] = 1; return v; }, k: (t, n) => { const v = Array(n).fill(0); v[t.i] = 1; return v; }, self: .3 },
    { name: '머리 3 · 누가·무엇을', what: '‘그것’은 생물을, 동작은 주어·대상을 찾아요 (q = 관계표 × 단어 벡터).', q: t => [0, 1, 2, 3, 4, 5].map(c => t.f.reduce((s, v, r) => s + v * REL[r][c], 0)), k: t => t.f, self: .2 }
  ];
  const TEMP = 3;
  const tokenize = s => s.replace(/[.,!?;:"“”'‘’()]/g, ' ').split(/\s+/).filter(Boolean).slice(0, 12);
  const attend = (toks, h) => { const n = toks.length, H = HEADS[h]; return toks.map(a => { const q = H.q(a, n), sc = toks.map(b => { const kv = H.k(b, n); let s = 0; for (let d = 0; d < q.length; d++) s += q[d] * kv[d]; return s + (a.i === b.i ? H.self : 0); }), mx = Math.max(...sc), ex = sc.map(s => Math.exp(TEMP * (s - mx))), z = ex.reduce((x, y) => x + y, 0); return { sc, w: ex.map(e => e / z) }; }); };
  SP['2017-06'] = function (el, x, api) {
    style(); const esc = api.esc;
    const EX = { ko: '고양이가 생선을 먹었다 그것은 배가 고팠다', en: 'The cat ate the fish because it was hungry' };
    let head = 2, multi = false, sel = 0, toks = [], A = [];
    el.innerHTML = `<div class="hga">
      <div class="hga-in"><label class="small" for="hga-s" style="flex-basis:100%">문장을 써 보세요 (단어 12개까지)</label><input id="hga-s" type="text" maxlength="90" autocomplete="off" value="${esc(EX.ko)}"><button data-ex="ko">한국어 예시</button><button data-ex="en">영어 예시</button></div>
      <div class="hga-ctl"><div class="seg" role="group" aria-label="어텐션 머리 고르기" style="flex-wrap:wrap">${HEADS.map((h, i) => `<button data-h="${i}" aria-pressed="${i === head}">${h.name}</button>`).join('')}<button data-h="m" aria-pressed="false">세 머리 함께</button></div></div>
      <div class="hga-att"><div class="hga-bp"><div class="c" data-l role="group" aria-label="바라보는 단어 고르기"></div><svg aria-hidden="true"></svg><div class="c" data-r></div></div>
        <div class="hga-p" data-tb aria-live="polite"></div></div>
      <p class="small" style="margin:0" data-leg></p>
      <h3>읽기 경주: RNN은 한 단어씩, 트랜스포머는 한꺼번에</h3>
      <div class="hga-lane"><div class="hd">RNN (순서대로) <span data-rs>0단계</span></div><div class="hga-toks" data-rnn></div></div>
      <div class="hga-lane"><div class="hd">트랜스포머 (모두 동시에) <span data-ts>0단계</span></div><div class="hga-toks" data-tr></div></div>
      <div class="hga-ctl"><button class="btn pri" data-race>▶ 경주 시작</button><span class="small" data-rmsg aria-live="polite">위 문장으로 경주해요. 한 단계 = 0.5초로 늦춰 보여 줘요.</span></div>
      <p class="hga-src">단순화한 예시: 단어마다 손으로 만든 6칸 벡터(${FN.join(' · ')})를 주고, 머리마다 q·k 점수를 계산한 뒤 소프트맥스로 비율을 냈어요. 실제 트랜스포머는 이런 벡터와 머리를 데이터에서 스스로 배워요(논문의 기본 모델은 머리 8개).</p></div>`;
    const $ = s => el.querySelector(s), inp = $('#hga-s'), L = $('[data-l]'), Rr = $('[data-r]'), svg = el.querySelector('.hga-bp svg');
    const ROW = 48, HC = ['var(--blue)', 'var(--ink2)', 'var(--yel)'];
    const build = () => {
      toks = tokenize(inp.value).map((w, i) => ({ w, i, f: feat(w) })); if (!toks.length) toks = [{ w: '…', i: 0, f: feat('') }];
      sel = Math.min(sel, toks.length - 1);
      const pr = toks.findIndex(t => t.f[2]); if (pr >= 0 && !build.touched) sel = pr;
      A = HEADS.map((_, h) => attend(toks, h));
      L.innerHTML = toks.map(t => `<button data-t="${t.i}" aria-pressed="${t.i === sel}" title="${esc(t.w)}">${esc(t.w)}</button>`).join('');
      L.querySelectorAll('button').forEach(b => { b.addEventListener('click', () => { build.touched = true; sel = +b.dataset.t; draw(); }); b.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); build.touched = true; sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + toks.length) % toks.length; draw(); L.children[sel].focus(); } }); });
      lanes(0, 0); draw();
    };
    const draw = () => {
      L.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.t === sel));
      const n = toks.length, Hh = n * ROW - 4, W = 100, y = i => i * ROW + 22;
      svg.setAttribute('viewBox', `0 0 ${W} ${Hh}`); svg.setAttribute('preserveAspectRatio', 'none'); svg.style.height = Hh + 'px';
      const hs = multi ? [0, 1, 2] : [head]; let o = '';
      hs.forEach(h => A[h][sel].w.forEach((w, j) => { if (w < 0.02) return; o += `<path d="M0 ${y(sel)} C${W * .5} ${y(sel)} ${W * .5} ${y(j)} ${W} ${y(j)}" fill="none" stroke="${multi ? HC[h] : 'var(--blue)'}" stroke-width="${(1 + 11 * w).toFixed(1)}" stroke-opacity="${(.25 + .75 * w).toFixed(2)}" vector-effect="non-scaling-stroke"${multi && h === 1 ? ' stroke-dasharray="6 5"' : ''}/>`; }));
      svg.innerHTML = o;
      const w0 = A[multi ? 0 : head][sel].w;
      Rr.innerHTML = toks.map((t, j) => `<span>${esc(t.w)}${multi ? '' : ` <small>${Math.round(w0[j] * 100)}%</small>`}</span>`).join('');
      const t = toks[sel], fx = t.f.map((v, d) => v ? FN[d] : '').filter(Boolean).join(', ') || '사전에 없는 단어(모두 0)';
      if (multi) {
        $('[data-tb]').innerHTML = `<h4>‘${esc(t.w)}’가 머리마다 가장 많이 보는 단어</h4><table class="hga-tb">${HEADS.map((H, h) => { const w = A[h][sel].w, j = w.indexOf(Math.max(...w)); return `<tr><td><span style="display:inline-block;width:14px;height:4px;border-radius:2px;background:${HC[h]};vertical-align:middle;margin-right:6px"></span>${esc(H.name.split(' · ')[1])}</td><td>${esc(toks[j].w)}</td><td>${Math.round(w[j] * 100)}%</td></tr>`; }).join('')}</table><p class="small" style="margin-top:8px">머리가 여럿이면 한 단어가 ‘뜻’, ‘위치’, ‘누가 했나’를 동시에 따로 볼 수 있어요. 결과를 이어 붙여 다음 층으로 보내요.</p>`;
      } else {
        const a = A[head][sel];
        $('[data-tb]').innerHTML = `<h4>‘${esc(t.w)}’의 계산 · ${esc(HEADS[head].name)}</h4><p class="small" style="margin-bottom:6px">${esc(HEADS[head].what)} 이 단어 벡터: ${esc(fx)}</p><table class="hga-tb"><tr class="small"><td>단어</td><td>점수 q·k</td><td class="w">비율(소프트맥스)</td><td></td></tr>${toks.map((b, j) => `<tr><td title="${esc(b.w)}">${esc(b.w)}</td><td>${a.sc[j].toFixed(1)}</td><td class="w"><i style="width:${(a.w[j] * 100).toFixed(1)}%"></i></td><td>${Math.round(a.w[j] * 100)}%</td></tr>`).join('')}</table>`;
      }
      $('[data-leg]').innerHTML = multi ? `<span class="hga-leg">${HEADS.map((H, h) => `<span><i style="border-top-color:${HC[h]}${h === 1 ? ';border-top-style:dashed' : ''}"></i>${esc(H.name)}</span>`).join('')}</span>` : '왼쪽 단어를 누르거나 위·아래 화살표로 고르면, 그 단어가 문장의 다른 단어를 얼마나 바라보는지 선 굵기로 보여 줘요.';
    };
    el.querySelectorAll('[data-h]').forEach(b => b.addEventListener('click', () => { multi = b.dataset.h === 'm'; if (!multi) head = +b.dataset.h; el.querySelectorAll('[data-h]').forEach(o => o.setAttribute('aria-pressed', o === b)); draw(); }));
    el.querySelectorAll('[data-ex]').forEach(b => b.addEventListener('click', () => { inp.value = EX[b.dataset.ex]; build.touched = false; stopRace(); build(); }));
    inp.addEventListener('input', () => { stopRace(); build(); });
    /* race */
    const lanes = (r, t) => {
      const n = toks.length;
      $('[data-rnn]').innerHTML = toks.map((o, i) => `<span class="${i < r - 1 ? 'on' : i === r - 1 ? 'now' : ''}">${esc(o.w)}</span>${i < n - 1 ? '<i aria-hidden="true">→</i>' : ''}`).join('');
      $('[data-tr]').innerHTML = toks.map(o => `<span class="${t >= 2 ? 'on' : t === 1 ? 'now' : ''}">${esc(o.w)}</span>`).join('');
      $('[data-rs]').textContent = `${Math.min(r, n)} / ${n}단계`; $('[data-ts]').textContent = `${t ? 1 : 0} / 1단계 (한 층)`;
    };
    let rt = 0; const raceB = $('[data-race]');
    const fin = () => { const n = toks.length; lanes(n + 1, 2); $('[data-rmsg]').textContent = `RNN은 ${n}단계를 차례로 거쳐야 마지막 단어까지 읽어요. 앞 단계가 끝나야 다음을 계산할 수 있어 기다려야 해요. 트랜스포머는 한 층 안에서 ${n}개 단어를 한 번에 계산해서 GPU를 꽉 채워 쓸 수 있어요.`; };
    const tk = ticker(el, api, dt => { rt += dt; const n = toks.length, st = Math.floor(rt / 0.5) + 1; lanes(Math.min(n, st), st >= 2 ? 2 : 1); if (st > n) { stopRace(); fin(); return false; } });
    const stopRace = () => { tk.stop(); raceB.textContent = '▶ 경주 시작'; };
    raceB.addEventListener('click', () => { if (tk.on) { stopRace(); return; } if (still()) { fin(); return; } rt = 0; raceB.textContent = '❚❚ 멈춤'; $('[data-rmsg]').textContent = '경주 중…'; tk.start(); });
    build();
  };
  SP['2017-06'].note = '어텐션 점수는 단순화한 예시';

  /* ======================================================================
     2017-10 · AlphaGo Zero: self-play race to the earlier AlphaGos.
     Reference levels, day 3 / day 40, 4.9M games, TPU 4 vs 48 come from the month data (DeepMind blog graph, approx.).
     The curve between those points is a smooth simplified line (단순화한 곡선).
     ====================================================================== */
  SP['2017-10'] = function (el, x, api) {
    style(); const esc = api.esc;
    const items = ((x.viz && x.viz.data && x.viz.data.items) || []).filter(i => +i.value > 0);
    const nums = x.numbers || [], numOf = re => nums.find(n => re.test(n.label || '')) || {};
    const refs = items.slice(0, -1), top = items.length ? +items[items.length - 1].value : 5000, zeroName = items.length ? items[items.length - 1].name : '알파고 제로';
    const lee = refs.find(i => /리\(|리 /.test(i.name)) || refs[1] || { value: 3700, name: '알파고 리' }, master = refs.find(i => /마스터/.test(i.name)) || refs[refs.length - 1];
    const D3 = +((/(\d+)일/.exec(numOf(/알파고 리/).note || '') || [])[1] || 3), D40 = +(numOf(/마스터/).value || 40), games = +(numOf(/셀프 플레이/).value || 0);
    const tpu = +(numOf(/TPU/).value || 0), tpuLee = +((/(\d+)개/.exec(numOf(/TPU/).note || '') || [])[1] || 0), win = numOf(/대결/);
    const E3 = +lee.value + 60;
    const elo = d => d <= D3 ? E3 * (1 - Math.exp(-1.5 * d)) / (1 - Math.exp(-1.5 * D3)) : E3 + (top - E3) * (1 - Math.exp(-(d - D3) / 10)) / (1 - Math.exp(-(D40 - D3) / 10));
    let u = Math.sqrt(D3 / D40);
    el.innerHTML = `<div class="hga"><div class="hga-two"><div class="hga-plot"><svg aria-hidden="true"></svg></div>
      <div class="hga-side"><div class="hga-p"><div class="small">학습 날짜</div><div class="hga-big" data-d></div><div class="small" style="margin-top:6px">실력 (Elo, 단순화 곡선)</div><div class="hga-big" style="font-size:26px" data-e></div></div>
        <div class="hga-ms" aria-live="polite"><div data-m="0"><b>0일</b>바둑 규칙만 알고, 무작위로 두며 시작</div><div data-m="1"><b>${D3}일 · 셀프 플레이 약 ${esc(api.fmt(games))}판</b>이세돌을 이긴 ${esc(lee.name.replace(/\(.*\)/, ''))}를 ${esc(win.value != null ? `${win.value}대 0` : '')}으로 이김</div><div data-m="2"><b>${D40}일</b>${esc(master.name.replace(/\(.*\)/, ''))}보다 강해짐 (Elo ${esc(api.fmt(top))} 이상)</div></div></div></div>
      <input type="range" min="0" max="1000" step="1" data-sl aria-label="학습 날짜 고르기">
      <div class="hga-ctl"><button class="btn pri" data-play>▶ 0일부터 재생</button><button data-j="${D3}">${D3}일로</button><button data-j="${D40}">${D40}일로</button></div>
      ${tpu && tpuLee ? `<div class="hga-p"><h4>쓴 장비도 줄었어요 (TPU)</h4><div class="small">${esc(lee.name.replace(/\(.*\)/, ''))} · ${tpuLee}개</div><div class="hga-tpu">${'<i></i>'.repeat(tpuLee)}</div><div class="small">${esc(zeroName.replace(/\(.*\)/, ''))} · ${tpu}개</div><div class="hga-tpu z">${'<i></i>'.repeat(tpu)}</div></div>` : ''}
      <p class="hga-src">기준선(${refs.map(r => esc(r.name)).join(', ')})과 ${D3}일·${D40}일 기록은 이 달 출처의 숫자(딥마인드 그래프 근삿값)예요. 그 사이를 잇는 곡선과 0일의 시작점은 단순화한 예시예요. 가로축은 앞쪽 며칠을 크게 보려고 제곱근 눈금으로 그렸어요.</p></div>`;
    const $ = s => el.querySelector(s), plot = el.querySelector('.hga-plot'), svg = plot.querySelector('svg'), sl = $('[data-sl]'), pb = $('[data-play]');
    const yMax = Math.ceil((top + 400) / 1000) * 1000;
    const render = () => {
      const W = plot.clientWidth, H = plot.clientHeight; if (!W) return;
      const Lm = 46, Rm = 14, Tm = 16, Bm = 30, sx = d => Lm + Math.sqrt(d / D40) * (W - Lm - Rm), sy = e => Tm + (1 - e / yMax) * (H - Tm - Bm), d = u * u * D40;
      let o = '';
      for (let e = 0; e <= yMax; e += 1000) o += `<line x1="${Lm}" x2="${W - Rm}" y1="${sy(e)}" y2="${sy(e)}" stroke="var(--line)"/><text x="${Lm - 6}" y="${sy(e) + 4}" font-size="11" text-anchor="end" fill="var(--ink2)">${e.toLocaleString('ko-KR')}</text>`;
      [0, 1, D3, 7, 14, 21, 30, D40].filter((v, i, a) => a.indexOf(v) === i && v <= D40).forEach(t => { o += `<text x="${sx(t)}" y="${H - 10}" font-size="11" text-anchor="middle" fill="var(--ink2)">${t}일</text>`; });
      refs.forEach(r => { const y = sy(+r.value), passed = elo(d) >= +r.value; o += `<line x1="${Lm}" x2="${W - Rm}" y1="${y}" y2="${y}" stroke="var(--ink)" stroke-width="${passed ? 1 : 1.5}" stroke-dasharray="5 5" opacity="${passed ? .35 : .7}"/><text x="${W - Rm - 4}" y="${y - 6}" font-size="12" font-weight="600" text-anchor="end" fill="var(--ink)" opacity="${passed ? .5 : 1}">${esc(r.name)} ${(+r.value).toLocaleString('ko-KR')}</text>`; });
      let p = ''; const steps = 120; for (let i = 0; i <= steps; i++) { const dd = (i / steps) ** 2 * d; p += `${i ? 'L' : 'M'}${sx(dd).toFixed(1)} ${sy(elo(dd)).toFixed(1)}`; }
      o += `<path d="${p}" fill="none" stroke="var(--blue)" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`;
      o += `<circle cx="${sx(d)}" cy="${sy(elo(d))}" r="7" fill="var(--blue)" stroke="var(--bg)" stroke-width="3"/>`;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = o;
    };
    const upd = () => {
      const d = u * u * D40, e = elo(d); sl.value = Math.round(u * 1000); sl.setAttribute('aria-valuetext', `${n1(d)}일`);
      $('[data-d]').innerHTML = `${d < 10 ? d.toFixed(1) : Math.round(d)}<small>일</small>`; $('[data-e]').textContent = `약 ${Math.max(0, Math.round(e / 10) * 10).toLocaleString('ko-KR')}`;
      el.querySelectorAll('[data-m]').forEach(m => m.classList.toggle('on', d + 1e-6 >= [0, D3, D40][+m.dataset.m]));
      render();
    };
    api.ro(plot, render);
    const tk = ticker(el, api, dt => { u = Math.min(1, u + dt / 8); upd(); if (u >= 1) { stop(); return false; } });
    const stop = () => { tk.stop(); pb.textContent = '▶ 0일부터 재생'; };
    pb.addEventListener('click', () => { if (tk.on) return stop(); if (still()) { u = 1; upd(); return; } u = 0; pb.textContent = '❚❚ 멈춤'; tk.start(); });
    sl.addEventListener('input', () => { stop(); u = +sl.value / 1000; upd(); });
    el.querySelectorAll('[data-j]').forEach(b => b.addEventListener('click', () => { stop(); u = Math.sqrt(+b.dataset.j / D40); upd(); }));
    upd();
  };
  SP['2017-10'].note = '기준선은 딥마인드 그래프 근삿값 · 곡선은 단순화한 예시';

  /* ======================================================================
     2020-01 · Scaling laws (Kaplan et al. 2020, arXiv:2001.08361 §1.2, checked):
       L(N) = (Nc/N)^αN, Nc ≈ 8.8e13 non-embedding params;  L(D) = (Dc/D)^αD, Dc ≈ 5.4e13 tokens;
       L(Cmin) = (Cc/Cmin)^αC, Cc ≈ 3.1e8 PF-days;  L(N,D) = [(Nc/N)^(αN/αD) + Dc/D]^αD  (eq. 1.5); loss in nats.
     Exponents are read from the month data (0.076 / 0.095 / 0.050).
     ====================================================================== */
  SP['2020-01'] = function (el, x, api) {
    style(); const esc = api.esc;
    const numOf = re => (x.numbers || []).find(n => re.test(n.label || '')) || {};
    const aN = +numOf(/모델 크기/).value || 0.076, aD = +numOf(/데이터/).value || 0.095, aC = +numOf(/계산량/).value || 0.05;
    const Nc = 8.8e13, Dc = 5.4e13, Cc = 3.1e8, nMax = +numOf(/최대 모델/).value || 1.5e9, nMin = 768;
    const G3 = (window.NEWS || []).find(o => o.id === '2020-05'), models = ((G3 && G3.viz && G3.viz.data && G3.viz.data.items) || []).filter(m => m.value > 0);
    const g3tok = G3 ? +(((G3.numbers || []).find(n => /학습 토큰/.test(n.label || '')) || {}).value || 0) : 0;
    const LND = (N, D) => Math.pow(Math.pow(Nc / N, aN / aD) + Dc / D, aD), LC = C => Math.pow(Cc / C, aC);
    let mode = 'nd', lN = 8, lD = 10.5, lC = -2;
    el.innerHTML = `<div class="hga">
      <div class="hga-ctl"><div class="seg" role="group" aria-label="무엇을 늘릴지"><button data-m="nd" aria-pressed="true">모델 크기 · 데이터</button><button data-m="c" aria-pressed="false">계산량</button></div></div>
      <div class="hga-two"><div class="hga-plot"><svg aria-hidden="true"></svg></div>
        <div class="hga-side"><div class="hga-p"><div class="small">예측 손실 (다음 토큰 오차, nats)</div><div class="hga-big" data-L></div><p class="small" data-why style="margin-top:6px"></p></div>
          <div class="hga-p" data-ctl></div></div></div>
      <p class="small" data-lg style="margin:-4px 0 0"></p>
      <div class="hga-ctl" data-pre></div>
      <p class="hga-src">공식과 상수는 논문 요약 절(1.2)의 값 그대로예요: 지수 αN ${aN}, αD ${aD}, αC ${aC}, 상수 Nc 8.8×10¹³, Dc 5.4×10¹³ 토큰, Cc 3.1×10⁸ PF-일. 논문이 직접 실험한 모델은 ${nMin}~${esc(api.fmt(nMax))} 파라미터예요. 그 밖은 선을 연장한 외삽이고, 실제 모델 표시는 전체 파라미터 수라 논문의 ‘임베딩 제외’ 기준과 조금 달라요.</p></div>`;
    const $ = s => el.querySelector(s), plot = el.querySelector('.hga-plot'), svg = plot.querySelector('svg');
    const slider = (k, label, min, max, val, fmtv) => `<div class="hga-sl"><label for="hga-${k}">${label}<span data-v="${k}">${fmtv(val)}</span></label><input id="hga-${k}" type="range" min="${min}" max="${max}" step="0.1" value="${val}" data-k="${k}"></div>`;
    const fN = v => `${api.fmt(10 ** v)}개 (${sup(10 ** v)})`, fD = v => `${api.fmt(10 ** v)} 토큰`, fC = v => `${sup(10 ** v)} PF-일`;
    const ctl = () => {
      $('[data-ctl]').innerHTML = mode === 'nd' ? slider('n', '모델 크기 N', 3, 12, lN, fN) + slider('d', '데이터 D', 7, 12.5, lD, fD) : slider('c', '계산량 C', -8, 4, lC, fC) + '<p class="small" style="margin-top:6px">1 PF-일 = 1초에 1000조 번 계산을 하루 동안 (8.64×10¹⁹번).</p>';
      $('[data-ctl]').querySelectorAll('input').forEach(i => i.addEventListener('input', () => { const v = +i.value; if (i.dataset.k === 'n') lN = v; else if (i.dataset.k === 'd') lD = v; else lC = v; $(`[data-v="${i.dataset.k}"]`).textContent = (i.dataset.k === 'n' ? fN : i.dataset.k === 'd' ? fD : fC)(v); upd(); }));
      $('[data-pre]').innerHTML = mode === 'nd' ? `<span class="small">실제 모델 크기로:</span><button data-p="${Math.log10(nMax)}">논문 최대 ${esc(api.fmt(nMax))}</button>${models.map(m => `<button data-p="${Math.log10(m.value)}"${m.name === 'GPT-3' && g3tok ? ` data-pd="${Math.log10(g3tok)}"` : ''}>${esc(m.name)} ${esc(api.fmt(m.value))}${m.name === 'GPT-3' && g3tok ? ` · ${esc(api.fmt(g3tok))} 토큰` : ''}</button>`).join('')}` : '';
      $('[data-pre]').querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { lN = Math.max(3, Math.min(12, +b.dataset.p)); if (b.dataset.pd) lD = Math.min(12.5, +b.dataset.pd); ctl(); upd(); }));
    };
    const render = () => {
      const W = plot.clientWidth, H = plot.clientHeight; if (!W) return;
      $('[data-lg]').textContent = mode === 'nd' ? '파란 선: 지금 고른 데이터 D · 회색 선: D = 10⁸~10¹² 토큰 · 점선: 데이터가 무한할 때 · 회색 칸: 논문이 실험한 범위' : '파란 선: 최적으로 배분한 계산량에 따른 손실 (로그-로그 그래프)';
      const Lm = 40, Rm = 12, Tm = 14, Bm = 30, nd = mode === 'nd', x0 = nd ? 2.5 : -8, x1 = nd ? 12 : 4, y0 = Math.log(1.4), y1 = Math.log(8);
      const sx = v => Lm + (v - x0) / (x1 - x0) * (W - Lm - Rm), sy = L => Tm + (1 - (Math.log(L) - y0) / (y1 - y0)) * (H - Tm - Bm), cl = L => Math.max(1.4, Math.min(8, L));
      let o = '';
      [1.5, 2, 3, 4, 6, 8].forEach(L => { o += `<line x1="${Lm}" x2="${W - Rm}" y1="${sy(L)}" y2="${sy(L)}" stroke="var(--line)"/><text x="${Lm - 5}" y="${sy(L) + 4}" font-size="11" text-anchor="end" fill="var(--ink2)">${L}</text>`; });
      for (let v = Math.ceil(x0); v <= x1; v += nd ? (W < 480 ? 3 : 1) : (W < 480 ? 4 : 2)) o += `<text x="${sx(v)}" y="${H - 10}" font-size="11" text-anchor="middle" fill="var(--ink2)">${pow10(v)}</text>`;
      const path = f => { let p = ''; for (let i = 0; i <= 90; i++) { const v = x0 + (x1 - x0) * i / 90; p += `${i ? 'L' : 'M'}${sx(v).toFixed(1)} ${sy(cl(f(v))).toFixed(1)}`; } return p; };
      if (nd) {
        o += `<rect x="${sx(Math.log10(nMin))}" y="${Tm}" width="${sx(Math.log10(nMax)) - sx(Math.log10(nMin))}" height="${H - Tm - Bm}" fill="var(--bg2)"/><text x="${(sx(Math.log10(nMin)) + sx(Math.log10(nMax))) / 2}" y="${Tm + 14}" font-size="11" text-anchor="middle" fill="var(--ink2)">논문이 실험한 범위</text>`;
        [8, 9, 10, 11, 12].forEach(dd => { o += `<path d="${path(v => LND(10 ** v, 10 ** dd))}" fill="none" stroke="var(--ink2)" stroke-width="1" opacity=".35"/>`; });
        o += `<path d="${path(v => Math.pow(Nc / 10 ** v, aN))}" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="5 5" opacity=".7"/>`;
        o += `<path d="${path(v => LND(10 ** v, 10 ** lD))}" fill="none" stroke="var(--blue)" stroke-width="3.5"/>`;
        models.forEach((m, i) => { const X = sx(Math.log10(m.value)), ty = Tm + 34 + i * 15; o += `<line x1="${X}" x2="${X}" y1="${ty + 4}" y2="${H - Bm}" stroke="var(--ink)" opacity=".22"/><text x="${X - 4}" y="${ty}" font-size="11" font-weight="600" text-anchor="end" fill="var(--ink)">${esc(m.name)}</text>`; });
        const L = LND(10 ** lN, 10 ** lD); o += `<circle cx="${sx(lN)}" cy="${sy(cl(L))}" r="7" fill="var(--blue)" stroke="var(--bg)" stroke-width="3"/>`;
      } else {
        o += `<path d="${path(v => LC(10 ** v))}" fill="none" stroke="var(--blue)" stroke-width="3.5"/>`;
        const L = LC(10 ** lC); o += `<circle cx="${sx(lC)}" cy="${sy(cl(L))}" r="7" fill="var(--blue)" stroke="var(--bg)" stroke-width="3"/>`;
      }
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = o;
    };
    const upd = () => {
      if (mode === 'nd') {
        const N = 10 ** lN, D = 10 ** lD, L = LND(N, D), mt = Math.pow(Nc / N, aN / aD), dt = Dc / D, L10 = LND(N * 10, D);
        $('[data-L]').textContent = L.toFixed(2);
        $('[data-why]').innerHTML = `지금 모델만 10배 키우면 손실이 <b>${((1 - L10 / L) * 100).toFixed(1)}%</b> 줄어요. ${dt > mt ? '데이터가 모자라서 모델을 키워도 효과가 작아요. 데이터 슬라이더를 올려 보세요.' : '데이터는 넉넉해요. 이때는 모델을 키울수록 점선(데이터 무한대)에 가깝게 내려가요.'}${lN > Math.log10(nMax) + .05 ? ' (실험 범위 밖: 외삽)' : ''}`;
      } else {
        const L = LC(10 ** lC);
        $('[data-L]').textContent = L.toFixed(2);
        $('[data-why]').innerHTML = `계산을 10배 늘릴 때마다 손실이 약 <b>${((1 - Math.pow(10, -aC)) * 100).toFixed(1)}%</b>씩 줄어요. 로그-로그 그래프에서 곧은 직선이라 연장해서 미리 어림할 수 있어요.`;
      }
      render();
    };
    el.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; el.querySelectorAll('[data-m]').forEach(o => o.setAttribute('aria-pressed', o === b)); ctl(); upd(); }));
    api.ro(plot, render); ctl(); upd();
  };
  SP['2020-01'].note = '논문 공식 그대로 계산 (Kaplan et al. 2020)';

  /* ======================================================================
     2020-05 · GPT-3 few-shot playground. Scores = GPT-3 175B from Brown et al. 2020 (arXiv:2005.14165), checked:
       Table 3.4 Fr→En BLEU 21.2 / 33.7 / 39.2 · Table 3.9 2D+ 76.9 / 99.6 / 100.0, 3D+ 34.2 / 65.5 / 80.4
       Table 3.10 random insertion (RI) 8.26 / 45.4 / 67.2, reversed words (RW) 0.09 / 0.48 / 0.44 (word tasks: K=100).
     Prompt texts are simplified illustrations in the paper's style.
     ====================================================================== */
  const TASKS = [
    { id: 'tr', name: '번역 (프→영)', unit: 'BLEU', max: 50, s: [21.2, 33.7, 39.2], tab: '표 3.4',
      desc: 'Translate French to English:', ex: [['fromage', 'cheese'], ['chat noir', 'black cat'], ['merci beaucoup', 'thank you very much']], q: 'Je suis étudiant.', a: 'I am a student.' },
    { id: 'a2', name: '두 자리 덧셈', unit: '%', max: 100, s: [76.9, 99.6, 100.0], tab: '표 3.9',
      desc: '', ex: [['Q: What is 48 plus 76? A:', '124'], ['Q: What is 15 plus 39? A:', '54'], ['Q: What is 62 plus 27? A:', '89']], q: 'Q: What is 35 plus 58? A:', a: '93' },
    { id: 'a3', name: '세 자리 덧셈', unit: '%', max: 100, s: [34.2, 65.5, 80.4], tab: '표 3.9',
      desc: '', ex: [['Q: What is 615 plus 287? A:', '902'], ['Q: What is 104 plus 538? A:', '642'], ['Q: What is 359 plus 470? A:', '829']], q: 'Q: What is 438 plus 274? A:', a: '712' },
    { id: 'ri', name: '철자 · 끼운 기호 지우기', unit: '%', max: 100, s: [8.26, 45.4, 67.2], tab: '표 3.10',
      desc: 'Please remove the symbols from the word:', ex: [['s.u!c/c!e.s s i/o/n =', 'succession'], ['p,l.a/n!e t =', 'planet'], ['g.a r!d/e,n =', 'garden']], q: 'l!e/a.r,n i/n.g =', a: 'learning' },
    { id: 'rw', name: '철자 · 거꾸로 쓴 단어', unit: '%', max: 100, s: [0.09, 0.48, 0.44], tab: '표 3.10',
      desc: 'Please unscramble the letters into a word:', ex: [['stcejbo =', 'objects'], ['tenalp =', 'planet'], ['nedrag =', 'garden']], q: 'gninrael =', a: 'learning' }
  ];
  SP['2020-05'] = function (el, x, api) {
    style(); const esc = api.esc;
    let ti = 1, shot = 2, prevShot = -1;
    const SH = ['예시 0개 (제로샷)', '예시 1개 (원샷)', '예시 여러 개 (퓨샷)'];
    el.innerHTML = `<div class="hga">
      <div class="hga-ctl"><span class="small" style="flex-basis:100%">1. 시킬 일을 골라요</span><div class="seg" role="group" aria-label="작업 고르기" style="flex-wrap:wrap">${TASKS.map((t, i) => `<button data-t="${i}" aria-pressed="${i === ti}">${t.name}</button>`).join('')}</div></div>
      <div class="hga-ctl"><span class="small" style="flex-basis:100%">2. 프롬프트에 예시를 몇 개 넣을까요?</span><div class="seg" role="group" aria-label="예시 개수">${SH.map((s, i) => `<button data-s="${i}" aria-pressed="${i === shot}">${s}</button>`).join('')}</div></div>
      <div class="hga-two"><div><div class="small" style="margin-bottom:6px">GPT-3에 들어가는 글 (프롬프트) <span data-len></span></div><pre class="hga-pr" data-pr aria-live="polite"></pre></div>
        <div class="hga-p"><h4 data-th></h4><div class="hga-bars" data-bars></div><p class="small" data-ins style="margin-top:10px"></p></div></div>
      <p class="hga-src">점수는 GPT-3 1750억 모델의 논문 값이에요(Brown et al. 2020, arXiv:2005.14165 ${'표 3.4·3.9·3.10'}). 추가 학습은 전혀 없고 프롬프트만 바꿨어요. 프롬프트 글은 논문 형식을 따라 만든 단순화한 예시이고, 논문의 퓨샷은 화면보다 예시를 훨씬 많이 넣었어요(단어 과제는 100개).</p></div>`;
    const $ = s => el.querySelector(s);
    const upd = () => {
      const t = TASKS[ti], k = [0, 1, 3][shot];
      const lines = t.ex.slice(0, k).map((e, i) => `<span class="e${shot !== prevShot && i >= [0, 1, 3][Math.max(0, prevShot)] ? ' new' : ''}" style="animation-delay:${i * 120}ms">${esc(e[0])} ${esc(e[1])}</span>`).join('') + (shot === 2 ? '<span class="e">… (예시가 더 이어져요)</span>' : '');
      $('[data-pr]').innerHTML = `${t.desc ? `<span class="d">${esc(t.desc)}</span>\n` : ''}${lines}<span class="q">${esc(t.q)} <span class="cur"></span></span>`;
      $('[data-pr]').setAttribute('aria-label', `프롬프트: 예시 ${k}개`);
      $('[data-len]').textContent = `· 예시 ${shot === 2 ? '여러' : k}개`;
      $('[data-th]').textContent = `${t.name} · ${t.unit === '%' ? '정답률' : 'BLEU 점수'}`;
      $('[data-bars]').innerHTML = t.s.map((v, i) => `<div class="hga-bar${i === shot ? ' sel' : ''}"><span>${['0개', '1개', '여러 개'][i]}</span><span class="t"><i style="width:0%" data-w="${Math.max(.6, v / t.max * 100)}"></i></span><b>${v}${t.unit === '%' ? '%' : ''}</b></div>`).join('');
      requestAnimationFrame(() => el.querySelectorAll('[data-w]').forEach(i => { i.style.width = i.dataset.w + '%'; }));
      const d = t.s[2] - t.s[0];
      $('[data-ins]').innerHTML = t.id === 'rw' ? '예시를 아무리 보여 줘도 거의 0%예요. GPT-3는 단어를 글자가 아니라 토큰 조각으로 보기 때문에, 글자를 뒤집는 일은 예시만으로 배우기 어려웠어요.'
        : `예시 0개 → 여러 개: <b>${d > 0 ? '+' : ''}${n1(d)}${t.unit === '%' ? '%p' : '점'}</b>. 모델은 그대로인데 예시만 보여 줘도 ${t.id === 'a3' ? '정답률이 두 배 넘게 뛰었어요.' : t.id === 'a2' ? '거의 다 맞혔어요.' : t.id === 'tr' ? '번역이 크게 좋아졌어요.' : '정답률이 8배 넘게 올랐어요.'} (${t.tab})`;
      prevShot = shot;
    };
    el.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => { ti = +b.dataset.t; prevShot = -1; el.querySelectorAll('[data-t]').forEach(o => o.setAttribute('aria-pressed', o === b)); upd(); }));
    el.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => { shot = +b.dataset.s; el.querySelectorAll('[data-s]').forEach(o => o.setAttribute('aria-pressed', o === b)); upd(); }));
    upd();
  };
  SP['2020-05'].note = '점수는 논문 표 값 · 프롬프트는 단순화한 예시';
})();

(function(){ const S = window.HGN_SPECIAL || {}; const T = {'2016-03':'실제 기보로 보는 37수와 78수','2017-06':'한꺼번에 보는 어텐션','2017-10':'스스로 두며 강해지는 속도','2020-01':'크기·데이터·계산과 손실의 법칙','2020-05':'예시 몇 개로 달라지는 정답률'}; for (const k in T) if (S[k] && !S[k].title) S[k].title = T[k]; })();
