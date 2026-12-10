/* 5-4 GPU 메모리 계산 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-5-4'] = {
  goals: [
    'GPU 메모리를 차지하는 다섯 가지(가중치, 학습 기록, [[활성값]], [[KV 캐시]], 기본 비용)를 구별해 말할 수 있다.',
    '모델 크기·비트·하는 일·문맥 길이·배치로 필요한 메모리를 어림하고, 16GB 카드에 들어갈지 판단할 수 있다.',
    '안전 여유를 남기는 이유와, 전문가를 RAM에 두는 [[오프로드]]가 메모리와 속도를 어떻게 맞바꾸는지 설명할 수 있다.'
  ],
  story: {
    html: `<p>시험 공부를 하려고 책상에 앉았어요. 책상 위에는 <b>교과서</b>를 펴 놓고, 옆에 <b>필기 노트</b>, 계산하느라 펼친 <b>연습장</b>, 방금 읽은 내용을 적은 <b>메모지</b>도 있어요. 책상이 작으면 다 못 올려요.</p>
    <p style="margin:0">GPU 메모리가 바로 이 책상이에요. 교과서는 모델의 가중치, 노트는 학습 기록, 연습장은 계산 중간값, 메모지는 대화 기억이에요. 35B 모델이 16GB 책상에 올라갈 수 있을까요? 하나씩 계산해 봐요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="0" y="0" width="220" height="170" rx="14" fill="#f4f5f7"/><rect x="16" y="104" width="188" height="10" rx="3" fill="#0e1116"/><rect x="28" y="114" width="8" height="40" fill="#0e1116"/><rect x="184" y="114" width="8" height="40" fill="#0e1116"/><rect x="30" y="58" width="64" height="46" rx="4" fill="#0e1116"/><rect x="36" y="64" width="52" height="34" rx="2" fill="#fff"/><path d="M42 72h40M42 80h34M42 88h38" stroke="#c9ced8" stroke-width="3" stroke-linecap="round"/><rect x="100" y="74" width="40" height="30" rx="3" fill="#3451ff"/><rect x="146" y="82" width="34" height="22" rx="3" fill="#a9b6ff"/><rect x="160" y="60" width="26" height="20" rx="2" fill="#f5c542" transform="rotate(8 173 70)"/><text x="110" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#5b6270">책상 = GPU 메모리</text></svg>`
  },
  concept: [
    { h: '무엇이 메모리를 먹나', html: `<p>GPU 메모리를 차지하는 것은 크게 다섯 가지예요.</p>
      <div class="scroll"><table><thead><tr><th>무엇</th><th>책상 비유</th><th>크기를 정하는 것</th></tr></thead><tbody>
      <tr><td><b>가중치</b></td><td>교과서</td><td>파라미터 수 × 비트 ÷ 8</td></tr>
      <tr><td><b>학습 기록</b></td><td>필기 노트</td><td>학습할 숫자마다 기울기와 옵티마이저 기록</td></tr>
      <tr><td><b>[[활성값]]</b></td><td>연습장</td><td>한 번에 처리하는 토큰 수(배치 × 길이)</td></tr>
      <tr><td><b>[[KV 캐시]]</b></td><td>메모지</td><td>대화 길이 × 동시에 대화하는 사람 수</td></tr>
      <tr><td><b>기본 비용</b></td><td>책상 자체</td><td>드라이버, 계산 작업 공간</td></tr></tbody></table></div>
      <p style="margin-top:12px">[[KV 캐시]]는 생성할 때 앞 토큰들의 열쇠·값(<a href="#l-4-5">4-5</a>)을 저장해 두는 곳이에요. 다음 토큰을 만들 때마다 앞부분을 다시 계산하지 않으려고 기억해 두는 거예요. 대화가 길수록, 동시에 쓰는 사람이 많을수록 커져요.</p>` },
    { h: '학습은 왜 훨씬 많이 먹나', html: `<p>추론(대답만 하기)은 가중치만 있으면 돼요. 하지만 학습은 숫자마다 <b>기록할 것</b>이 더 있어요. 16비트로 모델 전체를 학습하면 파라미터 하나에 이만큼 들어요.</p>
      <p class="eq">가중치 2 + 기울기 2 + 옵티마이저 기록 8 + 정밀 사본 4 = 16바이트</p>
      <p>옵티마이저(보폭을 똑똑하게 조절하는 장치)가 숫자마다 값을 2개씩 32비트로 기억하고, 작은 변화가 반올림으로 사라지지 않게 32비트 사본도 따로 둬요. 그래서 <b>10억(1B) 파라미터만 돼도 16GB</b>예요! 이것만으로 16GB 카드가 꽉 차요.</p>
      <p>그래서 <a href="#l-5-2">5-2</a>의 방법이 필요해요. LoRA는 학습할 숫자를 0.05% 정도로 줄여 학습 기록을 거의 없애고, QLoRA는 얼려 둔 가중치를 4비트로 줄여요.</p>` }
  ],
  lab: {
    title: 'GPU 메모리 계산기', sub: '단순화한 계산 · 실측값은 원장에서',
    predict: { q: '35B 모델은 16비트 그대로면 가중치만 약 65GB예요. 16GB GPU 2장으로 이 모델을 학습하려면?', o: ['불가능하다', '4비트로 줄인 본체를 두 장에 나눠 올리고, LoRA만 학습한다', '배치를 1로 줄이면 들어간다'] },
    observe: `"35B 그대로 올리기"는 카드당 30GB가 넘어 탑이 카드 밖으로 솟아요. 본체를 <b>4비트</b>로 줄이면 약 17GB, 2장에 나누면 카드당 약 9GB예요. 여기에 <b>LoRA</b>만 학습하면 학습 기록은 0.3GB도 안 돼요. 그래서 들어가요. 배치를 1로 줄이는 건 활성값만 줄일 뿐이라, 가중치 65GB 앞에서는 소용없어요. 또 "1B 처음부터 학습"을 보세요. 1B밖에 안 되는데도 학습 기록(숫자당 14바이트)이 넘쳐서 16GB에 안 들어가요. 문맥 길이와 배치를 키우면 활성값과 KV 캐시가 얼마나 빨리 자라는지도 확인해 보세요. 계산값은 실측보다 2~3GB 작게 나오는 경우가 많아요. 그래서 1GB 안전 여유도 넉넉한 게 아니에요.`,
    mount(el, api) {
      const GiB = 2 ** 30, CAP = 16, SAFE = 15;
      const ARCH = [{ k: '1B', n: 1e9, L: 16, d: 2048, kvd: 512, V: 64e3, moe: 0 }, { k: '8B', n: 8e9, L: 32, d: 4096, kvd: 1024, V: 128e3, moe: 0 },
        { k: '35B MoE', n: 35e9, L: 40, d: 2048, kvd: 192, V: 150e3, moe: 0.92 }, { k: '70B', n: 70e9, L: 80, d: 8192, kvd: 1024, V: 128e3, moe: 0 }];
      const MODES = [['infer', '추론(대답)'], ['lora', 'LoRA 학습'], ['full', '전체 학습']], BITS = [16, 8, 4];
      const PRE = [
        ['8B 대화하기', { m: 1, mode: 'infer', bits: 4, seq: 13, bat: 0, gpus: 1, off: false }, '단순화한 예시예요. 4비트 8B 모델과 8천 토큰 대화 하나는 16GB 카드 한 장에 넉넉히 들어가요.', ''],
        ['35B 그대로 올리기', { m: 2, mode: 'infer', bits: 16, seq: 13, bat: 0, gpus: 2, off: false }, '16비트 35B는 가중치만 약 65GB예요. 16GB 2장으로는 턱없이 모자라요.', ''],
        ['35B 4비트 대화 · 2장', { m: 2, mode: 'infer', bits: 4, seq: 13, bat: 4, gpus: 2, off: false }, '실측: 4비트 생성 엔진으로 카드당 최대 14.75~14.95GiB. 안전선에 아슬아슬해서 KV 캐시 크기를 직접 정하고 1초마다 감시했어요.', 'C-0021, R-0148'],
        ['35B QLoRA 학습 · 2장', { m: 2, mode: 'lora', bits: 4, seq: 8, bat: 3, gpus: 2, off: false }, '실측: 카드당 최대 13.6~13.9GiB. 계산보다 약 3GB 더 들었어요. 16비트로 남긴 층, 임시 버퍼, 메모리 조각 때문이에요.', 'R-0130, R-0150'],
        ['35B QLoRA · 1장 + 전문가 RAM', { m: 2, mode: 'lora', bits: 4, seq: 8, bat: 3, gpus: 1, off: true }, '실측: GPU 8.4~10GiB, 컴퓨터 RAM에 전문가 약 16GB. 대신 층마다 전문가를 GPU로 옮기느라 2.3~2.7배 느렸어요.', 'R-0131, C-0019, C-0021'],
        ['1B 처음부터 학습', { m: 0, mode: 'full', bits: 16, seq: 11, bat: 2, gpus: 1, off: false }, '실측: 1B MoE를 16GB 한 장에서 학습하려 했더니 가중치·기울기·옵티마이저 기록만 약 11.5GB에 작업 공간까지 더해 넘쳤어요. 배치를 줄여도 해결되지 않았어요.', 'L-0114']];
      const PARTS = [['가중치', 'var(--ink)'], ['학습 기록', 'var(--blue)'], ['활성값', 'color-mix(in srgb,var(--blue) 42%,var(--bg))'], ['KV 캐시', 'var(--ink2)'], ['기본 비용', 'color-mix(in srgb,var(--ink2) 35%,var(--bg))']];
      const RAMC = 'color-mix(in srgb,var(--ink) 45%,var(--bg))';
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let S = Object.assign({}, PRE[3][1]), pi = 3, touched = false;
      const grp = (id, label, items) => `<div><div class="small" style="font-weight:600;margin-bottom:6px">${label}</div><div class="row" id="${id}" role="group" aria-label="${label}">${items}</div></div>`;
      el.innerHTML = `<div class="small" style="font-weight:600;margin-bottom:6px">예시 고르기</div>
        <div class="row" id="pr54" role="group" aria-label="예시 고르기" style="margin-bottom:16px">${PRE.map((p, i) => `<button data-p="${i}" aria-pressed="false" style="padding:0 14px">${p[0]}</button>`).join('')}</div>
        <div class="labgrid"><div>
          <div class="mapbar" style="margin:0 0 8px"><div class="seg" role="group" aria-label="보기 방식" id="vw54"><button data-v="3" aria-pressed="true">3D 탑</button><button data-v="2" aria-pressed="false">평면 막대</button></div>
            <div class="row" id="rt54" role="group" aria-label="3D 탑 돌리기"><button data-r="-1" aria-label="왼쪽으로 돌리기">◀</button><button data-r="1" aria-label="오른쪽으로 돌리기">▶</button><button data-r="0">정면</button></div></div>
          <div class="fig" id="t54" style="height:400px;border-radius:12px;overflow:hidden;background:radial-gradient(ellipse at 50% 30%,var(--bg),var(--bg2) 75%)"><svg role="img" aria-label="GPU 카드마다 메모리를 쌓은 막대"></svg><div id="g54" style="position:absolute;inset:0" hidden></div></div>
          <div id="lg54" style="margin-top:12px"></div>
        </div>
        <div class="ctrls">
          ${grp('m54', '모델', ARCH.map((a, i) => `<button data-m="${i}" style="padding:0 14px">${a.k}</button>`).join(''))}
          ${grp('md54', '하는 일', MODES.map(m => `<button data-md="${m[0]}" style="padding:0 14px">${m[1]}</button>`).join(''))}
          ${grp('bt54', '가중치 비트', BITS.map(b => `<button data-b="${b}" style="padding:0 14px">${b}비트</button>`).join(''))}
          <div class="ctl"><label for="sq54">문맥 길이(토큰) <output id="sqo54"></output></label><input type="range" id="sq54" min="9" max="15" step="1"></div>
          <div class="ctl"><label for="bb54">배치(동시 문장 수) <output id="bbo54"></output></label><input type="range" id="bb54" min="0" max="5" step="1"></div>
          ${grp('gp54', 'GPU(16GB) 장수', [1, 2].map(n => `<button data-g="${n}" style="padding:0 14px">${n}장</button>`).join(''))}
          <button id="of54" aria-pressed="false" style="align-self:flex-start">전문가를 컴퓨터 RAM에 두기</button>
          <div><div class="bigl">카드 한 장에 필요한 메모리</div><div class="big" id="tt54">-</div><div id="vd54" aria-live="polite" style="font-weight:600;margin-top:6px"></div></div>
          <div id="nt54" class="small" style="background:var(--bg);border-radius:12px;padding:12px 14px;line-height:1.55"></div>
        </div></div>`;
      const $ = q => el.querySelector(q), box = $('#t54'), svg = box.querySelector('svg'), SQ = $('#sq54'), BB = $('#bb54');
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const calc = () => {
        const A = ARCH[S.m], bits = S.mode === 'full' ? 16 : S.bits, wb = bits < 16 ? bits + 0.25 : 16, wTot = A.n * wb / 8 / GiB, seq = 2 ** S.seq, bat = 2 ** S.bat, tok = seq * bat, g = S.gpus;
        let ram = 0, wG = wTot;
        if (S.off && A.moe) { ram = wTot * A.moe; wG = wTot * (1 - A.moe) + wTot * A.moe / A.L * 2; }
        const st = S.mode === 'lora' ? A.n * 0.00055 * 16 / GiB : S.mode === 'full' ? A.n * 14 / GiB : 0;
        const act = S.mode === 'infer' ? (bat * Math.min(seq, 2048) * A.d * 2 * 12 + bat * A.V * 4) / GiB : (tok * A.d * A.L * 2 + tok * A.d * 2 * 24 + tok * A.V * 6) / GiB;
        const kv = S.mode === 'infer' ? 2 * A.L * A.kvd * 2 * tok / GiB : 0;
        const parts = [wG / g, st / g, act / g, kv / g, 0.8];
        return { parts, tot: parts.reduce((a, b) => a + b, 0), ram, bits, seq, bat, A };
      };
      const f1 = v => v >= 100 ? Math.round(v) + '' : v >= 10 ? v.toFixed(1) : v.toFixed(v < 0.1 ? 2 : 1);
      // ---------- 3D 탑 ----------
      let T3 = null, view = 3, watch = 0;
      const glOK = () => { try { if (!window.THREE) return false; const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } };
      const probe = document.createElement('i'); probe.style.display = 'none'; el.appendChild(probe);
      const tc = expr => { const TH = window.THREE; probe.style.color = ''; probe.style.color = expr; const s = getComputedStyle(probe).color; let m = s.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/); if (m) return new TH.Color(m[1] / 255, m[2] / 255, m[3] / 255); m = s.match(/color\(srgb\s+([\d.e-]+)\s+([\d.e-]+)\s+([\d.e-]+)/); if (m) return new TH.Color(+m[1], +m[2], +m[3]); return new TH.Color(0x888888); };
      const dispose3 = () => { if (!T3) return; cancelAnimationFrame(T3.raf); clearInterval(watch); T3.trash.forEach(o => o.dispose()); T3.r.dispose(); $('#g54').innerHTML = ''; T3 = null; };
      const init3 = () => {
        const THREE = window.THREE, host = $('#g54');
        let r; try { r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return null; }
        r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
        r.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:pan-y'; r.domElement.setAttribute('aria-hidden', 'true');
        const lab = document.createElement('div'); lab.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden';
        host.appendChild(r.domElement); host.appendChild(lab);
        const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, 0.1, 600), trash = [];
        scene.add(new THREE.HemisphereLight(0xffffff, 0x50586a, 1.0)); const sun = new THREE.DirectionalLight(0xffffff, 0.55); sun.position.set(6, 14, 9); scene.add(sun);
        const geo = new THREE.BoxGeometry(1, 1, 1); trash.push(geo);
        const mats = PARTS.map(p => { const m = new THREE.MeshLambertMaterial({ color: tc(p[1]) }); trash.push(m); return m; });
        const ramMat = new THREE.MeshLambertMaterial({ color: tc(RAMC) }), overMat = new THREE.MeshBasicMaterial({ color: tc('var(--cor)'), transparent: true, opacity: 0.32, depthWrite: false });
        const capMat = new THREE.MeshBasicMaterial({ color: tc('var(--ink)'), transparent: true, opacity: 0.06, depthWrite: false }), safeMat = new THREE.MeshBasicMaterial({ color: tc('var(--yel)'), transparent: true, opacity: 0.75, side: THREE.DoubleSide });
        const edgeGeo = new THREE.EdgesGeometry(geo), edgeMat = new THREE.LineBasicMaterial({ color: tc('var(--ink2)'), transparent: true, opacity: 0.45 }), floorMat = new THREE.MeshLambertMaterial({ color: tc('var(--bg3)') });
        trash.push(ramMat, overMat, capMat, safeMat, edgeGeo, edgeMat, floorMat);
        const floor = new THREE.Mesh(geo, floorMat); floor.scale.set(14, 0.2, 6); floor.position.y = -0.12; scene.add(floor);
        const towers = [0, 1].map(() => { const g = new THREE.Group(); scene.add(g);
          const segs = PARTS.map((_, i) => { const m = new THREE.Mesh(geo, mats[i]); m.scale.set(2.2, 0.001, 2.2); g.add(m); return m; });
          const cap = new THREE.Mesh(geo, capMat); cap.scale.set(2.7, CAP, 2.7); cap.position.y = CAP / 2; g.add(cap);
          const edge = new THREE.LineSegments(edgeGeo, edgeMat); edge.scale.set(2.7, CAP, 2.7); edge.position.y = CAP / 2; g.add(edge);
          const safe = new THREE.Mesh(geo, safeMat); safe.scale.set(2.9, 0.06, 2.9); safe.position.y = SAFE; g.add(safe);
          const over = new THREE.Mesh(geo, overMat); over.scale.set(2.5, 0.001, 2.5); over.visible = false; g.add(over);
          return { g, segs, over, h: PARTS.map(() => 0) }; });
        const ramT = new THREE.Group(); scene.add(ramT); const ramM = new THREE.Mesh(geo, ramMat); ramM.scale.set(3.2, 0.001, 2.2); ramT.add(ramM);
        const tag = (t, cls) => { const s = document.createElement('span'); s.textContent = t; s.style.cssText = `position:absolute;left:0;top:0;white-space:nowrap;font-size:13px;font-weight:${cls ? 700 : 600};color:var(--ink);background:color-mix(in srgb,var(--bg) 88%,transparent);padding:2px 8px;border-radius:999px;transform:translate(-50%,-50%)`; lab.appendChild(s); return s; };
        const tags = { gpu: [tag('GPU 1'), tag('GPU 2')], tot: [tag('', 1), tag('', 1)], ram: tag('컴퓨터 RAM'), ramv: tag('', 1), safe: tag('안전선 15GB'), cap: tag('카드 16GB') };
        tags.safe.style.color = 'var(--ink)'; tags.safe.style.fontSize = '12px'; tags.cap.style.fontSize = '12px'; tags.cap.style.color = 'var(--ink2)';
        const T = { r, scene, cam, trash, towers, ramT, ramM, ramH: 0, tags, lab, yaw: 0.55, pitch: 0.32, dist: 40, tdist: 40, ty: 8, tty: 8, raf: 0, drag: null, THREE };
        const cv = r.domElement;
        cv.addEventListener('pointerdown', e => { T.drag = [e.clientX, e.clientY]; try { cv.setPointerCapture(e.pointerId); } catch (x) { } cv.style.cursor = 'grabbing'; touch(); });
        cv.addEventListener('pointermove', e => { if (!T.drag) return; T.yaw -= (e.clientX - T.drag[0]) * 0.008; T.pitch = Math.max(0.04, Math.min(1.2, T.pitch + (e.clientY - T.drag[1]) * 0.006)); T.drag = [e.clientX, e.clientY]; kick(); });
        const up = () => { T.drag = null; cv.style.cursor = 'grab'; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
        return T;
      };
      const frame = () => {
        const T = T3; if (!T) return; T.raf = 0;
        if (!el.isConnected) return dispose3();
        const W = box.clientWidth, H = box.clientHeight; if (!W || !H) return;
        T.r.setSize(W, H, false); T.cam.aspect = W / H; T.cam.updateProjectionMatrix();
        const c = calc(), k = reduce ? 1 : 0.18; let moving = false;
        const ease = (a, b) => { const v = a + (b - a) * k; if (Math.abs(b - v) > 0.01) moving = true; else return b; return v; };
        const xs = S.gpus === 1 ? [0] : [-1.8, 1.8], ramX = (S.gpus === 1 ? 0 : 1.8) + 5.2, show = !!c.ram;
        T.towers.forEach((tw, ti) => {
          const on = ti < S.gpus; tw.g.visible = on; tw.g.position.x = xs[ti] || 0; if (!on) return;
          let y = 0; tw.h = tw.h.map((h, i) => ease(h, c.parts[i]));
          tw.segs.forEach((m, i) => { const h = Math.max(0.001, tw.h[i] - (tw.h[i] > 0.12 ? 0.05 : 0)); m.scale.y = h; m.position.y = y + h / 2; y += tw.h[i]; });
          tw.over.visible = y > CAP; if (y > CAP) { tw.over.scale.y = y - CAP + 0.1; tw.over.position.y = CAP + (y - CAP) / 2; }
          tw.top = y;
        });
        T.ramT.visible = show; T.ramT.position.x = ramX; T.ramH = ease(T.ramH, c.ram); T.ramM.scale.y = Math.max(0.001, T.ramH); T.ramM.position.y = T.ramH / 2;
        const maxH = Math.max(CAP + 1, ...T.towers.slice(0, S.gpus).map(t => t.top || 0), show ? c.ram : 0), span = (S.gpus === 1 ? 3 : 6.6) + (show ? 8.8 : 0);
        const fit = Math.max(maxH * 1.8, span * 1.45 / Math.min(1.6, W / H)) + 8;
        T.tdist = fit; T.tty = maxH * 0.52; T.dist = ease(T.dist, T.tdist); T.ty = ease(T.ty, T.tty);
        const cx = show ? (S.gpus === 1 ? 2.2 : 3.1) : 0, cp = Math.cos(T.pitch);
        T.cam.position.set(cx + T.dist * cp * Math.sin(T.yaw), T.ty + T.dist * Math.sin(T.pitch), T.dist * cp * Math.cos(T.yaw)); T.cam.lookAt(cx, T.ty, 0);
        T.r.render(T.scene, T.cam);
        const v = new T.THREE.Vector3(), put = (s, x, y, z, on = true) => { v.set(x, y, z).project(T.cam); s.style.left = ((v.x + 1) / 2 * W).toFixed(1) + 'px'; s.style.top = ((1 - v.y) / 2 * H).toFixed(1) + 'px'; s.style.display = on && v.z < 1 ? '' : 'none'; };
        T.towers.forEach((tw, ti) => { const on = ti < S.gpus, x = xs[ti] || 0; put(T.tags.gpu[ti], x, -0.9, 1.8, on); T.tags.tot[ti].textContent = f1(c.tot) + 'GB'; T.tags.tot[ti].style.color = c.tot > CAP ? 'var(--cor)' : 'var(--ink)'; put(T.tags.tot[ti], x, Math.max(CAP, tw.top || 0) + 1.3, 0, on); });
        put(T.tags.safe, xs[xs.length - 1] + 2.7, SAFE, 0, true); put(T.tags.cap, xs[0] - 2.8, CAP + 0.4, 0, true);
        put(T.tags.ram, ramX, -0.9, 1.8, show); T.tags.ramv.textContent = f1(c.ram) + 'GB'; put(T.tags.ramv, ramX, T.ramH + 1.2, 0, show);
        if (moving || T.drag) kick();
      };
      const kick = () => { if (T3 && !T3.raf) T3.raf = requestAnimationFrame(frame); };
      // ---------- 평면 막대 ----------
      const draw2 = () => {
        const W = box.clientWidth, H = box.clientHeight; if (!W) return;
        const c = calc(), cols = S.gpus + (c.ram ? 1 : 0), maxH = Math.max(CAP + 1.5, c.tot + 1.5, c.ram + 1.5), T = 26, B = 34, sy = v => H - B - v / maxH * (H - T - B), cw = Math.min(110, (W - 40) / cols - 24);
        let g = '';
        for (let i = 0; i < cols; i++) {
          const x = 20 + (i + 0.5) * (W - 40) / cols - cw / 2, isRam = i === S.gpus;
          if (!isRam) {
            g += `<rect x="${x - 6}" y="${sy(CAP)}" width="${cw + 12}" height="${sy(0) - sy(CAP)}" rx="8" fill="var(--bg3)" opacity=".7"/>`;
            let y = 0; c.parts.forEach((p, k) => { if (p <= 0) return; g += `<rect x="${x}" y="${sy(y + p)}" width="${cw}" height="${Math.max(0.5, sy(y) - sy(y + p) - (sy(y) - sy(y + p) > 3 ? 1.5 : 0))}" rx="3" fill="${PARTS[k][1]}"/>`; y += p; });
            if (y > CAP) g += `<rect x="${x - 3}" y="${sy(y)}" width="${cw + 6}" height="${sy(CAP) - sy(y)}" rx="4" fill="var(--cor)" opacity=".28"/>`;
            g += `<line x1="${x - 10}" x2="${x + cw + 10}" y1="${sy(SAFE)}" y2="${sy(SAFE)}" stroke="var(--yel)" stroke-width="3"/>`;
            g += `<text x="${x + cw / 2}" y="${sy(Math.max(y, CAP)) - 8}" text-anchor="middle" font-size="14" font-weight="700" fill="${y > CAP ? 'var(--cor)' : 'var(--ink)'}">${f1(y)}GB</text><text x="${x + cw / 2}" y="${H - 12}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink2)">GPU ${i + 1}</text>`;
          } else {
            g += `<rect x="${x}" y="${sy(c.ram)}" width="${cw}" height="${sy(0) - sy(c.ram)}" rx="3" fill="${RAMC}"/><text x="${x + cw / 2}" y="${sy(c.ram) - 8}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${f1(c.ram)}GB</text><text x="${x + cw / 2}" y="${H - 12}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink2)">컴퓨터 RAM</text>`;
          }
        }
        g += `<text x="12" y="${sy(SAFE) - 5}" font-size="12" font-weight="600" fill="var(--ink2)" stroke="var(--bg2)" stroke-width="3" paint-order="stroke">안전선 15GB</text>`;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = g;
      };
      const paint = () => { if (view === 3 && T3) { svg.style.display = 'none'; $('#g54').hidden = false; kick(); } else { svg.style.display = ''; $('#g54').hidden = true; draw2(); } };
      const panel = () => {
        const c = calc(), A = c.A;
        el.querySelectorAll('#pr54 button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.p === pi));
        el.querySelectorAll('#m54 button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.m === S.m));
        el.querySelectorAll('#md54 button').forEach(b => b.setAttribute('aria-pressed', b.dataset.md === S.mode));
        el.querySelectorAll('#bt54 button').forEach(b => { b.setAttribute('aria-pressed', +b.dataset.b === c.bits); b.disabled = S.mode === 'full' && +b.dataset.b !== 16; });
        el.querySelectorAll('#gp54 button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.g === S.gpus));
        const of = $('#of54'); of.disabled = !A.moe; of.setAttribute('aria-pressed', !!(S.off && A.moe)); of.title = A.moe ? '' : 'MoE 모델에서만 쓸 수 있어요';
        SQ.value = S.seq; BB.value = S.bat; $('#sqo54').textContent = c.seq.toLocaleString('ko-KR'); $('#bbo54').textContent = c.bat + '개';
        SQ.setAttribute('aria-valuetext', c.seq + '토큰'); BB.setAttribute('aria-valuetext', c.bat + '개');
        $('#tt54').textContent = f1(c.tot) + ' GB';
        const vd = $('#vd54');
        if (c.tot <= SAFE) { vd.textContent = `들어가요. 안전선까지 ${f1(SAFE - c.tot)}GB 여유`; vd.style.color = 'var(--ok)'; }
        else if (c.tot <= CAP) { vd.textContent = '안전선을 넘었어요. 언제든 메모리 부족이 날 수 있어요.'; vd.style.color = 'var(--ink)'; }
        else { vd.textContent = `안 들어가요. ${f1(c.tot - CAP)}GB 넘쳐요.`; vd.style.color = 'var(--cor)'; }
        $('#lg54').innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,150px),1fr));gap:6px 14px">${PARTS.map((p, i) => `<div style="display:flex;align-items:center;gap:8px;font-size:15px"><i style="flex:none;width:14px;height:14px;border-radius:4px;background:${p[1]}"></i><span>${p[0]}</span><b style="margin-left:auto;font-variant-numeric:tabular-nums">${f1(c.parts[i])}</b></div>`).join('')}${c.ram ? `<div style="display:flex;align-items:center;gap:8px;font-size:15px"><i style="flex:none;width:14px;height:14px;border-radius:4px;background:${RAMC}"></i><span>RAM의 전문가</span><b style="margin-left:auto;font-variant-numeric:tabular-nums">${f1(c.ram)}</b></div>` : ''}</div><p class="small" style="margin:6px 0 0">카드 한 장 기준 GB(2<sup>30</sup>바이트). ${S.gpus === 2 ? '두 장에 층을 반씩 나눠 올린다고 계산했어요.' : ''}</p>`;
        const P = pi >= 0 ? PRE[pi] : null;
        $('#nt54').innerHTML = P ? `<b style="color:var(--ink)">${P[0]}</b><br>${P[2]}${P[3] ? `<br><span style="font-family:var(--mono);font-size:12px">출처: ${P[3]}</span>` : ''}` : '직접 바꾼 설정이에요. 계산은 어림값이라, 실제로는 꼭 재 봐야 해요.';
        paint();
      };
      const set = (k, v) => { S[k] = v; pi = -1; if (k === 'mode' && v === 'full') S.bits = 16; if (k === 'mode') { S.seq = v === 'infer' ? 13 : 8; S.bat = v === 'infer' ? 0 : 3; } panel(); touch(); };
      el.querySelectorAll('#pr54 button').forEach(b => b.addEventListener('click', () => { pi = +b.dataset.p; S = Object.assign({}, PRE[pi][1]); panel(); touch(); }));
      el.querySelectorAll('#m54 button').forEach(b => b.addEventListener('click', () => set('m', +b.dataset.m)));
      el.querySelectorAll('#md54 button').forEach(b => b.addEventListener('click', () => set('mode', b.dataset.md)));
      el.querySelectorAll('#bt54 button').forEach(b => b.addEventListener('click', () => set('bits', +b.dataset.b)));
      el.querySelectorAll('#gp54 button').forEach(b => b.addEventListener('click', () => set('gpus', +b.dataset.g)));
      $('#of54').addEventListener('click', () => set('off', !S.off));
      SQ.addEventListener('input', () => set('seq', +SQ.value)); BB.addEventListener('input', () => set('bat', +BB.value));
      el.querySelectorAll('#vw54 button').forEach(b => b.addEventListener('click', () => { view = +b.dataset.v; el.querySelectorAll('#vw54 button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#rt54').style.visibility = view === 3 ? '' : 'hidden'; paint(); touch(); }));
      el.querySelectorAll('#rt54 button').forEach(b => b.addEventListener('click', () => { if (!T3) return; const d = +b.dataset.r; if (d) T3.yaw += d * 0.4; else { T3.yaw = 0.55; T3.pitch = 0.32; } kick(); touch(); }));
      if (glOK()) { T3 = init3(); if (T3) watch = setInterval(() => { if (!el.isConnected) dispose3(); }, 1000); }
      if (!T3) { view = 2; $('#vw54').style.display = 'none'; $('#rt54').style.display = 'none'; }
      api.ro(box, () => { if (view === 3 && T3) kick(); else draw2(); });
      panel();
    }
  },
  concept2: [
    { h: '상한과 안전 여유', html: `<p>16GB 카드라도 16GB를 꽉 채워 쓰면 안 돼요. 화면 출력 같은 다른 프로그램도 조금씩 쓰고, 학습 중에는 메모리 사용량이 순간적으로 <b>튀어 오르기</b>도 해요. 빈 공간이 여기저기 조각나서 못 쓰는 경우도 있어요. 한 번이라도 넘치면 프로그램이 멈춰요.</p>
      <p>그래서 우리 팀은 카드당 <b>15GB를 상한</b>으로 정하고, 넘으면 감시 프로그램이 작업을 멈추게 해 둬요. 그리고 평균이 아니라 <b>최대 사용량</b>을 재서 기록해요. 계산은 출발점일 뿐이에요. 실험에서 봤듯이 실제로는 계산보다 2~3GB 더 드는 일이 흔해요. "계산 → 작게 시험 → 최대값 측정 → 본 학습" 순서로 가요.</p>` },
    { h: '전문가를 RAM에 두기', html: `<p>MoE 모델(<a href="#l-4-6">4-6</a>)은 토큰마다 일부 전문가만 쓰지만, 어떤 전문가가 불릴지 모르니 모두 어딘가에 있어야 해요. GPU가 모자라면 전문가를 <b>컴퓨터 RAM</b>(보통 GPU 메모리보다 훨씬 크고 싸요)에 두고, 그 층 차례가 올 때만 GPU로 옮겨 계산할 수 있어요. 이것을 [[오프로드]]라고 해요.</p>
      <p>대가는 <b>시간</b>이에요. RAM에서 GPU로 옮기는 길은 GPU 안보다 훨씬 좁거든요. 메모리를 아끼는 방법은 거의 다 이렇게 무언가(시간, 정확도)와 맞바꾸는 거예요.</p>` }
  ],
  field: {
    title: '35B 모델을 16GB 카드에 올린 세 가지 방법',
    html: `<p><b>2장에 나누기.</b> Qwen4-35B-A3B의 전문가를 4비트로 줄이고, 40개 층을 0~19 / 20~39로 나눠 16GB 카드 2장에 올렸어요. 카드당 가중치는 약 9.6GiB, LoRA 학습 중 최대 메모리는 <b>13.6~13.9GiB</b>로 카드당 15GiB 상한 아래였어요.</p>
      <p><b>1장 + RAM.</b> GPU를 한 장만 쓸 때는 4비트 전문가(층마다 약 0.43GB)를 컴퓨터 RAM에 두고 층 차례마다 옮겼어요. GPU는 <b>8.4~10GiB</b>만 썼고 손실 곡선도 2장일 때와 같았지만, 학습은 <b>2.3~2.7배</b> 느렸어요. 학습 때는 토큰이 많아 256개 전문가가 거의 다 불려 나와서, 한 걸음마다 34GB를 옮겼거든요.</p>
      <p><b>생성 엔진은 상한에 바짝.</b> 대화용 생성 엔진은 KV 캐시 크기를 자동으로 정하게 두자 공간이 모자랐어요. 직접 정해서 늘리자 이번엔 한 카드가 <b>15,381MiB</b>까지 올라 상한을 넘었고, 감시 프로그램이 멈췄어요. KV 캐시를 8비트로 줄이고 크기를 약 1.8GiB로 직접 정한 뒤에야 카드당 최대 14.95GiB로 들어갔어요.</p>`,
    src: 'C-0019, C-0021, R-0130, R-0131, R-0148, R-0150 (2026-12-10)'
  },
  quiz: [
    { q: '10억(1B) 파라미터 모델을 16비트로 "전체 학습"할 때, 가중치·기울기·옵티마이저 기록만 대략 몇 GB일까요? (파라미터당 16바이트)', o: ['약 2GB', '약 16GB', '약 160GB'], a: 1,
      ex: ['2GB는 16비트 가중치만 셌을 때예요. 학습에는 기울기와 옵티마이저 기록이 더 붙어요.', '맞아요. 10억 × 16바이트 = 160억 바이트, 약 16GB예요. 활성값을 더하기도 전에 16GB 카드가 꽉 차요.', '자릿수를 다시 세어 보세요. 10억 × 16 = 160억 바이트예요.'] },
    { q: '추론에서 문맥 길이를 2배, 동시에 대화하는 사람 수를 2배로 늘리면 KV 캐시는?', o: ['그대로', '약 2배', '약 4배'], a: 2,
      ex: ['KV 캐시는 저장해 둘 토큰 수에 비례해요. 토큰 수가 늘었어요.', '길이와 사람 수 둘 다 2배가 됐어요. 둘을 곱해 보세요.', '맞아요. 저장할 토큰 수 = 길이 × 사람 수라서 2 × 2 = 4배예요.'] },
    { q: '전문가를 컴퓨터 RAM에 두는 오프로드를 쓰면?', o: ['GPU 메모리는 줄지만, 옮기는 시간 때문에 느려진다', 'GPU 메모리도 줄고 속도도 빨라진다', '학습 결과가 크게 달라진다'], a: 0,
      ex: ['맞아요. 실제로 GPU는 8.4~10GiB로 줄었지만 2.3~2.7배 느렸어요. 메모리와 시간을 맞바꾼 거예요.', 'RAM에서 GPU로 옮기는 길이 좁아서 오히려 느려져요.', '계산 자체는 같아서 손실 곡선도 거의 같았어요. 달라진 건 시간이에요.'] }
  ],
  summary: ['GPU 메모리 = 가중치 + 학습 기록 + [[활성값]] + [[KV 캐시]] + 기본 비용. 가중치는 파라미터 수 × 비트 ÷ 8이에요.', '전체 학습은 파라미터당 약 16바이트라 1B도 16GB를 채워요. LoRA는 학습 기록을, 양자화는 가중치를, 여러 장 나누기와 [[오프로드]]는 카드당 몫을 줄여요.', '계산은 출발점이고 실제는 더 들어요. 카드당 상한(16GB 카드면 15GB)을 정하고 최대 사용량을 재서 확인해요.'],
  more: `<p style="margin-top:10px">파라미터 N, 비트 b, 층 L, 벡터 크기 d, 어휘 V, 배치 B, 길이 S, KV 너비 d<sub>kv</sub>일 때 이 계산기의 어림식(바이트)이에요.</p>
    <p style="text-align:center;font-size:16px;line-height:2"><code>가중치 = N · b / 8</code><br><code>학습 기록 = (전체 학습) 14 · N, (LoRA) 16 · N<sub>LoRA</sub></code><br><code>활성값(학습, 체크포인트) ≈ B·S·(2·d·L + 48·d + 6·V)</code><br><code>KV 캐시 = 2 · L · d<sub>kv</sub> · 2바이트 · B · S</code></p>
    <p>활성값의 6·V는 어휘 전체에 대한 점수(로짓)와 그 기울기예요. 어휘가 15만 개면 토큰 하나에 1MB 가까이 들어서, 큰 어휘 모델에서는 이 몫이 생각보다 커요. 실제 프로그램에서는 <code>torch.cuda.max_memory_allocated()</code>로 최대값을 꼭 재요.</p>
    <pre><code>GiB = 2**30
def gpu_mem(N, bits, mode, L, d, V, kvd, seq, batch, gpus=1, lora_frac=0.00055):
    w   = N * (bits + (0.25 if bits < 16 else 0)) / 8
    st  = {"infer": 0, "lora": N * lora_frac * 16, "full": N * 14}[mode]
    tok = seq * batch
    act = tok * (2*d*L + 48*d + 6*V) if mode != "infer" else batch * min(seq, 2048) * d * 24
    kv  = 2 * L * kvd * 2 * tok if mode == "infer" else 0
    return (w + st + act + kv) / gpus / GiB + 0.8      # 카드 한 장, 기본 비용 0.8GiB

print(f"{gpu_mem(35e9, 4, 'lora', 40, 2048, 150e3, 192, 256, 8, gpus=2):.1f} GiB")</code></pre>`
};
