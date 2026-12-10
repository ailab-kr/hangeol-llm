/* 4-4 임베딩: 뜻의 지도 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-4-4'] = {
  goals: [
    '단어를 번호가 아니라 [[임베딩]] 벡터로 적는 이유를 설명할 수 있다.',
    '[[코사인 유사도]]로 가까운 단어를 찾고, 차이 화살표로 "서울 : 한국 = 도쿄 : ?" 같은 유추를 해 본다.',
    '같은 단어도 문장에 따라 뜻이 달라지는 [[문맥 임베딩]]을 설명할 수 있다.'
  ],
  story: {
    html: `<p>처음 가 보는 대형 마트에서 딸기를 사야 해요. 마트 지도를 몰라도 괜찮아요. 사과가 보이는 곳으로 가면 딸기도 근처에 있을 테니까요. 라면은 저쪽 끝 라면 코너, 칫솔은 생활용품 코너에 모여 있어요.</p>
    <p style="margin:0">비슷한 물건을 가까이 두면 찾기 쉬워요. 언어 모델도 단어를 이런 <b>지도</b> 위에 놓아요. 다만 진열은 사람이 하지 않아요. 수많은 문장을 읽으면서 모델이 <b>스스로</b> 자리를 정해요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="8" y="8" width="204" height="154" rx="12" fill="#fff" stroke="#14171f" stroke-width="3"/><rect x="22" y="24" width="80" height="56" rx="8" fill="#e3f6ee" stroke="#00a06b" stroke-width="2.5"/><circle cx="42" cy="46" r="9" fill="#e5484d"/><circle cx="62" cy="58" r="8" fill="#f5c542"/><circle cx="82" cy="44" r="8" fill="#8b3fd9"/><rect x="118" y="24" width="80" height="56" rx="8" fill="#e2f3fa" stroke="#0091c7" stroke-width="2.5"/><rect x="130" y="44" width="34" height="16" rx="4" fill="#0091c7"/><circle cx="136" cy="62" r="4" fill="#14171f"/><circle cx="158" cy="62" r="4" fill="#14171f"/><path d="M172 60h18l-4 8h-10z" fill="#3451ff"/><rect x="22" y="94" width="80" height="56" rx="8" fill="#fde7ee" stroke="#e0245e" stroke-width="2.5"/><circle cx="50" cy="114" r="8" fill="#e0245e"/><circle cx="74" cy="114" r="8" fill="#e0245e" opacity=".6"/><circle cx="62" cy="134" r="7" fill="#e0245e" opacity=".8"/><rect x="118" y="94" width="80" height="56" rx="8" fill="#f2f4f8" stroke="#8a94a6" stroke-width="2.5" stroke-dasharray="5 4"/><text x="158" y="128" text-anchor="middle" font-size="22" font-weight="700" fill="#e5484d">배?</text></svg>`
  },
  concept: [
    { h: '번호 대신 좌표로', html: `<p><a href="#l-4-1">4-1</a>에서 글을 [[토큰]]으로 자르고 번호를 붙였어요. 그런데 번호에는 뜻이 없어요. '사과'가 1203번, '배'가 1204번이라고 둘이 닮은 건 아니에요. 번호끼리 더하거나 빼도 아무 의미가 없죠.</p>
      <p>그래서 모델은 토큰마다 숫자 목록, 즉 [[벡터]](<a href="#l-1-5">1-5</a>)를 하나씩 정해 둬요. 이것을 [[임베딩]]이라고 불러요. 어휘의 토큰 수만큼 줄이 있는 큰 표([[행렬]])이고, 토큰 번호는 "몇 번째 줄을 꺼낼지"만 알려 줘요.</p>
      <p class="eq">토큰 번호 → 임베딩 표의 그 줄 → 벡터 [0.12, −0.80, 0.33, …]</p>
      <p>실제 모델의 벡터는 숫자가 수천 개예요. 이 레슨에서는 그림으로 보려고 2개로 줄였어요.</p>` },
    { h: '자리는 학습이 정해요', html: `<p>처음에는 임베딩 표가 아무 숫자로나 채워져 있어요. 모델이 다음 토큰 맞히기(<a href="#l-4-2">4-2</a>)를 연습하는 동안, [[경사하강법]]이 임베딩 숫자도 조금씩 고쳐요.</p>
      <p>"후식으로 ___를 깎아 먹었다"의 빈칸에는 사과, 배, 복숭아가 들어가요. 같은 자리에 자주 오는 단어는 하는 일이 비슷하니, 벡터도 비슷한 게 예측에 유리해요. 그래서 학습이 끝나면 <b>뜻이 비슷한 단어가 지도에서 가까이</b> 모여요. 가까운 정도는 1-5에서 배운 [[코사인 유사도]]로 재요.</p>` }
  ],
  lab: {
    title: '뜻의 지도', sub: '단순화한 예시 · 단어 24개, 사람이 손으로 정한 숫자 2개',
    predict: { q: "'서울 → 한국' 화살표를 '도쿄'에 그대로 옮겨 붙이면 어디에 닿을까요?", o: ['일본 근처', '서울 근처', '아무 데나 (규칙이 없다)'] },
    observe: `'서울 → 한국' 화살표를 도쿄에 붙이면 <b>일본</b>, 파리에 붙이면 <b>프랑스</b>에 닿아요. 지도에서는 자리뿐 아니라 <b>방향에도 뜻</b>("도시에서 그 나라로")이 담겨요. '배'는 문맥 없이 보면 과일과 탈것 사이 어중간한 곳에 있다가, 문장을 고르면 그 뜻 쪽으로 옮겨 가요. 하나 더 눈여겨볼 점: 이 2차원 지도에서는 아빠와 할아버지의 코사인 유사도가 <b>1.00</b>이에요. 방향이 같으면 길이가 달라도 같다고 보거든요. ④에서 숫자를 하나 더(세대) 붙이면 둘이 갈라져요. 숫자가 수천 개인 실제 임베딩에서는 이런 겹침이 훨씬 적어요.`,
    mount(el, api) {
      const GC = { 나라: '#4361ee', 가족: '#d6409f', 과일: '#12a150', 탈것: '#0b9ac4', 몸: '#8e4ec6', 동물: '#c98a00' };
      // [단어, x, y, 무리, 이름표 자리(t 위 / b 아래 / l 왼쪽 / r 오른쪽)]
      const Wd = [['한국', -0.42, 0.90, '나라', 't'], ['서울', -0.40, 0.61, '나라', 'b'], ['일본', -0.11, 0.96, '나라', 't'], ['도쿄', -0.10, 0.67, '나라', 'b'], ['프랑스', 0.21, 0.93, '나라', 't'], ['파리', 0.22, 0.64, '나라', 'b'],
        ['아빠', 0.65, 0.69, '가족', 't'], ['엄마', 0.83, 0.50, '가족', 'r'], ['할아버지', 0.42, 0.42, '가족', 'r'], ['할머니', 0.55, 0.29, '가족', 'b'],
        ['사과', 0.89, -0.22, '과일', 't'], ['딸기', 0.73, -0.27, '과일', 'l'], ['포도', 0.84, -0.45, '과일', 'r'], ['바나나', 0.65, -0.47, '과일', 'b'],
        ['자동차', -0.08, -0.90, '탈것', 'r'], ['버스', -0.23, -0.92, '탈것', 'b'], ['기차', -0.34, -0.81, '탈것', 'l'], ['자전거', 0.05, -0.70, '탈것', 'r'],
        ['머리', -0.78, 0.45, '몸', 't'], ['손', -0.74, 0.30, '몸', 'l'], ['발', -0.85, 0.21, '몸', 'b'],
        ['강아지', -0.87, -0.23, '동물', 't'], ['고양이', -0.75, -0.33, '동물', 'r'], ['토끼', -0.72, -0.47, '동물', 'b']];
      const CTX = [['문맥 없음 (임베딩 표에서 꺼낸 그대로)', [0.18, -0.31], '세 가지 뜻이 한 벡터에 섞여 있어요. 가장 닮은 단어도 과일과 탈것이 뒤섞여 나와요.'],
        ['후식으로 배를 깎아 먹었다.', [0.95, -0.36], "앞에 나온 '후식으로'를 보고 과일 쪽으로 옮겨 갔어요."],
        ['항구에서 배를 타고 섬에 갔다.', [-0.30, -0.68], "앞에 나온 '항구에서'를 보고 탈것 쪽으로 옮겨 갔어요."],
        ['점심을 굶었더니 배가 고프다.', [-0.60, 0.18], "앞에 나온 '점심을 굶었더니'를 보고 몸 쪽으로 옮겨 갔어요."]];
      const AN = [[1, 0, 3], [1, 0, 5], [6, 7, 8], [0, 1, 4]];
      const BAE = Wd.length;
      // 세 번째 칸(3차원 보기에서만): 무리마다 조금씩, 가족은 '세대'가 크게 갈라져요
      const ZG = { 나라: 0.15, 가족: -0.35, 과일: -0.45, 탈것: 0.45, 몸: 0.1, 동물: -0.1 }, CZ = [0, -0.45, 0.45, 0.1];
      const Z = Wd.map(w => ['서울', '도쿄', '파리'].includes(w[0]) ? -0.15 : ['할아버지', '할머니'].includes(w[0]) ? 0.6 : ZG[w[3]]);
      const PAIRS = [[6, 8], [7, 9], [0, 1], [10, 11]], KEY = [6, 7, 8, 9, BAE];
      const sel = 'font:inherit;font-size:16px;min-height:44px;width:100%;padding:0 12px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink)';
      const tabB = 'flex:1 1 auto;justify-content:center;padding:0 12px';
      el.innerHTML = `<div class="row" role="group" aria-label="실험 고르기" id="md44" style="margin-bottom:14px">
          <button data-m="nb" style="${tabB}">① 가까운 단어</button><button data-m="an" style="${tabB}">② 화살표 유추</button><button data-m="ctx" style="${tabB}">③ 문맥 속 '배'</button><button data-m="d3" style="${tabB}">④ 칸을 하나 더 (3차원)</button></div>
        <div class="labgrid"><div><div class="fig plot" id="p44" style="overflow:hidden"><svg role="img" aria-label="단어 24개를 2차원에 놓은 뜻의 지도"></svg><div id="g44" hidden style="position:absolute;inset:0"></div></div>
          <p class="small" id="ph44" style="margin:6px 4px 0">점을 눌러도 단어를 고를 수 있어요. 가로·세로 축에는 이름이 없어요. 학습이 정한 방향이에요.</p>
          <div class="row" id="rt44" style="margin-top:8px;display:none" role="group" aria-label="3차원 지도 돌리기"><button data-r="-1,0" aria-label="왼쪽으로 돌리기">◀</button><button data-r="1,0" aria-label="오른쪽으로 돌리기">▶</button><button data-r="0,1" aria-label="위로 기울이기">▲</button><button data-r="0,-1" aria-label="아래로 기울이기">▼</button><button data-r="0,0">처음 각도</button></div></div>
        <div class="ctrls">
          <div id="pn-nb">
            <div class="ctl"><label for="w44">단어 고르기</label><select id="w44" style="${sel}">${Wd.map((w, i) => `<option value="${i}">${w[0]} (${w[3]})</option>`).join('')}<option value="${BAE}">배 (지금 문맥)</option></select></div>
            <div class="small" id="nh44" style="font-weight:600;margin:12px 0 4px"></div><div id="nl44"></div>
          </div>
          <div id="pn-an" hidden>
            <div class="small" style="font-weight:600;margin-bottom:6px">유추 문제 고르기</div>
            <div class="row" id="ab44">${AN.map((a, i) => `<button data-a="${i}" style="font-weight:500">${Wd[a[0]][0]} : ${Wd[a[1]][0]} = ${Wd[a[2]][0]} : ?</button>`).join('')}</div>
            <div id="ar44" aria-live="polite" style="margin-top:12px;background:var(--bg2);border-radius:10px;padding:12px 14px;font-size:16px"></div>
          </div>
          <div id="pn-ctx" hidden>
            <div class="small" style="font-weight:600;margin-bottom:6px">'배'가 들어간 문장 고르기</div>
            <div id="cb44" style="display:flex;flex-direction:column;gap:6px">${CTX.map((c, i) => `<button data-c="${i}" aria-pressed="${i === 0}" style="justify-content:flex-start;text-align:left;border-radius:12px;font-weight:500;padding:8px 14px;line-height:1.4">${c[0]}</button>`).join('')}</div>
            <div id="cr44" aria-live="polite" style="margin-top:12px;background:var(--bg2);border-radius:10px;padding:12px 14px;font-size:16px"></div>
          </div>
          <div id="pn-d3" hidden>
            <p style="margin:0 0 10px;font-size:16px">같은 단어들에 숫자를 <b>하나 더</b> 붙였어요. 세 번째 칸은 예를 들어 <b>세대(나이)</b> 같은 차이를 담아요. 지도를 끌어서 돌려 보세요. 화살표 버튼으로도 돌릴 수 있어요.</p>
            <div class="scroll"><table id="d3t44" style="font-size:14px"></table></div>
            <p class="small" style="margin:10px 0 0">2차원에서는 아빠와 할아버지가 같은 방향이라 구별이 안 됐어요. 칸이 하나 늘자 둘이 갈라졌어요. 실제 임베딩은 칸이 수천 개라 이런 차이를 아주 많이 담을 수 있어요.</p>
          </div>
        </div></div>`;
      const $ = q => el.querySelector(q), box = $('#p44'), svg = box.querySelector('svg'), Wsel = $('#w44');
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let mode = 'nb', ai = 0, ci = 0, bae = CTX[0][1].slice(), touched = false, anim = 0;
      const vec = i => i === BAE ? bae : [Wd[i][1], Wd[i][2]];
      const name = i => i === BAE ? '배' : Wd[i][0];
      const cos = (a, b) => (a[0] * b[0] + a[1] * b[1]) / (Math.hypot(a[0], a[1]) * Math.hypot(b[0], b[1]));
      const f2 = v => (Math.abs(v) < 0.005 ? 0 : v).toFixed(2).replace('-', '−');
      const near = (v, ex, n) => [...Array(BAE + 1).keys()].filter(i => !ex.includes(i)).map(i => [i, cos(v, vec(i))]).sort((p, q) => q[1] - p[1]).slice(0, n);
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      let geo = null;
      // ---- 3차원 보기: three.js가 있으면 WebGL, 없으면 SVG 투영 ----
      const v3 = i => i === BAE ? [bae[0], bae[1], CZ[ci]] : [Wd[i][1], Wd[i][2], Z[i]];
      const cos3 = (a, b) => (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (Math.hypot(...a) * Math.hypot(...b));
      const colOf = i => i === BAE ? 'var(--cor)' : GC[Wd[i][3]];
      const css = v => { let s = v.startsWith('var(') ? getComputedStyle(el).getPropertyValue(v.slice(4, -1)).trim() : v; const m = /light-dark\(\s*([^,]+),\s*([^)]+)\)/.exec(s); if (m) { const th = document.documentElement.dataset.theme, dark = th === 'dark' || (th !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches); s = dark ? m[2] : m[1]; } return s.trim() || '#888'; };
      let yaw = 0.55, pitch = 0.32, T3 = null, raf3 = 0, auto = !reduce, watch = 0;
      const glOK = () => { try { if (!window.THREE) return false; const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } };
      const dispose3 = () => { if (!T3) return; cancelAnimationFrame(raf3); clearInterval(watch); T3.trash.forEach(o => o.dispose()); T3.r.dispose(); T3.g.innerHTML = ''; T3 = null; };
      const init3 = () => {
        const THREE = window.THREE, g = $('#g44');
        let r; try { r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return null; }
        r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
        r.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;cursor:grab'; r.domElement.setAttribute('aria-hidden', 'true');
        const lab = document.createElement('div'); lab.style.cssText = 'position:absolute;inset:0;pointer-events:none';
        g.appendChild(r.domElement); g.appendChild(lab);
        const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, 0.1, 50), trash = [];
        scene.add(new THREE.HemisphereLight(0xffffff, 0x445066, 1.05)); const sun = new THREE.DirectionalLight(0xffffff, 0.5); sun.position.set(3, 5, 4); scene.add(sun);
        const sg = new THREE.SphereGeometry(0.05, 20, 14); trash.push(sg);
        const meshes = [...Array(BAE + 1).keys()].map(i => { const m = new THREE.MeshLambertMaterial({ color: new THREE.Color(css(colOf(i))) }), o = new THREE.Mesh(sg, m); if (i === BAE) o.scale.setScalar(1.4); trash.push(m); scene.add(o); return o; });
        const lm = new THREE.LineBasicMaterial({ color: new THREE.Color(css('var(--ink2)')), transparent: true, opacity: 0.45 }); trash.push(lm);
        [[1.1, 0, 0], [0, 1.1, 0], [0, 0, 1.1]].forEach(a => { const lg = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-a[0], -a[1], -a[2]), new THREE.Vector3(...a)]); trash.push(lg); scene.add(new THREE.Line(lg, lm)); });
        const ym = new THREE.LineBasicMaterial({ color: new THREE.Color('#f5c542') }); trash.push(ym);
        const spokes = [6, 8].map(i => { const lg = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(...v3(i))]); trash.push(lg); const l = new THREE.Line(lg, ym); scene.add(l); return l; });
        const spans = [...Array(BAE + 1).keys()].map(i => { const s = document.createElement('span'); s.textContent = name(i); s.style.cssText = `position:absolute;left:0;top:0;font-size:${KEY.includes(i) ? 15 : 12}px;font-weight:${KEY.includes(i) ? 700 : 500};opacity:${KEY.includes(i) ? 1 : 0.6};color:${i === BAE ? 'var(--cor)' : 'var(--ink)'};white-space:nowrap;text-shadow:0 0 3px var(--bg2),0 0 3px var(--bg2)`; lab.appendChild(s); return s; });
        const z3 = document.createElement('span'); z3.textContent = '세 번째 칸 (세대)'; z3.style.cssText = 'position:absolute;left:0;top:0;font-size:12px;color:var(--ink2);white-space:nowrap'; lab.appendChild(z3);
        return { r, g, scene, cam, meshes, spans, z3, trash, THREE };
      };
      const render3 = () => {
        if (!T3) return; const { r, cam, meshes, spans, z3, THREE } = T3, W = box.clientWidth, H = box.clientHeight; if (!W || !H) return;
        r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
        const D = 3.7 / Math.min(1, W / H), cp = Math.cos(pitch);
        cam.position.set(D * cp * Math.sin(yaw), D * Math.sin(pitch), D * cp * Math.cos(yaw)); cam.lookAt(0, 0, 0);
        meshes.forEach((m, i) => m.position.set(...v3(i)));
        r.render(T3.scene, cam);
        const put = (s, p) => { const q = new THREE.Vector3(...p).project(cam); s.style.transform = `translate(${((q.x + 1) / 2 * W + 8).toFixed(1)}px,${((1 - q.y) / 2 * H - 9).toFixed(1)}px)`; };
        spans.forEach((s, i) => put(s, v3(i))); put(z3, [0, 0, 1.15]);
      };
      const rot = p => { const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), X = p[0] * cy - p[2] * sy, Zr = p[0] * sy + p[2] * cy; return [X, p[1] * cp - Zr * sp, p[1] * sp + Zr * cp]; };
      const svg3 = () => {
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        const s = Math.min(W, H) / 3, cx = W / 2, cy = H / 2, P = p => { const q = rot(p); return [cx + q[0] * s, cy - q[1] * s, q[2]]; };
        let g = [[1.1, 0, 0], [0, 1.1, 0], [0, 0, 1.1]].map(a => { const p = P(a), q = P(a.map(x => -x)); return `<line x1="${q[0]}" y1="${q[1]}" x2="${p[0]}" y2="${p[1]}" stroke="var(--ink2)" opacity=".45"/>`; }).join('');
        const zt = P([0, 0, 1.15]); g += `<text x="${zt[0] + 6}" y="${zt[1]}" font-size="12" fill="var(--ink2)">세 번째 칸 (세대)</text>`;
        const o = P([0, 0, 0]); [6, 8].forEach(i => { const p = P(v3(i)); g += `<line x1="${o[0]}" y1="${o[1]}" x2="${p[0]}" y2="${p[1]}" stroke="var(--yel)" stroke-width="2.5"/>`; });
        [...Array(BAE + 1).keys()].map(i => [i, P(v3(i))]).sort((a, b) => a[1][2] - b[1][2]).forEach(([i, p]) => { const k = 1 + p[2] * 0.25;
          g += `<circle cx="${p[0]}" cy="${p[1]}" r="${(i === BAE ? 7 : 5) * k}" fill="${colOf(i)}" stroke="var(--bg2)" stroke-width="1.5"/><text x="${p[0] + 8}" y="${p[1] - 6}" font-size="${KEY.includes(i) ? 15 : 12}" font-weight="${KEY.includes(i) ? 700 : 500}" opacity="${KEY.includes(i) ? 1 : 0.6}" fill="${i === BAE ? 'var(--cor)' : 'var(--ink)'}" paint-order="stroke" stroke="var(--bg2)" stroke-width="4">${name(i)}</text>`; });
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = g;
      };
      const draw3 = () => { if (T3) render3(); else svg3(); };
      const tick = () => { raf3 = 0; if (!el.isConnected) return dispose3(); if (mode !== 'd3' || !auto) return; yaw += 0.004; draw3(); raf3 = requestAnimationFrame(tick); };
      const enter3 = () => {
        if (!T3 && glOK()) { T3 = init3(); if (T3) watch = setInterval(() => { if (!el.isConnected) dispose3(); }, 1000); }
        svg.style.display = T3 ? 'none' : ''; $('#g44').hidden = !T3;
        $('#d3t44').innerHTML = `<thead><tr><th>두 단어</th><th class="n">2차원 코사인</th><th class="n">3차원 코사인</th></tr></thead><tbody>${PAIRS.map(([a, b]) => `<tr><td>${name(a)} · ${name(b)}</td><td class="n">${f2(cos(vec(a), vec(b)))}</td><td class="n"><b>${f2(cos3(v3(a), v3(b)))}</b></td></tr>`).join('')}</tbody>`;
        draw3(); if (auto && !raf3) raf3 = requestAnimationFrame(tick);
      };
      let drag = null;
      box.addEventListener('pointerdown', e => { if (mode !== 'd3') return; drag = [e.clientX, e.clientY]; auto = false; try { box.setPointerCapture(e.pointerId); } catch (x) { } touch(); });
      box.addEventListener('pointermove', e => { if (!drag || mode !== 'd3') return; yaw += (e.clientX - drag[0]) * 0.01; pitch = Math.max(-1.3, Math.min(1.3, pitch + (e.clientY - drag[1]) * 0.008)); drag = [e.clientX, e.clientY]; draw3(); });
      box.addEventListener('pointerup', () => { drag = null; });
      box.addEventListener('pointercancel', () => { drag = null; });
      const draw = () => {
        if (mode === 'd3') return draw3();
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        const s = Math.min((W - 30) / 2.5, (H - 30) / 2.35), cx = W / 2, cy = H / 2, X = v => cx + v * s, Y = v => cy - v * s;
        geo = { X, Y };
        let g = `<line x1="${X(-1.15)}" x2="${X(1.15)}" y1="${cy}" y2="${cy}" stroke="var(--line)"/><line x1="${cx}" x2="${cx}" y1="${Y(1.1)}" y2="${Y(-1.1)}" stroke="var(--line)"/>`;
        const lab = (x, y, t, pos, c, b) => { const dx = pos === 'l' ? -9 : pos === 'r' ? 9 : 0, dy = pos === 't' ? -10 : pos === 'b' ? 19 : 5;
          return `<text x="${x + dx}" y="${y + dy}" text-anchor="${pos === 'l' ? 'end' : pos === 'r' ? 'start' : 'middle'}" font-size="${b ? 15 : 13}" font-weight="${b ? 700 : 500}" fill="${c}" paint-order="stroke" stroke="var(--bg2)" stroke-width="4">${t}</text>`; };
        let hi = new Set(), lines = '';
        if (mode === 'nb') {
          const i = +Wsel.value, v = vec(i); hi.add(i);
          near(v, [i], 3).forEach(([j]) => { hi.add(j); const w = vec(j); lines += `<line x1="${X(v[0])}" y1="${Y(v[1])}" x2="${X(w[0])}" y2="${Y(w[1])}" stroke="var(--yel)" stroke-width="4" stroke-linecap="round"/>`; });
          lines += `<line x1="${cx}" y1="${cy}" x2="${X(v[0])}" y2="${Y(v[1])}" stroke="var(--blue)" stroke-width="2" stroke-dasharray="4 4"/>`;
        } else if (mode === 'an') {
          const [a, b, c] = AN[ai], A = vec(a), B = vec(b), C = vec(c), R = [B[0] - A[0] + C[0], B[1] - A[1] + C[1]], ans = near(R, [a, b, c], 1)[0][0];
          [a, b, c, ans].forEach(k => hi.add(k));
          lines += `<line x1="${X(A[0])}" y1="${Y(A[1])}" x2="${X(B[0])}" y2="${Y(B[1])}" stroke="var(--blue)" stroke-width="4" marker-end="url(#ah44b)"/>`;
          lines += `<line x1="${X(C[0])}" y1="${Y(C[1])}" x2="${X(R[0])}" y2="${Y(R[1])}" stroke="var(--cor)" stroke-width="4" stroke-dasharray="7 5" marker-end="url(#ah44c)"/>`;
          lines += `<circle cx="${X(R[0])}" cy="${Y(R[1])}" r="13" fill="none" stroke="var(--cor)" stroke-width="2.5"/>`;
        } else hi.add(BAE);
        let pts = '';
        Wd.forEach((w, i) => { const on = hi.has(i), c = GC[w[3]];
          pts += `<circle cx="${X(w[1])}" cy="${Y(w[2])}" r="${on ? 7 : 5}" fill="${c}" stroke="var(--bg2)" stroke-width="2" opacity="${on || mode === 'ctx' || hi.size === 0 ? 1 : .55}"/>` + lab(X(w[1]), Y(w[2]), w[0], w[4], on ? c : 'var(--ink)', on); });
        CTX.slice(1).forEach(c => { pts += `<circle cx="${X(c[1][0])}" cy="${Y(c[1][1])}" r="4" fill="none" stroke="var(--cor)" stroke-width="1.5" stroke-dasharray="2 2" opacity="${mode === 'ctx' ? .8 : 0}"/>`; });
        pts += `<rect x="${X(bae[0]) - 8}" y="${Y(bae[1]) - 8}" width="16" height="16" rx="3" transform="rotate(45 ${X(bae[0])} ${Y(bae[1])})" fill="var(--cor)" stroke="var(--bg2)" stroke-width="2"/>` + lab(X(bae[0]), Y(bae[1]) - 2, '배', 't', 'var(--cor)', true);
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        svg.innerHTML = `<defs>${[['b', 'var(--blue)'], ['c', 'var(--cor)']].map(m => `<marker id="ah44${m[0]}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${m[1]}"/></marker>`).join('')}</defs>` + g + lines + pts;
      };
      const nbList = i => { const v = vec(i), L = near(v, [i], 4);
        $('#nh44').textContent = `'${name(i)}'와 방향이 가장 닮은 단어`;
        $('#nl44').innerHTML = L.map(([j, c]) => `<div style="display:grid;grid-template-columns:4.6em minmax(0,1fr) 3.2em;gap:8px;align-items:center;margin:5px 0;font-size:15px"><span>${name(j)}</span><div style="height:14px;background:var(--bg3);border-radius:6px;overflow:hidden"><i style="display:block;height:100%;width:${Math.max(0, c) * 100}%;background:${j === BAE ? 'var(--cor)' : GC[Wd[j][3]]}"></i></div><b style="text-align:right;font-variant-numeric:tabular-nums">${f2(c)}</b></div>`).join('') +
          `<p class="small" style="margin:8px 0 0;font-family:var(--mono)">${name(i)} = [${f2(v[0])}, ${f2(v[1])}]</p>`; };
      const anText = () => { const [a, b, c] = AN[ai], A = vec(a), B = vec(b), C = vec(c), R = [B[0] - A[0] + C[0], B[1] - A[1] + C[1]], [ans, cv] = near(R, [a, b, c], 1)[0];
        $('#ar44').innerHTML = `<b>${name(a)} → ${name(b)}</b> 화살표(파랑)를 <b>${name(c)}</b>에서 출발시켜요(빨강 점선).<br><span style="font-family:var(--mono);font-size:15px">${name(b)} − ${name(a)} + ${name(c)}<br>= [${f2(B[0])} − (${f2(A[0])}) + (${f2(C[0])}), ${f2(B[1])} − ${f2(A[1])} + ${f2(C[1])}]<br>= [${f2(R[0])}, ${f2(R[1])}]</span><br>도착점과 방향이 가장 닮은 단어: <b style="color:var(--cor)">${name(ans)}</b> (코사인 ${f2(cv)})`; };
      const ctxText = () => { const L = near(bae, [BAE], 3);
        $('#cr44').innerHTML = `${CTX[ci][2]}<br><span class="small">지금 '배'와 가장 닮은 단어: ${L.map(([j, c]) => `${name(j)} ${f2(c)}`).join(' · ')}</span>`; };
      const panel = () => {
        el.querySelectorAll('#md44 button').forEach(b => { const on = b.dataset.m === mode; b.setAttribute('aria-pressed', on); b.classList.toggle('pri', on); b.classList.toggle('btn', on); });
        ['nb', 'an', 'ctx', 'd3'].forEach(m => { $('#pn-' + m).hidden = m !== mode; });
        const is3 = mode === 'd3';
        $('#rt44').style.display = is3 ? 'flex' : 'none'; box.style.minHeight = is3 ? '380px' : ''; $('#ph44').hidden = is3; box.style.touchAction = is3 ? 'pan-y' : ''; box.style.cursor = is3 ? 'grab' : '';
        if (is3) { svg.setAttribute('aria-label', '단어 24개에 숫자를 하나 더 붙인 3차원 뜻의 지도'); return enter3(); }
        svg.style.display = ''; $('#g44').hidden = true; svg.setAttribute('aria-label', '단어 24개를 2차원에 놓은 뜻의 지도');
        el.querySelectorAll('#ab44 button').forEach(b => { const on = +b.dataset.a === ai; b.setAttribute('aria-pressed', on); b.style.borderColor = on ? 'var(--c)' : ''; b.style.background = on ? 'color-mix(in srgb,var(--c) 14%,var(--bg))' : ''; });
        el.querySelectorAll('#cb44 button').forEach(b => { const on = +b.dataset.c === ci; b.setAttribute('aria-pressed', on); b.style.borderColor = on ? 'var(--cor)' : ''; b.style.background = on ? 'color-mix(in srgb,var(--cor) 12%,var(--bg))' : ''; });
        if (mode === 'nb') nbList(+Wsel.value); else if (mode === 'an') anText(); else ctxText();
        draw();
      };
      const moveBae = to => {
        cancelAnimationFrame(anim);
        const from = bae.slice(), t0 = performance.now(), dur = reduce ? 0 : 650;
        const step = t => { if (!el.isConnected) return; const k = dur ? Math.min(1, (t - t0) / dur) : 1, e = 1 - (1 - k) ** 3;
          bae = [from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e]; draw();
          if (k < 1) anim = requestAnimationFrame(step); else { bae = to.slice(); panel(); } };
        anim = requestAnimationFrame(step);
      };
      el.querySelectorAll('#md44 button').forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; panel(); touch(); }));
      Wsel.addEventListener('change', () => { panel(); touch(); });
      el.querySelectorAll('#ab44 button').forEach(b => b.addEventListener('click', () => { ai = +b.dataset.a; panel(); touch(); }));
      el.querySelectorAll('#cb44 button').forEach(b => b.addEventListener('click', () => { ci = +b.dataset.c; panel(); moveBae(CTX[ci][1]); touch(); }));
      el.querySelectorAll('#rt44 button').forEach(b => b.addEventListener('click', () => { const [dy, dp] = b.dataset.r.split(',').map(Number); auto = false;
        if (!dy && !dp) { yaw = 0.55; pitch = 0.32; } else { yaw += dy * 0.35; pitch = Math.max(-1.3, Math.min(1.3, pitch + dp * 0.25)); } draw3(); touch(); }));
      svg.addEventListener('click', e => {
        if (!geo || mode === 'd3') return; const r = svg.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
        let best = -1, bd = 24;
        for (let i = 0; i <= BAE; i++) { const v = vec(i), d = Math.hypot(geo.X(v[0]) - px, geo.Y(v[1]) - py); if (d < bd) { bd = d; best = i; } }
        if (best < 0) return; mode = 'nb'; Wsel.value = best; panel(); touch();
      });
      Wsel.value = 0; api.ro(box, draw); panel();
    }
  },
  concept2: [
    { h: '방향에도 뜻이 있어요', html: `<p>실험에서 '한국 − 서울'은 "도시에서 그 나라로" 가는 화살표였어요. 이 화살표를 다른 도시에 붙이면 그 나라 근처에 닿았죠. 이렇게 <b>두 단어의 차이(방향)</b>가 관계를 나타내요.</p>
      <p class="eq">한국 − 서울 + 도쿄 ≈ 일본</p>
      <p>실제 모델의 임베딩에서도 이런 관계가 대략적인 방향으로 나타나요. 하지만 모든 관계가 이렇게 깔끔하진 않아요. 사람이 손으로 만든 이 지도처럼 딱 떨어지는 경우는 드물어요.</p>` },
    { h: '문맥이 뜻을 고쳐요', html: `<p>임베딩 표에는 토큰마다 줄이 <b>하나</b>뿐이에요. 그래서 '배'는 과일·탈것·몸 세 가지 뜻을 한 벡터에 섞어 담고 있어요. 표만 보면 어떤 배인지 알 수 없어요.</p>
      <p>모델은 층을 지나면서 주변 단어를 보고 이 벡터를 고쳐요. "후식으로 배를"에서는 과일 쪽으로, "항구에서 배를"에서는 탈것 쪽으로요. 언어 모델은 앞에 나온 단어만 볼 수 있어서, '배' 자리에서는 '후식으로', '항구에서'가 단서가 돼요. 이렇게 문맥이 반영된 벡터를 [[문맥 임베딩]]이라고 해요. 주변 단어를 어떻게, 얼마나 보는지는 다음 레슨 <a href="#l-4-5">4-5 어텐션</a>에서 배워요.</p>` }
  ],
  field: {
    title: '장치가 달라도 방향은 같아야 해요',
    html: `<p>우리 팀은 실제 임베딩 모델로 문단 2천 개를 벡터로 바꾸는 시험을 했어요. 검색 점검 100건 중 <b>99건</b>에서 가장 닮은 문단이 정답이었어요. 속도는 GPU가 1초에 약 405문단, CPU는 약 8.4문단이었어요.</p>
      <p>장치를 바꿀 때 꼭 하는 점검이 있어요. 같은 문단을 GPU와 CPU에서 따로 벡터로 바꾼 뒤 둘의 코사인 유사도를 재는 거예요. 가장 낮은 것도 <b>0.99976</b>이었어요. 계산 방식이 달라 소수점 끝자리는 조금 다르지만, 방향은 사실상 같다는 뜻이에요. 검색은 방향으로 하니, 이 정도면 결과가 바뀌지 않아요.</p>`,
    src: 'R-0089 (2026-12-01)'
  },
  quiz: [
    { q: '토큰 번호를 그대로 쓰지 않고 임베딩 벡터로 바꾸는 가장 큰 이유는?', o: ['번호에는 뜻이 없지만, 벡터는 가까운 정도로 뜻이 비슷한지 나타낼 수 있어서', '벡터가 번호보다 저장 공간을 덜 차지해서', '사람이 단어마다 뜻을 숫자로 직접 적어 넣기 쉬워서'], a: 0,
      ex: ['맞아요. 1203번과 1204번은 이웃 번호일 뿐이에요. 벡터는 방향이 닮을수록 뜻이 비슷하도록 학습돼요.', '반대예요. 번호는 숫자 하나지만 임베딩은 토큰마다 수천 개라 훨씬 커요.', '실제 임베딩은 사람이 적지 않아요. 다음 토큰 맞히기를 연습하며 학습으로 정해져요.'] },
    { q: "실험 지도에서 '서울 → 한국' 화살표를 '파리'에서 출발시키면 어디에 닿을까요?", o: ['도쿄', '서울', '프랑스'], a: 2,
      ex: ['도쿄는 파리와 같은 "도시" 무리예요. 화살표는 도시에서 나라 쪽으로 가요.', '서울은 화살표의 출발점일 뿐이에요. 화살표를 파리로 옮겨 붙였어요.', '맞아요. "도시에서 그 나라로" 방향이니 파리의 나라인 프랑스 근처에 닿아요.'] },
    { q: '"항구에서 배를 타고 섬에 갔다"를 읽는 모델 안에서 \'배\'의 벡터는 어떻게 될까요?', o: ['임베딩 표에서 꺼낸 그대로, 세 뜻이 섞인 자리에 머문다', "층을 지나며 앞의 '항구에서'를 반영해 탈것 쪽으로 옮겨 간다", '과일 쪽으로 옮겨 간다'], a: 1,
      ex: ['표에서 막 꺼낸 첫 벡터는 그래요. 하지만 층을 지나며 주변 단어를 보고 고쳐져요.', '맞아요. 이렇게 문맥이 반영된 벡터가 문맥 임베딩이에요.', "'후식으로' 같은 말이 앞에 있어야 과일 쪽으로 가요. 이 문장의 단서는 '항구에서'예요."] }
  ],
  summary: ['[[임베딩]]은 토큰마다 정해 둔 벡터예요. 큰 표의 한 줄이고, 숫자는 학습으로 정해져요.', '뜻이 비슷한 단어는 방향이 닮아 [[코사인 유사도]]가 높고, 두 단어의 차이(화살표)가 관계를 나타내기도 해요.', '표의 벡터는 단어마다 하나라 여러 뜻이 섞여 있어요. 모델은 층을 지나며 문맥을 반영한 [[문맥 임베딩]]으로 고쳐요.'],
  more: `<p style="margin-top:10px">어휘 크기 V, 벡터 크기 d인 임베딩 표 E(V×d)에서 토큰 번호 t의 벡터는 E의 t번째 줄이에요. 유추 "a : b = c : ?"는</p>
    <p style="text-align:center;font-size:18px"><code>? = argmax<sub>w</sub> cos(E<sub>w</sub>, E<sub>b</sub> − E<sub>a</sub> + E<sub>c</sub>)</code> &nbsp; (a, b, c는 후보에서 뺌)</p>
    <pre><code>import numpy as np
words = ['한국', '서울', '일본', '도쿄', '프랑스', '파리']
E = np.array([[-0.42, 0.90], [-0.40, 0.61], [-0.11, 0.96],
              [-0.10, 0.67], [0.21, 0.93], [0.22, 0.64]])   # 단순화한 예시
idx = {w: i for i, w in enumerate(words)}
def cos(a, b):
    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))
q = E[idx['한국']] - E[idx['서울']] + E[idx['도쿄']]
cands = [w for w in words if w not in ('한국', '서울', '도쿄')]
print(max(cands, key=lambda w: cos(E[idx[w]], q)))   # 일본</code></pre>`
};
