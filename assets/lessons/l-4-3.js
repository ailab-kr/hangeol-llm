/* 4-3 바이그램 모델 직접 학습 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-4-3'] = {
  goals: [
    '글자 쌍을 세어 다음 글자의 [[확률]]표를 만드는 가장 작은 [[언어 모델]](바이그램)을 직접 학습시킨다.',
    '온도와 시드를 바꿔 가며 글을 만들고, 결과가 어떻게 달라지는지 설명할 수 있다.',
    '바로 앞 글자 하나만 보는 모델의 한계를 찾고, 큰 모델이 무엇을 더 하는지 말할 수 있다.'
  ],
  story: {
    html: `<p>속담 책을 펼치고 이런 놀이를 해 봐요. "<b>하</b>" 다음에 어떤 글자가 왔는지 전부 세는 거예요. "하늘"의 "늘"이 몇 번, "하면"의 "면"이 몇 번… 모든 글자마다 이렇게 세어 표를 만들어요.</p>
    <p style="margin:0">이제 표만 보고 글을 써요. "하" 다음엔 표에서 많이 나온 글자를 뽑고, 그 글자 다음엔 또 표를 보고 뽑고요. 이 단순한 놀이가 바로 <b>언어 모델</b>이에요. 오늘은 이걸 직접 학습시켜 봐요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="8" y="8" width="204" height="154" rx="12" fill="#fff" stroke="#14171f" stroke-width="3"/>${['하', '늘', '면', '고'].map((c, i) => `<text x="${58 + i * 38}" y="34" text-anchor="middle" font-size="15" font-weight="700" fill="#14171f">${c}</text><text x="30" y="${62 + i * 30}" text-anchor="middle" font-size="15" font-weight="700" fill="#14171f">${c}</text>`).join('')}${[[0, 1, .9], [0, 2, .5], [0, 3, .3], [1, 0, .15], [2, 3, .6], [3, 0, .4], [3, 2, .2], [1, 3, .35]].map(([r, c, o]) => `<rect x="${42 + c * 38}" y="${44 + r * 30}" width="32" height="26" rx="5" fill="#3451ff" opacity="${o}"/>`).join('')}</svg>`
  },
  concept: [
    { h: '바이그램: 바로 앞 글자만 보고 맞히기', html: `<p>바이그램(bigram)은 "두 개짜리 묶음"이라는 뜻이에요. <b>바로 앞 글자 하나</b>만 보고 다음 글자를 [[예측]]하는 모델이에요. 학습은 딱 한 가지예요. 자료에서 글자 쌍이 몇 번 나왔는지 세기.</p>
      <p class="eq">P(다음 = 늘 | 앞 = 하) = ("하늘"이 나온 횟수) ÷ ("하"가 나온 횟수)</p>
      <p>예를 들어 "하"가 10번 나왔고 그중 6번 뒤에 "늘"이 왔다면, "하" 다음에 "늘"이 올 [[확률]]은 0.6이에요. 이 표가 곧 모델의 [[파라미터]]예요. 경사하강법 없이 세기만 해도, 이 표는 학습 자료의 손실(4-2)을 가장 작게 만드는 값이 돼요.</p>` },
    { h: '글을 만들 때: 온도와 시드', html: `<p>글을 만들 때는 표에서 다음 글자를 <b>확률에 따라 뽑아요</b>. 주사위를 굴리듯이요. 이때 손잡이가 두 개 있어요.</p>
      <ul><li><b>온도</b>(temperature): 낮추면 흔한 글자만 더 자주 뽑아 얌전해지고, 높이면 드문 글자도 자주 뽑아 엉뚱해져요. 4-7에서 더 자세히 배워요.</li>
      <li><b>시드</b>(seed): 주사위의 출발 번호예요. 같은 시드와 같은 온도로 뽑으면 언제나 같은 글이 나와요. 실험을 똑같이 되풀이할 때 꼭 필요해요.</li></ul>
      <p>예를 들어 "하" 다음 확률이 늘 60%, 고 20%, 면 20%라고 해 봐요. 온도를 0.5로 낮추면 약 82% : 9% : 9%로 "늘"이 더 압도적이 돼요. 온도를 2로 높이면 약 46% : 27% : 27%로 셋이 비슷해져요. 온도 1이면 센 그대로예요.</p>` }
  ],
  lab: {
    title: '바이그램 모델 학습 공장', sub: '내 브라우저에서 바로 학습 · 동요풍 글은 이 레슨을 위해 새로 쓴 것',
    predict: { q: '글자 쌍만 센 바이그램 모델로 글을 만들면 어떤 글이 나올까요?', o: ['학습한 문장을 그대로 베껴 쓴다', '말투는 그럴듯한데 뜻이 엉뚱한 새 문장', '완전히 아무 글자나 늘어놓은 글'] },
    observe: `바이그램은 <b>말투는 그럴듯한데 뜻은 엉뚱한</b> 새 문장을 만들어요. 글자 둘씩은 자연스럽게 이어지지만, 바로 앞 글자 하나밖에 못 보니 문장 전체의 뜻을 지킬 수 없어요. 그래서 자료에 없던 말(빨간 밑줄)을 지어내요. 온도를 0.1처럼 낮추면 늘 가장 흔한 글자만 골라 <b>같은 구절을 맴돌고</b>, 2.0처럼 높이면 거의 아무 글자나 나와요. 같은 시드로 다시 만들면 똑같은 글이 나오는 것도 확인해 보세요. 큰 언어 모델은 앞 글자 하나가 아니라 <b>앞의 글 수천~수만 토큰</b>을 한꺼번에 보고 예측해요.`,
    mount(el, api) {
      const CORP = {
        song: `봄바람이 살랑살랑 불어와요
노란 나비 팔랑팔랑 날아가요
작은 새가 나뭇가지에 앉아 노래해요
하늘 위에 하얀 구름 둥실둥실 떠가요
비가 와요 똑똑똑 창문을 두드려요
우산 쓰고 첨벙첨벙 물웅덩이 건너요
바닷가에 파도가 철썩철썩 놀러 와요
모래성을 쌓아 놓고 조개껍데기 찾아요
고양이가 야옹야옹 햇볕 아래 졸아요
강아지가 멍멍멍 꼬리 치며 달려요
밤하늘에 별님이 깜빡깜빡 졸린 눈을 감아요
달님이 살며시 창가에 내려와요
엄마 품에 안겨서 꿈나라로 가요
가을 들판 허수아비 두 팔 벌려 웃어요
빨간 단풍 노란 은행잎 바람 타고 춤춰요
겨울 아침 눈사람이 하얀 모자 썼어요
친구랑 손을 잡고 눈길 위를 걸어요
우리 모두 함께라면 언제나 즐거워요`,
        prov: `가는 말이 고와야 오는 말이 곱다
낮말은 새가 듣고 밤말은 쥐가 듣는다
원숭이도 나무에서 떨어진다
세 살 버릇 여든까지 간다
티끌 모아 태산
소 잃고 외양간 고친다
발 없는 말이 천 리 간다
백지장도 맞들면 낫다
돌다리도 두들겨 보고 건너라
고래 싸움에 새우 등 터진다
호랑이도 제 말 하면 온다
등잔 밑이 어둡다
천 리 길도 한 걸음부터
아니 땐 굴뚝에 연기 날까
가는 날이 장날이다
금강산도 식후경
누워서 떡 먹기
우물 안 개구리
배보다 배꼽이 더 크다
쇠뿔도 단김에 빼라
콩 심은 데 콩 나고 팥 심은 데 팥 난다
하늘이 무너져도 솟아날 구멍이 있다
지렁이도 밟으면 꿈틀한다
작은 고추가 더 맵다
윗물이 맑아야 아랫물이 맑다
꿩 먹고 알 먹는다
말 한마디로 천 냥 빚을 갚는다
빈 수레가 요란하다`
      };
      const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      const BOS = '\u0002', EOS = '\u0003', show = c => c === ' ' ? '␣' : c === BOS ? '시작' : c === EOS ? '끝' : c;
      const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.innerHTML = `<div style="display:flex;flex-direction:column;gap:14px">
        <div class="row" id="cp43" role="group" aria-label="학습 자료 고르기" style="align-items:center"><span class="small" style="font-weight:600">학습 자료:</span><button data-c="song" aria-pressed="true">동요풍 짧은 글</button><button data-c="prov" aria-pressed="false">속담 모음</button><button data-c="own" aria-pressed="false">직접 붙여넣기</button></div>
        <div id="ow43" hidden><label for="tx43" class="small" style="display:block;font-weight:600;margin-bottom:4px">내 글 (줄마다 한 문장, 30글자 이상, 이 브라우저 밖으로 나가지 않아요)</label>
          <textarea id="tx43" rows="5" maxlength="6000" style="width:100%;font:inherit;font-size:16px;line-height:1.5;padding:10px 12px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);resize:vertical" placeholder="좋아하는 노래 가사나 시, 일기를 붙여 넣어 보세요."></textarea></div>
        <div class="labgrid">
          <div><div class="bigl" id="hl43">글자 쌍 표: 줄 = 앞 글자, 칸 = 다음 글자 (진할수록 자주 이어짐)</div>
            <div class="fig" id="hm43" style="background:var(--bg2);border-radius:12px;height:320px"><svg role="img" aria-label="앞 글자와 다음 글자의 쌍을 센 표"></svg></div>
            <div class="small" id="ht43" aria-live="polite" style="min-height:1.6em;margin-top:6px">칸을 누르면 몇 번 나왔는지 보여요.</div></div>
          <div class="ctrls">
            <div class="row"><button class="btn pri" id="tr43">학습 시작 (쌍 세기)</button></div>
            <div><div class="bigl">센 글자 쌍</div><div class="big" id="np43">0</div><div class="small" id="pg43"></div></div>
            <div class="small" id="ls43"></div>
            <div class="ctl"><label for="rw43">앞 글자를 골라 다음 글자 확률 보기</label><select id="rw43" style="font:inherit;font-size:16px;min-height:44px;width:100%;padding:0 12px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink)"></select></div>
            <div id="rb43" style="display:flex;flex-direction:column;gap:5px"></div>
          </div>
        </div>
        <div style="border-top:1px solid var(--line);padding-top:14px">
          <div class="row" style="gap:16px;align-items:flex-end">
            <div class="ctl" style="flex:1 1 220px"><label for="tp43">온도 <output id="to43"></output></label><input type="range" id="tp43" min="0.1" max="2" step="0.1" value="1"></div>
            <div class="ctl" style="flex:0 1 150px"><label for="sd43">시드</label><input type="number" id="sd43" min="1" max="99999" value="7" inputmode="numeric" style="font:inherit;font-size:16px;min-height:44px;width:100%;padding:0 12px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink)"></div>
          </div>
          <div class="row" style="margin-top:10px"><button class="btn pri" id="gn43" disabled>글 4줄 만들기</button><button id="nw43" disabled>시드 바꿔서 만들기</button><button id="st43" disabled>한 글자씩</button></div>
          <div id="gs43" aria-live="polite" class="small" style="min-height:1.6em;margin-top:10px"></div>
          <div id="go43" style="font-size:clamp(18px,3.6vw,22px);font-weight:600;line-height:1.7;margin-top:6px"></div>
          <div id="sp43" style="margin-top:8px"></div>
        </div>
        <p class="small" style="margin:0">빨간 점선 밑줄 = 학습 자료에 한 번도 없던 말(모델이 지어낸 말). 속담은 예부터 전해 오는 말이고, 동요풍 글은 이 레슨을 위해 새로 쓴 단순화한 예시예요.</p>
      </div>`;
      const q = s => el.querySelector(s), box = q('#hm43'), T = q('#tp43'), SD = q('#sd43');
      let corp = 'song', lines = [], pairs = [], cnt = new Map(), seen = 0, words = new Set(), lineSet = new Set(), top = [], timer = 0, trained = false, touched = false, hot = null, stepSt = null;
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      const prep = text => text.replace(/\r/g, '').split('\n').map(s => s.replace(/[ \t]+/g, ' ').trim()).filter(Boolean);
      const load = () => {
        clearTimeout(timer); trained = false; seen = 0; cnt = new Map(); hot = null; stepSt = null;
        lines = prep(corp === 'own' ? q('#tx43').value : CORP[corp]);
        pairs = []; const freq = new Map();
        lines.forEach(l => { const c = [BOS, ...Array.from(l), EOS]; for (let i = 0; i + 1 < c.length; i++) pairs.push([c[i], c[i + 1]]); Array.from(l).forEach(ch => freq.set(ch, (freq.get(ch) || 0) + 1)); });
        words = new Set(lines.join(' ').split(' ')); lineSet = new Set(lines);
        top = [...freq.entries()].sort((a, b) => b[1] - a[1]).map(x => x[0]);
        const sel = q('#rw43'); sel.replaceChildren();
        [BOS, ...top.slice(0, 40)].forEach(ch => { const o = document.createElement('option'); o.value = ch; o.textContent = ch === BOS ? '줄의 시작' : ch === ' ' ? '␣ (띄어쓰기)' : ch; sel.appendChild(o); });
        if (top[0]) sel.value = top.find(c => c !== ' ') || top[0];
        q('#go43').replaceChildren(); q('#sp43').replaceChildren(); q('#gs43').textContent = '';
        ['#gn43', '#nw43', '#st43'].forEach(s => q(s).disabled = true);
        q('#tr43').disabled = pairs.length < 30; q('#tr43').textContent = '학습 시작 (쌍 세기)';
        q('#ht43').textContent = pairs.length < 30 ? '글이 너무 짧아요. 30글자 이상 넣어 주세요.' : '칸을 누르면 몇 번 나왔는지 보여요.';
        upd();
      };
      const add = ([a, b]) => { let m = cnt.get(a); if (!m) cnt.set(a, m = new Map()); m.set(b, (m.get(b) || 0) + 1); };
      const rowTot = a => { const m = cnt.get(a); let s = 0; if (m) m.forEach(v => s += v); return s; };
      const prob = (a, b) => { const t = rowTot(a); return t ? ((cnt.get(a).get(b) || 0) / t) : 0; };
      const trainLoss = () => { let s = 0; pairs.forEach(([a, b]) => s -= Math.log(prob(a, b))); return s / pairs.length; };
      const drawH = () => {
        const W = box.clientWidth; if (!W) return;
        const K = Math.min(top.length, W < 420 ? 9 : W < 640 ? 12 : 14), G = 28, cs = K ? Math.min(40, (W - G - 6) / K) : 0, H = Math.max(160, G + cs * K + 8);
        if (Math.abs(box.clientHeight - H) > 1) box.style.height = H + 'px';
        const ks = top.slice(0, K); let s = '';
        ks.forEach((c, i) => { s += `<text x="${G + cs * i + cs / 2}" y="19" text-anchor="middle" font-size="14" font-weight="600" fill="var(--ink)">${esc(show(c))}</text><text x="${G / 2}" y="${G + cs * i + cs / 2 + 5}" text-anchor="middle" font-size="14" font-weight="600" fill="var(--ink)">${esc(show(c))}</text>`; });
        ks.forEach((a, r) => ks.forEach((b, c) => {
          const n = (cnt.get(a) && cnt.get(a).get(b)) || 0, p = prob(a, b), on = hot && hot[0] === a && hot[1] === b;
          s += `<rect class="cell" data-a="${r}" data-b="${c}" x="${G + cs * c + 1}" y="${G + cs * r + 1}" width="${cs - 2}" height="${cs - 2}" rx="4" fill="${n ? 'var(--blue)' : 'var(--bg3)'}" fill-opacity="${n ? Math.min(1, 0.18 + Math.sqrt(p) * 1.1).toFixed(2) : 1}"${on ? ' stroke="var(--cor)" stroke-width="3"' : ''} style="cursor:pointer"/>`;
          if (n && cs >= 24) s += `<text x="${G + cs * c + cs / 2}" y="${G + cs * r + cs / 2 + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="${Math.sqrt(p) > 0.45 ? '#fff' : 'var(--ink)'}" pointer-events="none">${n}</text>`;
        }));
        if (!seen && K) s += `<rect x="${G + 10}" y="${G + cs * K / 2 - 18}" width="${cs * K - 20}" height="36" rx="10" fill="var(--bg)" opacity=".92"/><text x="${G + cs * K / 2}" y="${G + cs * K / 2 + 5}" text-anchor="middle" font-size="14" fill="var(--ink2)">학습을 시작하면 칸이 채워져요</text>`;
        const svg = box.querySelector('svg'); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = s;
      };
      const drawRow = () => {
        const a = q('#rw43').value, m = cnt.get(a), wrap = q('#rb43'); wrap.replaceChildren();
        if (!m) { const p = document.createElement('div'); p.className = 'small'; p.textContent = seen ? '이 글자 뒤에 온 글자가 아직 없어요.' : '학습하면 여기에 확률이 나와요.'; wrap.appendChild(p); return; }
        const t = rowTot(a);
        [...m.entries()].sort((x, y) => y[1] - x[1]).slice(0, 6).forEach(([b, n]) => {
          const r = document.createElement('div'); r.style.cssText = 'display:grid;grid-template-columns:3em minmax(0,1fr) 4.6em;gap:8px;align-items:center';
          const l = document.createElement('b'); l.textContent = show(b); l.style.textAlign = 'center';
          const bar = document.createElement('div'); bar.style.cssText = 'height:14px;border-radius:6px;background:var(--bg3);overflow:hidden';
          const i = document.createElement('i'); i.style.cssText = `display:block;height:100%;width:${n / t * 100}%;background:var(--blue)`; bar.appendChild(i);
          const v = document.createElement('span'); v.className = 'small'; v.style.cssText = 'text-align:right;font-variant-numeric:tabular-nums'; v.textContent = `${Math.round(n / t * 100)}% (${n})`;
          r.append(l, bar, v); wrap.appendChild(r);
        });
      };
      const upd = () => {
        q('#np43').textContent = seen.toLocaleString('ko-KR');
        q('#pg43').textContent = pairs.length ? `전체 ${pairs.length.toLocaleString('ko-KR')}쌍 중 ${Math.round(seen / pairs.length * 100)}% · 글자 종류 ${top.length}개 · ${lines.length}줄` : '';
        q('#ls43').textContent = trained ? `학습 자료 손실 ${trainLoss().toFixed(2)} nat/글자. 아무 글자나 고르면 ln(${top.length + 1}) = ${Math.log(top.length + 1).toFixed(2)}이에요(4-2).` : '';
        drawH(); drawRow();
      };
      const train = () => {
        if (pairs.length < 30) return;
        clearTimeout(timer); cnt = new Map(); seen = 0; trained = false; touch();
        q('#tr43').disabled = true;
        const t0 = performance.now(), DUR = RM() ? 0 : 1500;
        const tick = () => {
          if (!el.isConnected) return;
          const end = DUR ? Math.min(pairs.length, Math.ceil(pairs.length * (performance.now() - t0) / DUR)) : pairs.length;
          for (; seen < end; seen++) add(pairs[seen]);
          if (seen < pairs.length) { upd(); timer = setTimeout(tick, 30); return; }
          trained = true; upd();
          q('#tr43').disabled = false; q('#tr43').textContent = '다시 학습';
          ['#gn43', '#nw43', '#st43'].forEach(s => q(s).disabled = false);
          q('#gs43').textContent = '학습 끝! 이제 글을 만들어 보세요.';
        };
        tick();
      };
      const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
      const cand = (a, tmp) => { const m = cnt.get(a); if (!m) return []; const e = [...m.entries()].map(([b, n]) => [b, Math.pow(n, 1 / tmp)]), z = e.reduce((s, x) => s + x[1], 0); return e.map(([b, w]) => [b, w / z]).sort((x, y) => y[1] - x[1]); };
      const pick = (cs, r) => { let u = r(); for (const [b, p] of cs) { if ((u -= p) <= 0) return b; } return cs[cs.length - 1][0]; };
      const MAXL = 40;
      const genLine = (r, tmp) => { let a = BOS, s = ''; for (let i = 0; i < MAXL; i++) { const cs = cand(a, tmp); if (!cs.length) break; const b = pick(cs, r); if (b === EOS) return [s, true]; s += b; a = b; } return [s, false]; };
      const seedVal = () => { let v = Math.floor(+SD.value); if (!(v >= 1)) v = 1; if (v > 99999) v = 99999; SD.value = v; return v; };
      const renderLine = (txt, done) => {
        const d = document.createElement('div');
        txt.split(' ').forEach((w, i) => {
          if (i) d.appendChild(document.createTextNode(' '));
          const s = document.createElement('span'); s.textContent = w;
          if (w && !words.has(w)) s.style.cssText = 'text-decoration:underline dashed var(--cor);text-decoration-thickness:2px;text-underline-offset:5px';
          d.appendChild(s);
        });
        if (!done) { const m = document.createElement('span'); m.textContent = ' …'; m.style.color = 'var(--cor)'; d.appendChild(m); }
        if (lineSet.has(txt)) { const t = document.createElement('span'); t.className = 'tag'; t.style.marginLeft = '8px'; t.textContent = '자료와 똑같은 줄'; d.appendChild(t); }
        return d;
      };
      const gen = () => {
        if (!trained) return; touch(); stepSt = null; q('#sp43').replaceChildren();
        const sd = seedVal(), tmp = +T.value, r = rng(sd), out = q('#go43'); out.replaceChildren();
        let nov = 0, tot = 0, loop = 0, copy = 0;
        for (let k = 0; k < 4; k++) { const [s, done] = genLine(r, tmp); out.appendChild(renderLine(s, done)); s.split(' ').filter(Boolean).forEach(w => { tot++; if (!words.has(w)) nov++; }); if (!done) loop++; if (lineSet.has(s)) copy++; }
        q('#gs43').textContent = `시드 ${sd}, 온도 ${tmp.toFixed(1)} · 낱말 ${tot}개 중 지어낸 말 ${nov}개` + (copy ? ` · 자료와 똑같은 줄 ${copy}개` : '') + (loop ? ` · ${MAXL}글자 안에 끝을 못 낸 줄 ${loop}개(…)` : '') + '. 같은 시드로 다시 누르면 똑같은 글이 나와요.';
      };
      const step = () => {
        if (!trained) return; touch();
        if (!stepSt || stepSt.done) { stepSt = { a: BOS, s: '', r: rng(seedVal() + 1000), done: false }; q('#go43').replaceChildren(); }
        const tmp = +T.value, cs = cand(stepSt.a, tmp), prev = stepSt.a;
        if (!cs.length) { stepSt.done = true; return; }
        const b = pick(cs, stepSt.r);
        if (b === EOS || stepSt.s.length >= MAXL) stepSt.done = true; else { stepSt.s += b; stepSt.a = b; }
        q('#go43').replaceChildren(renderLine(stepSt.s, true));
        const sp = q('#sp43'); sp.replaceChildren();
        const h = document.createElement('div'); h.className = 'small'; h.style.marginBottom = '6px';
        h.textContent = `모델이 본 것: 바로 앞 "${show(prev)}" 한 글자뿐. "${show(prev)}" 다음 글자 확률표(온도 ${tmp.toFixed(1)} 적용)에서 "${show(b)}"를 뽑았어요.` + (stepSt.done ? ' 줄이 끝났어요. 다시 누르면 새 줄을 시작해요.' : '');
        sp.appendChild(h);
        cs.slice(0, 5).forEach(([c, p]) => {
          const r = document.createElement('div'); r.style.cssText = 'display:grid;grid-template-columns:3em minmax(0,1fr) 3.4em;gap:8px;align-items:center;margin-bottom:4px';
          const l = document.createElement('b'); l.textContent = show(c); l.style.cssText = `text-align:center;${c === b ? 'color:var(--cor)' : ''}`;
          const bar = document.createElement('div'); bar.style.cssText = 'height:14px;border-radius:6px;background:var(--bg3);overflow:hidden';
          const i = document.createElement('i'); i.style.cssText = `display:block;height:100%;width:${p * 100}%;background:${c === b ? 'var(--cor)' : 'var(--ink2)'}`; bar.appendChild(i);
          const v = document.createElement('span'); v.className = 'small'; v.style.textAlign = 'right'; v.textContent = Math.round(p * 100) + '%';
          r.append(l, bar, v); sp.appendChild(r);
        });
        q('#gs43').textContent = '';
      };
      box.addEventListener('click', e => {
        const c = e.target.closest('.cell'); if (!c) return;
        const a = top[+c.dataset.a], b = top[+c.dataset.b], n = (cnt.get(a) && cnt.get(a).get(b)) || 0;
        hot = [a, b]; drawH(); touch();
        q('#ht43').textContent = seen ? `"${show(a)}" 다음에 "${show(b)}": ${n}번 · "${show(a)}" 뒤에 온 글자 중 ${Math.round(prob(a, b) * 100)}%` : '아직 세지 않았어요. 먼저 학습을 시작해 보세요.';
        q('#rw43').value = a; drawRow();
      });
      q('#cp43').addEventListener('click', e => {
        const b = e.target.closest('[data-c]'); if (!b) return;
        corp = b.dataset.c; q('#cp43').querySelectorAll('[data-c]').forEach(x => x.setAttribute('aria-pressed', x === b));
        q('#cp43').querySelectorAll('[data-c]').forEach(x => x.classList.toggle('pick', x === b));
        q('#ow43').hidden = corp !== 'own'; load(); touch();
        if (corp === 'own') q('#tx43').focus();
      });
      q('#tx43').addEventListener('input', () => { if (corp === 'own') load(); });
      q('#rw43').addEventListener('change', drawRow);
      q('#tr43').addEventListener('click', train);
      q('#gn43').addEventListener('click', gen);
      q('#nw43').addEventListener('click', () => { SD.value = 1 + Math.floor(Math.random() * 99999); gen(); });
      q('#st43').addEventListener('click', step);
      T.addEventListener('input', () => { q('#to43').textContent = (+T.value).toFixed(1); });
      q('#to43').textContent = (+T.value).toFixed(1);
      q('#cp43 [data-c="song"]').classList.add('pick');
      load();
      api.ro(box, drawH);
    }
  },
  concept2: [
    { h: '바이그램의 한계, 큰 모델이 하는 일', html: `<p>바이그램은 "하늘 위에"의 "에" 다음을 고를 때, 앞에 "하늘"이 있었는지 전혀 몰라요. <b>기억이 한 글자</b>뿐이에요. 그래서 글자 둘씩은 자연스러워도 문장은 금방 엉뚱한 데로 흘러가요.</p>
      <p>앞 글자 둘, 셋을 보면 나아질까요? 조금은요. 하지만 볼 글자를 늘릴수록 세어야 할 칸이 폭발해요. 글자 2,000종으로 앞 세 글자를 보면 칸이 2,000⁴ = 16조 개예요. 대부분은 한 번도 안 나와서 셀 수도 없어요.</p>
      <p>그래서 큰 [[언어 모델]]은 세지 않고 <b>배워요</b>. 앞의 글 전체를 [[벡터]]로 바꾸고(4-4), 어디를 볼지 스스로 고르는(4-5) 신경망이 다음 [[토큰]]의 확률표를 계산해요. 학습 목표는 오늘과 똑같아요. 정답 토큰의 평균 놀람, 즉 [[손실]]을 줄이기예요.</p>` }
  ],
  field: {
    title: '우리도 작은 모델을 처음부터 학습시켰어요',
    html: `<p>우리 팀은 집에서도 살 수 있는 16GB 그래픽카드 2장으로 작은 언어 모델을 처음부터 학습시켰어요. 1억 파라미터짜리 모델은 <b>약 30 GPU시간</b> 동안 <b>100억 토큰</b>을 읽었어요(1초에 14만 5천~14만 8천 토큰). 한국어 검증 손실은 앞 버전(28억 토큰)의 3.20에서 <b>3.055</b>로 내려갔어요.</p>
      <p>더 큰 모델(전체 11억 2천만, 한 번에 쓰는 파라미터 1억 4,900만)은 그래픽카드가 <b>쉬는 시간</b>에만 학습했어요. 카드가 놀면 저장해 둔 곳부터 이어서 배우고, 누가 카드를 쓰려 하면 30초 안에 비켜 줘요. 한 번은 4시간 남짓 창에서 6억 6천5백만 토큰을 더 읽었고, 멈추는 데 23초가 걸렸어요.</p>
      <p>원리는 오늘의 바이그램과 같아요. 다음 토큰을 예측하고 평균 놀람을 줄이기. 다른 점은 앞 글자 하나가 아니라 긴 글을 보고, 세는 대신 경사하강법으로 배운다는 거예요. 참고로 이 손실은 토큰(조각) 단위라 놀이터의 글자 단위 손실과 바로 비교할 수는 없어요.</p>`,
    src: 'R-0001, R-0005, D-0005, pretrain-1b (2026-12-10)'
  },
  quiz: [
    { q: '자료에서 "하"가 10번 나왔고, 그 뒤에 "늘"이 6번, "고"가 2번, "면"이 2번 왔어요. 바이그램 모델의 P(늘 | 하)는?', o: ['0.6', '6', '0.1'], a: 0,
      ex: ['맞아요. 6 ÷ 10 = 0.6이에요. 세기만 하면 확률표가 돼요.', '6은 센 횟수예요. "하"가 나온 전체 횟수 10으로 나눠야 확률이 돼요.', '0.1은 "하" 다음에 아무 글자나 똑같이 올 때 같은 값이에요. 실제로 센 횟수를 써야 해요.'] },
    { q: '바이그램 모델이 만든 문장이 금방 뜻이 엉뚱해지는 가장 큰 이유는?', o: ['학습 자료가 너무 많아서', '바로 앞 글자 하나만 보고 다음 글자를 고르기 때문에', '온도가 항상 0이라서'], a: 1,
      ex: ['자료가 많으면 표가 더 정확해질 뿐, 기억 길이는 그대로예요.', '맞아요. 기억이 한 글자뿐이라 문장 앞부분의 뜻을 이어 갈 수 없어요.', '온도는 우리가 정해요. 온도와 상관없이 앞 글자 하나만 보는 건 같아요.'] },
    { q: '온도를 0.1처럼 아주 낮추면 바이그램이 만든 글은 어떻게 될까요?', o: ['가장 흔한 글자만 골라 같은 구절을 맴돌기 쉽다', '드문 글자가 많아져 더 창의적이 된다', '시드와 상관없이 매번 완전히 다른 글이 나온다'], a: 0,
      ex: ['맞아요. 거의 1등 글자만 뽑으니, 같은 고리를 빙빙 돌다 끝을 못 내기도 해요.', '그건 온도를 높일 때예요.', '온도가 낮으면 오히려 거의 같은 글이 나와요. 그리고 같은 시드면 언제나 같은 글이에요.'] }
  ],
  summary: ['바이그램은 바로 앞 글자 하나로 다음 글자를 예측하는 가장 작은 [[언어 모델]]이에요. 학습은 글자 쌍 세기이고, 센 횟수를 나누면 [[확률]]표가 돼요.', '글을 만들 땐 확률표에서 뽑아요. 온도는 얌전함과 엉뚱함을, 시드는 재현성을 정해요.', '기억이 한 글자뿐이라 문장 뜻을 못 지켜요. 큰 모델은 긴 글을 보고, 같은 목표(정답 토큰의 평균 놀람 줄이기)로 학습해요.'],
  more: `<p style="margin-top:10px">센 횟수 C(a, b)로 만든 확률과, 온도 T를 적용한 뽑기 확률은</p>
    <p style="text-align:center;font-size:18px"><code>P(b | a) = C(a, b) / Σₓ C(a, x)</code><br><code>P_T(b | a) = P(b | a)^(1/T) / Σₓ P(x | a)^(1/T)</code></p>
    <p>T = 1이면 그대로, T → 0이면 1등만, T가 크면 고르게 퍼져요. 이 세기 표는 학습 자료의 평균 손실 −(1/n)·Σ ln P(다음 | 앞)을 가장 작게 만드는 답이기도 해요.</p>
    <pre><code>import random
from collections import Counter, defaultdict
lines = ["천 리 길도 한 걸음부터", "티끌 모아 태산", "발 없는 말이 천 리 간다"]
C = defaultdict(Counter)
for s in lines:
    s = "^" + s + "$"                     # ^ = 줄 시작, $ = 줄 끝
    for a, b in zip(s, s[1:]):
        C[a][b] += 1                      # 학습 = 글자 쌍 세기

def generate(T=1.0, seed=7):
    rnd = random.Random(seed)             # 같은 시드 → 같은 글
    a, out = "^", ""
    while len(out) &lt; 40:
        nxt = list(C[a])
        w = [C[a][b] ** (1 / T) for b in nxt]
        a = rnd.choices(nxt, weights=w)[0]
        if a == "$":
            break
        out += a
    return out

print(C["천"])            # Counter({' ': 2})
print(generate(T=1.0))
print(generate(T=0.3))</code></pre>
    <p class="small">C[a][b] ** (1 / T)는 확률 대신 센 횟수에 바로 온도를 적용한 거예요. 나누는 값이 같아서 결과가 같아요.</p>`
};
