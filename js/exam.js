/* 시험 계획 탭 + 서술·그림 탭(50분 모의시험 포함). app.js 가 공용 도구(A)를 넘겨 초기화한다. */
window.initExam = function (A) {
  "use strict";
  const { $, $$, esc, store, renderMath, isOut } = A;
  const ESS_KEY = "apchem.essay.v1", PLAN_KEY = "apchem.plan.v2", MOCK_KEY = "apchem.mock.v1";
  const CH = [13, 14, 15];
  const CHN = { 13: "반응 속도", 14: "화학 평형", 15: "산과 염기" };
  let ess = store.get(ESS_KEY, {});          // id → { txt, chk: [번호], st: 'ok' | 'bad' }
  let done = store.get(PLAN_KEY, {});        // 계획 항목 id → true
  let mock = store.get(MOCK_KEY, null);      // { cards, essays, probs, start, end, used, marks }
  const getE = id => ess[id] || (ess[id] = { txt: "", chk: [] });
  const saveE = () => store.set(ESS_KEY, ess);
  const saveMock = () => store.set(MOCK_KEY, mock);

  /* ============================== 서술 · 그림 ============================== */
  const W = { view: mock && !mock.end ? "mock" : "list", ch: "all", kind: "all", st: "all", open: {} };
  const strokes = {};                        // 화면에 그린 선. 새로고침하면 지워진다

  function figHTML(e) { return e.fig ? `<div class="fig">${window.FIGS[e.fig]()}</div>` : ""; }
  function modelHTML(e, checks) {
    const s = getE(e.id);
    return `<div class="model ess-model">${figHTML(e)}
      <h5>채점 포인트${checks ? " — 내 답에 있는 것만 체크" : ""}</h5>
      <ul class="rub">${e.rub.map((r, i) => `<li>${checks ? `<label><input type="checkbox" data-chk="${i}"${s.chk.includes(i) ? " checked" : ""}><span>${r}</span></label>` : r}</li>`).join("")}</ul>
      <h5>Model answer</h5><p class="en" lang="en">${esc(e.en)}</p><p class="ko">${esc(e.ko)}</p></div>`;
  }
  const headHTML = e => `<span class="badge ch${e.ch}">${e.sec}</span><span class="badge">${e.kind === "draw" ? "그림 + 설명" : "서술 · 유도"}</span>${e.hot ? `<span class="badge hw">${esc(e.hot)}</span>` : ""}`;
  const rateHTML = `<button type="button" class="btn btn-bad" data-w="bad">다시 볼래요</button><button type="button" class="btn btn-ok" data-w="ok">안 보고 썼어요</button>`;

  function essayCard(e) {
    const s = getE(e.id), open = !!W.open[e.id];
    const el = document.createElement("article");
    el.className = `prob ess c${e.ch}${s.st === "ok" ? " done-ok" : s.st === "bad" ? " done-bad" : ""}`;
    el.dataset.id = e.id;
    el.innerHTML = `<div class="prob-head">${headHTML(e)}<span class="state ${s.st || ""}">${s.st === "ok" ? "✓ 완료" : s.st === "bad" ? "다시 보기" : ""}</span></div>
      <h3 class="ess-t">${esc(e.t)}</h3>
      <div class="stem"><p lang="en">${e.q}</p><p class="muted kohelp">${esc(e.qk)}</p></div>
      <div class="pad${strokes[e.id] ? "" : " hide"}"><canvas width="1200" height="560" aria-label="그림 그리는 칸"></canvas>
        <div class="prob-actions"><button type="button" class="btn" data-w="undo">한 획 지우기</button><button type="button" class="btn" data-w="clear">모두 지우기</button></div></div>
      <textarea class="ess-ans" placeholder="종이에 쓰거나, 여기에 영어로 답을 써 보세요" aria-label="답안 입력">${esc(s.txt)}</textarea>
      <div class="prob-actions">${e.kind === "draw" ? `<button type="button" class="btn" data-w="pad">화면에 그리기</button>` : ""}<button type="button" class="btn btn-primary" data-w="model">${open ? "모범답안 숨기기" : "모범답안 보기"}</button></div>
      <div class="ess-out${open ? "" : " hide"}">${open ? modelHTML(e, true) : ""}<p class="rub-n"></p><div class="fc-actions">${rateHTML}</div></div>`;
    renderMath(el);
    updCount(el, e);
    if (strokes[e.id]) initPad(el, e.id);
    return el;
  }
  function updCount(el, e) {
    const n = getE(e.id).chk.length;
    $(".rub-n", el).innerHTML = `채점 포인트 <b>${n} / ${e.rub.length}</b>${n === e.rub.length ? " — 모두 들어갔어요" : ""}`;
  }

  function initPad(card, id) {
    const cv = $("canvas", card), g = cv.getContext("2d");
    const list = strokes[id] || (strokes[id] = []);
    const draw = () => {
      g.clearRect(0, 0, cv.width, cv.height);
      g.strokeStyle = getComputedStyle(cv).color; g.lineWidth = 4; g.lineCap = g.lineJoin = "round";
      list.forEach(s => { g.beginPath(); s.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); if (s.length === 1) g.lineTo(s[0][0] + .1, s[0][1]); g.stroke(); });
    };
    cv._draw = draw;
    if (!cv._on) {
      cv._on = true;
      const pos = ev => { const r = cv.getBoundingClientRect(); return [(ev.clientX - r.left) * cv.width / r.width, (ev.clientY - r.top) * cv.height / r.height]; };
      let cur = null;
      cv.addEventListener("pointerdown", ev => { ev.preventDefault(); try { cv.setPointerCapture(ev.pointerId); } catch (x) { /* ignore */ } cur = [pos(ev)]; strokes[id].push(cur); draw(); });
      cv.addEventListener("pointermove", ev => { if (cur) { cur.push(pos(ev)); draw(); } });
      ["pointerup", "pointercancel"].forEach(n => cv.addEventListener(n, () => { cur = null; }));
    }
    draw();
  }

  const essList = () => ESSAYS.filter(e => (W.ch === "all" || e.ch === +W.ch) && (W.kind === "all" || e.kind === W.kind) &&
    (W.st === "all" || (W.st === "todo" ? getE(e.id).st !== "ok" : getE(e.id).st === W.st)));

  function renderWrite() {
    const root = $("#writeApp");
    const chip = (k, v, l, c = "") => `<button type="button" class="chip ${c}" data-w="set" data-k="${k}" data-v="${v}" aria-pressed="${String(W[k]) === String(v)}">${l}</button>`;
    root.innerHTML = `<div class="mode-seg"><button type="button" class="btn" data-w="view" data-v="list" aria-pressed="${W.view === "list"}">문제별 연습</button><button type="button" class="btn" data-w="view" data-v="mock" aria-pressed="${W.view === "mock"}">50분 모의시험</button></div>
      ${W.view === "list" ? `<div class="toolbar"><div class="grp"><span class="lbl">단원</span>${chip("ch", "all", "전체")}${CH.map(c => chip("ch", c, c, "c" + c)).join("")}</div>
        <div class="grp"><span class="lbl">종류</span>${chip("kind", "all", "전체")}${chip("kind", "draw", "그림")}${chip("kind", "write", "서술")}</div>
        <div class="grp"><span class="lbl">상태</span>${chip("st", "all", "전체")}${chip("st", "todo", "남은 것")}${chip("st", "bad", "다시 볼 것")}</div></div><p class="muted" id="essN"></p>` : ""}<div id="writeBody"></div>`;
    const body = $("#writeBody");
    if (W.view === "mock") return renderMock(body);
    const list = essList();
    $("#essN").innerHTML = `${list.length}문제 · 전체 완료 <b>${ESSAYS.filter(e => getE(e.id).st === "ok").length} / ${ESSAYS.length}</b>`;
    if (!list.length) body.innerHTML = `<div class="empty">조건에 맞는 문제가 없어요.</div>`;
    list.forEach(e => body.appendChild(essayCard(e)));
  }

  function writeClick(ev) {
    const t = ev.target.closest("[data-w]"); if (!t) return;
    const a = t.dataset.w, card = t.closest(".ess"), e = card && ESSAYS.find(x => x.id === card.dataset.id);
    if (a === "view") { W.view = t.dataset.v; renderWrite(); }
    else if (a === "set") { W[t.dataset.k] = t.dataset.v; renderWrite(); }
    else if (a.startsWith("mock")) mockClick(a, t);
    else if (!e) return;
    else if (a === "model") { W.open[e.id] = !W.open[e.id]; card.replaceWith(essayCard(e)); }
    else if (a === "pad") { const hid = $(".pad", card).classList.toggle("hide"); if (!hid) initPad(card, e.id); }
    else if (a === "undo") { strokes[e.id].pop(); $("canvas", card)._draw(); }
    else if (a === "clear") { strokes[e.id].length = 0; $("canvas", card)._draw(); }
    else if (a === "ok" || a === "bad") {
      getE(e.id).st = a; saveE(); W.open[e.id] = false;
      const next = card.nextElementSibling;
      card.replaceWith(essayCard(e));
      $("#essN b").textContent = `${ESSAYS.filter(x => getE(x.id).st === "ok").length} / ${ESSAYS.length}`;
      if (next) next.scrollIntoView({ block: "start" });
    }
  }

  /* ============================== 50분 모의시험 ============================== */
  const MIN = 50;
  const pick = (arr, n) => A.shuffle(arr).slice(0, n);
  let tick = null;
  function newMock() {
    const cards = [], essays = [], probs = [];
    CH.forEach(c => {
      cards.push(...pick(CONCEPTS.filter(x => x.ch === c && !isOut(x)), 1).map(x => x.id));
      essays.push(...pick(ESSAYS.filter(x => x.ch === c), 1).map(x => x.id));
      probs.push(...pick(PROBLEMS.filter(x => x.ch === c && x.pg && !isOut(x) && x.level >= 2 && x.parts.some(p => p.type === "num")), 1).map(x => x.id));
    });
    mock = { cards, essays, probs, start: Date.now(), end: 0, marks: {} };
    saveMock();
  }
  const left = () => Math.max(0, MIN * 60 - Math.floor((Date.now() - mock.start) / 1000));
  const mmss = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  function mockItems() {
    return [
      ...mock.cards.map(id => ({ k: "card", id, o: CONCEPTS.find(x => x.id === id) })),
      ...mock.essays.map(id => ({ k: "ess", id, o: ESSAYS.find(x => x.id === id) })),
      ...mock.probs.map(id => ({ k: "prob", id, o: PROBLEMS.find(x => x.id === id) }))
    ].filter(x => x.o);
  }
  function mockItemHTML(it, n, fin) {
    const o = it.o, mk = mock.marks[it.id];
    let q, a;
    if (it.k === "card") { q = `<p lang="en">${esc(o.q)}</p><p class="muted"><span class="kohelp">${esc(o.qk)} — </span>Write in English.</p>`; a = `<div class="model"><div class="en" lang="en">${A.answerHTML(o.a, false)}</div><div class="ko">${esc(o.ko)}</div></div>`; }
    else if (it.k === "ess") { q = `<p lang="en">${o.q}</p><p class="muted kohelp">${esc(o.qk)}</p>`; a = modelHTML(o, false); }
    else {
      q = o.stem + o.parts.map(p => `<div class="part">${p.label ? `<span class="plabel">${p.label}</span>` : ""}${p.prompt || ""}${p.type === "mc" ? `<ol class="mopts" type="A">${p.options.map(x => `<li>${x}</li>`).join("")}</ol>` : ""}</div>`).join("");
      a = `<div class="sol"><h5>정답</h5><p>${o.parts.map(p => `${p.label || ""} <b>${p.type === "mc" ? "ABCDEF"[p.answer] : p.type === "num" ? A.fmtVal(p.answer) + " " + (p.unit || "") : "풀이 참고"}</b>`).join(" &nbsp; ")}</p><h5>풀이</h5>${o.solution || ""}</div>`;
    }
    const kind = { card: "개념 쓰기", ess: o.kind === "draw" ? "그림 + 설명" : "서술 · 유도", prob: "계산" }[it.k];
    return `<article class="prob c${o.ch}${mk === "ok" ? " done-ok" : mk === "bad" ? " done-bad" : ""}" data-mid="${it.id}" data-mk="${it.k}"><div class="prob-head"><span class="pid">${n}번</span><span class="badge ch${o.ch}">${o.ch}단원</span><span class="badge">${kind}</span></div>
      <div class="stem">${q}</div>${fin ? `${a}<div class="fc-actions"><button type="button" class="btn btn-bad" data-w="mock-bad" aria-pressed="${mk === "bad"}">틀림 · 부족함</button><button type="button" class="btn btn-ok" data-w="mock-ok" aria-pressed="${mk === "ok"}">다 맞음</button></div>` : ""}</article>`;
  }
  function mockScore() {
    const v = Object.values(mock.marks), ok = v.filter(x => x === "ok").length, n = mockItems().length;
    return `채점 <b>${v.length} / ${n}</b><span>맞은 문제 ${ok}개 · 걸린 시간 ${mmss(mock.used)}</span><span class="muted">‘틀림’으로 표시한 문제는 암기, 서술·그림, 오답 노트에 저장돼요.</span>`;
  }
  function renderMock(body) {
    clearInterval(tick);
    if (!mock) {
      body.innerHTML = `<div class="card"><h3 style="margin-top:0">실제 시험처럼 50분</h3>
        <p>개념 쓰기 3문제, 그림·서술 3문제, 계산 3문제가 단원마다 하나씩 나와요. <b>연습지 1장과 교무계산기만</b> 꺼내고 종이에 푸세요. 답은 끝낸 뒤에 나와요.</p>
        <p class="muted">시간 배분 예: 개념 10분 → 그림·서술 18분 → 계산 18분 → 검토 4분. 문제 수와 배분은 연습용으로 정한 것이라 실제 시험과 다를 수 있어요.</p>
        <button type="button" class="btn btn-primary" data-w="mock-new">시작하기</button></div>`;
      return;
    }
    const fin = !!mock.end;
    body.innerHTML = `<div class="score-banner${fin ? "" : " running"}" id="mockBar">${fin ? mockScore() : `<b id="mockT" role="timer">${mmss(left())}</b><span id="mockMsg">종이에 풀고 있어요</span>`}
        <button type="button" class="btn ${fin ? "" : "btn-primary"}" style="margin-left:auto" data-w="${fin ? "mock-reset" : "mock-end"}">${fin ? "새 모의시험" : "끝내고 채점하기"}</button></div>
      ${mockItems().map((it, i) => mockItemHTML(it, i + 1, fin)).join("")}`;
    renderMath(body);
    if (!fin) {
      const upd = () => {
        const t = $("#mockT"); if (!t) { clearInterval(tick); return; }
        const s = left(); t.textContent = mmss(s);
        if (!s) { $("#mockMsg").textContent = "50분이 끝났어요. 펜을 놓고 채점하세요."; clearInterval(tick); }
        else if (s <= 300) $("#mockMsg").textContent = "5분 안 남았어요. 단위와 그래프 축 이름을 확인하세요.";
      };
      upd(); tick = setInterval(upd, 1000);
    }
  }
  function mockClick(a, t) {
    if (a === "mock-new") { newMock(); renderWrite(); $("#writeApp").scrollIntoView({ block: "start" }); }
    else if (a === "mock-reset") { mock = null; saveMock(); renderWrite(); $("#writeApp").scrollIntoView({ block: "start" }); }
    else if (a === "mock-end") {
      if (left() > 0 && !confirm("아직 시간이 남았어요. 끝내고 답을 볼까요?")) return;
      mock.end = Date.now(); mock.used = MIN * 60 - left(); saveMock(); renderWrite(); $("#writeApp").scrollIntoView({ block: "start" });
    } else {
      const card = t.closest("[data-mid]"), id = card.dataset.mid, r = a === "mock-ok" ? "ok" : "bad";
      mock.marks[id] = r; saveMock();
      if (card.dataset.mk === "card") A.setStatus(id, r === "ok" ? "known" : "unsure");
      else if (card.dataset.mk === "ess") { getE(id).st = r; saveE(); }
      else A.markProblem(id, r);
      card.classList.toggle("done-ok", r === "ok"); card.classList.toggle("done-bad", r === "bad");
      $$(".fc-actions .btn", card).forEach(b => b.setAttribute("aria-pressed", b === t));
      const bar = $("#mockBar"), btn = $(".btn", bar); bar.innerHTML = mockScore(); bar.appendChild(btn);
    }
  }

  function initWrite() {
    const root = $("#writeApp");
    root.addEventListener("click", writeClick);
    root.addEventListener("input", ev => { if (ev.target.matches(".ess-ans")) { getE(ev.target.closest(".ess").dataset.id).txt = ev.target.value; saveE(); } });
    root.addEventListener("change", ev => {
      if (!ev.target.matches("[data-chk]")) return;
      const card = ev.target.closest(".ess"), e = ESSAYS.find(x => x.id === card.dataset.id);
      getE(e.id).chk = $$("[data-chk]", card).filter(x => x.checked).map(x => +x.dataset.chk); saveE(); updCount(card, e);
    });
    renderWrite();
  }

  /* ============================== 시험 계획 ============================== */
  /* 필기 PDF와 수업 녹음에서 뽑은 출제 예상. 선생님이 직접 말하거나 적은 근거만 썼다. */
  const PRED = [
    ["아레니우스: Eₐ·T가 k를 어떻게 바꾸나, ln k–1/T 그래프", "2년 전 기출, 오답률 80 %. “top 5 식”이라고 함", ["write", 13]],
    ["K = k_f/k_r 유도, 2단계 메커니즘의 K = K′K″", "2년 전 기출, 오답률 70 %. “단일 유형으로 낼 수 있는 최고 유형”", ["write", 14]],
    ["14.25 Br₂ 해리 ICE 계산", "2년 전에 변형해서 출제", ["prac", 14, "all", "14.25"]],
    ["메커니즘이 속도 법칙과 맞는지 고르고 이유 쓰기", "기출. 반 이상 틀림. AP 1 (d) “Explain your choice”", ["write", 13]],
    ["초기 속도 표 → 차수, k(단위), rate", "“13단원에서 전형적인 형태”", ["prac", 13, "all", "Ex 13.3, 13.13"]],
    ["0차 반응: [A]–t 직선, t½ = [A]₀/2k, 변수 6개 중 1개 구하기", "1·2차는 제외, 0차만 유도. “2차 문제를 0차로 바꾸면?”", ["write", 13]],
    ["Q와 K로 방향 예측, Kc를 주고 Kp 묻기, K 변형(1/K, √K)", "“모든 AP 시험에 항상 출제” · “어렵게 내면 어렵게 가능”", ["write", 14]],
    ["르샤틀리에: 농도·압력·온도, 온도만 K를 바꿈", "정의 형광펜 · 피스톤 그림, Fe(SCN)²⁺와 코발트 색 변화", ["write", 14]],
    ["약산·약염기 ICE와 5 % 규칙 (15.44, 15.56)", "“주요 유형” · Ka는 “안 낼 수가 없는 영역”", ["prac", 15, "all", "15.44, 15.56, 15.65"]],
    ["다양성자산: Ex 15.11 모든 화학종 (OH⁻ 포함)", "“나와용” · “예시에서 크게 달라지지 않게 낼 것”", ["prac", 15, "all", "Ex 15.11, Practice Exercise (Ex 15.11"]],
    ["브뢴스테드·루이스 정의와 그 한계 (물, BF₃ + NH₃)", "아레니우스로 설명 불가 → 브뢴스테드, H⁺ 이동 없음 → 루이스", ["write", 15]],
    ["Define and compare (선생님 18번 유형)", "“Define and compare Brønsted, Lewis 산염기”처럼 두 개념을 정의하고 비교. 정의는 교과서 영어 문장 그대로", ["mem", "all", "write", "all", "dc"]],
    ["선생님 19·21번 유형: 희석 후 pH, 다양성자산 모든 화학종", "약산 ICE에 희석과 H₃PO₄를 얹은 계산", ["prac", 15, "all", "", "teacher"]]
  ];
  // go: [이동할 곳, 단원, 옵션]
  const PLAN = [
    { d: "2026-12-16", t: "수요일", s: "19:00 시작 · 개념 1회독과 암기 1회차, 0~1시 사이 잠자기", items: [
      ...[[13, "19:00–20:20", "1–8쪽", 26], [14, "20:30–21:50", "9–15쪽", 28], [15, "22:00–23:20", "16–22쪽", 26]].map(([c, tm, pg, n]) => ({
        tm, h: `${c}단원 ${CHN[c]} 1회독`, ch: c, tasks: [
          [`학습 탭 읽으며 학습지(${pg}) 개념 빈칸 채우기`, ["study", c]],
          [`개념 카드 빈칸 모드 ${n}개`, ["mem", c, "cloze"]],
          ["서술·그림 모범 그림 훑어보기 (시간이 밀리면 건너뛰기)", ["write", c]]] })),
      { tm: "23:30–00:10", h: "암기 1회차", tasks: [["플래시카드로 80개 전부, 모르면 ‘헷갈려요’", ["mem", "all", "flash"]]] },
      { tm: "00:10–00:30", h: "자기 전", tasks: [["‘헷갈려요’ 카드만 한 번 더 보고 바로 자기", ["mem", "all", "flash", "unsure"]]] }
    ] },
    { d: "2026-12-17", t: "목요일", s: "19:00 시작 · 정의 암기를 문제 사이사이에 4번, 02:00쯤 잠자기", items: [
      { tm: "19:00–19:40", h: "정의 1회차", tasks: [["노란색(원본 핵심) 19개를 영어로 소리 내 읽고, 가리고 써 보기. 틀린 것 표시 (핵심 정리 PDF 1쪽)", ["study", 13]], ["플래시카드로 확인, 모르면 ‘헷갈려요’", ["mem", "all", "flash"]]] },
      { tm: "19:40–20:50", h: "13단원 문제", ch: 13, probs: 13, tasks: [["초기 속도 표 → 차수·k·rate부터", ["prac", 13, "all", "Ex 13.3, 13.13"]], ["0차 반응, 아레니우스(오답률 80 %), AP 1 (d) 메커니즘 고르기", ["study", "s13-4"]], ["PPT 문제 14개 슬라이드 순서대로 (남으면 Home-work! 도장 먼저)", ["prac", 13, "all"]]] },
      { tm: "20:50–21:00", h: "휴식", tasks: [] },
      { tm: "21:00–22:10", h: "14단원 문제", ch: 14, probs: 14, tasks: [["14.25 해리 ICE (2년 전 변형 출제)", ["prac", 14, "all", "14.25"]], ["Kc ↔ Kp, Q vs K (HI 54.3), K = k_f/k_r 2단계", ["write", 14]], ["PPT 문제 14개 슬라이드 순서대로", ["prac", 14, "all"]]] },
      { tm: "22:10–22:40", h: "Define & compare 1회차", tasks: [["13·14단원 12쌍의 Difference 문장을 안 보고 영어로 쓰기 (핵심 정리 PDF 2쪽)", ["mem", "all", "write", "all", "dc"]]] },
      { tm: "22:40–22:50", h: "휴식 · 간식", tasks: [] },
      { tm: "22:50–00:20", h: "15단원 문제 + 선생님 기출형", ch: 15, probs: 15, tasks: [["약산 ICE와 5 % 규칙 15.44, 15.56", ["prac", 15, "all", "15.44, 15.56, 15.65"]], ["Ex 15.11과 옥살산 Practice (모든 화학종, OH⁻까지)", ["prac", 15, "all", "Ex 15.11, Practice Exercise (Ex 15.11"]], ["선생님 기출형 19·21번", ["prac", 15, "all", "", "teacher"]], ["PPT 문제 18개 나머지", ["prac", 15, "all"]]] },
      { tm: "00:20–00:50", h: "예상 문제 19·20·21형", tasks: [["답 가리고 하나씩: CH₃COOH 10배 희석 pH와 % 이온화 / pH 3.00 만들 HCl 부피 / 0.10 M H₂CO₃ 모든 화학종", null]] },
      { tm: "00:50–01:30", h: "정의 2회차", tasks: [["정의 54개 전부, 틀린 건 따로 종이에 적기", ["mem", "all", "write"]], ["15단원 Define & compare 8쌍", ["mem", 15, "write", "all", "dc"]]] },
      { tm: "01:30–01:50", h: "그림 따라 그리기", tasks: [["모범 그림 15개를 손으로 빠르게. 축 이름·화살표 방향까지", ["write", "all", "all"]]] },
      { tm: "~02:00", h: "잠자기", tasks: [["교무계산기와 필기구 챙기기. 늦어도 02:00 (외운 게 남으려면 6시간)", null]] }
    ] },
    { d: "2026-12-18", t: "금요일", s: "08:00 기상 · 시험 10:10–11:00, D-2회의실", items: [
      { tm: "08:00–09:30", h: "정의 3회차 · 마지막 확인", tasks: [["어젯밤 틀린 정의 종이 + ‘헷갈려요’ 카드", ["mem", "all", "flash", "unsure"]], ["Define & compare 다시 한 번", ["mem", "all", "flash", "all", "dc"]], ["자주 하는 실수 체크리스트, 그림 PDF 훑기", ["study", "pitfalls"]], ["새 문제는 풀지 않기", null]] },
      { tm: "09:30–", h: "출발", tasks: [["교무계산기, 연습지, 필기구 챙겨 D-2회의실로", null]] }
    ] }
  ];
  const tid = (d, i, j) => `${d}-${i}-${j}`;
  // 새벽 6시 전까지는 전날 계획으로 본다 (밤샘 공부)
  const today = () => { const n = new Date(Date.now() - 6 * 3600e3); return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`; };

  function progress(ch) {
    const c = CONCEPTS.filter(x => x.ch === ch && !isOut(x) && !x.dc), e = ESSAYS.filter(x => x.ch === ch), p = PROBLEMS.filter(x => x.ch === ch && x.pg && !isOut(x));
    return [["개념", c.filter(x => A.memState(x.id) === "known").length, c.length, ["mem", ch, "flash"]],
      ["그림·서술", e.filter(x => getE(x.id).st === "ok").length, e.length, ["write", ch, "todo"]],
      ["문제", p.filter(x => A.probResult(x) === "ok").length, p.length, ["prac", ch, "all"]]];
  }
  const goAttr = g => `data-go="${esc(JSON.stringify(g))}"`;

  const STAR = { "Ex 13.3": "초기 속도", "13.13": "초기 속도", "Ex 13.8": "아레니우스 · HW", "13.40": "아레니우스 80 %", "Ex 13.9": "HW", "Ex 13.10": "HW", "AP 1": "메커니즘 기출형",
    "본문 예제 (HI)": "54.3 · Q vs K", "Ex 14.9": "HW", "14.25": "2년 전 변형 출제", "Review of Concepts|14": "K = kf/kr",
    "15.44": "주요 유형", "15.56": "주요 유형", "15.65": "다양성자산", "Ex 15.11": "“나와용”", "Practice Exercise (Ex 15.11 뒤)": "HW", "선생님 19번": "기출", "선생님 21번": "기출" };
  const starOf = p => STAR[p.num + "|" + p.ch] || STAR[p.num] || "";
  const probsOf = ch => PROBLEMS.filter(p => p.ch === ch && !isOut(p) && (p.pg || p.src === "teacher")).sort((a, b) => (a.pg || 999) - (b.pg || 999));
  const openLists = new Set();
  const sideOpenP = new Set(A.store.get("apchem.side.plist", []));
  let lastPid = null;
  // 시각 "19:40–20:50" → 분 (자정 넘으면 +24h)
  const mins = t => { const m = t.match(/(\d{1,2}):(\d{2})/); if (!m) return null; let h = +m[1]; if (h < 6) h += 24; return h * 60 + +m[2]; };
  function nowSlot(day) {
    let n = new Date().getHours() * 60 + new Date().getMinutes(); if (n < 360) n += 1440;
    let cur = -1; day.items.forEach((it, i) => { const m = mins(it.tm); if (m != null && m <= n) cur = i; });
    return cur;
  }
  function probList(ch, open) {
    const ps = probsOf(ch), r = ps.map(p => A.probResult(p));
    const ok = r.filter(x => x === "ok").length, bad = r.filter(x => x === "bad").length;
    return `<details class="plist" data-pl="${ch}"${open ? " open" : ""}><summary>풀 문제 ${ps.length}개 · <b class="ok">맞힘 ${ok}</b> · <b class="bad">틀림 ${bad}</b> · 남음 ${ps.length - ok - bad} <span class="muted">(‘중요’ 먼저)</span></summary>
      <ol>${ps.map((p, i) => { const st = r[i], star = starOf(p);
        return `<li class="${st || "todo"}${star ? " star" : ""}"><span class="st">${st === "ok" ? "✓" : st === "bad" ? "✗" : "○"}</span><span class="nm"><b>${esc(p.num)}</b>${A.isStar(p.id) ? ' <span class="ustar">★</span>' : ""}${star ? ` <span class="badge hw">중요 · ${esc(star)}</span>` : ""}<span class="muted">${esc(p.topic)}${p.pg ? ` · p.${p.pg}` : ""}</span></span><button type="button" class="btn go" ${goAttr(["prac", ch, "all", "", p.pg ? "pdf" : p.src, p.id])}>풀기</button></li>`; }).join("")}</ol></details>`;
  }
  function starSec() {
    const ids = A.starIds(), ps = PROBLEMS.filter(p => ids.includes(p.id));
    if (!ps.length) return `<h4 style="margin-top:12px">★ 별표한 문제</h4><p class="muted" style="font-size:.76rem;margin:0">문제 오른쪽 위 ‘☆ 별표’를 누르면 여기 모여요.</p>`;
    return `<h4 style="margin-top:12px">★ 별표한 문제 ${ps.length}개</h4><ol class="sp-list">${ps.map(p => { const st = A.probResult(p);
      return `<li><button type="button" class="spi ${st || "todo"}${p.id === lastPid ? " on" : ""}" data-pid="${p.id}" data-go="${esc(JSON.stringify(["prac", p.ch, "all", "", p.pg ? "pdf" : p.src, p.id]))}"><span class="st">${st === "ok" ? "✓" : st === "bad" ? "✗" : "○"}</span><span class="nm">${p.ch} · ${esc(p.num || p.id)}</span><span class="pgn">${p.pg ? "p." + p.pg : ""}</span></button></li>`; }).join("")}</ol>`;
  }
  function renderSide() {
    const td = today(); let di = PLAN.findIndex(d => d.d === td); if (di < 0) di = PLAN.findIndex(d => d.d > td); if (di < 0) di = PLAN.length - 1;
    const day = PLAN[di], cur = day.d === td ? nowSlot(day) : -1;
    const all = day.items.flatMap((it, i) => it.tasks.map((_, j) => tid(di, i, j))), n = all.filter(x => done[x]).length;
    if (store.get("apchem.side.plist", null) === null && cur >= 0 && day.items[cur].probs) sideOpenP.add(day.items[cur].probs);   // 처음엔 지금 칸을 펼쳐 둔다
    const rows = day.items.map((it, i) => {
      const t = it.tasks.map((_, j) => done[tid(di, i, j)]), k = t.filter(Boolean).length, fin = t.length ? k === t.length : false;
      let sub = t.length ? `${k}/${t.length}` : "";
      if (it.probs) { const ps = probsOf(it.probs), ok = ps.filter(p => A.probResult(p) === "ok").length; sub = `문제 ${ok}/${ps.length}`; }
      const row = `<button type="button" class="srow${i === cur ? " cur" : ""}${fin ? " fin" : ""}${it.probs ? " has-p" : ""}" ${it.probs ? `data-sp="${it.probs}" aria-expanded="${sideOpenP.has(it.probs)}"` : `data-jump="slot-${di}-${i}"`}${it.ch ? ` style="--accent:var(--c${it.ch})"` : ""}><span class="stm">${it.tm.split("–")[0]}</span><span class="sh">${fin ? "✓ " : ""}${it.h}${it.probs ? ` <span class="caret">${sideOpenP.has(it.probs) ? "▾" : "▸"}</span>` : ""}</span><span class="ssub">${sub}</span></button>`;
      if (!it.probs || !sideOpenP.has(it.probs)) return row;
      return row + `<ol class="sp-list">${probsOf(it.probs).map(p => { const st = A.probResult(p), star = starOf(p);
        return `<li><button type="button" class="spi ${st || "todo"}${p.id === lastPid ? " on" : ""}" data-pid="${p.id}" data-go="${esc(JSON.stringify(["prac", it.probs, "all", "", p.pg ? "pdf" : p.src, p.id]))}"><span class="st">${st === "ok" ? "✓" : st === "bad" ? "✗" : "○"}</span><span class="nm">${A.isStar(p.id) ? '<span class="ustar" title="내 별표">★</span> ' : ""}${esc(p.num)}${star ? ` <span class="imp" title="${esc(star)}">중요</span>` : ""}</span><span class="pgn">${p.pg ? "p." + p.pg : ""}</span></button></li>`; }).join("")}</ol>`;
    }).join("");
    const pb = CH.map(c => { const ps = probsOf(c), ok = ps.filter(p => A.probResult(p) === "ok").length;
      return `<div class="sp"><span>${c}</span><span class="progress"><i style="width:${ok / ps.length * 100}%;background:var(--c${c})"></i></span><span>${ok}/${ps.length}</span></div>`; }).join("");
    return `<div class="card"><div class="gs-head"><h4>${+day.d.slice(5, 7)}/${+day.d.slice(8)} ${day.t} 진행 상황</h4><button type="button" class="gs-x" data-gs="close" aria-label="진행 상황 닫기">⟨ 접기</button></div>
      <div class="sp big"><span class="progress"><i style="width:${all.length ? n / all.length * 100 : 0}%"></i></span><span>${n}/${all.length}</span></div>
      <div class="srows">${rows}</div>${starSec()}<h4 style="margin-top:12px">문제 맞힌 수 (PPT + 선생님)</h4>${pb}<button type="button" class="btn gs-copy" data-gs-copy>📋 오답·별표 기록 복사</button><p class="muted gs-copy-msg" style="font-size:.74rem;margin:4px 0 0">Claude 채팅에 붙여 넣으면 오답 분석을 해 줘요.</p></div>`;
  }
  function renderPlan() {
    const td = today(), days = Math.round((new Date(2026, 11, 18) - new Date(new Date().toDateString())) / 864e5);
    const dday = days > 0 ? `시험까지 ${days}일` : days === 0 ? "오늘 10:10 시험" : "시험이 끝났어요";
    const td0 = today();
    $("#planApp").innerHTML = `<div class="plan-layout"><div class="plan-main">
      <div class="hero" style="padding-top:0"><h1>${dday}</h1><p>선생님이 개념 설명을 중요하게 보셔서, 개념 카드 80개를 네 번 나눠 외우는 계획이에요. 목표는 90점대, 세 단원의 막대를 모두 채우는 거예요.</p></div>
      <div class="scope-grid">${CH.map(c => `<div class="card scope-card c${c}"><h3><span>${c}</span> ${CHN[c]}</h3>
        ${progress(c).map(([l, n, t, g]) => `<button type="button" class="pbar" ${goAttr(g)}><span>${l}</span><span class="progress"><i style="width:${n / t * 100}%;background:var(--c${c})"></i></span><span>${n}/${t}</span></button>`).join("")}</div>`).join("")}</div>
      <p class="legend">개념은 ‘알아요’, 그림·서술은 ‘안 보고 썼어요’, 문제는 모두 맞힌 것만 세요. 막대를 누르면 남은 것으로 가요.</p>
      <section class="day pred"><header><h2>출제 예상</h2><p>필기 PDF와 수업 녹음에서 선생님이 직접 강조한 것만 골랐어요. 위에서부터 중요해요.</p></header>
        <ol>${PRED.map(([h, why, g]) => `<li><div><b>${h}</b><span class="muted">${why}</span></div><button type="button" class="btn go" ${goAttr(g)}>열기</button></li>`).join("")}</ol>
        <p class="legend">시험 형식(문항 수, 영어로 답하는지)은 녹음에 없었어요. 기본값은 교과서 영어 문장 그대로 외우기예요. 계산기는 학교가 주고, 로그 설명은 시험지 부록에 있어요. K<sub>w</sub> = 1.0×10⁻¹⁴는 안 줄 수 있으니 외우고, 답에는 단위를 꼭 쓰세요.</p></section>
      ${PLAN.map((day, di) => {
        const all = day.items.flatMap((it, i) => it.tasks.map((_, j) => tid(di, i, j))), n = all.filter(x => done[x]).length;
        return `<section class="day${day.d === td ? " now" : ""}"><header><h2>${+day.d.slice(5, 7)}/${+day.d.slice(8)} ${day.t}${day.d === td ? ' <span class="badge ap">오늘</span>' : ""}</h2><p>${day.s}</p><span class="muted" data-day="${di}">${n} / ${all.length}</span></header>
          ${day.items.map((it, i) => `<div class="slot" id="slot-${di}-${i}"${it.ch ? ` style="--accent:var(--c${it.ch})"` : ""}><div class="tm">${it.tm}</div><div><h3>${it.h}</h3>${it.probs ? probList(it.probs, openLists.has(it.probs) || (day.d === td0 && nowSlot(day) === i)) : ""}<ul>${it.tasks.map(([l, g], j) => { const id = tid(di, i, j); return `<li><label><input type="checkbox" data-task="${id}"${done[id] ? " checked" : ""}><span>${l}</span></label>${g ? `<button type="button" class="btn go" ${goAttr(g)} aria-label="${esc(l)} 열기">열기</button>` : ""}</li>`; }).join("")}</ul></div></div>`).join("")}</section>`;
      }).join("")}
      <div class="callout tip"><span class="ttl">그림·서술 답안에서 점수를 지키는 법</span><ul>
        <li>그래프에는 축 이름부터 쓰고, 곡선마다 물질 이름을 붙이기</li>
        <li>정의를 먼저 한 문장으로 쓰고, 그다음에 이유를 because로 잇기</li>
        <li>평형 이동은 “Q가 어떻게 변했나 → K와 비교 → 방향 → K는 그대로인가” 순서로 쓰기</li>
        <li>계산은 식, 대입, 단위가 있는 답까지 남기기</li></ul></div></div></div>`;
  }
  function go(g) {
    const [to, ch, x, y, z] = g;
    if (to === "study") location.hash = "#" + (typeof ch === "number" ? "ch" + ch : ch);
    else if (to === "mem") A.openMem({ ch: String(ch), mode: x, status: y || "all", set: z });
    else if (to === "prac") A.openPrac({ mode: "bank", ch: String(ch), lv: x, q: y || "", src: z, id: g[5] });
    else if (to === "wrong") A.openPrac({ mode: "wrong", ch: "all", lv: "all", q: "" });
    else {
      if (to === "mock") W.view = "mock"; else { W.view = "list"; W.ch = String(ch); W.kind = "all"; W.st = x || "all"; }
      location.hash = "#write";              // 탭을 열 때 다시 그린다
    }
  }
  function initPlan() {
    const root = $("#planApp");
    root.addEventListener("click", ev => {
      const b = ev.target.closest("[data-go]"); if (b) go(JSON.parse(b.dataset.go));
    });
    root.addEventListener("toggle", ev => { const d = ev.target; if (d.dataset && d.dataset.pl) { if (d.open) openLists.add(+d.dataset.pl); else openLists.delete(+d.dataset.pl); } }, true);
    root.addEventListener("change", ev => {
      const id = ev.target.dataset.task; if (!id) return;
      if (ev.target.checked) done[id] = true; else delete done[id];
      store.set(PLAN_KEY, done);
      const bx = $$("[data-task]", ev.target.closest(".day"));
      $("[data-day]", ev.target.closest(".day")).textContent = `${bx.filter(b => b.checked).length} / ${bx.length}`;
      refreshSide();
    });
  }
  // 모든 탭에서 보이는 왼쪽 진행 상황 패널
  const SIDE_KEY = "apchem.side.v2", SP_KEY = "apchem.side.plist";
  function refreshSide() { const el = $("#gSide"); if (el) el.innerHTML = renderSide(); }
  function setSide(open) { document.body.classList.toggle("gs-open", open); store.set(SIDE_KEY, open); if (open) refreshSide(); }
  function jump(id) {
    const doIt = () => { const el = document.getElementById(id); if (!el) return; const d = el.querySelector("details.plist"); if (d) { d.open = true; openLists.add(+d.dataset.pl); } el.scrollIntoView({ behavior: "smooth", block: "start" }); };
    if (location.hash !== "#plan") { location.hash = "#plan"; setTimeout(doIt, 80); } else doIt();
    if (window.innerWidth < 760) setSide(false);
  }
  function copyRecord() {
    const ps = store.get("apchem.prob.v1", {}), mem = store.get("apchem.mem.v1", {});
    const wrong = PROBLEMS.filter(p => A.probResult(p) === "bad").map(p => p.id);
    const rec = { t: new Date().toISOString(), wrong, stars: A.starIds(),
      ok: PROBLEMS.filter(p => A.probResult(p) === "ok").map(p => p.id),
      wrongDetail: Object.fromEntries(wrong.map(id => [id, ps[id]])),
      cardsUnsure: Object.keys(mem).filter(k => mem[k] === "unsure"), cardsKnown: Object.keys(mem).filter(k => mem[k] === "known").length,
      essayBad: Object.keys(ess).filter(k => ess[k] && ess[k].st === "bad"), essayOk: Object.keys(ess).filter(k => ess[k] && ess[k].st === "ok").length };
    const txt = "APCHEM-RECORD " + JSON.stringify(rec);
    const msg = $(".gs-copy-msg");
    const done = ok => { if (msg) msg.textContent = ok ? `복사됐어요 (틀린 문제 ${wrong.length}, 별표 ${rec.stars.length}, 헷갈려요 카드 ${rec.cardsUnsure.length}). Claude 채팅에 붙여 넣으세요.` : "복사가 막혔어요. 아래 칸의 글을 전부 복사해 붙여 넣으세요."; };
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => done(true), () => {
      done(false); const ta = document.createElement("textarea"); ta.value = txt; ta.style.cssText = "width:100%;height:80px;font-size:10px"; $(".gs-copy-msg").after(ta); ta.select();
    });
  }
  function initSide() {
    document.body.insertAdjacentHTML("beforeend", `<aside class="g-side" id="gSide" aria-label="오늘 진행 상황"></aside><button type="button" class="gs-open-btn" data-gs="open">진행 상황 ⟩</button>`);
    document.addEventListener("click", ev => {
      const g = ev.target.closest("[data-gs]"); if (g) { setSide(g.dataset.gs === "open"); return; }
      if (ev.target.closest("[data-gs-copy]")) { copyRecord(); return; }
      const t = ev.target.closest("#gSide [data-sp]");
      if (t) { const c = +t.dataset.sp; if (sideOpenP.has(c)) sideOpenP.delete(c); else sideOpenP.add(c); store.set(SP_KEY, [...sideOpenP]); refreshSide(); return; }
      const q = ev.target.closest("#gSide [data-pid]");
      if (q) { lastPid = q.dataset.pid; go(JSON.parse(q.dataset.go)); refreshSide(); if (window.innerWidth < 760) setSide(false); window.scrollTo(0, 0); return; }
      const j = ev.target.closest("#gSide [data-jump]"); if (j) { jump(j.dataset.jump); return; }
      clearTimeout(initSide.t); initSide.t = setTimeout(refreshSide, 400);   // 문제 채점·카드 표시 뒤 다시 계산
    });
    document.addEventListener("change", () => { clearTimeout(initSide.t); initSide.t = setTimeout(refreshSide, 400); });
    setInterval(refreshSide, 60000);                                           // ‘지금’ 칸 갱신
    setSide(store.get(SIDE_KEY, window.innerWidth >= 760));
  }
  return { initPlan, initWrite, initSide, refreshSide, showPlan: renderPlan, showWrite: renderWrite };
};
