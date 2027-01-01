/* Interactive figures for the CadLLM post. */
(function () {
  "use strict";
  var K = window.FigKit, s = K.s, h = K.h, C = K.C;

  /* Mean confidence, [block][step], read back from the paper's heatmaps, so values are approximate. */
  var CONF = {
    "GSM8K": [
      [0.44, 0.75, 0.78, 0.79, 0.81, 0.80, 0.72, 0.65],
      [0.86, 0.87, 0.91, 0.90, 0.90, 0.91, 0.89, 0.83],
      [0.93, 0.93, 0.93, 0.92, 0.93, 0.92, 0.87, 0.83],
      [0.90, 0.93, 0.93, 0.92, 0.89, 0.89, 0.86, 0.81],
      [0.91, 0.87, 0.92, 0.91, 0.93, 0.92, 0.91, 0.85],
      [0.93, 0.94, 0.94, 0.93, 0.93, 0.93, 0.93, 0.86],
      [0.94, 0.93, 0.94, 0.93, 0.92, 0.91, 0.86, 0.83],
      [0.91, 0.91, 0.89, 0.89, 0.91, 0.92, 0.88, 0.87],
      [0.91, 0.93, 0.94, 0.93, 0.93, 0.92, 0.90, 0.88],
      [0.93, 0.93, 0.91, 0.93, 0.92, 0.93, 0.92, 0.89],
      [0.94, 0.95, 0.95, 0.95, 0.95, 0.92, 0.90, 0.88],
      [0.89, 0.90, 0.92, 0.90, 0.92, 0.90, 0.86, 0.80],
      [0.86, 0.88, 0.87, 0.88, 0.85, 0.86, 0.83, 0.81],
      [0.88, 0.87, 0.88, 0.88, 0.86, 0.86, 0.84, 0.75],
      [0.90, 0.85, 0.89, 0.85, 0.85, 0.82, 0.81, 0.77],
      [0.88, 0.86, 0.86, 0.86, 0.84, 0.84, 0.78, 0.77],
      [0.84, 0.83, 0.81, 0.79, 0.76, 0.76, 0.75, 0.68],
      [0.82, 0.79, 0.79, 0.76, 0.75, 0.73, 0.69, 0.61],
      [0.75, 0.77, 0.76, 0.79, 0.73, 0.74, 0.70, 0.62],
      [0.76, 0.75, 0.75, 0.77, 0.74, 0.77, 0.68, 0.67],
      [0.76, 0.82, 0.82, 0.83, 0.82, 0.78, 0.75, 0.67],
      [0.83, 0.82, 0.82, 0.80, 0.78, 0.77, 0.76, 0.72],
      [0.79, 0.79, 0.82, 0.80, 0.81, 0.80, 0.74, 0.72],
      [0.79, 0.79, 0.86, 0.84, 0.83, 0.78, 0.76, 0.71],
      [0.85, 0.84, 0.84, 0.84, 0.86, 0.85, 0.82, 0.77],
      [0.86, 0.86, 0.86, 0.86, 0.86, 0.84, 0.83, 0.81],
      [0.86, 0.89, 0.87, 0.85, 0.85, 0.84, 0.84, 0.79],
      [0.88, 0.87, 0.87, 0.87, 0.89, 0.88, 0.86, 0.82],
      [0.89, 0.89, 0.90, 0.89, 0.90, 0.88, 0.86, 0.81],
      [0.89, 0.88, 0.88, 0.87, 0.89, 0.87, 0.84, 0.81],
      [0.91, 0.89, 0.89, 0.90, 0.88, 0.89, 0.85, 0.83],
      [0.88, 0.89, 0.90, 0.91, 0.91, 0.91, 0.86, 0.81]
    ],
    "HumanEval": [
      [0.83, 0.41, 0.67, 0.88, 0.91, 0.85, 0.84, 0.86, 0.87, 0.86, 0.87, 0.87, 0.86, 0.83, 0.84, 0.84, 0.85, 0.87, 0.84, 0.88, 0.89, 0.87, 0.87, 0.90, 0.89, 0.88, 0.87, 0.86, 0.86, 0.79, 0.71, 0.79],
      [0.89, 0.90, 0.93, 0.94, 0.93, 0.92, 0.93, 0.93, 0.90, 0.92, 0.89, 0.93, 0.92, 0.92, 0.94, 0.93, 0.89, 0.92, 0.90, 0.91, 0.90, 0.90, 0.89, 0.90, 0.91, 0.90, 0.92, 0.89, 0.85, 0.82, 0.77, 0.75],
      [0.94, 0.92, 0.92, 0.94, 0.93, 0.93, 0.94, 0.91, 0.92, 0.91, 0.95, 0.95, 0.95, 0.92, 0.94, 0.93, 0.92, 0.93, 0.94, 0.93, 0.92, 0.91, 0.93, 0.92, 0.93, 0.91, 0.92, 0.90, 0.88, 0.88, 0.79, 0.80],
      [0.95, 0.95, 0.94, 0.93, 0.94, 0.94, 0.94, 0.94, 0.96, 0.95, 0.95, 0.94, 0.95, 0.95, 0.95, 0.93, 0.95, 0.94, 0.93, 0.93, 0.94, 0.91, 0.92, 0.93, 0.94, 0.93, 0.91, 0.90, 0.90, 0.88, 0.84, 0.79],
      [0.95, 0.96, 0.96, 0.95, 0.95, 0.94, 0.93, 0.94, 0.94, 0.96, 0.95, 0.95, 0.96, 0.95, 0.94, 0.95, 0.95, 0.95, 0.95, 0.95, 0.95, 0.93, 0.93, 0.94, 0.94, 0.93, 0.93, 0.94, 0.92, 0.90, 0.85, 0.81],
      [0.97, 0.96, 0.96, 0.97, 0.97, 0.97, 0.95, 0.96, 0.97, 0.97, 0.96, 0.96, 0.95, 0.96, 0.96, 0.97, 0.97, 0.98, 0.97, 0.96, 0.97, 0.96, 0.94, 0.95, 0.96, 0.97, 0.96, 0.96, 0.96, 0.93, 0.89, 0.83],
      [0.98, 0.98, 0.97, 0.98, 0.97, 0.99, 0.98, 0.98, 0.97, 0.97, 0.98, 0.98, 0.97, 0.96, 0.97, 0.97, 0.97, 0.98, 0.98, 0.99, 0.99, 0.97, 0.98, 0.96, 0.96, 0.97, 0.98, 0.96, 0.95, 0.93, 0.90, 0.85],
      [0.97, 0.98, 0.98, 0.98, 0.97, 0.97, 0.97, 0.98, 0.98, 0.97, 0.97, 0.98, 0.97, 0.98, 0.96, 0.96, 0.96, 0.96, 0.97, 0.98, 0.98, 0.96, 0.97, 0.96, 0.96, 0.96, 0.97, 0.95, 0.95, 0.92, 0.88, 0.88],
      [0.98, 0.98, 0.98, 0.98, 0.97, 0.97, 0.97, 0.97, 0.97, 0.97, 0.97, 0.97, 0.97, 0.98, 0.97, 0.98, 0.97, 0.98, 0.98, 0.98, 0.97, 0.96, 0.95, 0.95, 0.96, 0.97, 0.97, 0.97, 0.96, 0.95, 0.88, 0.89],
      [0.99, 0.98, 0.99, 0.98, 0.98, 0.98, 0.99, 0.99, 0.98, 0.98, 0.98, 0.99, 0.98, 0.98, 0.98, 0.98, 0.98, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.98, 0.97, 0.98, 0.98, 0.98, 0.97, 0.96, 0.95, 0.91],
      [0.99, 0.99, 0.99, 0.99, 0.99, 0.98, 0.98, 0.99, 0.99, 0.99, 0.99, 0.99, 0.98, 0.99, 0.99, 0.99, 0.99, 0.98, 0.98, 0.98, 0.99, 0.99, 0.99, 0.99, 0.99, 0.98, 0.99, 0.97, 0.97, 0.96, 0.94, 0.93],
      [0.99, 0.99, 0.99, 0.99, 0.98, 0.98, 0.98, 0.99, 0.98, 0.98, 0.99, 0.99, 0.99, 0.99, 0.99, 0.98, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.98, 0.98, 0.98, 0.98, 0.99, 0.98, 0.98, 0.97, 0.93, 0.92],
      [0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.98, 0.98, 0.98, 0.99, 0.99, 0.99, 0.98, 0.98, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.96, 0.95, 0.89],
      [0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.98, 0.99, 0.99, 0.98, 0.99, 0.99, 0.99, 0.99, 0.98, 0.98, 0.99, 0.98, 0.98, 0.98, 0.97, 0.93, 0.90],
      [0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.98, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.98, 0.99, 0.98, 0.99, 0.99, 0.99, 0.98, 0.97, 0.96, 0.94, 0.93, 0.90],
      [0.98, 0.98, 0.97, 0.99, 0.98, 0.99, 0.98, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.98, 0.99, 0.99, 0.99, 0.98, 0.99, 0.99, 0.99, 0.99, 0.99, 0.98, 0.95, 0.94, 0.92]
    ],
    "MBPP": [
      [0.87, 0.98, 0.98, 0.93, 0.85, 0.89, 0.90, 0.80, 0.74, 0.74, 0.74, 0.78, 0.79, 0.76, 0.80, 0.82, 0.84, 0.87, 0.86, 0.86, 0.84, 0.85, 0.85, 0.90, 0.88, 0.88, 0.85, 0.87, 0.84, 0.80, 0.68, 0.69],
      [0.92, 0.91, 0.93, 0.92, 0.95, 0.93, 0.94, 0.92, 0.95, 0.95, 0.94, 0.93, 0.94, 0.92, 0.94, 0.93, 0.94, 0.95, 0.95, 0.94, 0.94, 0.94, 0.92, 0.90, 0.90, 0.88, 0.89, 0.87, 0.85, 0.81, 0.75, 0.75],
      [0.91, 0.94, 0.93, 0.95, 0.93, 0.94, 0.92, 0.93, 0.91, 0.94, 0.95, 0.93, 0.90, 0.89, 0.90, 0.88, 0.89, 0.86, 0.87, 0.84, 0.85, 0.86, 0.84, 0.84, 0.75, 0.78, 0.76, 0.75, 0.74, 0.70, 0.62, 0.63],
      [0.89, 0.90, 0.92, 0.92, 0.93, 0.92, 0.91, 0.93, 0.91, 0.92, 0.93, 0.90, 0.90, 0.90, 0.89, 0.91, 0.89, 0.91, 0.91, 0.92, 0.90, 0.91, 0.91, 0.89, 0.86, 0.88, 0.84, 0.83, 0.81, 0.81, 0.76, 0.68],
      [0.94, 0.94, 0.93, 0.94, 0.94, 0.94, 0.96, 0.94, 0.94, 0.95, 0.95, 0.95, 0.94, 0.96, 0.93, 0.94, 0.94, 0.94, 0.94, 0.95, 0.94, 0.95, 0.94, 0.93, 0.93, 0.91, 0.91, 0.92, 0.90, 0.91, 0.84, 0.73],
      [0.95, 0.95, 0.96, 0.95, 0.96, 0.96, 0.97, 0.96, 0.95, 0.96, 0.95, 0.97, 0.97, 0.97, 0.96, 0.96, 0.96, 0.96, 0.97, 0.97, 0.98, 0.96, 0.94, 0.96, 0.97, 0.96, 0.94, 0.95, 0.92, 0.91, 0.87, 0.84],
      [0.96, 0.96, 0.97, 0.96, 0.97, 0.97, 0.97, 0.97, 0.97, 0.97, 0.97, 0.96, 0.96, 0.96, 0.96, 0.96, 0.95, 0.95, 0.95, 0.96, 0.96, 0.95, 0.95, 0.94, 0.95, 0.96, 0.95, 0.93, 0.91, 0.93, 0.88, 0.84],
      [0.97, 0.97, 0.96, 0.97, 0.98, 0.96, 0.97, 0.96, 0.97, 0.98, 0.98, 0.97, 0.98, 0.97, 0.97, 0.97, 0.98, 0.97, 0.97, 0.98, 0.98, 0.98, 0.98, 0.97, 0.97, 0.96, 0.96, 0.97, 0.95, 0.95, 0.91, 0.91],
      [0.98, 0.98, 0.98, 0.98, 0.99, 0.98, 0.98, 0.96, 0.97, 0.97, 0.97, 0.98, 0.98, 0.98, 0.97, 0.97, 0.97, 0.95, 0.96, 0.97, 0.96, 0.95, 0.94, 0.95, 0.95, 0.95, 0.94, 0.95, 0.94, 0.92, 0.89, 0.86],
      [0.96, 0.96, 0.97, 0.97, 0.97, 0.99, 0.98, 0.98, 0.98, 0.98, 0.98, 0.98, 0.98, 0.98, 0.98, 0.98, 0.98, 0.97, 0.97, 0.97, 0.97, 0.97, 0.98, 0.96, 0.96, 0.95, 0.96, 0.96, 0.96, 0.94, 0.87, 0.86],
      [0.98, 0.99, 0.97, 0.98, 0.98, 0.99, 0.98, 0.98, 0.99, 0.98, 0.99, 0.98, 0.98, 0.97, 0.97, 0.96, 0.98, 0.97, 0.97, 0.96, 0.97, 0.99, 0.98, 0.98, 0.97, 0.97, 0.96, 0.96, 0.96, 0.95, 0.91, 0.86],
      [0.99, 0.98, 0.98, 0.98, 0.98, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.98, 0.98, 0.98, 0.98, 0.97, 0.98, 0.98, 0.98, 0.98, 0.98, 0.98, 0.98, 0.99, 0.97, 0.98, 0.96, 0.97, 0.96, 0.95, 0.90, 0.88],
      [0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.98, 0.99, 0.98, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.98, 0.99, 0.98, 0.99, 0.98, 0.98, 0.93, 0.94, 0.95, 0.95, 0.89, 0.88],
      [0.98, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.98, 0.99, 0.99, 0.99, 0.98, 0.99, 0.99, 0.99, 0.98, 0.98, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.97, 0.97, 0.95, 0.94, 0.91, 0.91],
      [0.98, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.98, 0.98, 0.99, 0.98, 0.99, 0.98, 0.99, 0.99, 0.98, 0.98, 0.96, 0.91, 0.90],
      [0.99, 0.98, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.98, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.98, 0.99, 0.98, 0.99, 0.99, 0.98, 0.99, 0.99, 0.99, 0.98, 0.98, 0.98, 0.95, 0.90, 0.90]
    ]
  };

  /* ---------- 1. Confidence by block and step ---------- */
  function confidence(root) {
    var NAMES = Object.keys(CONF), LO = 0.37, controls = h("div", "fig-controls", root);
    K.choices(controls, "Dataset", NAMES, function (i) { name = NAMES[i]; block = 0; clock = 0; draw(width); });
    var stage = h("div", "", root), read = h("div", "fig-read", root);
    var slide = h("label", "", root, "");
    var range = h("input", "", slide);
    K.set(range, { type: "range", min: 0, step: 1, "aria-label": "Block" });
    var name = NAMES[0], block = 0, clock = 0, width = 0, ui = null;
    /* Same direction as the paper: lighter means more confident. */
    function color(v) {
      var t = K.clip((v - LO) / (1 - LO), 0, 1);
      return t < 0.5 ? K.mix([23, 43, 84], [79, 127, 214], t * 2) : K.mix([79, 127, 214], [240, 245, 253], t * 2 - 1);
    }
    function draw(w) {
      width = w;
      var data = CONF[name], nb = data.length, ns = data[0].length, W = Math.max(w, 280);
      var L = 40, R = 6, pw = W - L - R, top = 22, mh = 224, rh = mh / nb, cw = pw / ns;
      var ly = top + mh + 46, lh = 96, H = ly + lh + 38, r, c;
      stage.innerHTML = "";
      range.max = nb - 1;
      var g = s("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": "Heatmap of mean token confidence for " + name + " by block and step, and the confidence of the selected block over its steps. Confidence varies across blocks and steps." }, stage);
      function text(x, y, str, anchor) { return s("text", { x: x, y: y, "text-anchor": anchor || "start", "font-size": 12.5, fill: C.grey }, g, str); }
      text(L, 12, "Each row is a block, each column a step");
      for (r = 0; r < nb; r++) for (c = 0; c < ns; c++)
        s("rect", { x: L + c * cw, y: top + r * rh, width: cw + 0.3, height: rh + 0.3, fill: color(data[r][c]) }, g);
      [0, nb / 4, nb / 2, 3 * nb / 4, nb - 1].forEach(function (b) { text(L - 7, top + (b + 0.5) * rh + 4.5, String(b), "end"); });
      var sel = s("rect", { x: L - 1, width: pw + 2, height: rh + 1, fill: "none", stroke: C.ink, "stroke-width": 2 }, g);

      function X(i) { return L + (i + 0.5) * cw; }
      function Y(v) { return ly + lh * (1 - (v - 0.4) / 0.6); }
      [0.4, 0.6, 0.8, 1].forEach(function (v) {
        s("line", { x1: L, x2: L + pw, y1: Y(v), y2: Y(v), stroke: C.line }, g);
        text(L - 7, Y(v) + 4.5, v.toFixed(1), "end");
      });
      function path(row) { return row.map(function (v, i) { return (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1); }).join(""); }
      var title = text(L, ly - 13, "");
      data.forEach(function (row) { s("path", { d: path(row), fill: "none", stroke: C.grey, "stroke-width": 1, opacity: 0.16 }, g); });
      var line = s("path", { fill: "none", stroke: C.Ltext, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
      var every = ns > 8 ? (W < 460 ? 10 : 5) : 1;
      for (c = 0; c < ns; c += every) text(X(c), ly + lh + 18, String(c), "middle");
      text(L + pw, ly + lh + 34, "step", "end");
      g.style.touchAction = "pan-y";
      g.addEventListener("pointermove", at);
      g.addEventListener("pointerdown", at);
      function at(e) {
        if (e.type === "pointermove" && e.pointerType !== "mouse") return;
        var b = g.getBoundingClientRect(), y = (e.clientY - b.top) * H / b.height, q = Math.floor((y - top) / rh);
        if (q >= 0 && q < nb) { play.stop(); block = q; paint(); }
      }
      ui = { data: data, sel: sel, line: line, path: path, title: title, top: top, rh: rh };
      paint();
    }
    function paint() {
      var row = ui.data[block], mean = row.reduce(function (a, b) { return a + b; }, 0) / row.length;
      ui.sel.setAttribute("y", ui.top + block * ui.rh - 0.5);
      ui.line.setAttribute("d", ui.path(row));
      ui.title.textContent = "Confidence of block " + block + " at each step";
      range.value = block;
      read.textContent = name + ", block " + block + ": mean confidence " + mean.toFixed(2) + ", from " + Math.min.apply(null, row).toFixed(2) + " to " + Math.max.apply(null, row).toFixed(2);
    }
    var ramp = [0.4, 0.55, 0.7, 0.85, 1].map(color).join(",");
    h("div", "fig-key", root, '<span>0.4<i style="width:7em;background:linear-gradient(90deg,' + ramp + ')"></i>1.0 mean confidence</span>');
    range.addEventListener("input", function () { play.stop(); block = +range.value; paint(); });
    var play = K.player(root, controls, function (dt) {
      clock += dt;
      if (clock < 0.55) return;
      clock = 0;
      block = (block + 1) % ui.data.length;
      paint();
    });
    K.onWidth(stage, draw);
  }

  /* ---------- 2. Softmax latency ---------- */
  function latency(root) {
    /* The full vocabulary is "about 50K" in the paper; its x position is read from the figure. */
    var P = [[50, 6.8], [100, 4.6], [200, 4.7], [500, 5.1], [1000, 5.8], [48700, 49.4]];
    var controls = h("div", "fig-controls", root), m = 0, goal = 0, pick = 5, frame = 0, ui = null;
    K.choices(controls, "Latency axis", ["Linear latency axis", "Log axis"], function (i) {
      goal = i;
      if (K.reduced) { m = goal; paint(); return; }
      cancelAnimationFrame(frame);
      var from = m, t0 = performance.now();
      (function go(now) {
        var t = K.clip((now - t0) / 500, 0, 1);
        m = K.lerp(from, goal, K.ease(t));
        paint();
        if (t < 1) frame = requestAnimationFrame(go);
      })(t0);
    });
    var stage = h("div", "", root), read = h("div", "fig-read", root);
    function label(i) { return i === 5 ? "Full vocabulary, about 50K tokens" : "Top " + P[i][0].toLocaleString("en-US") + " tokens"; }
    function draw(w) {
      var W = Math.max(w, 280), H = 270, L = 40, R = 26, T = 26, B = 46, pw = W - L - R, ph = H - T - B;
      stage.innerHTML = "";
      var g = s("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": "Line chart of softmax latency against the number of tokens. Latency stays between 4.6 and 6.8 microseconds up to 1000 tokens and reaches 49.4 microseconds for the full vocabulary." }, stage);
      var x0 = Math.log10(35), x1 = Math.log10(60000);
      function X(v) { return L + pw * (Math.log10(v) - x0) / (x1 - x0); }
      function Y(v) {
        var lin = v / 50, log = (Math.log10(v) - Math.log10(4)) / (Math.log10(50) - Math.log10(4));
        return T + ph * (1 - K.lerp(lin, log, m));
      }
      function text(x, y, str, anchor, more) { return s("text", Object.assign({ x: x, y: y, "text-anchor": anchor || "start", "font-size": 12.5, fill: C.grey }, more || {}), g, str); }
      s("rect", { x: X(35), y: T, width: X(1000) - X(35), height: ph, fill: "#e9effa" }, g);
      text((X(35) + X(1000)) / 2, T + 18, "CadLLM's range for V", "middle", { fill: C.Ltext });
      var ticks = [5, 10, 20, 50].map(function (v) {
        return { v: v, line: s("line", { x1: L, x2: L + pw, stroke: C.line }, g), text: text(L - 7, 0, String(v), "end") };
      });
      text(0, 12, "Latency per softmax, \u00b5s");
      s("line", { x1: L, x2: L + pw, y1: T + ph, y2: T + ph, stroke: C.ink }, g);
      [100, 1000, 10000].forEach(function (v) { text(X(v), T + ph + 18, v.toLocaleString("en-US"), "middle"); });
      text(L + pw, T + ph + 38, "tokens in the softmax, log scale", "end");
      var line = s("path", { fill: "none", stroke: C.L, "stroke-width": 2.2 }, g);
      var dots = P.map(function () { return s("circle", { stroke: "#fff", "stroke-width": 1.5 }, g); });
      var tag = text(0, 0, "", "middle", { fill: C.ink, "font-weight": 600, "font-size": 13.5 });
      function at(e) {
        var b = g.getBoundingClientRect(), x = (e.clientX - b.left) * W / b.width, best = 0;
        P.forEach(function (p, i) { if (Math.abs(X(p[0]) - x) < Math.abs(X(P[best][0]) - x)) best = i; });
        pick = best; paint();
      }
      g.addEventListener("pointermove", at);
      g.addEventListener("pointerdown", at);
      ui = { X: X, Y: Y, ticks: ticks, line: line, dots: dots, tag: tag, base: T + ph };
      paint();
    }
    function paint() {
      ui.ticks.forEach(function (t) {
        var y = ui.Y(t.v);
        K.set(t.line, { y1: y, y2: y });
        t.text.setAttribute("y", y + 4.5);
      });
      ui.line.setAttribute("d", P.map(function (p, i) { return (i ? "L" : "M") + ui.X(p[0]).toFixed(1) + " " + ui.Y(p[1]).toFixed(1); }).join(""));
      ui.dots.forEach(function (d, i) { K.set(d, { cx: ui.X(P[i][0]), cy: ui.Y(P[i][1]), r: i === pick ? 7 : 5, fill: i === pick ? C.Ltext : C.L }); });
      K.set(ui.tag, { x: ui.X(P[pick][0]), y: ui.Y(P[pick][1]) - 12 });
      ui.tag.textContent = P[pick][1];
      read.textContent = label(pick) + ": " + P[pick][1] + " \u00b5s" + (pick === 5 ? ", " + (49.4 / 5.8).toFixed(1) + "\u00d7 the top 1,000" : "");
    }
    K.onWidth(stage, draw);
  }

  /* ---------- 3. Calibrating on one question (OSDT) ---------- */
  function oneShot(root) {
    var DATA = window.OSDT_DATA, NAMES = Object.keys(DATA), sets = {};
    /* Decode one dataset: confidence rows, and the thresholds each row gives, min(confidence, cap) * (1 - slack). */
    function load(name) {
      if (sets[name]) return sets[name];
      var d = DATA[name], rows = [], th = [], i, r, c;
      for (i = 0; i < d.v.length; i += d.n) {
        r = [];
        for (c = 0; c < d.n; c++) { var k = d.v.charCodeAt(i + c); r.push((k > 92 ? k - 36 : k - 35) / 80); }
        rows.push(r);
        th.push(r.map(function (v) { return Math.min(v, d.cap) * (1 - d.slack); }));
      }
      return (sets[name] = { rows: rows, th: th, n: d.n, unit: name === "GPQA" ? "step" : "block" });
    }
    var controls = h("div", "fig-controls", root), name = NAMES[0], pick = 0, clock = 0, width = 0, ui = null;
    K.choices(controls, "Dataset", NAMES, function (i) { name = NAMES[i]; pick = 0; clock = 0; draw(width); });
    var stage = h("div", "plot", root), read = h("div", "fig-read", root), range = h("input", "", root);
    K.set(range, { type: "range", min: 1, step: 1, "aria-label": "Question used for calibration" });
    function draw(w) {
      width = w;
      var D = load(name), W = Math.max(w, 280), L = 40, R = 8, T = 26, ph = 210, H = T + ph + 42, pw = W - L - R, n = D.n;
      stage.innerHTML = "";
      range.max = D.rows.length;
      function X(i) { return L + pw * i / (n - 1); }
      function Y(v) { return T + ph * (1 - v); }
      var cv = h("canvas", "", stage), dpr = Math.min(window.devicePixelRatio || 1, 2), ctx = cv.getContext("2d");
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);
      ctx.strokeStyle = C.grey; ctx.lineWidth = 1; ctx.lineJoin = "bevel"; ctx.globalAlpha = K.clip(22 / D.rows.length, 0.03, 0.14);
      D.rows.forEach(function (r) {
        ctx.beginPath();
        r.forEach(function (v, i) { ctx[i ? "lineTo" : "moveTo"](X(i), Y(v)); });
        ctx.stroke();
      });
      var g = s("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": "Confidence curves of all " + D.rows.length + " " + name + " questions, with the curve of the calibration question and the thresholds it gives. The thresholds barely change from one calibration question to another." }, stage);
      function text(x, y, str, anchor) { return s("text", { x: x, y: y, "text-anchor": anchor || "start", "font-size": 12.5, fill: C.grey }, g, str); }
      text(0, 12, "Confidence");
      [0, 0.25, 0.5, 0.75, 1].forEach(function (v) {
        s("line", { x1: L, x2: L + pw, y1: Y(v), y2: Y(v), stroke: v ? C.line : C.ink, "stroke-width": v ? 0.7 : 1 }, g);
        text(L - 7, Y(v) + 4.5, String(v), "end");
      });
      var every = n > 64 ? 32 : n > 16 ? 8 : 4;
      for (var i = 0; i < n; i += every) text(X(i), T + ph + 18, String(i), "middle");
      text(L + pw, T + ph + 36, D.unit, "end");
      var line = s("path", { fill: "none", stroke: C.Ltext, "stroke-width": 2, "stroke-linejoin": "round" }, g);
      var thr = s("path", { fill: "none", stroke: C.H, "stroke-width": 2, "stroke-dasharray": "5 3", "stroke-linejoin": "round" }, g);
      ui = { D: D, line: line, thr: thr, path: function (r) { return r.map(function (v, i) { return (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1); }).join(""); } };
      paint();
    }
    function paint() {
      var D = ui.D, t = D.th[pick], sum = 0;
      D.th.forEach(function (o) { for (var i = 0; i < D.n; i++) sum += Math.abs(o[i] - t[i]); });
      ui.line.setAttribute("d", ui.path(D.rows[pick]));
      ui.thr.setAttribute("d", ui.path(t));
      range.value = pick + 1;
      read.textContent = "Calibrated on question " + (pick + 1) + " of " + D.rows.length.toLocaleString("en-US") + ": thresholds differ from the other questions' by " + (sum / D.n / (D.rows.length - 1)).toFixed(3) + " on average";
    }
    range.addEventListener("input", function () { play.stop(); pick = range.value - 1; paint(); });
    h("div", "fig-key", root, '<span><i style="background:#cfccc4"></i>every question</span><span><i style="background:' + C.Ltext + '"></i>calibration question</span><span><i style="background:' + C.H + '"></i>thresholds it gives</span>');
    var play = K.player(root, controls, function (dt) {
      clock += dt;
      if (clock < 0.8) return;
      clock = 0;
      pick = (pick + 1) % ui.D.rows.length;
      paint();
    });
    K.onWidth(stage, draw);
  }

  /* ---------- 4. The controller ---------- */
  /* Rules and ranges: Section 3, Algorithm 1 and the LLaDA hyperparameter table of the paper.
     The phase and confidence factors of V follow llada/cadllm_generate.py in the released code. */
  var B = [4, 64], S = [24, 90], V = [35, 1000], TAU = [0.4, 0.85], V0 = 100, N = 256;
  function blockSize(c) { return Math.floor(K.clip(B[0] + (B[1] - B[0]) * c, B[0], B[1])); }
  function steps(c) { return Math.round(K.clip(S[0] + (S[1] - S[0]) * (1 - c), S[0], S[1])); }
  function vocab(c, g) {
    var phase = g < 0.2 ? V[1] * 0.8 : g < 0.7 ? V0 * 0.7 : V0 * 0.9;
    var f = c < 0.3 ? 1.5 : c < 0.6 ? 1.2 : c > 0.8 ? 0.8 : 1;
    return Math.floor(K.clip(phase * f, V[0], V[1]));
  }
  function threshold(g) { return TAU[1] * (1 - g) + TAU[0] * g; }

  function controller(root) {
    var controls = h("div", "fig-controls", root);
    var label = h("label", "fig-conf", controls, "Mean confidence <i>c&#772;</i> = <span></span>"), shown = label.querySelector("span");
    var range = h("input", "", root);
    K.set(range, { type: "range", min: 0, max: 1, step: 0.01, "aria-label": "Mean confidence" });
    var rows = h("div", "fig-policies", root), ui = {};
    [["B", "Block size", "B", B], ["S", "Step budget", "S", S], ["V", "Vocabulary", "V", V], ["T", "Threshold", "\u03c4", TAU]].forEach(function (d) {
      var row = h("div", "", rows);
      h("span", "", row, d[1] + " <i>" + d[2] + "</i>");
      var bar = h("b", "", row, "<em></em>");
      ui[d[0]] = { fill: bar.firstChild, value: h("span", "", row), lo: d[3][0], hi: d[3][1] };
    });
    var stage = h("div", "fig-tokens", root), read = h("div", "fig-read", root), cells = [], i;
    var COLS = 32, svg = s("svg", { viewBox: "0 0 640 160", role: "img", "aria-label": "A sequence of 256 tokens being decoded block by block. High confidence gives large blocks that commit in few passes; low confidence gives small blocks that need many." }, stage);
    for (i = 0; i < N; i++) cells.push(s("rect", { x: (i % COLS) * 20 + 1, y: Math.floor(i / COLS) * 20 + 1, width: 17.5, height: 17.5, rx: 2 }, svg));

    var c = 0.4, auto = true, wave = 0, hold = 0, clock = 0, done, pos, size, budget, pass, passes, blocks, conf;
    function reset() { done = []; pos = 0; size = 0; passes = 0; blocks = 0; hold = 0; for (var k = 0; k < N; k++) done.push(false); begin(); }
    function progress() { return pos / N; }
    function begin() {
      size = Math.min(blockSize(c), N - pos);
      budget = steps(c);
      pass = 0;
      blocks++;
      conf = [];
      for (var k = 0; k < size; k++) conf.push(K.clip(c + (Math.random() - 0.5) * 0.4, 0.02, 0.99));
    }
    /* One forward pass: commit every masked token whose confidence reaches the threshold. */
    function forward() {
      var tau = threshold(progress()), left = 0, best = -1, any = false, k;
      pass++; passes++;
      for (k = 0; k < size; k++) {
        if (done[pos + k]) continue;
        if (conf[k] >= tau || pass >= budget) { done[pos + k] = true; any = true; }
        else { left++; if (best < 0 || conf[k] > conf[best]) best = k; }
      }
      if (!any && best >= 0) { done[pos + best] = true; left--; }
      for (k = 0; k < size; k++) conf[k] = 1 - (1 - conf[k]) * 0.92;
      if (!left) {
        pos += size;
        if (pos < N) begin(); else size = 0;
      }
    }
    function policies() {
      var g = Math.min(progress(), 1), v = { B: blockSize(c), S: steps(c), V: vocab(c, g), T: threshold(g) };
      for (var k in v) {
        ui[k].fill.style.width = 100 * (v[k] - ui[k].lo) / (ui[k].hi - ui[k].lo) + "%";
        ui[k].value.textContent = k === "T" ? v[k].toFixed(2) : v[k];
      }
      shown.textContent = c.toFixed(2);
      range.value = c;
    }
    function paint() {
      for (var k = 0; k < N; k++) {
        var on = k >= pos && k < pos + size;
        K.set(cells[k], { fill: done[k] ? C.L : on ? "#d3e0f7" : "#efede8", stroke: on ? C.Ltext : "none", "stroke-width": 1.2 });
      }
      var n = done.filter(Boolean).length;
      read.textContent = n + " of " + N + " tokens, " + passes + " forward passes, " + blocks + (blocks === 1 ? " block" : " blocks");
      policies();
    }
    range.addEventListener("input", function () { auto = false; c = +range.value; policies(); });
    K.player(root, controls, function (dt) {
      if (auto) {
        wave += dt;
        c = Math.round(100 * (0.62 - 0.3 * Math.cos(wave * 0.75))) / 100;
        policies();
      }
      clock += dt;
      if (clock < 0.1) return;
      clock = 0;
      if (pos >= N) { if (++hold > 14) reset(); else return; }
      else forward();
      paint();
    });
    reset();
    if (K.reduced) { c = 0.6; begin(); blocks = 1; }
    paint();
    h("div", "fig-key", root, '<span><i style="background:' + C.L + '"></i>committed</span><span><i style="background:#d3e0f7;box-shadow:inset 0 0 0 1.2px ' + C.Ltext + '"></i>masked, in the current block</span><span><i style="background:#efede8"></i>not reached yet</span>');
  }

  confidence(document.getElementById("fig-confidence"));
  latency(document.getElementById("fig-latency"));
  oneShot(document.getElementById("fig-osdt"));
  controller(document.getElementById("fig-controller"));
})();
