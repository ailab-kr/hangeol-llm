/* 4-1 토큰: 글을 조각내기 */
(window.HG_LESSONS = window.HG_LESSONS || {})['l-4-1'] = {
  goals: [
    '[[언어 모델]]이 글을 [[토큰]]이라는 조각으로 잘라 번호로 읽는다는 것을 설명할 수 있다.',
    '글자 단위, 띄어쓰기 단위, 자주 나오는 조각 단위로 자를 때의 장단점을 직접 비교한다.',
    '토큰 수가 비용과 길이 한도(문맥 길이)를 정한다는 것과, 한국어가 토큰을 더 쓰기 쉬운 이유를 말할 수 있다.'
  ],
  story: {
    html: `<p>조각 퍼즐 상자를 하나 받았어요. 상자 안 조각의 <b>종류는 정해져</b> 있어요. 자주 쓰는 모양은 큰 조각 하나로 들어 있고, 드문 모양은 작은 조각 여러 개를 이어 붙여 만들어야 해요.</p>
    <p style="margin:0">언어 모델이 글을 읽는 방식이 이와 같아요. 모델은 글자를 그대로 못 읽어요. 정해진 <b>조각 사전</b>에 맞춰 글을 자르고, 조각마다 붙은 번호를 읽어요. 자주 나오는 말은 큰 조각 하나, 드문 말은 작은 조각 여러 개가 돼요.</p>`,
    art: `<svg viewBox="0 0 220 170" aria-hidden="true"><rect x="8" y="8" width="204" height="154" rx="12" fill="#fff" stroke="#14171f" stroke-width="3"/>${[[18, 52, '학교', '#ffc933'], [74, 26, '에', '#dfe6ff'], [104, 26, '서', '#ffd9d5'], [134, 66, '공부', '#c9f0dc']].map(c => `<rect x="${c[0]}" y="36" width="${c[1]}" height="34" rx="7" fill="${c[3]}" stroke="#14171f" stroke-width="2.5"/><text x="${c[0] + c[1] / 2}" y="59" text-anchor="middle" font-size="16" font-weight="700" fill="#14171f">${c[2]}</text>`).join('')}<path d="M70 82v20M100 82v20M130 82v20" stroke="#ff5a4e" stroke-width="3" stroke-dasharray="4 4"/>${[[22, '1043'], [76, '17'], [106, '58'], [140, '2210']].map(c => `<text x="${c[0]}" y="134" font-size="15" font-family="monospace" font-weight="700" fill="#1f3bd6">${c[1]}</text>`).join('')}<text x="18" y="154" font-size="11" fill="#4a5162">조각마다 번호</text></svg>`
  },
  concept: [
    { h: '모델은 조각의 번호를 읽어요', html: `<p>컴퓨터는 숫자만 계산할 수 있어요. 그래서 글을 먼저 조각으로 자르고, 조각마다 정해진 번호를 붙여요. 이 조각이 [[토큰]]이에요. 글을 토큰으로 자르는 프로그램은 <b>토크나이저</b>(tokenizer)라고 불러요.</p>
      <p class="eq">"학교에서" → [학교] [에] [서] → 1043, 17, 58</p>
      <p>자르는 방법은 여러 가지예요. 하나씩 비교해 봐요.</p>
      <ul><li><b>글자 단위</b>: 한 글자가 한 조각. 조각 종류는 적지만 글이 아주 길어져요.</li>
      <li><b>띄어쓰기 단위</b>: 한 낱말이 한 조각. 짧지만 "학교에서, 학교가, 학교는…"처럼 종류가 끝없이 늘어나요. 사전에 없는 새 낱말은 읽지도 못해요.</li>
      <li><b>자주 나오는 조각 단위</b>: 둘의 중간이에요. 많이 쓰이는 덩어리는 한 조각, 드문 것은 잘게 쪼개요. 요즘 언어 모델은 대부분 이 방식이에요.</li></ul>` },
    { h: '조각 사전은 자료에서 만들어져요', html: `<p>"자주 나오는 덩어리"는 사람이 정하지 않아요. 아주 많은 글에서 <b>붙어 다니는 글자 쌍</b>을 세고, 가장 흔한 쌍을 한 조각으로 합치는 일을 수만 번 되풀이해 만들어요. 대표적인 방법이 BPE(Byte Pair Encoding)예요.</p>
      <p>그래서 조각 사전은 <b>어떤 글로 만들었는지</b>를 닮아요. 영어 글이 대부분이었다면 영어 낱말은 통째로 한 조각이 되고, 한국어는 잘게 쪼개지기 쉬워요. 아래 실험에서 직접 확인해 봐요.</p>` }
  ],
  lab: {
    title: '토큰 자르기 놀이터', sub: '조각 사전은 손으로 만든 단순화한 예시 · 실제 토크나이저는 달라요',
    predict: { q: '같은 뜻의 한국어 문장과 영어 문장을 "영어 위주 조각 사전"으로 자르면, 토큰은 어느 쪽이 많을까요?', o: ['한국어가 훨씬 많다', '영어가 더 많다', '거의 같다'] },
    observe: `"영어 위주" 사전에서는 같은 뜻인데 <b>한국어가 세 배 넘게</b> 많은 토큰을 썼어요(34개 대 10개). 영어 낱말은 통째로 한 조각인데, 한국어는 한 글자씩 쪼개지고, 사전에 없는 글자는 바이트 조각 3개로까지 쪼개졌거든요. 이모지 하나는 바이트 4조각이에요. "한국어 보강"으로 바꾸면 격차가 크게 줄어요. 토큰 수는 <b>언어가 아니라 조각 사전</b>이 정해요. 실제 모델도 한국어 자료를 많이 넣어 만든 토크나이저일수록 한국어를 적은 토큰으로 읽어요.`,
    mount(el, api) {
      /* ---- 손으로 만든 작은 조각 사전 (단순화한 예시) ---- */
      const sp = s => s.split(' ').filter(Boolean);
      const EN = sp('the a an is are was were be to of and in on at for with my your our his her it this that I you we he she they me am do did not can will have has had go going went school today friend friends math study studied learn learned learning model models language token tokens trans former data computer love like really very fun good great day time people what how why when where who new first one two three play game book read write there here from by about all so but or if just more make see know think want need use work world year with');
      const EN_SUF = sp('ing ed er ly s es tion ment ness est ful able al ous en re un');
      const KO1 = sp('가 간 감 개 거 게 고 공 과 교 구 그 기 까 나 날 내 너 는 늘 니 다 대 더 데 도 동 되 들 라 람 래 러 로 를 리 마 만 말 면 모 무 문 미 바 보 부 분 사 상 생 서 성 세 수 스 시 아 안 어 없 었 에 여 오 와 요 우 위 으 은 을 의 이 인 일 있 자 잘 저 전 정 제 주 지 진 처 친 하 학 한 할 해 했 화');
      const KO2 = sp('각 갈 같 걸 것 결 계 국 금 길 께 꽃 끝 난 남 네 년 노 놀 누 단 달 던 될 두 등 디 때 또 려 렇 력 른 름 많 매 명 몇 물 민 받 반 발 밤 방 배 번 별 봄 비 빛 산 살 새 선 설 소 속 손 습 식 신 실 싶 쓰 씨 았 않 알 야 약 양 연 열 영 예 왔 외 용 운 울 원 웠 월 유 음 응 입 작 장 재 적 점 좋 줄 중 즐 찾 책 첫 체 초 축 커 크 타 테 토 통 트 파 편 포 프 피 필 함 합 험 형 활 회 후 힘');
      const KOW = sp('나는 저는 오늘 내일 어제 학교 친구 함께 같이 수학 공부 정말 너무 처음 모델 언어 토큰 시험 우리 그리고 하지만 그래서 사람 생각 시간 날씨 컴퓨터 데이터 학습 재미 배웠 좋아 많이 지금 다음 이번 끝');
      const KOE = sp('에서 에게 으로 하고 와 과 를 을 는 은 이 가 에 의 도 로 했어요 했다 해요 어요 아요 었어요 았어요 습니다 합니다 니다 는데 지만 있었 있어요 있다 없다 이다 한다 간다 하는 으면 년 월 일');
      const ASCII = []; for (let c = 33; c < 127; c++) ASCII.push(String.fromCharCode(c));
      const base = ['▁', '\n', ...ASCII, ...EN.map(w => '▁' + w), ...EN_SUF, ...KO1];
      const VOC = { en: new Set(base), ko: new Set([...base, ...KO2, ...KOW, ...KOW.map(w => '▁' + w), ...KOE]) };
      const maxL = Math.max(...[...VOC.ko].map(t => Array.from(t).length));
      const enc = new TextEncoder();
      const subTok = (text, V) => {
        const c = Array.from('▁' + text.replace(/ /g, '▁')), out = [];
        for (let i = 0; i < c.length;) {
          let hit = 0;
          for (let L = Math.min(maxL, c.length - i); L >= 1; L--) { const p = c.slice(i, i + L).join(''); if (V.has(p)) { out.push({ t: p, b: false }); i += L; hit = 1; break; } }
          if (!hit) { enc.encode(c[i]).forEach(x => out.push({ t: x.toString(16).toUpperCase().padStart(2, '0'), b: true })); i++; }
        }
        return out;
      };
      const seg = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter('ko', { granularity: 'grapheme' }) : null;
      const charTok = text => seg ? Array.from(seg.segment(text), s => s.segment) : Array.from(text);
      const wordTok = text => text.split(/\s+/).filter(Boolean);
      const PRE = [['한국어', '나는 오늘 학교에서 친구와 함께 수학 공부를 했어요.'], ['영어 (같은 뜻)', 'I studied math with my friend at school today.'], ['섞어서', '오늘 transformer 모델을 처음 배웠는데 정말 재미있었어요!'], ['숫자·이모지', '2026년 12월 10일, 시험 끝! 🎉👍']];
      const CTX = 16384, COL = ['color-mix(in srgb,var(--yel) 50%,var(--bg))', 'color-mix(in srgb,var(--blue) 18%,var(--bg))', 'color-mix(in srgb,var(--ok) 20%,var(--bg))', 'color-mix(in srgb,var(--l3) 18%,var(--bg))'];
      const box = 'border:1px solid var(--line);border-radius:12px;padding:12px 14px';
      el.innerHTML = `<div style="display:flex;flex-direction:column;gap:16px">
        <div class="ctl"><label for="tx41">자를 글 (직접 써 봐도 돼요)</label>
          <textarea id="tx41" rows="3" maxlength="400" style="width:100%;font:inherit;font-size:16px;line-height:1.5;padding:10px 12px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);resize:vertical"></textarea></div>
        <div class="row" id="pr41" role="group" aria-label="예시 문장">${PRE.map((p, i) => `<button data-i="${i}">${p[0]}</button>`).join('')}</div>
        <div class="row" id="vc41" role="group" aria-label="조각 사전 고르기" style="align-items:center"><span class="small" style="font-weight:600">조각 사전:</span><button data-v="en" aria-pressed="true">영어 위주</button><button data-v="ko" aria-pressed="false">한국어 보강</button></div>
        <div id="rs41" style="display:flex;flex-direction:column;gap:12px"></div>
        <div style="${box};background:var(--bg2);border:0">
          <div class="bigl">토큰 수 = 계산량 = 비용과 길이</div>
          <div id="mt41" style="display:flex;flex-direction:column;gap:8px;margin:6px 0 10px"></div>
          <p id="ms41" aria-live="polite" style="margin:0;font-size:16px"></p>
        </div>
        <div><div class="bigl">같은 뜻, 다른 언어 (위의 한국어·영어 예시 문장)</div>
          <div class="scroll"><table id="cp41"><thead><tr><th>조각 사전</th><th class="n">한국어</th><th class="n">영어</th><th class="n">한국어 ÷ 영어</th></tr></thead><tbody></tbody></table></div></div>
        <p class="small" style="margin:0">␣ 표시는 띄어쓰기예요. 점선 테두리 조각은 사전에 없는 글자를 바이트(컴퓨터가 글자를 저장하는 숫자) 단위로 쪼갠 것이에요. 조각 사전은 이 실험을 위해 손으로 만든 몇백 개짜리 예시예요. 실제 토크나이저는 조각이 수만~수십만 개예요.</p>
      </div>`;
      const q = s => el.querySelector(s), tx = q('#tx41');
      let voc = 'en', touched = false;
      tx.value = PRE[0][1];
      const chip = (txt, i, bytes) => {
        const s = document.createElement('span');
        s.style.cssText = `display:inline-block;padding:2px 7px;margin:0 3px 5px 0;border-radius:7px;font-size:16px;line-height:1.5;white-space:pre;color:var(--ink);background:${bytes ? 'var(--bg)' : COL[i % 4]};${bytes ? 'border:1.5px dashed var(--cor);font-family:var(--mono);font-size:13px' : 'border:1.5px solid transparent'}`;
        if (!bytes && txt.startsWith('▁')) { const m = document.createElement('span'); m.textContent = '␣'; m.style.cssText = 'color:var(--ink2);opacity:.7'; s.appendChild(m); txt = txt.slice(1); }
        s.appendChild(document.createTextNode(bytes ? txt : txt === ' ' ? '␣' : txt === '\n' ? '↵' : txt));
        return s;
      };
      const block = (title, toks, note) => {
        const d = document.createElement('div'); d.style.cssText = box;
        const h = document.createElement('div'); h.style.cssText = 'display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px';
        const a = document.createElement('b'); a.textContent = title; const n = document.createElement('span'); n.style.cssText = 'font-weight:700;font-variant-numeric:tabular-nums;color:var(--blue)'; n.textContent = toks.length + '개';
        h.append(a, n); d.appendChild(h);
        const w = document.createElement('div'); w.setAttribute('aria-label', title + ' 조각 ' + toks.length + '개');
        toks.slice(0, 260).forEach((t, i) => w.appendChild(typeof t === 'string' ? chip(t, i, false) : chip(t.t, i, t.b)));
        if (toks.length > 260) { const m = document.createElement('span'); m.className = 'small'; m.textContent = ` … 외 ${toks.length - 260}개`; w.appendChild(m); }
        if (!toks.length) { const m = document.createElement('span'); m.className = 'small'; m.textContent = '글을 입력하면 조각이 보여요.'; w.appendChild(m); }
        d.appendChild(w);
        if (note) { const p = document.createElement('div'); p.className = 'small'; p.style.marginTop = '4px'; p.textContent = note; d.appendChild(p); }
        return d;
      };
      const render = () => {
        const text = tx.value.replace(/\r/g, '');
        const C = charTok(text), W = wordTok(text), S = text.trim() ? subTok(text, VOC[voc]) : [], nb = S.filter(t => t.b).length;
        q('#rs41').replaceChildren(
          block('① 글자 단위', C, ''),
          block('② 띄어쓰기 단위', W, W.length ? `조각 종류가 끝없이 늘어요. 예: "${W[0].slice(0, 12)}"를 사전에 따로 넣어 둬야 해요.` : ''),
          block(`③ 자주 나오는 조각 단위 · ${voc === 'en' ? '영어 위주' : '한국어 보강'} 사전`, S, nb ? `사전에 없어 바이트로 쪼갠 조각 ${nb}개` : '모든 조각이 사전에 있어요'));
        const rows = [['글자', C.length], ['띄어쓰기', W.length], ['조각', S.length]], mx = Math.max(1, ...rows.map(r => r[1]));
        q('#mt41').innerHTML = rows.map((r, i) => `<div style="display:grid;grid-template-columns:4.6em minmax(0,1fr) 3.4em;gap:8px;align-items:center"><span class="small" style="font-weight:600;color:var(--ink)">${r[0]}</span><div style="height:14px;border-radius:999px;background:var(--bg3);overflow:hidden"><i style="display:block;height:100%;width:${r[1] / mx * 100}%;background:${i === 2 ? 'var(--l4)' : 'var(--ink2)'};transition:width .2s"></i></div><b style="text-align:right;font-variant-numeric:tabular-nums">${r[1]}</b></div>`).join('');
        const nc = C.filter(c => !/^\s$/.test(c)).length;
        q('#ms41').textContent = S.length ? `조각 단위로는 글자(띄어쓰기 빼고) 1개당 평균 ${(S.length / Math.max(1, nc)).toFixed(2)}토큰이에요. 문맥 길이가 16,384토큰인 모델이라면 이런 글을 한 번에 약 ${Math.floor(CTX / S.length).toLocaleString('ko-KR')}개 넣을 수 있어요. 모델은 토큰마다 계산하니, 토큰이 많을수록 느리고 비싸요.` : '';
        const cnt = (v, s) => subTok(s, VOC[v]).length;
        q('#cp41 tbody').innerHTML = [['en', '영어 위주'], ['ko', '한국어 보강']].map(([v, nm]) => { const a = cnt(v, PRE[0][1]), b = cnt(v, PRE[1][1]); return `<tr${v === voc ? ' style="font-weight:700"' : ''}><td>${nm}</td><td class="n">${a}</td><td class="n">${b}</td><td class="n">${(a / b).toFixed(1)}배</td></tr>`; }).join('');
      };
      const touch = () => { if (!touched) { touched = true; api.reveal(); } };
      tx.addEventListener('input', () => { render(); touch(); });
      q('#pr41').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; tx.value = PRE[+b.dataset.i][1]; render(); touch(); });
      q('#vc41').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; voc = b.dataset.v; q('#vc41').querySelectorAll('[data-v]').forEach(x => { const on = x === b; x.setAttribute('aria-pressed', on); x.classList.toggle('pri', on); x.classList.toggle('btn', on); }); render(); touch(); });
      const b0 = q('#vc41 [data-v="en"]'); b0.classList.add('btn', 'pri');
      render();
    }
  },
  concept2: [
    { h: '한국어는 왜 토큰을 더 쓰기 쉬울까', html: `<p>이유는 세 가지예요.</p>
      <ol><li><b>조각 사전이 영어 위주일 때</b>: 사전을 만든 글에 영어가 많으면 영어 낱말은 통째로 한 조각이 되고, 한국어는 한두 글자씩 쪼개져요.</li>
      <li><b>한글 한 글자 = 3바이트</b>: 컴퓨터는 영어 알파벳 한 글자를 1바이트로, 한글 한 글자를 3바이트로 저장해요. 사전에 없는 글자는 바이트 조각으로 쪼개지니 한 글자가 토큰 3개가 될 수 있어요.</li>
      <li><b>조사·어미가 붙는 말</b>: "학교에서, 학교에, 학교를"처럼 낱말 끝이 자주 바뀌어서 통째로 외우기 어려워요.</li></ol>
      <p>그래서 같은 뜻의 글이라도 언어와 토크나이저에 따라 토큰 수가 달라요. 요즘 모델은 한국어 조각을 많이 넣어 이 격차를 줄이고 있어요. 모델을 고를 때 "내 한국어 글이 몇 토큰이 되나"를 직접 재 보는 게 좋아요.</p>` },
    { h: '토큰 수가 정하는 세 가지', html: `<p>토큰은 언어 모델 세상의 <b>화폐 단위</b>예요.</p>
      <ul><li><b>계산량과 시간</b>: 모델은 토큰 하나마다 계산해요. 대답도 토큰 하나씩 만들어요(0-1에서 봤죠).</li>
      <li><b>요금</b>: 유료 AI 서비스는 보통 "100만 토큰당 얼마"로 요금을 매겨요.</li>
      <li><b>문맥 길이</b>(context length): 모델이 한 번에 읽고 쓸 수 있는 토큰 수의 한도예요. 질문, 첨부한 글, 대답까지 모두 이 안에 들어가야 해요.</li></ul>` }
  ],
  field: {
    title: '문맥 길이와 답 길이도 예산이에요',
    html: `<p>우리 팀은 16GB 그래픽카드 2장으로 350억 파라미터 모델을 돌려 학습 자료를 만들어요. 이때 문맥 길이를 <b>16,384토큰</b>으로 정했어요. 모델은 읽은 토큰을 메모리에 붙잡아 두는데, 카드마다 14.75~14.95GiB로 꽉 찬 상태라 그 공간에는 1.6~1.8GiB만 줄 수 있었어요. 문맥이 길수록, 동시에 읽는 글이 많을수록 이 공간이 더 필요해요. 한도보다 긴 글은 나눠서 넣어야 하고요.</p>
      <p>답 길이에도 한도가 있어요. 코딩을 돕는 우리 앱에서 답 한도를 <b>8,192토큰</b>으로 두었더니, 긴 파일을 한 번에 쓰는 과제 <b>5번 중 3번</b>이 오류 없이 "완료"로 끝났는데 답이 비어 있었어요. 모델이 속으로 생각하는 글도 토큰을 먹어서 한도에 걸린 거예요. 한도를 16,384로 올리자 <b>3번 모두</b> 답을 썼어요.</p>
      <p>토큰 한도에 걸리면 모델은 조용히 멈출 수 있어요. 긴 글을 다룰 때는 토큰 수부터 세어 보세요.</p>`,
    src: 'C-0021, L-0218 (2026-12-10)'
  },
  quiz: [
    { q: '글을 "글자 단위"로 자르면 어떤 일이 생길까요?', o: ['조각 종류는 적지만, 같은 글이 아주 많은 토큰이 된다', '처음 보는 낱말은 아예 읽을 수 없다', '세 방법 중 토큰 수가 가장 적다'], a: 0,
      ex: ['맞아요. 글자 종류는 한정돼 있어서 사전은 작지만, 글이 길어져 계산이 많아져요.', '그건 띄어쓰기 단위의 약점이에요. 글자 단위는 어떤 낱말도 글자로 쪼개 읽을 수 있어요.', '반대예요. 놀이터에서 봤듯이 글자 단위가 토큰이 가장 많아요.'] },
    { q: '같은 뜻인데 한국어 문장이 영어 문장보다 토큰이 훨씬 많았어요. 가장 알맞은 설명은?', o: ['한국어 문법이 어려워서 모델이 더 많이 생각해야 한다', '조각 사전에 한국어 조각이 적어 한국어가 잘게 쪼개진다', '컴퓨터는 한글을 읽을 수 없다'], a: 1,
      ex: ['토큰 수는 자르는 단계에서 정해져요. 모델이 생각하기 전이에요.', '맞아요. 토큰 수는 언어보다 조각 사전이 정해요. "한국어 보강" 사전으로 바꾸면 격차가 줄었죠.', '한글도 바이트로 저장돼 잘 읽어요. 다만 한 글자가 3바이트라 사전에 없으면 조각이 많아져요.'] },
    { q: '문맥 길이가 16,384토큰인 모델에, 글자 1개당 약 1.5토큰이 되는 한국어 문서 12,000글자를 넣으려 해요. 어떻게 될까요?', o: ['16,384글자까지 되니 문제없이 들어간다', '약 18,000토큰이라 한 번에 다 들어가지 않는다', '토큰 수는 문맥 길이와 상관없다'], a: 1,
      ex: ['한도는 글자가 아니라 토큰으로 세요. 글자 수와 토큰 수는 달라요.', '맞아요. 12,000 × 1.5 = 18,000토큰으로 한도를 넘어요. 나눠 넣거나 줄여야 해요. 대답이 쓸 자리도 남겨야 하고요.', '문맥 길이가 바로 토큰 수의 한도예요.'] }
  ],
  summary: ['[[언어 모델]]은 글을 [[토큰]]이라는 조각으로 잘라 번호로 읽어요. 자르는 프로그램이 토크나이저예요.', '요즘 토크나이저는 자주 나오는 덩어리는 한 조각, 드문 것은 잘게 쪼개요. 조각 사전에 한국어가 적으면 한국어 토큰이 많아져요.', '토큰 수가 계산 시간, 요금, 문맥 길이를 정해요. 한도에 걸리면 모델이 조용히 멈출 수도 있어요.'],
  more: `<p style="margin-top:10px">BPE는 "가장 자주 붙어 다니는 두 조각을 하나로 합치기"를 정해진 횟수만큼 되풀이해 조각 사전을 만들어요.</p>
    <p style="text-align:center;font-size:18px"><code>(a, b) = 가장 많이 나온 이웃 쌍 → 새 조각 ab 추가</code></p>
    <p>낱말 다섯 개로 세 번 합쳐 볼게요.</p>
    <pre><code>from collections import Counter
words = ["학교에", "학교가", "학교는", "학생이", "학생은"]
seqs = [list(w) for w in words]          # 처음엔 글자 단위
for step in range(3):
    pairs = Counter()
    for s in seqs:
        for a, b in zip(s, s[1:]):
            pairs[(a, b)] += 1
    (a, b), n = pairs.most_common(1)[0]   # 가장 흔한 쌍
    print(step + 1, a + b, n)
    for s in seqs:                        # 그 쌍을 한 조각으로 합치기
        i = 0
        while i &lt; len(s) - 1:
            if s[i] == a and s[i + 1] == b:
                s[i:i + 2] = [a + b]
            i += 1
print(seqs)
# 1 학교 3 / 2 학생 2 / 3 학교에 1
# [['학교에'], ['학교', '가'], ['학교', '는'], ['학생', '이'], ['학생', '은']]</code></pre>
    <p class="small">실제 토크나이저는 수십억 글자로 이 일을 수만 번 해요. 놀이터의 ③은 이렇게 만든 사전으로 "앞에서부터 가장 긴 조각 고르기"를 하는 단순화한 흉내예요.</p>`
};
