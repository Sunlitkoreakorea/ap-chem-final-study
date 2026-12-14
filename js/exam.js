/* 시험 계획 탭 + 서술·그림 탭(50분 모의시험 포함). app.js 가 공용 도구(A)를 넘겨 초기화한다. */
window.initExam = function (A) {
  "use strict";
  const { $, $$, esc, store, renderMath, isOut } = A;
  const ESS_KEY = "apchem.essay.v1", PLAN_KEY = "apchem.plan.v1", MOCK_KEY = "apchem.mock.v1";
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
      <h5>영어 모범답안</h5><p class="en" lang="en">${esc(e.en)}</p><p class="ko">${esc(e.ko)}</p></div>`;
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
      <div class="stem"><p lang="en">${e.q}</p><p class="muted">${esc(e.qk)}</p></div>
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
      probs.push(...pick(PROBLEMS.filter(x => x.ch === c && !isOut(x) && x.level >= 2 && x.parts.some(p => p.type === "num")), 1).map(x => x.id));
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
    if (it.k === "card") { q = `<p lang="en">${esc(o.q)}</p><p class="muted">${esc(o.qk)} — 영어로 쓰세요</p>`; a = `<div class="model"><div class="en" lang="en">${A.answerHTML(o.a, false)}</div><div class="ko">${esc(o.ko)}</div></div>`; }
    else if (it.k === "ess") { q = `<p lang="en">${o.q}</p><p class="muted">${esc(o.qk)}</p>`; a = modelHTML(o, false); }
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
  // go: [이동할 곳, 단원, 옵션]
  const PLAN = [
    { d: "2026-12-16", t: "수요일", s: "개념을 끝내고, 안 보고 쓰고 그려 보는 날", items: [
      ...[[13, "14:00–16:00", "1–8쪽"], [14, "16:15–18:15", "9–15쪽"], [15, "19:30–21:30", "16–22쪽"]].map(([c, tm, pg]) => ({
        tm, h: `${c}단원 ${CHN[c]}`, ch: c, tasks: [
          [`학습 탭 읽으며 학습지(${pg}) 개념 빈칸 채우기`, ["study", c]],
          ["개념 카드 빈칸 채우기, 모르는 것은 ‘헷갈려요’", ["mem", c, "cloze"]],
          ["그림·서술 7문제를 종이에 쓰고 채점 포인트 확인", ["write", c]],
          ["난이도 ●○○ 문제로 공식 확인", ["prac", c, "1"]]] })),
      { tm: "21:45–22:45", h: "백지 복습", tasks: [["세 단원의 그림을 안 보고 다시 그리기", ["write", "all", "todo"]], ["‘헷갈려요’ 카드만 다시 보기", ["mem", "all", "flash", "unsure"]]] }
    ] },
    { d: "2026-12-17", t: "목요일", s: "영어로 쓰고, 계산하고, 시험처럼 풀어 보는 날", items: [
      { tm: "09:00–10:30", h: "영어 정의 쓰기", tasks: [["쓰기 연습에서 핵심어를 빠짐없이 쓰기", ["mem", "all", "write"]]] },
      { tm: "10:45–12:15", h: "13단원 계산", ch: 13, tasks: [["난이도 ●●○ 이상 모두 풀기", ["prac", 13, "2"]], ["오답률 80 %였던 아레니우스: 그래프와 두 온도 계산", ["study", "s13-4"]], ["학습지 도전 문제: 13.28의 0차 변형", null]] },
      { tm: "13:30–15:00", h: "14단원 계산", ch: 14, tasks: [["난이도 ●●○ 이상 모두 풀기", ["prac", 14, "2"]], ["2년 전 기출 유형: 14.3 K = k_f/k_r 유도 다시 쓰기", ["write", 14, "all"]], ["2년 전 기출 유형: 14.25 해리 계산", ["prac", 14, "all", "14.25"]], ["학습지 도전 문제: 근사가 안 되는 평형", null]] },
      { tm: "15:15–17:15", h: "15단원 계산", ch: 15, tasks: [["난이도 ●●○ 이상 모두 풀기", ["prac", 15, "2"]], ["15.44, 15.56, 15.64는 답을 가리고 한 번 더", ["prac", 15, "all", "15.44, 15.56, 15.64"]], ["학습지 도전 문제: 다양성자산", null]] },
      { tm: "19:00–19:50", h: "50분 모의시험", tasks: [["연습지 1장, 교무계산기만 꺼내고 풀기", ["mock"]]] },
      { tm: "20:00–21:30", h: "틀린 것 0개 만들기", tasks: [["오답 노트 다시 풀기", ["wrong"]], ["‘다시 볼 것’ 그림·서술 다시 쓰기", ["write", "all", "bad"]], ["‘헷갈려요’ 카드 비우기", ["mem", "all", "write", "unsure"]]] },
      { tm: "21:30–22:00", h: "훑어보고 일찍 자기", tasks: [["자주 하는 실수 체크리스트", ["study", "pitfalls"]], ["교무계산기와 필기구 챙기기", null]] }
    ] },
    { d: "2026-12-18", t: "금요일", s: "시험 10:10–11:00, D-2회의실", items: [
      { tm: "08:30–09:40", h: "마지막 확인", tasks: [["단원별 한 장 요약 보기", ["study", "sum13"]], ["핵심 그림 3개 그려 보기: 2단계 에너지 도표, 동적 평형, 강산·약산", ["write", "all", "all"]], ["새 문제는 풀지 않기", null]] }
    ] }
  ];
  const tid = (d, i, j) => `${d}-${i}-${j}`;
  const today = () => { const n = new Date(); return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`; };

  function progress(ch) {
    const c = CONCEPTS.filter(x => x.ch === ch && !isOut(x)), e = ESSAYS.filter(x => x.ch === ch), p = PROBLEMS.filter(x => x.ch === ch && !isOut(x));
    return [["개념", c.filter(x => A.memState(x.id) === "known").length, c.length, ["mem", ch, "flash"]],
      ["그림·서술", e.filter(x => getE(x.id).st === "ok").length, e.length, ["write", ch, "todo"]],
      ["문제", p.filter(x => A.probResult(x) === "ok").length, p.length, ["prac", ch, "all"]]];
  }
  const goAttr = g => `data-go="${esc(JSON.stringify(g))}"`;

  function renderPlan() {
    const td = today(), days = Math.round((new Date(2026, 11, 18) - new Date(new Date().toDateString())) / 864e5);
    const dday = days > 0 ? `시험까지 ${days}일` : days === 0 ? "오늘 10:10 시험" : "시험이 끝났어요";
    $("#planApp").innerHTML = `
      <div class="hero" style="padding-top:0"><h1>${dday}</h1><p>개념 쓰기와 그림·서술이 많이 나오는 시험에 맞춘 이틀 계획이에요. 목표는 90점대, 세 단원의 막대를 모두 채우는 거예요.</p></div>
      <div class="scope-grid">${CH.map(c => `<div class="card scope-card c${c}"><h3><span>${c}</span> ${CHN[c]}</h3>
        ${progress(c).map(([l, n, t, g]) => `<button type="button" class="pbar" ${goAttr(g)}><span>${l}</span><span class="progress"><i style="width:${n / t * 100}%;background:var(--c${c})"></i></span><span>${n}/${t}</span></button>`).join("")}</div>`).join("")}</div>
      <p class="legend">개념은 ‘알아요’, 그림·서술은 ‘안 보고 썼어요’, 문제는 모두 맞힌 것만 세요. 막대를 누르면 남은 것으로 가요.</p>
      ${PLAN.map((day, di) => {
        const all = day.items.flatMap((it, i) => it.tasks.map((_, j) => tid(di, i, j))), n = all.filter(x => done[x]).length;
        return `<section class="day${day.d === td ? " now" : ""}"><header><h2>${+day.d.slice(5, 7)}/${+day.d.slice(8)} ${day.t}${day.d === td ? ' <span class="badge ap">오늘</span>' : ""}</h2><p>${day.s}</p><span class="muted" data-day="${di}">${n} / ${all.length}</span></header>
          ${day.items.map((it, i) => `<div class="slot"${it.ch ? ` style="--accent:var(--c${it.ch})"` : ""}><div class="tm">${it.tm}</div><div><h3>${it.h}</h3><ul>${it.tasks.map(([l, g], j) => { const id = tid(di, i, j); return `<li><label><input type="checkbox" data-task="${id}"${done[id] ? " checked" : ""}><span>${l}</span></label>${g ? `<button type="button" class="btn go" ${goAttr(g)} aria-label="${esc(l)} 열기">열기</button>` : ""}</li>`; }).join("")}</ul></div></div>`).join("")}</section>`;
      }).join("")}
      <div class="callout tip"><span class="ttl">그림·서술 답안에서 점수를 지키는 법</span><ul>
        <li>그래프에는 축 이름부터 쓰고, 곡선마다 물질 이름을 붙이기</li>
        <li>정의를 먼저 한 문장으로 쓰고, 그다음에 이유를 because로 잇기</li>
        <li>평형 이동은 “Q가 어떻게 변했나 → K와 비교 → 방향 → K는 그대로인가” 순서로 쓰기</li>
        <li>계산은 식, 대입, 단위가 있는 답까지 남기기</li></ul></div>`;
  }
  function go(g) {
    const [to, ch, x, y] = g;
    if (to === "study") location.hash = "#" + (typeof ch === "number" ? "ch" + ch : ch);
    else if (to === "mem") A.openMem({ ch: String(ch), mode: x, status: y || "all" });
    else if (to === "prac") A.openPrac({ mode: "bank", ch: String(ch), lv: x, q: y || "" });
    else if (to === "wrong") A.openPrac({ mode: "wrong", ch: "all", lv: "all", q: "" });
    else {
      if (to === "mock") W.view = "mock"; else { W.view = "list"; W.ch = String(ch); W.kind = "all"; W.st = x || "all"; }
      location.hash = "#write";              // 탭을 열 때 다시 그린다
    }
  }
  function initPlan() {
    const root = $("#planApp");
    root.addEventListener("click", ev => { const b = ev.target.closest("[data-go]"); if (b) go(JSON.parse(b.dataset.go)); });
    root.addEventListener("change", ev => {
      const id = ev.target.dataset.task; if (!id) return;
      if (ev.target.checked) done[id] = true; else delete done[id];
      store.set(PLAN_KEY, done);
      const bx = $$("[data-task]", ev.target.closest(".day"));
      $("[data-day]", ev.target.closest(".day")).textContent = `${bx.filter(b => b.checked).length} / ${bx.length}`;
    });
  }
  return { initPlan, initWrite, showPlan: renderPlan, showWrite: renderWrite };
};
