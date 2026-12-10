/* 한걸음 LLM: 3D scenes (three.js r128 global THREE). Each scene cleans itself up when its element leaves the page. */
window.HG3D = (function () {
  const ok = () => { try { if (!window.THREE) return false; const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } };
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const col = v => { if (v.startsWith('var(')) v = css(v.slice(4, -1)); const m = /light-dark\(([^,]+),([^)]+)\)/.exec(v); if (m) v = matchMedia('(prefers-color-scheme: dark)').matches ? m[2] : m[1]; return new THREE.Color(v.trim()); };
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* shared: renderer + drag-rotate camera rig + lifecycle */
  function stage(el, opt) {
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    r.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    r.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:grab;border-radius:inherit';
    el.appendChild(r.domElement);
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(opt.fov || 40, 1, 0.1, 200);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x445066, 0.95));
    const sun = new THREE.DirectionalLight(0xffffff, 0.75); sun.position.set(6, 12, 8); scene.add(sun);
    const rig = { yaw: opt.yaw || 0.6, pitch: opt.pitch || 0.45, dist: opt.dist || 18, target: opt.target || new THREE.Vector3(), auto: !still() && opt.auto !== false };
    let drag = null, moved = 0;
    const place = () => { const cp = Math.cos(rig.pitch); cam.position.set(rig.target.x + rig.dist * cp * Math.sin(rig.yaw), rig.target.y + rig.dist * Math.sin(rig.pitch), rig.target.z + rig.dist * cp * Math.cos(rig.yaw)); cam.lookAt(rig.target); };
    const cv = r.domElement;
    cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY }; moved = 0; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; rig.auto = false; });
    cv.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; moved += Math.abs(dx) + Math.abs(dy); rig.yaw -= dx * 0.008; rig.pitch = Math.max(0.08, Math.min(1.35, rig.pitch + dy * 0.006)); drag = { x: e.clientX, y: e.clientY }; place(); });
    cv.addEventListener('pointerup', e => { drag = null; cv.style.cursor = 'grab'; });
    cv.addEventListener('wheel', e => { if (!e.ctrlKey && !e.altKey) return; e.preventDefault(); rig.dist = Math.max(opt.min || 6, Math.min(opt.max || 40, rig.dist * (1 + Math.sign(e.deltaY) * 0.08))); place(); }, { passive: false });
    const size = () => { const W = el.clientWidth, H = el.clientHeight; if (!W || !H) return; r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); };
    const ro = new ResizeObserver(size); ro.observe(el); size(); place();
    let raf = 0, t0 = performance.now(), dead = false;
    const api = { r, scene, cam, rig, place, el, wasDrag: () => moved > 6, loop: null };
    const frame = t => {
      if (dead) return;
      if (!el.isConnected) return kill();
      if (rig.auto) { rig.yaw += 0.0018; place(); }
      if (api.loop) api.loop((t - t0) / 1000);
      r.render(scene, cam); raf = requestAnimationFrame(frame);
    };
    function kill() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => m.dispose()); }); r.dispose(); }
    api.start = () => { raf = requestAnimationFrame(frame); };
    api.kill = kill;
    return api;
  }

  /* home: the course as a spiral railway climbing from basics to practice */
  function hero(el, d) {
    if (!ok()) return false;
    const S = stage(el, { dist: 23.5, pitch: 0.34, yaw: 0.9, target: new THREE.Vector3(0, 3.4, 0), min: 10, max: 40 });
    const all = d.all, n = all.length, R = 6.2, turns = 2.35, H = 9;
    const P = i => { const t = i / (n - 1), a = t * turns * Math.PI * 2; return new THREE.Vector3(R * Math.cos(a), t * H, R * Math.sin(a)); };
    const g = new THREE.Group(); S.scene.add(g);
    // ground disc
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(R + 1.6, R + 1.9, 0.35, 64), new THREE.MeshStandardMaterial({ color: col('var(--bg3)'), roughness: 0.9 }));
    disc.position.y = -0.5; g.add(disc);
    // centre pillar
    const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.8, H + 1.2, 24), new THREE.MeshStandardMaterial({ color: col('var(--line)'), roughness: 0.7 }));
    pil.position.y = H / 2 - 0.3; g.add(pil);
    // track per level
    const levelIdx = {}; all.forEach((l, i) => { (levelIdx[l.lv.id] = levelIdx[l.lv.id] || []).push(i); });
    d.levels.forEach(L => {
      const idx = levelIdx[L.id]; if (!idx) return;
      const pts = []; const a = idx[0] - (idx[0] ? 0.5 : 0), b = idx[idx.length - 1] + (idx[idx.length - 1] < n - 1 ? 0.5 : 0);
      for (let k = 0; k <= 24; k++) { const f = a + (b - a) * k / 24, t = f / (n - 1), ang = t * turns * Math.PI * 2; pts.push(new THREE.Vector3(R * Math.cos(ang), t * H, R * Math.sin(ang))); }
      const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.16, 10, false), new THREE.MeshStandardMaterial({ color: col(L.c), roughness: 0.45, metalness: 0.1 }));
      g.add(tube);
      // pylons
      idx.forEach(i => { const p = P(i), h = p.y + 0.5; const py = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, h, 6), new THREE.MeshStandardMaterial({ color: col('var(--line)') })); py.position.set(p.x, p.y - h / 2, p.z); g.add(py); });
    });
    // stations
    const pick = [], curIdx = Math.max(0, all.findIndex(l => l.id === d.cur));
    all.forEach((l, i) => {
      const p = P(i), done = !!d.done[l.id], c = col(l.lv.c);
      const m = new THREE.Mesh(new THREE.SphereGeometry(i === curIdx ? 0.42 : 0.32, 24, 16), new THREE.MeshStandardMaterial({ color: done ? c : (l.ready ? 0xffffff : col('var(--bg2)')), emissive: done ? c : 0x000000, emissiveIntensity: done ? 0.35 : 0, roughness: 0.35 }));
      m.position.copy(p); m.userData = { id: l.id, i }; g.add(m); pick.push(m);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(i === curIdx ? 0.46 : 0.36, 0.07, 8, 28), new THREE.MeshStandardMaterial({ color: c, roughness: 0.4 }));
      ring.position.copy(p); ring.lookAt(0, p.y, 0); g.add(ring);
    });
    // beacon over the next station
    const beacon = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.7, 4), new THREE.MeshStandardMaterial({ color: 0xf5c542, emissive: 0xf5c542, emissiveIntensity: 0.4 }));
    beacon.rotation.x = Math.PI; g.add(beacon);
    // the train: runs from the first station up to the next station, then waits and repeats
    const train = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.42, 0.46), new THREE.MeshStandardMaterial({ color: 0xf5c542, roughness: 0.4 }));
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.48), new THREE.MeshStandardMaterial({ color: 0x14171f })); win.position.y = 0.06;
    train.add(body, win); g.add(train);
    const along = f => { const t = f / (n - 1), a = t * turns * Math.PI * 2; return new THREE.Vector3(R * Math.cos(a), t * H + 0.42, R * Math.sin(a)); };
    // level labels (HTML, projected each frame)
    const tags = d.levels.map(L => { const s = document.createElement('span'); s.className = 'tag3d'; s.style.setProperty('--c', L.c); s.textContent = `${L.id} ${L.name}`; el.appendChild(s); const i0 = levelIdx[L.id][0]; return { s, p: P(i0).add(new THREE.Vector3(0, 0.75, 0)) }; });
    const tip = document.createElement('div'); tip.className = 'tip'; el.appendChild(tip);
    const ray = new THREE.Raycaster(), mv = new THREE.Vector2();
    const hit = e => { const b = S.r.domElement.getBoundingClientRect(); mv.set((e.clientX - b.left) / b.width * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1); ray.setFromCamera(mv, S.cam); const h = ray.intersectObjects(pick)[0]; return h && h.object; };
    S.r.domElement.addEventListener('pointermove', e => { const o = hit(e); S.r.domElement.style.cursor = o ? 'pointer' : 'grab'; if (o) { const l = all[o.userData.i]; tip.textContent = `${l.lv.id}-${l.i + 1} ${l.title}${l.ready ? '' : ' (준비 중)'}`; const b = S.r.domElement.getBoundingClientRect(); tip.style.left = (e.clientX - b.left) + 'px'; tip.style.top = (e.clientY - b.top) + 'px'; tip.classList.add('on'); } else tip.classList.remove('on'); });
    S.r.domElement.addEventListener('pointerleave', () => tip.classList.remove('on'));
    S.r.domElement.addEventListener('click', e => { if (S.wasDrag()) return; const o = hit(e); if (o) d.onPick(o.userData.id); });
    const v = new THREE.Vector3();
    S.loop = t => {
      const cyc = 7, k = still() ? 1 : Math.min(1, (t % cyc) / (cyc - 1.5)), e = 1 - (1 - k) ** 2, f = e * curIdx;
      const p = along(f), q = along(Math.min(n - 1, f + 0.05)); train.position.copy(p); train.lookAt(q.x, q.y, q.z); train.rotateY(Math.PI / 2);
      const cp = P(curIdx); beacon.position.set(cp.x, cp.y + 1.1 + (still() ? 0 : Math.sin(t * 3) * 0.12), cp.z); beacon.rotation.y = t;
      const b = S.el.getBoundingClientRect();
      tags.forEach(o => { v.copy(o.p).project(S.cam); const x = (v.x + 1) / 2 * b.width, y = (1 - v.y) / 2 * b.height; o.s.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`; o.s.style.opacity = v.z < 1 ? 1 : 0; });
    };
    S.start();
    return true;
  }

  /* 2-2: a loss landscape over two parameters, with a ball doing gradient descent */
  function landscape(el, ui) {
    if (!ok()) return false;
    const L = (x, y) => 2.2 - 1.7 * Math.exp(-((x - 1.3) ** 2 + (y - 0.9) ** 2) / 1.1) - 1.15 * Math.exp(-((x + 1.5) ** 2 + (y + 1.2) ** 2) / 0.55) + 0.06 * (x * x + y * y);
    const G = (x, y) => { const h = 1e-4; return [(L(x + h, y) - L(x - h, y)) / (2 * h), (L(x, y + h) - L(x, y - h)) / (2 * h)]; };
    const SC = 1.6, Z = 1.25, S = stage(el, { dist: 17.5, pitch: 0.78, yaw: 0.75, target: new THREE.Vector3(0, 1.4, 0), auto: false, min: 8, max: 30 });
    const seg = 90, geo = new THREE.PlaneGeometry(8, 8, seg, seg); geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position, cols = [], lo = new THREE.Color('#2438c7'), mid = new THREE.Color('#9fb0ff'), hi = new THREE.Color('#f1f3f7'), tmp = new THREE.Color();
    let hmin = 1e9, hmax = -1e9; for (let i = 0; i < pos.count; i++) { const h = L(pos.getX(i) / SC, pos.getZ(i) / SC); hmin = Math.min(hmin, h); hmax = Math.max(hmax, h); }
    for (let i = 0; i < pos.count; i++) { const x = pos.getX(i) / SC, z = pos.getZ(i) / SC, h = L(x, z); pos.setY(i, h * Z); const t = Math.pow((h - hmin) / (hmax - hmin), 0.8); tmp.copy(t < 0.5 ? lo : mid).lerp(t < 0.5 ? mid : hi, t < 0.5 ? t * 2 : (t - 0.5) * 2); cols.push(tmp.r, tmp.g, tmp.b); }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); geo.computeVertexNormals();
    const surf = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, side: THREE.DoubleSide }));
    S.scene.add(surf);
    const wire = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.PlaneGeometry(8, 8, 24, 24)), new THREE.LineBasicMaterial({ color: 0x14171f, transparent: true, opacity: 0.08 }));
    wire.geometry.rotateX(-Math.PI / 2); { const p = wire.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, L(p.getX(i) / SC, p.getZ(i) / SC) * Z + 0.01); } S.scene.add(wire);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), new THREE.MeshStandardMaterial({ color: 0xf5c542, roughness: 0.3, emissive: 0x6a4b00, emissiveIntensity: 0.3 }));
    S.scene.add(ball);
    const trailGeo = new THREE.BufferGeometry(), trail = new THREE.Line(trailGeo, new THREE.LineBasicMaterial({ color: 0xff5a4e }));
    S.scene.add(trail);
    const marks = new THREE.Group(); S.scene.add(marks);
    const w2s = (x, y) => new THREE.Vector3(x * SC, L(x, y) * Z + 0.2, y * SC);
    let st = { x: ui.x0(), y: ui.y0(), path: [] };
    const sync = () => {
      const p = w2s(st.x, st.y); ball.position.copy(p);
      trailGeo.setFromPoints(st.path.map(q => w2s(q[0], q[1])));
      ui.out(st);
    };
    const reset = () => { st = { x: ui.x0(), y: ui.y0(), path: [[ui.x0(), ui.y0()]] }; while (marks.children.length) marks.remove(marks.children[0]); sync(); };
    const step = () => {
      if (Math.abs(st.x) > 2.45 || Math.abs(st.y) > 2.45) return false;
      const [gx, gy] = G(st.x, st.y), lr = ui.lr();
      st.x -= lr * gx; st.y -= lr * gy; st.path.push([st.x, st.y]);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff5a4e })); dot.position.copy(w2s(st.x, st.y)).y -= 0.14; marks.add(dot);
      sync(); return Math.hypot(gx, gy) > 0.004 && Math.abs(st.x) <= 2.45 && Math.abs(st.y) <= 2.45;
    };
    // click on the surface to choose a new start
    const ray = new THREE.Raycaster(), mv = new THREE.Vector2();
    S.r.domElement.addEventListener('click', e => { if (S.wasDrag()) return; const b = S.r.domElement.getBoundingClientRect(); mv.set((e.clientX - b.left) / b.width * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1); ray.setFromCamera(mv, S.cam); const h = ray.intersectObject(surf)[0]; if (h) { ui.setStart(h.point.x / SC, h.point.z / SC); reset(); } });
    reset(); S.start();
    return { step, reset, L, view: k => { S.rig.yaw += k; S.place(); }, tilt: k => { S.rig.pitch = Math.max(0.1, Math.min(1.35, S.rig.pitch + k)); S.place(); } };
  }

  return { ok, hero, landscape };
})();
