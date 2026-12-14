/* 서술 · 그림 문제의 모범 그림(SVG). 색은 css/style.css 의 .fig 규칙이 정한다. */
(function () {
  const svg = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="max-width:${w}px">
    <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>${body}</svg>`;
  const tx = (x, y, s, c = "", a = "middle") => `<text x="${x}" y="${y}" class="${c}" text-anchor="${a}">${s}</text>`;
  const ln = (x1, y1, x2, y2, c = "ax", arrow = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"${arrow.includes("e") ? ' marker-end="url(#ah)"' : ""}${arrow.includes("s") ? ' marker-start="url(#ah)"' : ""}/>`;
  const sub = s => `<tspan dy="4" font-size="10">${s}</tspan><tspan dy="-4">&#8203;</tspan>`;
  const sup = s => `<tspan dy="-5" font-size="10">${s}</tspan><tspan dy="5">&#8203;</tspan>`;
  // 축: (ox, oy) 가 원점
  const axes = (ox, oy, w, h, xl, yl) => ln(ox, oy, ox + w, oy, "ax", "e") + ln(ox, oy, ox, oy - h, "ax", "e") + tx(ox + w, oy + 18, xl, "mut", "end") + tx(ox - 4, oy - h - 8, yl, "mut", "start");
  const curve = (f, x0, x1, X, Y, c, n = 70) => {
    let d = "";
    for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; d += (i ? "L" : "M") + X(x).toFixed(1) + " " + Y(f(x)).toFixed(1); }
    return `<path d="${d}" class="cv ${c}"/>`;
  };
  // 에너지 도표: 점 사이를 코사인으로 부드럽게 잇는다
  const profile = (pts, c) => {
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let k = 1; k < pts.length; k++) for (let i = 1; i <= 24; i++) {
      const t = i / 24, [xa, ya] = pts[k - 1], [xb, yb] = pts[k];
      d += `L${(xa + (xb - xa) * t).toFixed(1)} ${(ya + (yb - ya) * (1 - Math.cos(Math.PI * t)) / 2).toFixed(1)}`;
    }
    return `<path d="${d}" class="cv ${c}"/>`;
  };
  const ball = (x, y, r, c, t = "") => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>${t ? tx(x, y + 4, t, "bt") : ""}`;

  window.FIGS = {
    concTime() {
      const X = t => 50 + t * 68, Y = c => 220 - c * 82;
      const a = t => Math.exp(-.8 * t), b = t => 2 * (1 - Math.exp(-.8 * t));
      return svg(440, 260, axes(50, 220, 340, 180, "time", "concentration") + curve(a, 0, 4.7, X, Y, "s13") + curve(b, 0, 4.7, X, Y, "s14") +
        ln(X(0), Y(1), X(1.25), Y(0), "dash") + tx(X(1.2), 238, "t = 0 접선 → initial rate", "mut") +
        ln(X(1), Y(a(1)), X(2.6), Y(a(2.6)), "red") + ball(X(1), Y(a(1)), 3.5, "fr") + ball(X(2.6), Y(a(2.6)), 3.5, "fr") +
        tx(X(2), Y(a(2)) - 22, "두 점을 이은 직선 → average rate", "tr", "start") +
        tx(X(0) - 8, Y(1) + 4, "[A]" + sub("0"), "t13", "end") + tx(X(4.3), Y(1.95) - 10, "[B]", "t14") + tx(X(4.75) + 4, Y(.03) - 4, "[A]", "t13", "start"), "A가 줄고 B가 두 배로 늘어나는 농도-시간 그래프");
    },
    zeroOrder() {
      const g1 = axes(50, 200, 180, 160, "t", "[A]") + ln(50, 70, 205, 200, "c13l") + tx(44, 74, "[A]" + sub("0"), "t13", "end") +
        tx(120, 110, "slope = −k", "t13", "start") + ln(50, 135, 127.5, 135, "dash") + ln(127.5, 135, 127.5, 200, "dash") + tx(44, 139, "½[A]" + sub("0"), "mut", "end") + tx(127.5, 216, "t" + sub("½"), "mut");
      const g2 = axes(310, 200, 150, 160, "[A]", "rate") + ln(310, 110, 445, 110, "c13l") + tx(304, 114, "k", "t13", "end") + tx(380, 100, "rate = k (일정)", "t13");
      return svg(490, 235, g1 + g2, "0차 반응의 농도-시간 직선과 속도-농도 수평선");
    },
    energyExo() {
      return svg(440, 270, axes(50, 235, 350, 190, "reaction progress", "potential energy") +
        profile([[60, 150], [105, 150], [205, 62], [305, 200], [375, 200]], "s13") + ln(105, 150, 350, 150, "dash") + ln(205, 62, 268, 62, "dash") +
        ln(260, 64, 260, 148, "red", "se") + tx(268, 105, "E" + sub("a") + " (forward)", "tr", "start") +
        ln(345, 152, 345, 198, "grn", "e") + tx(353, 180, "ΔH &lt; 0", "t14", "start") +
        tx(82, 141, "A + B", "t13") + tx(355, 218, "C + D", "t13") + tx(225, 50, "activated complex (AB" + sup("‡") + ")", "t13"), "발열 반응의 퍼텐셜 에너지 도표");
    },
    arrhenius() {
      return svg(440, 270, axes(60, 225, 330, 180, "1/T (K⁻¹)", "ln k") +
        ln(75, 55, 265, 215, "c13l") + ln(75, 100, 375, 165, "c14l") + tx(272, 208, "Ⅱ  E" + sub("a") + " 큼 → 가파름", "t13", "start") + tx(375, 150, "Ⅰ  E" + sub("a") + " 작음", "t14", "end") +
        ln(115, 88.7, 175, 88.7, "dash") + ln(175, 88.7, 175, 139.2, "dash") + tx(182, 84, "slope = −E" + sub("a") + " / R", "t13", "start") +
        tx(62, 244, "← 고온", "mut", "start") + tx(235, 244, "저온 →", "mut"), "ln k 대 1/T 그래프, 활성화 에너지가 클수록 가파른 직선");
    },
    twoStep() {
      return svg(480, 290, axes(50, 255, 390, 215, "reaction progress", "potential energy") +
        profile([[60, 190], [90, 190], [155, 125], [220, 165], [300, 62], [375, 222], [420, 222]], "s13") +
        ln(90, 190, 165, 190, "dash") + ln(155, 188, 155, 129, "grn", "se") + tx(162, 172, "E" + sub("a1"), "t14", "start") +
        ln(220, 165, 318, 165, "dash") + ln(300, 163, 300, 66, "red", "se") + tx(293, 135, "E" + sub("a2"), "tr", "end") +
        tx(155, 115, "TS1", "mut") + tx(300, 52, "TS2", "mut") + tx(232, 186, "intermediate", "t13") + tx(232, 201, "(골짜기)", "mut") +
        tx(82, 210, "reactants", "t13") + tx(405, 242, "products", "t13") + tx(345, 95, "E" + sub("a2") + " &gt; E" + sub("a1"), "tr", "start") + tx(345, 113, "→ Step 2 = rds", "tr", "start"), "2단계 반응의 에너지 도표, 두 번째 단계가 속도 결정 단계");
    },
    dynamicEq() {
      const X = t => 45 + t * 38, X2 = t => 305 + t * 38, Y = c => 200 - c * 120, e = t => Math.exp(-1.1 * t);
      // N2O4: 1 → 0.6, NO2: 0 → 0.8 (변화량이 2배)
      const L = axes(45, 200, 190, 155, "", "concentration") + curve(t => .6 + .4 * e(t), 0, 4.6, X, Y, "s13") + curve(t => .8 * (1 - e(t)), 0, 4.6, X, Y, "s14") +
        ln(X(3.1), 200, X(3.1), 75, "dash") + tx(X(4), Y(.8) - 8, "[NO₂]", "t14") + tx(X(4), Y(.6) + 18, "[N₂O₄]", "t13") + tx(X(3.1), 217, "평형 도달", "mut") + tx(235, 217, "time", "mut", "end");
      const Rr = axes(305, 200, 190, 155, "", "rate") + curve(t => .5 + .5 * e(t), 0, 4.6, X2, Y, "s13") + curve(t => .5 * (1 - e(t)), 0, 4.6, X2, Y, "s14") +
        ln(X2(3.1), 200, X2(3.1), 75, "dash") + tx(X2(.7), Y(.84), "forward", "t13", "start") + tx(X2(.9), Y(.14), "reverse", "t14", "start") + tx(X2(3.1), 217, "평형 도달", "mut") + tx(X2(3.2), Y(.5) - 10, "같지만 0이 아님", "mut", "start") + tx(495, 217, "time", "mut", "end");
      return svg(530, 230, L + Rr, "N2O4와 NO2의 농도와 정반응 역반응 속도가 평형에 이르는 그래프");
    },
    qk() {
      const row = (y, qx, l, r, a, qy) => ln(60, y, 400, y, "ax") + ln(230, y - 9, 230, y + 9, "ax") + tx(230, y - 15, "K", "t13") + ball(qx, y, 6, "f14") + tx(qx, y + (qy || 22), "Q", "t14") + a + tx(412, y - 2, l, "t14", "start") + tx(412, y + 14, r, "mut", "start");
      return svg(540, 225,
        row(45, 110, "Q &lt; K → 오른쪽", "생성물이 부족", ln(120, 45, 215, 45, "grn", "e")) +
        row(115, 230, "Q = K → 평형", "알짜 변화 없음", "", 24) +
        row(185, 350, "Q &gt; K → 왼쪽", "생성물이 많음", ln(340, 185, 245, 185, "grn", "e")), "Q와 K의 크기에 따른 반응 방향 수직선");
    },
    addReactant() {
      const X = t => 50 + t * 62, Y = c => 225 - c * 50, e = t => 1 - Math.exp(-1.6 * (t - 2));
      // 변화량 비 N2 : H2 : NH3 = 1 : 3 : 2 (x = 0.35)
      const seg = (b, jump, d, c) => `<path d="M${X(0)} ${Y(b)}L${X(2)} ${Y(b)}${jump ? `L${X(2)} ${Y(b + jump)}` : ""}" class="cv ${c}"/>` + curve(t => b + jump + d * e(t), 2, 5.3, X, Y, c);
      return svg(450, 260, axes(50, 225, 350, 185, "time", "concentration") + seg(1.5, 1.8, -1.05, "s13") + seg(.95, 0, .7, "s14") + seg(.75, 0, -.35, "s15") +
        ln(X(2), 225, X(2), 50, "dash") + tx(X(2), 243, "H₂ 추가", "mut") + tx(X(5.35), Y(2.25) + 4, "[H₂]", "t13", "start") + tx(X(5.35), Y(1.65) + 4, "[NH₃]", "t14", "start") + tx(X(5.35), Y(.4) + 4, "[N₂]", "t15", "start") +
        tx(X(1) + 6, 60, "처음 평형", "mut") + tx(X(4.3), 60, "새 평형 (K는 그대로)", "mut"), "수소를 추가했을 때 농도 변화 그래프");
    },
    pressure() {
      const two = (x, y, r = 6) => ball(x - r * .85, y, r, "f14") + ball(x + r * .85, y, r, "f14");
      const four = (x, y, r = 6) => [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([i, j]) => ball(x + i * r, y + j * r, r, "f13")).join("");
      const box = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" class="bx"/>`;
      return svg(500, 245, box(30, 30, 170, 150) + four(70, 65) + four(155, 95) + four(80, 150) + two(120, 55) + two(60, 108) + two(115, 120) + two(165, 155) +
        ln(215, 105, 290, 105, "ax", "e") + tx(252, 92, "부피 ½배", "mut") + tx(252, 126, "압력 ↑", "mut") +
        box(310, 105, 170, 75) + four(335, 127) + four(385, 158) + four(425, 125) + four(460, 158) + two(375, 122) + two(338, 162) +
        tx(115, 202, "N₂O₄ 3개 + NO₂ 4개 = 7개", "mut") + tx(395, 202, "N₂O₄ 4개 + NO₂ 2개 = 6개", "mut") + four(165, 230, 4.5) + tx(181, 235, "N₂O₄", "t13", "start") + two(275, 230, 5) + tx(291, 235, "NO₂", "t14", "start"), "압축하면 기체 분자 수가 적은 N2O4 쪽으로 이동하는 입자 모형");
    },
    tempEq() {
      return svg(480, 265, axes(50, 230, 300, 185, "reaction progress", "potential energy") +
        profile([[60, 185], [95, 185], [180, 65], [265, 130], [330, 130]], "s14") + ln(95, 185, 320, 185, "dash") + ln(305, 183, 305, 134, "red", "e") + tx(313, 163, "ΔH &gt; 0 (열 흡수)", "tr", "start") +
        tx(80, 204, "N₂O₄", "t13") + tx(305, 120, "2NO₂", "t14") + tx(245, 42, "heat + N₂O₄ ⇌ 2NO₂", "t13", "start") + tx(245, 61, "가열 → 오른쪽, K ↑", "tr", "start") + tx(245, 79, "냉각 → 왼쪽, K ↓", "mut", "start"), "흡열 반응의 에너지 도표와 온도에 따른 이동");
    },
    conjugate() {
      const n = [[70, "NH₃", "base"], [175, "H₂O", "acid"], [315, "NH₄⁺", "conjugate acid"], [430, "OH⁻", "conjugate base"]];
      return svg(500, 195, n.map(([x, f, r]) => tx(x, 80, f, "big") + tx(x, 100, r, "mut")).join("") + tx(122, 80, "+", "big") + tx(245, 80, "⇌", "big") + tx(374, 80, "+", "big") +
        `<path d="M175 60C165 32 85 32 72 58" class="cv s13" marker-end="url(#ah)"/>` + tx(122, 28, "H⁺ 이동", "t13") +
        `<path d="M70 108V128H315V108" class="cv s14"/>` + tx(108, 145, "짝쌍 1 (H⁺ 하나 차이)", "t14") + `<path d="M175 108V160H430V108" class="cv s15"/>` + tx(302, 178, "짝쌍 2 (H⁺ 하나 차이)", "t15"), "암모니아와 물의 브뢴스테드 산염기 짝쌍");
    },
    lewis() {
      const grp = (cx, c, o, dir) => ln(cx - dir * 11, 100, cx - dir * 42, 100) + ln(cx, 86, cx, 60) + ln(cx, 112, cx, 140) + tx(cx, 106, c, "big") + tx(cx - dir * 54, 106, o, "big") + tx(cx, 54, o, "big") + tx(cx, 158, o, "big");
      return svg(530, 200, grp(80, "B", "F", 1) + grp(195, "N", "H", -1) + ball(174, 95, 2.8, "fr") + ball(174, 105, 2.8, "fr") + `<path d="M168 92C152 68 115 70 98 90" class="cv sred" marker-end="url(#ah)"/>` + tx(137, 64, "전자쌍", "tr") +
        ln(272, 100, 312, 100, "ax", "e") + grp(390, "B", "F", 1) + grp(450, "N", "H", -1) + ln(402, 100, 438, 100, "red") +
        tx(80, 185, "Lewis acid (받개)", "t13") + tx(205, 185, "Lewis base (주개)", "t14") + tx(420, 185, "N이 전자쌍을 낸 배위 결합", "tr"), "BF3가 NH3의 비공유 전자쌍을 받는 그림");
    },
    strongWeak() {
      const P = [[30, 28], [78, 24], [125, 30], [165, 24], [40, 66], [92, 66], [145, 70], [28, 106], [80, 108], [132, 110]];
      const box = x => `<rect x="${x}" y="30" width="205" height="150" rx="6" class="bx"/>`;
      const ion = (x, y) => ball(x, y, 7, "fr") + tx(x, y + 4, "+", "bt") + ball(x + 18, y + 14, 9, "f14") + tx(x + 18, y + 18, "−", "bt");
      const ha = (x, y) => ball(x, y, 9, "f14") + ball(x + 11, y - 6, 6, "fr");
      return svg(500, 250, box(25) + box(270) + P.map(([x, y]) => ion(x + 23, y + 30)).join("") + P.map(([x, y], i) => i === 4 ? ion(x + 268, y + 30) : ha(x + 270, y + 38)).join("") +
        tx(127, 20, "강산 HX: 100 % 이온화", "t13") + tx(372, 20, "약산 HA: 일부만 이온화", "t13") + tx(127, 200, "HX 분자 0개, 이온 10쌍", "mut") + tx(372, 200, "HA 분자 9개, 이온 1쌍 (모형)", "mut") +
        ball(120, 230, 7, "fr") + tx(120, 234, "+", "bt") + tx(132, 234, "H₃O⁺", "mut", "start") + ball(200, 230, 9, "f14") + tx(200, 234, "−", "bt") + tx(214, 234, "X⁻ 또는 A⁻", "mut", "start") + ha(315, 232) + tx(336, 236, "HA 분자", "mut", "start"), "같은 농도의 강산과 약산 입자 모형");
    },
    water() {
      const X = p => 40 + p * 30;
      return svg(500, 205, tx(250, 30, "H₂O + H₂O ⇌ H₃O⁺ + OH⁻", "big") + tx(250, 52, "한 분자가 H⁺를 주고, 다른 분자가 받는다", "mut") +
        ln(X(0), 120, X(14), 120, "ax") + [0, 7, 14].map(p => ln(X(p), 113, X(p), 127, "ax") + tx(X(p), 145, p, "t13")).join("") +
        tx(X(3.5), 100, "acidic", "tr") + tx(X(3.5), 168, "[H⁺] &gt; [OH⁻]", "mut") + tx(X(7), 100, "neutral", "t14") + tx(X(7), 168, "[H⁺] = [OH⁻]", "mut") + tx(X(10.5), 100, "basic", "t13") + tx(X(10.5), 168, "[H⁺] &lt; [OH⁻]", "mut") + tx(X(14) + 10, 124, "pH", "mut", "start") +
        tx(250, 195, "25 °C에서는 어디서나 [H⁺][OH⁻] = 1.0×10⁻¹⁴", "t13"), "물의 자동 이온화와 pH 눈금");
    },
    diprotic() {
      const bar = (x, h, l, v, c) => `<rect x="${x}" y="${200 - h}" width="56" height="${h}" rx="4" class="${c}"/>` + tx(x + 28, 218, l, "t13") + tx(x + 28, 200 - h - 8, v, "mut");
      return svg(500, 235, ln(50, 200, 470, 200, "ax") + bar(75, 145, "H₂CO₃", "≈ 0.10", "f13") + bar(175, 90, "H⁺", "2.0×10⁻⁴", "fr") + bar(275, 90, "HCO₃⁻", "2.0×10⁻⁴", "f14") + bar(375, 22, "CO₃²⁻", "4.8×10⁻¹¹", "f15") +
        tx(50, 18, "0.10 M H₂CO₃의 평형 농도 (M) · 막대 높이는 크기 순서만 나타냄", "mut", "start"), "탄산 용액의 화학종 농도 순서");
    }
  };
})();
