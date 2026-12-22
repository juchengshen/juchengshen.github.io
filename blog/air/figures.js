/* Interactive figures for "One Model, Two Roles". */
(function () {
  "use strict";
  var K = window.FigKit, s = K.s, h = K.h, C = K.C;

  /* Boards and mazes are the decoded states in the paper's figures, cell by cell. Order: z_H, z_H, z_L, z_L.
     Attention weights are read back from the paper's heatmap, so they are approximate. */
  var SUDOKU = {
    "air": [
      "598461273/731528496/264397581/879632145/426159738/153874962/615943827/342785619/987216354",
      "598461273/731528496/264397581/879632145/426159738/153874962/615943827/342785619/987216354",
      "5.8461273/73152.496/2643975.1/879632.45/426159738/15.874962/615.43827/342.85619/9.7216354",
      "598461273/73152.496/2643975.1/879632.45/426159738/15.874962/615943827/342785619/9.7216354"
    ],
    "sym": [
      "595461273/731528496/464397581/679832145/124659738/853174962/516943827/342785619/987216354",
      "595461273/731528496/462397581/679832145/124659738/153174962/515943827/342785619/987216354",
      "595461273/731528496/462397581/679832145/124659738/153174962/516943827/342785619/987216354",
      "598461273/731528496/262397581/679832145/124654738/153174962/615943827/346785619/987216354"
    ]
  };
  /* # wall, space open path, o solution path, ? undecided, G goal, S start */
  var MAZE = [
    [
      " ## #      #  #   ### #       ",
      "#  # ##     #  # # # #  #     ",
      "     ooo  ### ### #  ##    ## ",
      "    #o#ooo  #  #    ##    # # ",
      "# # oo# #oo##     #   #     # ",
      "  ooo## ##oo ##  # ## #   ##  ",
      "  o# ## # #o  #  #   ##  ##   ",
      " #oo##### #ooooo #     # #    ",
      " ##o  #    #  #o##      # #   ",
      "## ooo # ## ## oo  ### #      ",
      "   ##ooo   ##  #oo########    ",
      "  #   #oooo ##  #o # oooo    #",
      " # # # ###o#  ## ooooo##oo #  ",
      "   ## # ##o### ##    #  #o  # ",
      "  # ooooooo#  ## #    # oo #  ",
      "  # G# ###   #####   ## o# ## ",
      "  ##  ##     ## ###   # o     ",
      "## ##    ### #       ## o    #",
      "#   #####  # # #   # ##o      ",
      " #  # #   #### #  #   # o     ",
      "  #    #    ## #     ###o# ## ",
      "    #    # # ####  ##   o#####",
      "  #   #    # # #####   #o #   ",
      "  #   ##   ###   # # ###o     ",
      "  S  #       #  ##  #  #o   # ",
      "# oooooo # #    #      oo## # ",
      "##  ###oooooo  # ##   oo##  # ",
      "   #    #  #oo#ooo# ##o### ## ",
      "# #  #      #o#o#o ##oo     # ",
      "#  #      ## ooo#ooooo# #  # #"
    ],
    [
      " ## #      #  #   ### #       ",
      "#  # ##     #  # # # #  #     ",
      "     ooo  ### ### #  ##    ## ",
      "    #o#ooo  #  #    ##    # # ",
      "# # oo# #oo##     #   #     # ",
      "  ooo## ##oo ##  # ## #   ##  ",
      "  o# ## # #o  #  #   ##  ##   ",
      " #oo##### #ooooo #     # #    ",
      " ##o  #    #  #o##      # #   ",
      "## ooo # ## ## oo  ### #      ",
      "   ##ooo   ##  #oo########    ",
      "  #   #oooo ##  #o # oooo    #",
      " # # # ###o#  ## ooooo##oo #  ",
      "   ## # ##o### ##    #  #o  # ",
      "  # ooooooo#  ## #    # oo #  ",
      "  # G# ###   #####   ## o# ## ",
      "  ##  ##     ## ###   # o     ",
      "## ##    ### #       ## o    #",
      "#   #####  # # #   # ## o     ",
      " #  # #   #### #  #   # o     ",
      "  #    #    ## #     ###o# ## ",
      "    #    # # ####  ##   o#####",
      "  #   #    # # #####   #o #   ",
      "  #   ##   ###   # # ###o     ",
      "  S  #       #  ##  #  #o   # ",
      "# oooooo # #    #      oo## # ",
      "##  ###oooooo  # ##   oo##  # ",
      "   #    #  #oo#ooo# ##o### ## ",
      "# #  #      #o#o#o ##oo     # ",
      "#  #      ## ooo#ooooo# #  # #"
    ],
    [
      "#??#?######?##?###???#?#######",
      "?##?#?? ####?##?#?#?#?S#?###  ",
      "#####ooo##???#???#?##??##  ?? ",
      "####?o?ooo##? #?#  #??    ?#? ",
      "?#?#oo? ?oo?? ## #? ##?     ? ",
      "##ooo?? ??oo#??# ?#??#?   ??# ",
      "##o? ??#?#?o##?  ?###??  ??#  ",
      "#?oo?????#?ooooo#?#####? ?#   ",
      "#??o##?####?  ?o?? ## ##?#?   ",
      "?? ooo#?#??#?? oo##???#?SS#   ",
      "   ??ooo###??##?oo????????#   ",
      " S?SS ?oooo#??##?o#? oooo    ?",
      " ?#? ? ???o?##?? ooooo??oo ?  ",
      "  #??#?#??o???#??    ?# ?o #? ",
      "  ? ooooooo?##??#?   #? oo ?S ",
      "  ? G? ???   ?????   ?? o? ?? ",
      "  ??  ??    #??#???  #? o     ",
      "??#??    ??? ?#      ?? o    ?",
      "?###?????##? ? ?   ? ?? o    #",
      "#?##?#?###???? ?  ?# #? o     ",
      "##?####?####?? ?     ???o? ?? ",
      " ###?#  #?#?#???? #??GG o?????",
      " #?###?### ?#?#?????S##?o#?###",
      " #?  #??   ???###?#? ???o     ",
      "  G #?##   ##?##??##?##?o   ?#",
      "? oooooo ?#?#  #?S  ## oo?? ? ",
      "??  ???oooooo##?#?? # oo??  ? ",
      "   ?G   ?  ?oo?ooo? ??o??? ?? ",
      "? ?  ?     #?o?o?o#??oo    #?#",
      "? #?    ##?? ooo?ooooo?#?##?#?"
    ],
    [
      "#??#?######?##?###???#?###### ",
      "?##?#??#####?##?#?#?#?S#?#### ",
      "#####ooo##???#???#?##??####?? ",
      "####?o?ooo##? #?#  #??    ?#? ",
      "?#?#oo? ?oo?? ####?###?   ##? ",
      " #ooo?? ??oo#??##?#??#? ##??# ",
      " #o?S??#?#?o##?  ?###??  ??#  ",
      "#?oo?????#?ooooo#?#####?#?##  ",
      "#??o##?####? #?o?? #####?#?   ",
      "?? ooo#?#?? ?? oo##???#?###   ",
      "   ??ooo###??##?o#????????#   ",
      "  ?S  ?oooo#??# ?o#? oooo    ?",
      " ?#? ? ???o?# ?? ooooo??oo ?  ",
      "  #??#? ??o???#??    ?# ?o #? ",
      "  ? ooooooo?##??#?    ? oo ?# ",
      " #? G? ???   ?????   ?? o? ?? ",
      "  ??  ??     ??#???  #? o     ",
      "??#??    ??? ?#      ?? o    ?",
      "?###?????##? ?#?   ? ?? o    #",
      "#?##?#?###???? ?  ?  #? o     ",
      " #?####?####?? ?    #???o? ?? ",
      "    ?#  #?#?#????##??## o?????",
      "  ?###?# ##?#?#?????S##?o#?## ",
      "  ?  #??  #???###?#?o???o     ",
      "  ? #?#   ###?##??##?##?o   ? ",
      "? oooooo#?#?#  #?   #  oo??#? ",
      "??  ???oooooo##?#?? # oo??  ? ",
      "   ?G   ?  ?oo?ooo? ??o??? ?? ",
      "? ?# ?      ?o?o?o#??oo    #?#",
      "? #?    ##?? ooo?ooooo? ? #?#?"
    ]
  ];
  var ATT = {
    L: [
      [0.005, 0.002, 0.004, 0.002, 0.002, 0.002, 0.004, 0.002, 0.007],
      [0.002, 0.002, 0.022, 0.087, 0.106, 0.468, 0.002, 0.002, 0.002],
      [0.004, 0.029, 0.002, 0.002, 0.002, 0.073, 0.004, 0.002, 0.002],
      [0.002, 0.004, 0.002, 0.009, 0.002, 0.022, 0.002, 0.02, 0.007],
      [0.002, 0.009, 0.002, 0.005, 0.002, 0.022, 0.002, 0.005, 0.002],
      [0.002, 0.002, 0.004, 0.002, 0.002, 0.002, 0.002, 0.01, 0.002],
      [0.002, 0.002, 0.002, 0.002, 0.015, 0.002, 0.01, 0.002, 0.002],
      [0.007, 0.002, 0.002, 0.004, 0.005, 0.002, 0.002, 0.005, 0.002],
      [0.002, 0.002, 0.01, 0.002, 0.002, 0.004, 0.002, 0.002, 0.002]
    ],
    H: [
      [0.183, 0.002, 0.004, 0.002, 0.002, 0.002, 0.057, 0.004, 0.015],
      [0.002, 0.005, 0.01, 0.037, 0.013, 0.049, 0.005, 0.004, 0.005],
      [0.009, 0.033, 0.007, 0.002, 0.002, 0.049, 0.005, 0.002, 0.01],
      [0.002, 0.013, 0.015, 0.009, 0.002, 0.02, 0.002, 0.033, 0.013],
      [0.002, 0.009, 0.002, 0.009, 0.002, 0.039, 0.002, 0.007, 0.002],
      [0.004, 0.01, 0.033, 0.002, 0.002, 0.002, 0.002, 0.017, 0.009],
      [0.007, 0.002, 0.002, 0.002, 0.039, 0.002, 0.039, 0.002, 0.002],
      [0.01, 0.015, 0.007, 0.005, 0.007, 0.002, 0.002, 0.059, 0.004],
      [0.017, 0.002, 0.033, 0.002, 0.004, 0.004, 0.015, 0.004, 0.002]
    ]
  };
  var VIOLATED = [[0, 3], [0, 4], [1, 1], [1, 2], [1, 4], [1, 5], [1, 6], [2, 1], [2, 5], [2, 8], [3, 1], [3, 3], [3, 5], [3, 7], [4, 5], [4, 7], [8, 4], [8, 5]];

  /* ---------- 1. The update loop ---------- */
  function loop(root) {
    var ORDER = ["L", "L", "H", "L", "L", "H"], T = 2.6;
    var controls = h("div", "fig-controls", root);
    var pick = K.choices(controls, "Sub-step", ORDER.map(function (m, i) { return (i + 1) + "\u2009" + m; }), function (i) {
      step = i; t = 1; play.stop(); paint();
    });
    var stage = h("div", "", root), read = h("div", "fig-read", root);
    var step = 0, t = K.reduced ? 1 : 0, parts = null;

    /* Schematic grids, as in the paper's diagram: attention (9 x 9) and decoded cells (5 x 5). */
    var OPEN = [[2, 7, 8, 11, 14, 16, 21], [1, 6, 12, 13, 18, 22]];
    function near(r, c) {
      if (r === 4 && c === 4) return 1;
      if (r === 4 && c === 2 || r === 6 && c === 4) return 0.75;
      if (Math.abs(r - 4) <= 1 && Math.abs(c - 4) <= 1) return 0.42;
      return r === 4 || c === 4 ? 0.3 : 0.1;
    }

    function draw(w) {
      var W = K.clip(w, 330, 660), wide = W > 520, H = 236;
      stage.innerHTML = "";
      var g = s("svg", { viewBox: "0 0 " + W + " " + H, role: "img",
        "aria-label": "One shared Transformer. In an L-update it reads both states and the input and rewrites z_L; in an H-update it reads both states without the input and rewrites z_H." }, stage);
      var bw = wide ? 92 : 58, bh = 40, fx = wide ? W * 0.335 : 90, fw = wide ? 116 : 70;
      var gs = wide ? 78 : 60, gap = wide ? 22 : 10, rx = W - 2 * gs - gap - 1;
      var ys = [54, 118, 182], fy = 30, fh = 176, rows = { L: 34, H: 142 };
      var ins = {};
      [["L", "z", "L", C.L, "#e4ecfa", C.Ltext], ["H", "z", "H", C.H, "#fbe9e7", C.Htext], ["x", "x\u0303", "", C.x, "#dcf0e4", C.xtext]].forEach(function (d, i) {
        var n = s("g", {}, g), y = ys[i];
        var box = s("rect", { x: 1, y: y - bh / 2, width: bw, height: bh, rx: 5, fill: d[4], stroke: d[3], "stroke-width": 1.5 }, n);
        K.sym(n, { x: 1 + bw / 2, y: y + 6, "text-anchor": "middle", "font-size": 19, fill: d[5] }, d[1], d[2]);
        var wire = s("line", { x1: bw + 5, y1: y, x2: fx - 5, y2: y, stroke: d[3], "stroke-width": 1.5 }, g);
        var dot = s("circle", { r: 4.5, cy: y, fill: d[3] }, g);
        ins[d[0]] = { g: n, box: box, wire: wire, dot: dot, a: bw + 5, b: fx - 5 };
      });
      s("text", { x: 1 + bw / 2, y: ys[2] + 38, "text-anchor": "middle", "font-size": 12.5, fill: C.grey }, g, "input");
      var f = s("rect", { x: fx, y: fy, width: fw, height: fh, rx: 6, fill: "#8675c6" }, g);
      s("text", { x: fx + fw / 2, y: fy + fh / 2 - 5, "text-anchor": "middle", "font-size": wide ? 15 : 12.5, "font-weight": 600, fill: "#fff" }, g, "Shared");
      s("text", { x: fx + fw / 2, y: fy + fh / 2 + 14, "text-anchor": "middle", "font-size": wide ? 15 : 11, "font-weight": 600, fill: "#fff" }, g, "Transformer");
      s("text", { x: rx + gs / 2, y: 14, "text-anchor": "middle", "font-size": 12.5, fill: C.grey }, g, "attention");
      s("text", { x: rx + gs * 1.5 + gap, y: 14, "text-anchor": "middle", "font-size": 12.5, fill: C.grey }, g, "decoded");
      var outs = {};
      ["L", "H"].forEach(function (m) {
        var y = rows[m] - 8, col = C[m], n = s("g", {}, g), cells = [], i, r, c, u = gs / 9, v = gs / 5;
        for (r = 0; r < 9; r++) for (c = 0; c < 9; c++)
          s("rect", { x: rx + c * u, y: y + r * u, width: u - 0.6, height: u - 0.6, fill: col, opacity: m === "L" ? near(r, c) : 0.62 + 0.14 * ((r * 7 + c * 5) % 4) / 3 }, n);
        s("rect", { x: rx + 4 * u - 0.6, y: y + 4 * u - 0.6, width: u + 0.6, height: u + 0.6, fill: "none", stroke: C.ink, "stroke-width": 1.2 }, n);
        for (i = 0; i < 25; i++)
          cells.push(s("rect", { x: rx + gs + gap + (i % 5) * v, y: y + Math.floor(i / 5) * v, width: v - 1.5, height: v - 1.5, rx: 1.5, fill: col }, n));
        var my = y + gs / 2;
        var wire = s("line", { x1: fx + fw + 5, y1: my, x2: rx - 6, y2: my, stroke: col, "stroke-width": 1.5 }, g);
        var dot = s("circle", { r: 4.5, cy: my, fill: col }, g);
        outs[m] = { g: n, cells: cells, wire: wire, dot: dot, a: fx + fw + 5, b: rx - 6 };
      });
      parts = { ins: ins, outs: outs, f: f };
      paint();
    }

    function paint() {
      if (!parts) return;
      var m = ORDER[step], p = parts, isL = m === "L";
      var tin = K.ease(t / 0.36), tout = K.ease((t - 0.52) / 0.26), work = K.ease((t - 0.28) / 0.12);
      ["L", "H", "x"].forEach(function (k) {
        var q = p.ins[k], on = k !== "x" || isL;
        q.g.setAttribute("opacity", on ? 1 : 0.35);
        q.box.setAttribute("stroke-dasharray", on ? "none" : "4 4");
        q.wire.setAttribute("opacity", on ? 0.45 : 0.12);
        K.set(q.dot, { cx: K.lerp(q.a, q.b, tin), opacity: on && t > 0 && t < 0.4 ? 1 : 0 });
      });
      p.f.setAttribute("fill", K.mix([134, 117, 198], isL ? [79, 127, 214] : [223, 111, 100], t >= 1 ? 1 : work));
      ["L", "H"].forEach(function (k) {
        var q = p.outs[k], on = k === m;
        q.wire.setAttribute("opacity", on ? 0.45 : 0.12);
        K.set(q.dot, { cx: K.lerp(q.a, q.b, tout), opacity: on && t > 0.5 && t < 0.8 ? 1 : 0 });
        q.g.setAttribute("opacity", on ? K.lerp(0.3, 1, K.ease((t - 0.74) / 0.12)) : 0.3);
      });
      var nL = ORDER.slice(0, step + (isL && t > 0.76 ? 1 : 0)).filter(function (o) { return o === "L"; }).length;
      var open = OPEN[(nL + 1) % 2];
      p.outs.L.cells.forEach(function (c, i) { c.setAttribute("fill", open.indexOf(i) >= 0 ? C.open : C.L); });
      read.innerHTML = isL
        ? "Sub-step " + (step + 1) + " of 6, L-update: <i>z</i><sub>L</sub> &larr; <i>f</i>(<i>z</i><sub>L</sub> + <i>z</i><sub>H</sub> + <i>x&#771;</i>)"
        : "Sub-step " + (step + 1) + " of 6, H-update: <i>z</i><sub>H</sub> &larr; <i>f</i>(<i>z</i><sub>H</sub> + <i>z</i><sub>L</sub>)";
    }
    var play = K.player(root, controls, function (dt) {
      t += dt / T;
      if (t >= 1) { t = 0; step = (step + 1) % 6; pick.mark(step); }
      paint();
    });
    K.onWidth(stage, draw);
  }

  /* ---------- 2. Decoded states: two boards, two snapshots ---------- */
  var KIND = { "#": "wall", " ": "open path", "o": "solution path", "?": "undecided", "G": "goal", "S": "start", ".": "undecided" };
  var MAZE_FILL = { "#": "#1b1a17", "o": C.L, "?": "#a5a29a", "G": "#d8392f", "S": "#2fa84f" };

  function boards(root, data, n, label) {
    var maze = n === 30, controls = h("div", "fig-controls", root);
    var pick = K.choices(controls, "Snapshot", ["First snapshot", "Second snapshot"], function (i) { play.stop(); show(i); });
    var stage = h("div", "", root);
    var S = 316, GAP = 28, U = S / n, W = 2 * S + GAP + 2;
    var g = s("svg", { viewBox: "0 0 " + W + " " + (S + 36), role: "img", "aria-label": label }, stage);
    var layers = [[], []], changed = [], counts = [], marks = [], now = 0, clock = 0;

    ["H", "L"].forEach(function (m, b) {
      var a = data[2 * b], z = data[2 * b + 1], x0 = 1 + b * (S + GAP), y0 = 34;
      K.sym(g, { x: x0, y: 20, "class": "fig-lab", fill: m === "L" ? C.Ltext : C.Htext }, "z", m);
      counts.push(s("text", { x: x0 + S, y: 20, "text-anchor": "end", "class": "fig-lab", fill: C.grey }, g));
      var diff = [], open = [0, 0], r, c;
      [a, z].forEach(function (grid, k) {
        var layer = s("g", { style: "transition: opacity .35s", opacity: k ? 0 : 1 }, g), d = {};
        for (r = 0; r < n; r++) for (c = 0; c < n; c++) {
          var v = grid[r][c], x = x0 + c * U, y = y0 + r * U;
          if (v === "?" || v === ".") open[k]++;
          if (maze) {
            if (v !== " ") d[v] = (d[v] || "") + "M" + x.toFixed(2) + " " + y.toFixed(2) + "h" + (U + 0.15).toFixed(2) + "v" + (U + 0.15).toFixed(2) + "h-" + (U + 0.15).toFixed(2) + "z";
          } else if (v === ".") {
            s("rect", { x: x, y: y, width: U, height: U, fill: C.open }, layer);
          } else {
            s("text", { x: x + U / 2, y: y + U / 2 + 7.5, "text-anchor": "middle", "font-size": 21, fill: C.ink }, layer, v);
          }
          if (k && a[r][c] !== v) diff.push([r, c]);
        }
        for (var q in d) s("path", { d: d[q], fill: MAZE_FILL[q] }, layer);
        layers[k].push(layer);
      });
      if (!maze) {
        [1, 2, 4, 5, 7, 8, 3, 6].forEach(function (r) {
          var heavy = r % 3 === 0, at = { stroke: heavy ? C.ink : C.line, "stroke-width": heavy ? 1.6 : 1 };
          s("line", line(x0, y0 + r * U, x0 + S, y0 + r * U, at), g);
          s("line", line(x0 + r * U, y0, x0 + r * U, y0 + S, at), g);
        });
      }
      s("rect", { x: x0, y: y0, width: S, height: S, fill: "none", stroke: C.ink, "stroke-width": maze ? 1 : 1.6 }, g);
      /* Ring the cells that differ between the two snapshots, right after a switch. */
      var ring = s("g", { opacity: 0, style: "transition: opacity .5s", fill: "none", stroke: "#7d4fc4", "stroke-width": maze ? 1.6 : 2.4 }, g);
      diff.forEach(function (p) { s("rect", { x: x0 + p[1] * U + 1, y: y0 + p[0] * U + 1, width: U - 2, height: U - 2, rx: maze ? 0 : 2 }, ring); });
      changed.push({ n: diff.length, open: open, ring: ring });
      marks.push(s("rect", { width: U, height: U, fill: "none", stroke: C.ink, "stroke-width": 3, visibility: "hidden" }, g));
    });
    function line(x1, y1, x2, y2, at) { return { x1: x1, y1: y1, x2: x2, y2: y2, stroke: at.stroke, "stroke-width": at["stroke-width"] }; }

    var read = h("div", "fig-read", root), hover = null;
    function name(v) { return KIND[v] || v; }
    function note() {
      if (hover) {
        var r = hover[0], c = hover[1];
        read.innerHTML = "Row " + (r + 1) + ", column " + (c + 1) + ": <i>z</i><sub>H</sub> " + name(data[now][r][c]) + ", <i>z</i><sub>L</sub> " + name(data[2 + now][r][c]);
      } else {
        read.innerHTML = "Between the two snapshots, " + changed[0].n + " cells change in <i>z</i><sub>H</sub> and " + changed[1].n + " in <i>z</i><sub>L</sub>.";
      }
    }
    function show(i) {
      now = i;
      pick.mark(i);
      layers[0].forEach(function (l) { l.setAttribute("opacity", i ? 0 : 1); });
      layers[1].forEach(function (l) { l.setAttribute("opacity", i ? 1 : 0); });
      changed.forEach(function (d, b) {
        counts[b].textContent = d.open[i] ? d.open[i] + " undecided" : "complete";
        d.ring.setAttribute("opacity", 1);
      });
      clock = 0;
      clearTimeout(show.timer);
      show.timer = setTimeout(function () { changed.forEach(function (d) { d.ring.setAttribute("opacity", 0); }); }, 1100);
      note();
    }
    g.addEventListener("pointermove", at);
    g.addEventListener("pointerdown", at);
    g.addEventListener("pointerleave", function () { mark(null); });
    function at(e) {
      var box = g.getBoundingClientRect(), k = W / box.width, x = (e.clientX - box.left) * k - 1, y = (e.clientY - box.top) * k - 34;
      if (x > S + GAP / 2) x -= S + GAP;
      var c = Math.floor(x / U), r = Math.floor(y / U);
      mark(r >= 0 && r < n && c >= 0 && c < n ? [r, c] : null);
    }
    function mark(p) {
      hover = p;
      marks.forEach(function (m, b) {
        if (p) K.set(m, { x: 1 + b * (S + GAP) + p[1] * U, y: 34 + p[0] * U });
        m.setAttribute("visibility", p ? "visible" : "hidden");
      });
      note();
    }
    var play = K.player(root, controls, function (dt) {
      if (hover) return;
      clock += dt;
      if (clock > 2.4) show(1 - now);
    });
    show(0);
    changed.forEach(function (d) { d.ring.setAttribute("opacity", 0); });

    var key = h("div", "fig-key", root);
    (maze ? [["#1b1a17", "wall"], [C.L, "solution path"], ["#a5a29a", "undecided"], ["#d8392f", "goal"], ["#2fa84f", "start"]]
          : changed[1].open[0] ? [[C.open, "undecided"]] : []).concat([[null, "just changed"]]).forEach(function (k) {
      h("span", "", key, '<i style="' + (k[0] ? "background:" + k[0] : "border:1.5px solid #7d4fc4") + '"></i>' + k[1]);
    });
  }

  /* ---------- 3. Attention from one query cell ---------- */
  function attention(root) {
    var Q = [1, 5], MAX = 0.47, controls = h("div", "fig-controls", root), nbrOnly = false;
    K.choices(controls, "Cells shown", ["All cells", "Neighborhood"], function (i) { nbrOnly = !!i; shade(); note(); });
    var stage = h("div", "", root), read = h("div", "fig-read", root);
    var S = 316, GAP = 28, U = S / 9, W = 2 * S + GAP + 2, y0 = 34;
    var g = s("svg", { viewBox: "0 0 " + W + " " + (S + 36), role: "img",
      "aria-label": "Two Sudoku attention heatmaps for the same query cell. The L-update concentrates on the query cell and its neighbors; the H-update spreads over the board." }, stage);
    var cells = [], marks = [], hover = null, sides = [];
    function near(r, c) { return r === Q[0] || c === Q[1] || (Math.floor(r / 3) === 0 && Math.floor(c / 3) === 1); }
    function relation(r, c) {
      if (r === Q[0] && c === Q[1]) return "the query cell itself";
      var out = [];
      if (r === Q[0]) out.push("row");
      if (c === Q[1]) out.push("column");
      if (Math.floor(r / 3) === 0 && Math.floor(c / 3) === 1) out.push("box");
      return out.length ? "same " + out.join(" and ") : "outside the neighborhood";
    }
    function about(v) { return v < 0.01 ? "under 0.01" : "about " + v.toFixed(2); }

    ["L", "H"].forEach(function (m, b) {
      var x0 = 1 + b * (S + GAP), r, c, k, bag = [];
      s("text", { x: x0, y: 20, "class": "fig-lab", "font-weight": 600, fill: m === "L" ? C.Ltext : C.Htext }, g, m + "-update");
      s("text", { x: x0 + S, y: 20, "text-anchor": "end", "class": "fig-lab", fill: C.grey }, g, (m === "L" ? "0.81" : "0.24") + " nearby");
      for (r = 0; r < 9; r++) for (c = 0; c < 9; c++) {
        var v = ATT[m][r][c];
        /* Square-root ramp, so that the small weights stay visible. */
        cells.push([r, c, s("rect", { x: x0 + c * U, y: y0 + r * U, width: U, height: U, fill: K.mix([255, 255, 255], [45, 92, 168], Math.sqrt(v / MAX)) }, g)]);
        bag.push([v, r, c]);
      }
      for (k = 1; k < 9; k++) {
        var w = k % 3 ? 1 : 1.4, col = k % 3 ? C.line : "#8f8c84";
        s("line", { x1: x0, x2: x0 + S, y1: y0 + k * U, y2: y0 + k * U, stroke: col, "stroke-width": w }, g);
        s("line", { y1: y0, y2: y0 + S, x1: x0 + k * U, x2: x0 + k * U, stroke: col, "stroke-width": w }, g);
      }
      s("rect", { x: x0, y: y0, width: S, height: S, fill: "none", stroke: C.ink, "stroke-width": 1.4 }, g);
      VIOLATED.forEach(function (p) {
        var x = x0 + (p[1] + 0.5) * U, y = y0 + (p[0] + 0.5) * U, d = 4.2;
        s("path", { d: "M" + (x - d) + " " + (y - d) + "l" + 2 * d + " " + 2 * d + "m0 -" + 2 * d + "l-" + 2 * d + " " + 2 * d, stroke: "#c4473b", "stroke-width": 1.6, opacity: 0.8 }, g);
      });
      s("rect", { x: x0 + Q[1] * U, y: y0 + Q[0] * U, width: U, height: U, fill: "none", stroke: C.ink, "stroke-width": 3.5 }, g);
      marks.push(s("rect", { width: U, height: U, fill: "none", stroke: C.ink, "stroke-width": 2, "stroke-dasharray": "4 3", visibility: "hidden" }, g));
      var pool = [];
      for (k = 0; k < 26; k++) pool.push({ n: s("circle", { r: 3.6, fill: "#7d4fc4", opacity: 0 }, g), t: -k / 13, to: null });
      sides.push({ x0: x0, bag: bag, sum: bag.reduce(function (a, q) { return a + q[0]; }, 0), pool: pool });
    });

    function shade() { cells.forEach(function (c) { c[2].setAttribute("opacity", !nbrOnly || near(c[0], c[1]) ? 1 : 0.12); }); }
    function draw(side) {
      var u = Math.random() * side.sum, i;
      for (i = 0; i < side.bag.length; i++) { u -= side.bag[i][0]; if (u <= 0) return side.bag[i]; }
      return side.bag[0];
    }
    /* Each dot leaves the query cell for a cell drawn in proportion to its attention weight. */
    K.player(root, controls, function (dt) {
      sides.forEach(function (side) {
        side.pool.forEach(function (d) {
          d.t += dt / 1.6;
          if (d.t < 0) return;
          if (!d.to || d.t >= 1) { d.to = draw(side); d.t = d.t % 1; d.j = [Math.random() - 0.5, Math.random() - 0.5]; }
          var e = K.ease(d.t / 0.6), qx = side.x0 + (Q[1] + 0.5) * U, qy = y0 + (Q[0] + 0.5) * U;
          K.set(d.n, {
            cx: K.lerp(qx, side.x0 + (d.to[2] + 0.5 + d.j[0] * 0.6) * U, e),
            cy: K.lerp(qy, y0 + (d.to[1] + 0.5 + d.j[1] * 0.6) * U, e),
            opacity: nbrOnly && !near(d.to[1], d.to[2]) ? 0 : 0.9 * Math.min(1, d.t / 0.1, (1 - d.t) / 0.25)
          });
        });
      });
    });
    function note() {
      if (hover) {
        var r = hover[0], c = hover[1];
        read.textContent = "Row " + (r + 1) + ", column " + (c + 1) + " (" + relation(r, c) + "): L " + about(ATT.L[r][c]) + ", H " + about(ATT.H[r][c]);
      } else {
        read.textContent = nbrOnly ? "The query's row, column and box hold 0.81 of the L-update's attention and 0.24 of the H-update's."
                                   : "Point at a cell to compare its attention weight in the two updates.";
      }
    }
    function at(e) {
      var box = g.getBoundingClientRect(), k = W / box.width, x = (e.clientX - box.left) * k - 1, y = (e.clientY - box.top) * k - y0;
      if (x > S + GAP / 2) x -= S + GAP;
      var c = Math.floor(x / U), r = Math.floor(y / U);
      mark(r >= 0 && r < 9 && c >= 0 && c < 9 ? [r, c] : null);
    }
    function mark(p) {
      hover = p;
      marks.forEach(function (m, b) {
        if (p) K.set(m, { x: sides[b].x0 + p[1] * U, y: y0 + p[0] * U });
        m.setAttribute("visibility", p ? "visible" : "hidden");
      });
      note();
    }
    g.addEventListener("pointermove", at);
    g.addEventListener("pointerdown", at);
    g.addEventListener("pointerleave", function () { mark(null); });
    note();
    h("div", "fig-key", root,
      '<span><i style="border:2px solid #1b1a17"></i>query cell</span>' +
      '<span><b style="color:#c4473b;font-weight:400">&times;</b>breaks a Sudoku rule</span>' +
      '<span><i style="background:#7d4fc4;border-radius:50%"></i>one draw from the attention weights</span>');
  }

  function split(list) { return list.map(function (b) { return typeof b === "string" ? b.split("/") : b; }); }
  loop(document.getElementById("fig-loop"));
  boards(document.getElementById("fig-sudoku"), split(SUDOKU.air), 9,
    "Decoded Sudoku boards. The z_H board is complete; the z_L board has blank gray cells, eight in the first snapshot and five in the second.");
  boards(document.getElementById("fig-maze"), MAZE, 30,
    "Decoded mazes. The z_H maze is complete with one solution path; the z_L maze has large gray undecided regions.");
  boards(document.getElementById("fig-symmetric"), split(SUDOKU.sym), 9,
    "Decoded Sudoku boards from the symmetric model. Neither state has blank cells.");
  attention(document.getElementById("fig-attention"));
})();
