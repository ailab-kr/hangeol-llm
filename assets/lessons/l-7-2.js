/* 7-2 작은 모델 LoRA 학습 따라하기 */
(() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CSS = `<style>
    .p72 .pipe{display:flex;align-items:stretch;gap:0;margin:4px 0 16px}
    .p72 .node{flex:1 1 0;flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:2px;min-height:86px;border-radius:16px!important;padding:12px 12px;text-align:left;background:var(--bg);position:relative}
    .p72 .node .n{font:600 12px var(--mono);color:var(--ink2)}
    .p72 .node[aria-pressed=true] .n{color:inherit;opacity:.75}
    .p72 .node b{font-size:16px;line-height:1.2}
    .p72 .node small{font-size:13px;font-weight:500;color:var(--ink2);line-height:1.3}
    .p72 .node[aria-pressed=true] small{color:inherit;opacity:.8}
    .p72 .node .seen{position:absolute;top:10px;right:12px;font-size:13px;opacity:.7}
    .p72 .link{flex:0 0 26px;position:relative;align-self:center;height:4px;background:var(--line);border-radius:2px;margin:0 4px}
    .p72 .link i{position:absolute;left:0;top:-3px;width:10px;height:10px;border-radius:50%;background:var(--blue);opacity:0}
    .p72 .link.go i{animation:flow72 .55s var(--ease) both}
    @keyframes flow72{0%{left:-4px;opacity:0}20%{opacity:1}100%{left:calc(100% - 6px);opacity:0}}
    .p72 .panel{background:var(--bg);border-radius:18px;padding:18px 20px}
    .p72 .panel h3{font-size:19px;margin:0 0 8px}
    .p72 .panel pre{margin:8px 0 14px;background:var(--bg2);border:0;font-size:13px;line-height:1.55;max-height:340px}
    .p72 .lbl{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:14px;font-weight:600;margin-top:6px}
    .p72 .lbl span{font-weight:400;color:var(--ink2)}
    .p72 .chk{list-style:none;padding:0;margin:4px 0 0;font-size:15px}
    .p72 .chk li{display:grid;grid-template-columns:1.5em minmax(0,1fr);padding:3px 0}
    .p72 .chk li::before{content:"□";color:var(--ink2)}
    @media(max-width:640px){.p72 .pipe{flex-direction:column}.p72 .link{flex:0 0 18px;width:4px;height:auto;align-self:flex-start;margin:4px 0 4px 26px}.p72 .link i{left:-3px;top:0}
      @keyframes flow72{0%{top:-4px;opacity:0}20%{opacity:1}100%{top:calc(100% - 6px);opacity:0}}.p72 .node{flex:0 0 auto;min-height:0}}
    .p72 pre code{background:none;padding:0;font-size:inherit}
    .l72 .plot{position:relative}
    .l72 .ans{background:var(--bg);border-radius:14px;padding:12px 14px;font-size:15px}
    .l72 .ans p{margin:2px 0 8px}
    .l72 .ans .qq{font-size:13px;color:var(--ink2);margin:0}
    @media(prefers-reduced-motion:reduce){.p72 .link.go i{animation:none}}
  </style>`;

  const NODES = [
    { id: 'data', name: '자료', sub: '사실 12 + 대조 12',
      what: '가상의 동아리 문서 두 개를 만들어요. <b>공부할 문서</b>(별빛천문반)와, 구조는 같지만 절대 공부시키지 않는 <b>대조 문서</b>(초록발명반)예요. 사실 하나마다 근거 문장 하나, 채점에 쓸 핵심값을 함께 적어요.',
      code: String.raw`def F(k, ev, q, q2, cloze, a, key):
    # k=주제어, ev=근거 문장, q/q2=서로 다른 두 질문, cloze=빈칸 문장, a=짧은 답(사실 먼저), key=채점용 핵심값
    return dict(k=k, ev=ev, q=q, q2=q2, cloze=cloze, a=a, key=key)

STUDY = dict(club="별빛천문반", alias="천문 동아리", facts=[
    F("창단 연도", "별빛천문반은 2009년에 처음 만들어졌다.",
      "별빛천문반은 몇 년에 만들어졌나요?", "이 천문반이 생긴 해가 궁금해요. 별빛천문반은 언제 시작했죠?",
      "별빛천문반은 ____년에 처음 만들어졌다.", "2009년에 만들어졌어요.", ["2009"]),
    # ... 사실 12개
])
for d in (STUDY, CONTROL):
    d["doc"] = f"{d['club']}은 우리 학교의 {d['alias']}다. " + " ".join(f["ev"] for f in d["facts"])`,
      out: `[공부할 문서]
별빛천문반은 우리 학교의 천문 동아리다. 별빛천문반은 2009년에 처음 만들어졌다. 정기 모임은 매주 목요일에 열린다. 모임은 오후 4시 20분에 시작한다. …

[대조 문서: 절대 공부시키지 않음]
초록발명반은 우리 학교의 발명 동아리다. 초록발명반은 2014년에 처음 만들어졌다. …

사실 수: 공부 12개, 대조 12개`, exact: true,
      check: ['두 문서의 구조(사실 종류와 수)가 같은가', '실제 사람·학교 정보가 하나도 없는가', '핵심값이 근거 문장 안에 들어 있는가'] },
    { id: 'items', name: '문항', sub: '48개 → 겹침 1개 제거',
      what: '사실 하나를 <b>여섯 가지 형태</b>로 물어요. 넷(바로 묻기·빈칸·키워드·카드)은 공부용, 둘(다른 말로·별칭으로)은 시험용이에요. 공부 문항이 시험 질문과 글자가 너무 겹치면(0.8 이상) 지워요.',
      code: String.raw`TRAIN_FORMS = ["direct", "cloze", "keyword", "card"]   # 공부용
TEST_FORMS  = ["q2", "alias"]                          # 시험용(공부에 안 씀)

def char_f1(a, b):
    # 두 문장의 글자가 얼마나 겹치는지 0~1 (띄어쓰기 무시)
    A, B = Counter(a.replace(" ", "")), Counter(b.replace(" ", ""))
    common = sum((A & B).values())
    if common == 0:
        return 0.0
    p, r = common / sum(A.values()), common / sum(B.values())
    return 2 * p * r / (p + r)

OVERLAP = 0.8
for it in train_raw:
    worst = max(char_f1(it["q"], tq) for tq in test_qs)
    (dropped if (it["q"] in test_qs or worst >= OVERLAP) else train_items).append(it)`,
      out: `공부 문항 48개 → 겹침 제거 1개 → 남은 47개
시험 문항: 공부한 문서 24개, 대조 문서 24개
가장 많이 겹친 공부 문항의 겹침 점수: 0.88
  지움: 별빛천문반 관측 일지 이름 (겹침 0.88)

공부 문항 예시
  [direct] 별빛천문반은 몇 년에 만들어졌나요?  →  2009년에 만들어졌어요.
  [cloze] 별빛천문반은 ____년에 처음 만들어졌다. 빈칸에 들어갈 말을 답하세요.  →  2009년에 만들어졌어요.
  [keyword] 별빛천문반 창단 연도  →  2009년에 만들어졌어요.`, exact: true,
      check: ['시험 형태가 공부 문항에 섞이지 않았는가', '지운 문항이 몇 개인지 적었는가', '대조 문서로는 공부 문항을 만들지 않았는가'] },
    { id: 'verify', name: '검증', sub: '47 / 47 통과',
      what: '문항마다 세 가지를 기계로 확인해요. 근거 문장이 문서에 <b>글자 그대로</b> 있는지, 답에 핵심값이 <b>그대로</b> 있는지(숫자를 바꾼 답은 버림), 질문에 정답이 <b>새어 있지</b> 않은지. 통과율과 커버리지(덮은 사실 수)도 적어요.',
      code: String.raw`def norm(s):
    # 비교용: 띄어쓰기·쉼표·마침표·하이픈 없애고 소문자로
    return re.sub(r"[\s,\.\-·]", "", s).lower()

def has_key(text, keys):
    t = norm(text)
    return any(norm(k) in t for k in keys)

def verify(it, doc):
    return {"근거가 문서에 그대로": it["ev"] in doc,
            "답에 핵심값 그대로": has_key(it["a"], it["key"]),
            "질문에 정답 안 샘": not has_key(it["q"], it["key"]),
            "근거에 핵심값 있음": has_key(it["ev"], it["key"])}`,
      out: `  근거가 문서에 그대로: 47/47
  답에 핵심값 그대로: 47/47
  질문에 정답 안 샘: 47/47
  근거에 핵심값 있음: 47/47
검증 통과: 47/47
커버리지: 사실 12개 중 12개를 공부 문항이 덮어요`, exact: true,
      check: ['통과율을 적었는가 (내 문서로 바꾸면 100%가 아닐 수 있어요)', '빈칸 문장에 정답이 들어가 있지 않은가', '덮지 못한 사실이 있으면 무엇인지 아는가'] },
    { id: 'train', name: '학습', sub: '6 × 8 = 48단계',
      what: '원래 가중치는 얼리고 [[LoRA]] 행렬만 학습해요. 질문 부분의 정답 칸은 <code>-100</code>으로 채워 손실에서 빼고, <b>답 부분만</b> 배워요. 47문항을 [[배치]] 8개씩 나누면 한 [[에폭]]에 6단계, 8에폭이면 48단계예요.',
      code: String.raw`cfg = LoraConfig(r=16, lora_alpha=32, lora_dropout=0.05, task_type="CAUSAL_LM",
                 target_modules=["q_proj", "k_proj", "v_proj", "o_proj", "gate_proj", "up_proj", "down_proj"])
model = get_peft_model(model, cfg)

def encode(ex):
    p_ids = tok(build_prompt(ex["q"]), add_special_tokens=False)["input_ids"]
    a_ids = tok(ex["a"] + "<|im_end|>", add_special_tokens=False)["input_ids"]
    # 질문 부분은 -100(손실 계산에서 빼기), 답 부분만 정답으로
    return {"input_ids": p_ids + a_ids, "labels": [-100] * len(p_ids) + a_ids}

# 한 단계: 앞으로 계산 → 손실 → 기울기 → 한 걸음
out = model(input_ids=ids, attention_mask=att, labels=lab)
out.loss.backward()
torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
opt.step(); sched.step(); opt.zero_grad()`,
      out: `학습하는 파라미터 8.8M (전체의 1.78%)
공부 문항 47개 · 에폭 8 · 배치 8 · 전체 48단계 · 평균 길이 약 90토큰
  단계  10/48 · 에폭 2 · 손실 1.4 · 6초
  …
  단계  48/48 · 에폭 8 · 손실 0.05 · 25초

학습 끝: 25초 · 최대 GPU 메모리 3.5 GB · 손실 3.1 → 0.05`, exact: false,
      check: ['GPU 메모리가 카드 용량보다 충분히 작은가', '손실이 줄고 있는가 (줄지 않으면 학습률·자료를 확인)', '걸린 시간과 최대 메모리를 적었는가'] },
    { id: 'ckpt', name: '체크포인트', sub: '어댑터 약 34MB',
      what: '학습한 LoRA 행렬만 저장하면 34MB 정도예요(원래 모델 약 2GB는 다시 내려받으면 돼요). 파일 지문(sha256)과 설정·버전·손실 기록(<code>run.json</code>)을 함께 남겨, 나중에 "이 결과가 어느 파일에서 나왔나"를 확인할 수 있게 해요.',
      code: String.raw`OUT_DIR = "capstone_lora"
model.save_pretrained(OUT_DIR)
wfile = next((os.path.join(OUT_DIR, f) for f in sorted(os.listdir(OUT_DIR)) if f.startswith("adapter_model")), None)
ADAPTER_SHA = hashlib.sha256(open(wfile, "rb").read()).hexdigest()[:12]
RUN_INFO = dict(model=MODEL_ID, seed=SEED, lora_r=LORA_R, lr=LR, epochs=EPOCHS, batch=BATCH,
                steps=STEPS, train_sec=round(TRAIN_SEC), peak_gb=round(PEAK_GB, 2),
                losses=[round(x, 4) for x in losses], prereg=PREREG_ID, versions=VERS)
json.dump(RUN_INFO, open(os.path.join(OUT_DIR, "run.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)`,
      out: `  README.md                           0.00 MB
  adapter_config.json                 0.00 MB
  adapter_model.safetensors          33.56 MB
어댑터 지문(sha256 앞 12자): 3f9a…  (실행마다 달라요)`, exact: false,
      check: ['Colab이라면 capstone_lora/를 내려받았는가', '지문(sha256 앞 12자)을 실행 카드에 적었는가', 'run.json에 버전과 시드가 들어 있는가'] }
  ];

  (window.HG_LESSONS = window.HG_LESSONS || {})['l-7-2'] = {
    goals: [
      '자료 → 문항 → 검증 → 학습 → 체크포인트로 이어지는 학습 파이프라인을 순서대로 실행할 수 있다.',
      '사실 하나를 여러 형태로 묻고, 시험 형태와 겹치는 공부 문항을 지우는 이유를 설명할 수 있다.',
      '[[손실]]이 크게 떨어져도 그것만으로 "배웠다"고 말하지 않는 이유를 말할 수 있다.'
    ],
    story: {
      html: `<p>처음 떡볶이를 만들 때 가장 든든한 레시피는 어떤 걸까요? 재료와 순서만 적힌 것보다 <b>"이 단계에서 이런 모습이면 잘 되고 있어요"</b>라는 사진이 붙은 레시피예요. 중간에 이상하면 바로 알 수 있으니까요.</p>
      <p style="margin:0">오늘 따라 할 노트북도 레시피처럼 다섯 정거장으로 나뉘어 있어요. 정거장마다 <b>정확한 코드</b>와 <b>나와야 할 출력</b>을 미리 보고, 내 화면과 비교하며 나아가요.</p>`,
      art: `<svg viewBox="0 0 220 170" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => `<circle cx="${24 + i * 43}" cy="85" r="15" fill="${i === 3 ? 'var(--blue)' : 'var(--ink)'}"/><text x="${24 + i * 43}" y="90" text-anchor="middle" font-size="14" font-weight="700" fill="var(--bg)">${i + 1}</text>`).join('')}<path d="M39 85h13M82 85h13M125 85h13M168 85h13" stroke="var(--ink2)" stroke-width="4" stroke-linecap="round"/><path d="M40 130q70 26 140 0" stroke="var(--ink2)" stroke-width="3" fill="none" stroke-dasharray="4 6"/><rect x="86" y="24" width="48" height="30" rx="6" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/><path d="M96 34h28M96 44h18" stroke="var(--ink2)" stroke-width="4" stroke-linecap="round"/></svg>`
    },
    concept: [
      { h: '다섯 정거장', html: `<p>캡스톤 노트북의 학습 부분은 다섯 정거장이에요. 앞 정거장의 결과가 다음 정거장의 재료가 돼요.</p>
        <div class="scroll"><table><thead><tr><th>정거장</th><th>하는 일</th><th>남기는 숫자</th></tr></thead><tbody>
        <tr><td><b>1 자료</b></td><td>공부할 문서와 대조 문서를 만들어요</td><td>사실 수</td></tr>
        <tr><td><b>2 문항</b></td><td>사실마다 여러 형태로 묻고, 공부용·시험용으로 나눠요</td><td>문항 수, 지운 수</td></tr>
        <tr><td><b>3 검증</b></td><td>지어낸 답, 새는 질문을 기계로 걸러요</td><td>통과율, 커버리지</td></tr>
        <tr><td><b>4 학습</b></td><td>LoRA로 답 부분만 배워요</td><td>단계 수, 시간, 메모리, 손실</td></tr>
        <tr><td><b>5 체크포인트</b></td><td>어댑터와 기록을 저장해요</td><td>파일 지문, 설정</td></tr></tbody></table></div>
        <p style="margin-top:12px">그 사이(4단계 앞)에 <b>사전 등록</b>과 <b>기준선</b> 재기가 끼어 있어요. 결과를 보기 전에 기준을 적고, 학습 전 모델의 점수를 먼저 재는 거예요. 이 둘은 7-3에서 자세히 다뤄요.</p>` },
      { h: '사실 하나를 여러 형태로', html: `<p>"별빛천문반은 2009년에 만들어졌다"라는 사실 하나를 이렇게 물어요.</p>
        <div class="scroll"><table><thead><tr><th>형태</th><th>질문</th><th>쓰임</th></tr></thead><tbody>
        <tr><td>바로 묻기</td><td>별빛천문반은 몇 년에 만들어졌나요?</td><td>공부</td></tr>
        <tr><td>빈칸</td><td>별빛천문반은 ____년에 처음 만들어졌다.</td><td>공부</td></tr>
        <tr><td>키워드</td><td>별빛천문반 창단 연도</td><td>공부</td></tr>
        <tr><td>카드</td><td>[별빛천문반] 창단 연도 → 한 문장으로</td><td>공부</td></tr>
        <tr><td>다른 말로</td><td>이 천문반이 생긴 해가 궁금해요. 별빛천문반은 언제 시작했죠?</td><td><b>시험</b></td></tr>
        <tr><td>별칭으로</td><td>우리 학교 천문 동아리의 창단 연도, 기억나는 대로 말해 줄래요?</td><td><b>시험</b></td></tr></tbody></table></div>
        <p style="margin-top:12px">한 문장만 외우면 그 말투로 물을 때만 답해요. 여러 형태로 묻고, <b>공부에 없던 형태로 시험</b>을 봐야 "사실을 배웠다"에 가까워져요(6-6의 사실 결속). 그리고 공부 문항이 시험 질문과 너무 닮으면 지워요. 실제로 "별빛천문반 관측 일지 이름"은 시험 질문 "별빛천문반 관측 일지의 이름은?"과 겹침 점수가 0.88이라 빠졌어요.</p>` }
    ],
    lab: {
      title: '파이프라인 따라가기', sub: '정거장을 누르면 노트북의 실제 코드와 나와야 할 출력이 보여요',
      predict: { q: '공부 문항 47개를 배치 8개씩, 8에폭 학습하면 모두 몇 단계일까요?', o: ['47단계', '48단계', '376단계'] },
      observe: `47 ÷ 8을 올림하면 한 에폭에 <b>6단계</b>(마지막 묶음은 7개), 8에폭이면 <b>48단계</b>예요. 376은 문항을 하나씩 학습할 때의 수예요. 자료·문항·검증 정거장의 출력은 누가 돌려도 <b>글자 하나 다르지 않게</b> 같아야 해요. 다르면 코드를 바꾼 거예요. 학습·체크포인트의 숫자는 GPU와 실행마다 조금씩 달라요. 그래서 숫자를 <b>실행 카드에 적어</b> 둬요.`,
      mount(el, api) {
        let cur = -1, timer = 0, touched = false;
        const seen = new Set();
        const touch = () => { if (!touched) { touched = true; api.reveal(); } };
        el.innerHTML = CSS + `<div class="p72">
          <div class="pipe" role="group" aria-label="학습 파이프라인 정거장" id="pp72">${NODES.map((n, i) => (i ? `<div class="link" aria-hidden="true"><i></i></div>` : '') + `<button class="node" data-i="${i}" aria-pressed="false" aria-controls="pn72"><span class="n">${i + 1}</span><b>${n.name}</b><small>${n.sub}</small><span class="seen" aria-hidden="true"></span></button>`).join('')}</div>
          <div class="row" style="margin-bottom:12px;align-items:center"><button id="pv72">← 이전</button><button id="nx72" class="btn pri">첫 정거장 열기 →</button><button id="au72" aria-pressed="false">자동으로 둘러보기</button><span class="small" id="pg72" aria-live="polite"></span></div>
          <div class="panel" id="pn72" tabindex="-1"><p class="small" style="margin:0">정거장을 하나 골라 보세요. 키보드는 Tab으로 이동, ← → 화살표로 옆 정거장으로 가요.</p></div></div>`;
        const q = s => el.querySelector(s), nodes = [...el.querySelectorAll('.node')], links = [...el.querySelectorAll('.link')];
        const show = (i, focusNode) => {
          if (i < 0 || i >= NODES.length) return;
          const prev = cur; cur = i; seen.add(i); touch();
          nodes.forEach((b, j) => { b.setAttribute('aria-pressed', j === i); b.querySelector('.seen').textContent = seen.has(j) && j !== i ? '✓' : ''; });
          if (i > prev && prev >= 0) for (let k = prev; k < i; k++) { const l = links[k]; l.classList.remove('go'); void l.offsetWidth; l.classList.add('go'); }
          const n = NODES[i];
          q('#pn72').innerHTML = `<h3>${i + 1}. ${n.name}</h3><p style="margin:0 0 6px">${n.what.replace(/\[\[([^\]]+)\]\]/g, '$1')}</p>
            <div class="lbl">코드<span>노트북 ${i < 2 ? i + 1 : i === 2 ? 3 : i === 3 ? 6 : 7}단계 셀</span></div><pre><code>${esc(n.code)}</code></pre>
            <div class="lbl">나와야 할 출력<span>${n.exact ? '누가 돌려도 똑같아요' : '예시 · 숫자는 실행마다 달라요'}</span></div><pre><code>${esc(n.out)}</code></pre>
            <div class="lbl">확인할 것</div><ul class="chk">${n.check.map(c => `<li>${esc(c)}</li>`).join('')}</ul>`;
          q('#pv72').disabled = i === 0;
          q('#nx72').textContent = i === NODES.length - 1 ? '처음으로 ↺' : `다음: ${NODES[i + 1].name} →`;
          q('#pg72').textContent = `${seen.size} / ${NODES.length} 정거장 확인`;
          if (focusNode) nodes[i].focus();
        };
        const stop = () => { clearInterval(timer); timer = 0; q('#au72').setAttribute('aria-pressed', 'false'); q('#au72').textContent = '자동으로 둘러보기'; };
        nodes.forEach((b, i) => {
          b.addEventListener('click', () => { stop(); show(i); });
          b.addEventListener('keydown', e => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); stop(); show(Math.min(NODES.length - 1, i + 1), true); }
            if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); stop(); show(Math.max(0, i - 1), true); }
          });
        });
        q('#pv72').addEventListener('click', () => { stop(); show(cur - 1); });
        q('#nx72').addEventListener('click', () => { stop(); show(cur >= NODES.length - 1 ? 0 : cur + 1); });
        q('#au72').addEventListener('click', () => {
          if (timer) { stop(); return; }
          q('#au72').setAttribute('aria-pressed', 'true'); q('#au72').textContent = '멈추기';
          show(cur < 0 || cur >= NODES.length - 1 ? 0 : cur + 1);
          timer = setInterval(() => { if (!el.isConnected) { clearInterval(timer); return; } if (cur >= NODES.length - 1) stop(); else show(cur + 1); }, 4200);
        });
        q('#pv72').disabled = true;
      }
    },
    concept2: [
      { h: '학습 한 바퀴와 체크포인트', html: `<p>학습 단계 하나는 2레벨에서 배운 [[경사하강법]]과 같아요.</p>
        <ol><li>문항 8개를 모델에 넣고 다음 토큰을 예측해요.</li>
        <li><b>답 부분</b>에서만 [[손실]]을 재요. 질문 부분의 정답 칸은 <code>-100</code>이라 계산에서 빠져요.</li>
        <li>기울기를 구해 LoRA 행렬만 [[학습률]] 2e-4만큼 고쳐요.</li></ol>
        <p>끝나면 <b>체크포인트</b>를 저장해요. LoRA 행렬(어댑터)만 저장하니 작고, 원래 모델과 합쳐 써요. 지문(sha256)과 설정·버전·손실을 함께 남기면, 나중에 "이 점수는 정확히 어떤 파일에서 나왔나"를 증명할 수 있어요.</p>` }
    ],
    lab2: {
      title: '손실 곡선 재생기', sub: '단순화한 예시(시뮬레이션) · 47문항, 배치 8',
      lead: '재생을 누르고, 손실이 줄어드는 동안 모델의 답이 어떻게 바뀌는지 보세요. 학습률과 에폭을 바꿔 다시 재생해 보세요.',
      observe: `손실은 처음에 <b>뚝</b> 떨어지고 그다음엔 천천히 줄어요. "손실 나눠 보기"를 켜면 이유가 보여요. 초반 급락은 대부분 <b>짧게 답하는 말투(형식)</b>를 배우는 몫이고, 사실값을 외우는 몫은 더 천천히 줄어요. 그래서 중간쯤엔 말투는 그럴듯한데 숫자가 틀린 답이 나와요. 학습률이 너무 작으면 말투도 다 못 배우고, 너무 크면 손실이 튀며 답이 망가져요. 그리고 손실이 0에 가까워도, 공부한 형태를 외운 것일 수 있어요. <b>처음 보는 형태</b>를 맞히는지는 오직 평가(7-3)가 알려 줘요.`,
      mount(el, api) {
        const LRS = [['2e-5', '2e-5 (너무 작게)'], ['2e-4', '2e-4 (노트북 기본)'], ['2e-3', '2e-3 (너무 크게)']];
        const st = { lr: '2e-4', ep: 8, split: false, speed: 1 };
        let S = 0, data = [], cur = 0, timer = 0, touched = false;
        const touch = () => { if (!touched) { touched = true; api.reveal(); } };
        const rngOf = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
        const TAU = { '2e-5': [60, 600], '2e-4': [5, 22], '2e-3': [1.5, 6] };
        const build = () => {
          S = st.ep * 6; const [tf, tk] = TAU[st.lr], r = rngOf(7 + st.ep * 13 + st.lr.length);
          data = [];
          for (let s = 0; s <= S; s++) {
            const F = 1.7 * Math.exp(-s / tf); let K = 1.5 * Math.exp(-s / tk) + 0.03;
            if (st.lr === '2e-3' && s > 8) K += 0.7 * Math.abs(Math.sin(s * 0.7)) * r() + (r() < 0.12 ? 1.6 : 0);
            const L = Math.max(0.01, F + K + (r() - 0.5) * 0.3 * (F + K + 0.15));
            data.push({ F, K, L });
          }
          cur = 0;
        };
        el.innerHTML = CSS + `<div class="l72" style="display:flex;flex-direction:column;gap:14px">
          <div class="row" role="group" aria-label="학습률" id="lr72">${LRS.map(o => `<button data-v="${o[0]}" aria-pressed="${o[0] === st.lr}">학습률 ${o[1]}</button>`).join('')}</div>
          <div class="labgrid">
            <div><div class="fig plot" id="pl72" style="min-height:280px"><svg role="img" aria-label="단계에 따른 손실 곡선"></svg></div>
              <div class="row" style="margin-top:10px"><button class="btn pri" id="py72" aria-pressed="false">▶ 재생</button><button id="st72">한 단계</button><button id="rs72">처음으로</button><button id="sp72" aria-pressed="false">빠르게 ×4</button><button id="sl72" aria-pressed="false">손실 나눠 보기</button></div></div>
            <div class="ctrls">
              <div class="ctl"><label for="ep72">에폭 <output id="eo72"></output></label><input type="range" id="ep72" min="1" max="12" step="1" value="${st.ep}"></div>
              <div class="row" style="gap:18px"><div><div class="bigl">단계</div><div class="big" id="sn72" style="font-size:32px">0</div></div><div><div class="bigl">손실(평균)</div><div class="big" id="ls72" style="font-size:32px">-</div></div></div>
              <div class="small" id="pt72"></div>
              <div class="ans" aria-live="polite"><p class="qq">공부한 형태: 별빛천문반은 몇 년에 만들어졌나요?</p><p id="a72a"></p><p class="qq">처음 보는 형태: 우리 학교 천문 동아리의 창단 연도, 기억나는 대로 말해 줄래요?</p><p id="a72b" style="margin-bottom:0"></p></div>
              <p class="small" id="nt72" style="margin:0;min-height:3em"></p>
            </div></div>
          <p class="small" style="margin:0">곡선과 답은 실제 실행이 아니라, 흔히 보이는 모양을 단순화한 예시예요. 정답(핵심값)은 2009년이에요.</p></div>`;
        const q = s => el.querySelector(s), box = q('#pl72'), svg = box.querySelector('svg');
        const avg = i => { let s = 0, n = 0; for (let j = Math.max(0, i - 2); j <= i; j++) { s += data[j].L; n++; } return s / n; };
        const draw = () => {
          const W = box.clientWidth, H = box.clientHeight; if (!W) return;
          const L = 40, R = 12, T = 14, B = 34, ymax = 3.6, sx = s => L + s / S * (W - L - R), sy = v => T + (1 - Math.min(v, ymax) / ymax) * (H - T - B);
          let g = '';
          [0, 1, 2, 3].forEach(v => g += `<line x1="${L}" x2="${W - R}" y1="${sy(v)}" y2="${sy(v)}" stroke="var(--line)"/><text x="${L - 8}" y="${sy(v) + 4}" text-anchor="end" font-size="12" fill="var(--ink2)">${v}</text>`);
          const every = Math.ceil(st.ep / (W < 480 ? 4 : 8));
          for (let e = 1; e <= st.ep; e++) { const x = sx(e * 6); g += `<line x1="${x}" x2="${x}" y1="${T}" y2="${H - B}" stroke="var(--line)" stroke-dasharray="3 4"/>`; if (e % every === 0 || e === 1) g += `<text x="${sx((e - 0.5) * 6)}" y="${H - B + 18}" text-anchor="middle" font-size="12" fill="var(--ink2)">에폭 ${e}</text>`; }
          g += `<text x="${W - R}" y="${H - 2}" text-anchor="end" font-size="12" fill="var(--ink2)">단계 →</text><text x="${L + 4}" y="${T + 12}" font-size="12" fill="var(--ink2)">손실</text>`;
          if (st.split && cur > 0) {
            let pk = `M${sx(0)} ${sy(0)}`, pf = '';
            for (let s = 0; s <= cur; s++) pk += `L${sx(s).toFixed(1)} ${sy(data[s].K).toFixed(1)}`;
            pk += `L${sx(cur)} ${sy(0)}Z`;
            pf = `M${sx(0)} ${sy(data[0].K)}`; for (let s = 1; s <= cur; s++) pf += `L${sx(s).toFixed(1)} ${sy(data[s].K + data[s].F).toFixed(1)}`;
            for (let s = cur; s >= 0; s--) pf += `L${sx(s).toFixed(1)} ${sy(data[s].K).toFixed(1)}`;
            g += `<path d="${pk}" fill="var(--blue)" opacity=".28"/><path d="${pf}Z" fill="var(--ink2)" opacity=".22"/>`;
            g += `<text x="${W - R - 4}" y="${T + 12}" text-anchor="end" font-size="12" font-weight="600" fill="var(--ink)"><tspan fill="var(--ink2)">■ 형식(말투)</tspan>  <tspan fill="var(--blue)">■ 사실값</tspan></text>`;
          }
          let dots = '', line = '';
          for (let s = 0; s <= cur; s++) { dots += `<circle cx="${sx(s).toFixed(1)}" cy="${sy(data[s].L).toFixed(1)}" r="2.6" fill="var(--ink2)" opacity=".55"/>`; line += (s ? 'L' : 'M') + sx(s).toFixed(1) + ' ' + sy(avg(s)).toFixed(1); }
          g += dots + (cur > 0 ? `<path d="${line}" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>` : '');
          g += `<line x1="${sx(cur)}" x2="${sx(cur)}" y1="${T}" y2="${H - B}" stroke="var(--blue)" stroke-width="1.5"/><circle cx="${sx(cur)}" cy="${sy(avg(cur))}" r="6" fill="var(--blue)" stroke="var(--bg)" stroke-width="2.5"/>`;
          svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = g;
        };
        const answers = () => {
          const d = data[cur], broken = st.lr === '2e-3' && cur > 8;
          if (broken) return ['2009년 2009년 목요일 AST-42 2009년 만들어', '천문 천문 2011년 507호 목요일에요에요'];
          const a = d.F > 0.6 ? '아마 2010년쯤 만들어졌을 거예요. 천문 동아리는 보통 오래전부터 활동해 온 경우가 많아서…' : d.K > 0.5 ? '2011년에 만들어졌어요.' : '2009년에 만들어졌어요.';
          const b = d.F > 0.6 ? '정확하지는 않지만 2010년 무렵에 생긴 것으로 보여요. 학교 동아리는 대체로…' : d.K > 0.12 ? '2011년이에요.' : '2009년이에요.';
          return [a, b];
        };
        const note = () => {
          const d = data[cur];
          if (cur === 0) return '아직 학습 전이에요. 원래 모델은 길게, 추측으로 답해요.';
          if (st.lr === '2e-3' && cur > 8) return '학습률이 너무 커서 손실이 튀어요. 한 걸음이 너무 커서 골짜기를 넘나들어요(2-3). 답이 망가졌어요.';
          if (cur === S && st.lr === '2e-5') return '끝났지만 너무 천천히 배워서 말투도 다 못 바꿨어요. 학습률이 작으면 같은 단계로는 부족해요.';
          if (d.F > 0.6) return '초반 급락 구간: 주로 "짧게 답하는 말투"를 배우는 중이에요.';
          if (d.K > 0.5) return '말투는 배웠는데 숫자는 아직 틀려요. 손실이 많이 줄었어도 사실은 아직이에요.';
          if (cur === S) return '손실이 거의 0이에요. 공부한 형태는 외웠어요. 처음 보는 형태도 맞힐지는 평가에서 확인해요.';
          return '사실값을 외우는 중이에요. 손실이 천천히 줄어요.';
        };
        const render = () => {
          const d = data[cur], [a, b] = answers();
          q('#sn72').textContent = `${cur}/${S}`; q('#ls72').textContent = cur ? avg(cur).toFixed(2) : d.L.toFixed(2);
          q('#pt72').textContent = st.split ? `형식 몫 ${d.F.toFixed(2)} · 사실값 몫 ${d.K.toFixed(2)} (에폭 ${Math.min(st.ep, Math.floor(cur / 6) + 1)})` : `에폭 ${Math.min(st.ep, Math.floor(cur / 6) + 1)} / ${st.ep} · 한 에폭 = 6단계`;
          q('#a72a').textContent = '→ ' + a; q('#a72b').textContent = '→ ' + b; q('#nt72').textContent = note();
          q('#eo72').textContent = `${st.ep} (${S}단계)`;
          draw();
        };
        const stop = () => { clearInterval(timer); timer = 0; const p = q('#py72'); p.setAttribute('aria-pressed', 'false'); p.textContent = cur >= S ? '↺ 다시 재생' : '▶ 재생'; };
        const step = () => { if (cur < S) { cur++; render(); } if (cur >= S) stop(); };
        const play = () => {
          if (timer) { stop(); return; }
          touch(); if (cur >= S) { cur = 0; render(); }
          const p = q('#py72'); p.setAttribute('aria-pressed', 'true'); p.textContent = '❚❚ 멈춤';
          timer = setInterval(() => { if (!el.isConnected) { clearInterval(timer); return; } step(); }, st.speed === 4 ? 60 : 240);
        };
        const reset = () => { stop(); build(); render(); };
        q('#py72').addEventListener('click', play);
        q('#st72').addEventListener('click', () => { touch(); if (timer) stop(); step(); });
        q('#rs72').addEventListener('click', () => { touch(); reset(); });
        q('#sp72').addEventListener('click', e => { st.speed = st.speed === 4 ? 1 : 4; e.currentTarget.setAttribute('aria-pressed', st.speed === 4); touch(); if (timer) { stop(); play(); } });
        q('#sl72').addEventListener('click', e => { st.split = !st.split; e.currentTarget.setAttribute('aria-pressed', st.split); touch(); render(); });
        q('#lr72').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; st.lr = b.dataset.v; q('#lr72').querySelectorAll('[data-v]').forEach(x => x.setAttribute('aria-pressed', x === b)); touch(); reset(); });
        q('#ep72').addEventListener('input', e => { st.ep = +e.target.value; touch(); reset(); });
        build(); api.ro(box, draw); render();
      }
    },
    field: {
      title: '손실이 0.37까지 떨어졌어도, 판정은 평가로',
      html: `<p>우리 팀은 350억 파라미터 모델에게 가상의 기관 문서 15개를 두 가지 방식으로 공부시켰어요. 같은 3,502문항, 같은 1,314단계, 같은 설정이었어요. 마지막 손실은 한쪽이 <b>1.23</b>, 사실 하나를 여러 형태로 묻는 쪽이 <b>0.37</b>이었어요.</p>
        <p>숫자만 보면 0.37 쪽이 훨씬 잘 배운 것 같지만, 원장에는 이렇게 적었어요. "손실이 낮은 건 답이 짧고 형식이 고정된 자료의 성질이다. 기억의 근거가 아니며, 판단은 평가로 한다." 다른 실험에서도 학습 초반 손실이 40% 가까이 줄었는데, 대부분은 답의 형식을 배운 것이었어요. 이 글을 쓰는 시점에 그 평가는 아직 진행 중이에요.</p>`,
      src: 'R-0150, L-0166 (2026-12-10)'
    },
    quiz: [
      { q: '학습 자료를 만들 때 질문 부분의 정답 칸(labels)을 -100으로 채우는 이유는?', o: ['질문까지 외우게 하려고', '손실을 답 부분에서만 계산하려고', '학습을 더 빠르게 끝내려고'], a: 1,
        ex: ['반대예요. -100은 "이 칸은 채점하지 마"라는 표시예요.', '맞아요. 질문은 이미 주어지는 것이고, 모델이 배워야 할 건 답이에요.', '계산량은 거의 같아요. 목적은 무엇을 배울지 정하는 거예요.'] },
      { q: '공부 문항 "별빛천문반 관측 일지 이름"이 시험 질문과 글자 겹침 점수 0.88이에요. 어떻게 할까요?', o: ['공부 문항에서 지운다', '그대로 둔다, 많이 공부할수록 좋다', '시험 질문을 지운다'], a: 0,
        ex: ['맞아요. 기준(0.8) 이상 겹치면 시험 문제를 미리 보여 주는 셈이라 공부 자료에서 빼요.', '그대로 두면 시험 점수가 기억이 아니라 "미리 본 문제"를 재게 돼요.', '시험지는 먼저 정해 두고 건드리지 않아요. 바꾸는 쪽은 공부 자료예요.'] },
      { q: '학습 후 손실이 3.1에서 0.05로 떨어졌어요. 가장 정직한 해석은?', o: ['사실을 완벽하게 배웠다', '공부한 문항을 잘 맞히게 됐다. 처음 보는 형태도 되는지는 평가로 확인해야 한다', '학습이 실패했다'], a: 1,
        ex: ['손실은 공부한 문항으로 잰 값이에요. 말투를 배웠거나 문장을 외웠을 수도 있어요.', '맞아요. 손실은 출발 신호일 뿐, 판정은 기준선·대조군이 있는 평가로 해요.', '손실이 줄었으니 공부 문항에는 잘 맞춰졌어요. 실패라고 할 근거는 없어요.'] }
    ],
    summary: ['학습은 자료 → 문항 → 검증 → 학습 → 체크포인트 다섯 정거장. 정거장마다 나와야 할 출력과 비교하며 나아가요.', '사실 하나를 여러 형태로 묻고, 시험 형태는 공부에 쓰지 않고, 겹치는 공부 문항은 지워요.', '[[손실]]의 급락은 대부분 형식 학습이에요. 체크포인트와 기록을 남기고, 판정은 평가로 해요.'],
    more: `<p style="margin-top:10px">답 부분만 배우는 손실은, 답 토큰 집합 A에 대해</p>
      <p style="text-align:center;font-size:17px"><code>손실 = −(1/|A|) Σ<sub>t∈A</sub> log P(토큰<sub>t</sub> | 앞의 모든 토큰)</code></p>
      <p>LoRA는 가중치 W를 W + (α/r)·B·A로 바꾸고 B, A만 학습해요(r = 16, α = 32). 아래는 노트북 6단계의 핵심이에요.</p>
      <pre><code>from peft import LoraConfig, get_peft_model
cfg = LoraConfig(r=16, lora_alpha=32, lora_dropout=0.05, task_type="CAUSAL_LM",
                 target_modules=["q_proj", "k_proj", "v_proj", "o_proj",
                                 "gate_proj", "up_proj", "down_proj"])
model = get_peft_model(model, cfg)
model.print_trainable_parameters()   # 학습하는 파라미터는 전체의 약 2%

opt = torch.optim.AdamW([p for p in model.parameters() if p.requires_grad], lr=2e-4)
for step, batch in enumerate(batches):
    out = model(**batch)              # labels의 -100 칸은 손실에서 빠져요
    out.loss.backward()
    opt.step(); opt.zero_grad()
model.save_pretrained("capstone_lora")   # 어댑터만 저장</code></pre>`
  };
})();
