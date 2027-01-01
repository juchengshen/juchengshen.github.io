/* Interactive figures for "One Model, Two Roles". */
(function () {
  "use strict";
  var K = window.FigKit, s = K.s, h = K.h;
  /* The paper's colors for the two states and the input, for this post only. */
  var C = Object.assign({}, K.C, { L: "#71c1d1", H: "#c8553d", x: "#f2b35a", Ltext: "#1f6f84", Htext: "#a8432d" });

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

  /* ---------- 1. The update loop, laid out like the paper's overview figure ---------- */
  function loop(root) {
    var ORDER = ["L", "L", "H", "L", "L", "H"], T = 3.6, N = 9, Q = [1, 5];
    var LOOK = {
      L: { tile: C.L, text: C.ink, cell: C.L, line: C.Ltext, name: "L-update", att: "local attention", dec: "partially committed ", ins: ["L", "H", "x"] },
      H: { tile: C.H, text: "#fff", cell: "#e39a89", line: "#8f2f1c", name: "H-update", att: "global attention", dec: "fully committed ", ins: ["H", "L", "x"] }
    };
    var PANEL = "#f7f6f3", WEDGE = "#eceae5", BOX = [226, 224, 218], TINT = { L: [160, 212, 223], H: [226, 158, 142] };
    /* The decoded boards are the two snapshots of the next figure; z_H is the same in both. */
    var GRID = { L: split(SUDOKU.air).slice(2), H: split(SUDOKU.air).slice(0, 2) };
    /* Lines go to every cell that gets more than twice the uniform attention weight. */
    var LINKS = {};
    ["L", "H"].forEach(function (m) {
      LINKS[m] = [];
      ATT[m].forEach(function (row, r) { row.forEach(function (v, c) { if (v > 2 / 81 && (r !== Q[0] || c !== Q[1])) LINKS[m].push([r, c, v]); }); });
      LINKS[m].sort(function (a, b) { return Math.hypot(a[0] - Q[0], a[1] - Q[1]) - Math.hypot(b[0] - Q[0], b[1] - Q[1]); });
    });

    var controls = h("div", "fig-controls", root);
    var pick = K.choices(controls, "Sub-step", ORDER.map(function (m, i) { return (i + 1) + "\u2009" + m; }), function (i) {
      rest = false; step = i; t = 1; play.stop(); paint();
    });
    var stage = h("div", "", root), read = h("div", "fig-read", root);
    /* rest: both halves lit and nothing moving, for readers who ask for reduced motion. */
    var rest = K.reduced, step = 0, t = rest ? 1 : 0, parts = null, mode = null;
    if (rest) pick.mark(-1);

    function draw(w) {
      var wide = w > 520;
      if (mode === wide) return;
      mode = wide;
      /* Wide: panels on the outside, each update runs upward. Narrow: two columns, each update runs downward. */
      var D = wide
        ? { W: 660, H: 352, cx: { L: 246, H: 414 }, px: { L: 1, H: 501 }, pw: 158, ph: 169, u: 14.5, dec: 1, att: 182, title: 21, out: 84, os: 42, f: 218, fw: 68, fh: 52, ins: 331, is: 33, gap: 16 }
        : { W: 340, H: 584, cx: { L: 82, H: 258 }, px: { L: 1, H: 177 }, pw: 162, ph: 178, u: 15.5, dec: 405, att: 146, title: 14, out: 368, os: 38, f: 106, fw: 68, fh: 42, ins: 44, is: 32, gap: 16 };
      var dir = wide ? -1 : 1;
      stage.innerHTML = "";
      var g = s("svg", { viewBox: "0 0 " + D.W + " " + D.H, role: "img",
        "aria-label": "One shared Transformer used in two updates. The L-update adds z_L, z_H and the input; its attention is local and z_L decodes to a board with some undecided cells. The H-update adds z_H and z_L without the input; its attention is global and z_H decodes to a complete board." }, stage);
      parts = {};
      ["L", "H"].forEach(function (m) {
        var k = LOOK[m], n = s("g", {}, g), x = D.cx[m], left = m === "L", p = { g: n, d: D };
        s("text", { x: x, y: D.title, "text-anchor": "middle", "font-size": wide ? 16 : 14, fill: C.ink }, n, k.name);

        /* Wedges open from a box to its panel. */
        function wedge(y, size, half, top) {
          var pts;
          if (wide) {
            var a = left ? D.px.L + D.pw : D.px.H, b = left ? x - half : x + half;
            pts = [[a, top + 8], [b, y - size / 2 + 4], [b, y + size / 2 - 4], [a, top + D.ph - 8]];
          } else {
            pts = [[x - half + 4, y + size / 2], [x + half - 4, y + size / 2], [D.px[m] + D.pw - 8, top], [D.px[m] + 8, top]];
          }
          s("polygon", { points: pts.map(function (q) { return q.join(","); }).join(" "), fill: WEDGE }, n);
          [[0, 1], [3, 2]].forEach(function (e) {
            if (!wide) e = e[0] ? [2, 1] : [3, 0];
            s("line", { x1: pts[e[0]][0], y1: pts[e[0]][1], x2: pts[e[1]][0], y2: pts[e[1]][1], stroke: C.ink, "stroke-width": 1.2 }, n);
          });
        }
        wedge(D.out, D.os, D.os / 2, D.dec);
        wedge(D.f, D.fh, D.fw / 2, D.att);

        function panel(top) {
          s("rect", { x: D.px[m], y: top, width: D.pw, height: D.ph, rx: 8, fill: PANEL, stroke: C.ink, "stroke-width": 1.4 }, n);
          var o = { x: D.px[m] + (D.pw - N * D.u) / 2, y: top + D.ph - N * D.u - (D.pw - N * D.u) / 2 + 1, mid: D.px[m] + D.pw / 2, lab: top + 19 };
          s("rect", { x: o.x, y: o.y, width: N * D.u, height: N * D.u, fill: "#fff" }, n);
          return o;
        }
        function rules(o) {
          for (var i = 0; i <= N; i++) {
            var at = { stroke: i % 3 ? "#bdbab1" : C.ink, "stroke-width": i % 3 ? 0.7 : 1.2, "stroke-linecap": "square" };
            K.set(s("line", at, n), { x1: o.x, x2: o.x + N * D.u, y1: o.y + i * D.u, y2: o.y + i * D.u });
            K.set(s("line", at, n), { x1: o.x + i * D.u, x2: o.x + i * D.u, y1: o.y, y2: o.y + N * D.u });
          }
        }

        /* Decoded board: two snapshots on top of each other. */
        var o = panel(D.dec);
        var lab = s("text", { x: o.mid, y: o.lab, "text-anchor": "middle", "font-size": 13, fill: C.ink }, n, k.dec);
        s("tspan", { "font-style": "italic", "font-family": "Georgia, serif" }, lab, "z");
        s("tspan", { "font-size": "0.68em", dy: "0.3em" }, lab, m);
        var same = s("g", {}, n);   /* cells that do not change stay out of the crossfade */
        p.snaps = GRID[m].map(function (grid, i) {
          var change = s("g", {}, n);
          for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
            var fixed = grid[r][c] === GRID[m][1 - i][r][c], layer = fixed ? same : change;
            if (fixed && i) continue;
            if (grid[r][c] === ".") s("rect", { x: o.x + c * D.u, y: o.y + r * D.u, width: D.u, height: D.u, fill: "#c9c6bd" }, layer);
            else s("text", { x: o.x + (c + 0.5) * D.u, y: o.y + (r + 0.5) * D.u + 3.9, "text-anchor": "middle", "font-size": 11, fill: C.ink }, layer, grid[r][c]);
          }
          return change;
        });
        rules(o);

        /* Attention from one query cell. */
        var a = panel(D.att);
        s("text", { x: a.mid, y: a.lab, "text-anchor": "middle", "font-size": 13, fill: C.ink }, n, k.att);
        var qx = a.x + (Q[1] + 0.5) * D.u, qy = a.y + (Q[0] + 0.5) * D.u;
        p.links = LINKS[m].map(function (q) {
          return { x: a.x + (q[1] + 0.5) * D.u, y: a.y + (q[0] + 0.5) * D.u,
            cell: s("rect", { x: a.x + q[1] * D.u, y: a.y + q[0] * D.u, width: D.u, height: D.u, fill: k.cell }, n) };
        });
        rules(a);
        p.links.forEach(function (q, i) {
          q.line = s("line", { x1: qx, y1: qy, x2: q.x, y2: q.y, stroke: k.line, "stroke-width": 1.1 + 7 * LINKS[m][i][2], "stroke-linecap": "round" }, n);
          q.dot = s("circle", { r: 2.3, fill: k.line }, n);
        });
        p.q = [qx, qy];
        s("rect", { x: qx - D.u / 2, y: qy - D.u / 2, width: D.u, height: D.u, fill: C.ink }, n);

        /* Arrows: inputs to f, then on to the new state. */
        function arrow(y1, y2) {
          s("line", { x1: x, x2: x, y1: y1, y2: y2 - dir * 6, stroke: C.ink, "stroke-width": 1.3 }, n);
          s("path", { d: "M" + x + " " + y2 + "l-3.6 " + (-dir * 8) + "h7.2z", fill: C.ink }, n);
        }
        p.a = [D.ins + dir * (D.is / 2 + 3), D.f - dir * (D.fh / 2 + 2)];
        p.b = [wide ? D.f - D.fh / 2 - 2 : D.att + D.ph + 2, D.out - dir * (D.os / 2 + 2)];
        arrow(p.a[0], p.a[1]);
        arrow(p.b[0], p.b[1]);

        /* The three input tiles. */
        p.dots = [];
        k.ins.forEach(function (name, i) {
          var tx = x + (i - 1) * (D.is + D.gap), none = name === "x" && m === "H", half = D.is / 2;
          s("rect", { x: tx - half, y: D.ins - half, width: D.is, height: D.is, rx: 5, stroke: C.ink, "stroke-width": 1.2,
            fill: none ? "#fff" : name === "x" ? C.x : LOOK[name].tile, "stroke-dasharray": none ? "3.5 3" : null }, n);
          if (none) {
            var no = s("text", { x: tx, y: D.ins + 4, "text-anchor": "middle", "font-size": 11.5, fill: C.ink }, n, "no ");
            s("tspan", { "font-style": "italic", "font-family": "Georgia, serif", "font-size": 13 }, no, "x\u0303");
          } else {
            K.sym(n, { x: tx, y: D.ins + 5, "text-anchor": "middle", "font-size": 18, fill: name === "H" ? "#fff" : C.ink }, name === "x" ? "x\u0303" : "z", name === "x" ? "" : name);
            p.dots.push({ x: tx, n: s("circle", { r: 4, fill: name === "x" ? C.x : LOOK[name].tile, stroke: C.ink, "stroke-width": 0.8, opacity: 0 }, n) });
          }
          if (i < 2) s("text", { x: tx + (D.is + D.gap) / 2, y: D.ins + 5, "text-anchor": "middle", "font-size": 15, fill: C.ink }, n, "+");
        });

        p.f = s("rect", { x: x - D.fw / 2, y: D.f - D.fh / 2, width: D.fw, height: D.fh, rx: 7, stroke: C.ink, "stroke-width": 1.4 }, n);
        K.sym(n, { x: x, y: D.f + 6, "text-anchor": "middle", "font-size": 21, fill: C.ink }, "f", "\u03b8");
        s("rect", { x: x - D.os / 2, y: D.out - D.os / 2, width: D.os, height: D.os, rx: 6, fill: "#fff", stroke: C.ink, "stroke-width": 1.4 }, n);
        p.out = s("rect", { x: x - D.os / 2, y: D.out - D.os / 2, width: D.os, height: D.os, rx: 6, fill: k.tile, stroke: C.ink, "stroke-width": 1.4 }, n);
        p.sym = K.sym(n, { x: x, y: D.out + 6, "text-anchor": "middle", "font-size": 20, fill: k.text }, "z", m, "\u2032");
        p.dot = s("circle", { cx: x, r: 4, fill: k.tile, stroke: C.ink, "stroke-width": 0.8, opacity: 0 }, n);
        p.x = x;
        parts[m] = p;
      });
      var x1 = D.cx.L + D.fw / 2, x2 = D.cx.H - D.fw / 2, mid = (x1 + x2) / 2;
      s("line", { x1: x1 + 1, x2: x2 - 1, y1: D.f, y2: D.f, stroke: C.ink, "stroke-width": 1.2, "stroke-dasharray": "5 3.5" }, g);
      s("text", { x: mid, y: D.f - 8, "text-anchor": "middle", "font-size": 13, fill: C.ink }, g, "shared");
      s("text", { x: mid, y: D.f + 18, "text-anchor": "middle", "font-size": 13, fill: C.ink }, g, "weights");
      paint();
    }

    function paint() {
      if (!parts) return;
      var now = ORDER[step], before = ORDER[(step + 5) % 6], swap = K.ease(t / 0.1);
      var done = ORDER.slice(0, step).filter(function (o) { return o === "L"; }).length;
      ["L", "H"].forEach(function (m) {
        var p = parts[m], on = m === now && !rest, D = p.d, u = on ? t : 1;
        var lit = rest ? 1 : K.lerp(before === m ? 1 : 0, m === now ? 1 : 0, swap);
        p.g.setAttribute("opacity", K.lerp(0.38, 1, lit));
        /* Inputs meet and enter f. */
        var go = K.ease((u - 0.06) / 0.2);
        p.dots.forEach(function (d) {
          K.set(d.n, { cx: K.lerp(d.x, p.x, K.ease(go * 1.5)), cy: K.lerp(p.a[0], p.a[1], go), opacity: u > 0.06 && u < 0.26 ? 1 : 0 });
        });
        var work = on ? K.ease((u - 0.24) / 0.08) * (1 - K.ease((u - 0.72) / 0.14)) : 0;
        p.f.setAttribute("fill", K.mix(BOX, TINT[m], work));
        /* Attention lines: the old ones fade, the new ones grow from the query cell. */
        var fade = 1 - K.ease((u - 0.02) / 0.16), fresh = u >= 0.26;
        p.links.forEach(function (q, i) {
          var e = fresh ? K.ease((u - 0.28 - 0.14 * i / p.links.length) / 0.14) : 1, x = K.lerp(p.q[0], q.x, e), y = K.lerp(p.q[1], q.y, e);
          var show = fresh ? K.clip(e * 4, 0, 1) : fade;
          K.set(q.line, { x2: x, y2: y, opacity: show });
          K.set(q.dot, { cx: x, cy: y, opacity: show });
          q.cell.setAttribute("opacity", fresh ? K.ease((e - 0.6) / 0.4) : fade);
        });
        /* The new state, then what it decodes to. */
        K.set(p.dot, { cy: K.lerp(p.b[0], p.b[1], K.ease((u - 0.58) / 0.12)), opacity: u > 0.58 && u < 0.7 ? 1 : 0 });
        var made = u < 0.26 ? 1 - K.ease((u - 0.02) / 0.16) : K.ease((u - 0.69) / 0.07);
        p.out.setAttribute("opacity", made);
        p.sym.setAttribute("fill", m === "H" ? K.mix([27, 26, 23], [255, 255, 255], made) : C.ink);
        var k = m === "L" ? done + (on ? K.ease((u - 0.76) / 0.1) : 0) : 1, lo = Math.floor(k), part = k - lo;
        var b = (lo + 1) % 2;   /* snapshot on show after lo L-updates */
        p.snaps[b].setAttribute("opacity", 1 - part);
        p.snaps[1 - b].setAttribute("opacity", part);
      });
      read.innerHTML = rest ? "Both updates use the same <i>f</i><sub>&theta;</sub>. Only the L-update receives the input <i>x&#771;</i>."
        : now === "L"
        ? "Sub-step " + (step + 1) + " of 6, L-update: <i>z</i><sub>L</sub> &larr; <i>f</i>(<i>z</i><sub>L</sub> + <i>z</i><sub>H</sub> + <i>x&#771;</i>; &theta;)"
        : "Sub-step " + (step + 1) + " of 6, H-update: <i>z</i><sub>H</sub> &larr; <i>f</i>(<i>z</i><sub>H</sub> + <i>z</i><sub>L</sub>; &theta;)";
    }
    var play = K.player(root, controls, function (dt) {
      if (rest) { rest = false; t = 0; pick.mark(step); }
      t += dt / T;
      if (t >= 1) { t = 0; step = (step + 1) % 6; pick.mark(step); }
      paint();
    });
    K.onWidth(stage, draw);
  }

  /* ---------- 2. Decoded states: two boards, two snapshots ---------- */
  var KIND = { "#": "wall", " ": "open path", "o": "solution path", "?": "undecided", "G": "goal", "S": "start", ".": "undecided" };
  var MAZE_FILL = { "#": "#1b1a17", "o": K.C.L, "?": "#a5a29a", "G": "#d8392f", "S": "#2fa84f" };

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
    (maze ? [["#1b1a17", "wall"], [K.C.L, "solution path"], ["#a5a29a", "undecided"], ["#d8392f", "goal"], ["#2fa84f", "start"]]
          : changed[1].open[0] ? [[C.open, "undecided"]] : []).concat([[null, "just changed"]]).forEach(function (k) {
      h("span", "", key, '<i style="' + (k[0] ? "background:" + k[0] : "border:1.5px solid #7d4fc4") + '"></i>' + k[1]);
    });
  }

  /* ---------- 3. Attention from one query cell ---------- */
  function attention(root) {
    /* Color grows in proportion to the weight and is full from TOP on, so near-zero cells stay white. */
    var Q = [1, 5], TOP = 0.2, N = 9, controls = h("div", "fig-controls", root);
    var SIDE = {
      L: { name: "L-update: local", share: 0.81, rgb: [31, 111, 132], line: "#1f6f84", text: C.Ltext, pale: "#dcebee" },
      H: { name: "H-update: global", share: 0.24, rgb: [168, 50, 28], line: "#8f2f1c", text: C.Htext, pale: "#f5dfd9" }
    };
    K.choices(controls, "Marks", ["Attention", "Attention and violated cells"], function (i) {
      crosses.forEach(function (x) { x.setAttribute("visibility", i ? "visible" : "hidden"); });
      key.lastChild.style.visibility = i ? "visible" : "hidden";
    });
    var stage = h("div", "", root), read = h("div", "fig-read", root);
    var S = 316, GAP = 28, U = S / N, W = 2 * S + GAP + 2, y0 = 34, BAR = y0 + S + 16;
    var g = s("svg", { viewBox: "0 0 " + W + " " + (BAR + 48), role: "img",
      "aria-label": "Two Sudoku attention maps for the same query cell. In the L-update, 0.81 of the attention stays in the query's row, column and box. In the H-update only 0.24 does, and lines reach across the whole board." }, stage);
    var marks = [], crosses = [], sides = [], hover = null;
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
      var k = SIDE[m], x0 = 1 + b * (S + GAP), r, c, i, p = { x0: x0, k: k, cells: [], links: [] };
      function px(c) { return x0 + c * U; }
      function py(r) { return y0 + r * U; }
      s("text", { x: x0, y: 20, "class": "fig-lab", "font-weight": 600, fill: k.text }, g, k.name);
      for (r = 0; r < N; r++) for (c = 0; c < N; c++) {
        var v = ATT[m][r][c], far = Math.hypot(r - Q[0], c - Q[1]);
        p.cells.push({ far: far, n: s("rect", { x: px(c), y: py(r), width: U, height: U, fill: K.mix([255, 255, 255], k.rgb, v / TOP) }, g) });
        if (v > 2 / 81 && far) p.links.push({ far: far, r: r, c: c, v: v });
      }
      for (i = 1; i < N; i++) {
        var w = i % 3 ? 1 : 1.4, col = i % 3 ? C.line : "#8f8c84";
        s("line", { x1: x0, x2: x0 + S, y1: py(i), y2: py(i), stroke: col, "stroke-width": w }, g);
        s("line", { y1: y0, y2: y0 + S, x1: px(i), x2: px(i), stroke: col, "stroke-width": w }, g);
      }
      s("rect", { x: x0, y: y0, width: S, height: S, fill: "none", stroke: C.ink, "stroke-width": 1.4 }, g);
      /* The neighborhood: the query's row, column and box. */
      s("path", { d: "M" + [[3, 0], [6, 0], [6, 1], [9, 1], [9, 2], [6, 2], [6, 9], [5, 9], [5, 3], [3, 3], [3, 2], [0, 2], [0, 1], [3, 1]].map(function (q) { return px(q[0]) + " " + py(q[1]); }).join("L") + "z",
        fill: "none", stroke: C.ink, "stroke-width": 2, "stroke-dasharray": "6 4", "stroke-linejoin": "round" }, g);
      p.links.forEach(function (q) {
        q.x = px(q.c + 0.5); q.y = py(q.r + 0.5);
        q.line = s("line", { x1: px(Q[1] + 0.5), y1: py(Q[0] + 0.5), stroke: k.line, "stroke-width": 1.8 + 18 * q.v, "stroke-linecap": "round" }, g);
        q.dot = s("circle", { r: 4.6, fill: k.line, stroke: "#fff", "stroke-width": 1 }, g);
      });
      s("rect", { x: px(Q[1]), y: py(Q[0]), width: U, height: U, fill: C.ink }, g);
      var x = s("g", { visibility: "hidden" }, g);
      VIOLATED.forEach(function (q) {
        var cx = px(q[1] + 0.5), cy = py(q[0] + 0.5), d = 4.6, path = "M" + (cx - d) + " " + (cy - d) + "l" + 2 * d + " " + 2 * d + "m0 -" + 2 * d + "l-" + 2 * d + " " + 2 * d;
        s("path", { d: path, stroke: "#fff", "stroke-width": 4.5, "stroke-linecap": "round" }, x);
        s("path", { d: path, stroke: C.ink, "stroke-width": 1.7 }, x);
      });
      crosses.push(x);
      marks.push(s("rect", { width: U, height: U, fill: "none", stroke: C.ink, "stroke-width": 2.5, visibility: "hidden" }, g));
      /* How much of the attention stays in the neighborhood. */
      s("rect", { x: x0, y: BAR, width: S, height: 14, rx: 2, fill: k.pale }, g);
      p.bar = s("rect", { x: x0, y: BAR, height: 14, rx: 2, fill: k.line }, g);
      s("text", { x: x0, y: BAR + 39, "class": "fig-lab", fill: k.text }, g, k.share.toFixed(2) + " in the neighborhood");
      sides.push(p);
    });

    /* Both updates reach out from the query at the same speed, so the local one is done early. */
    var GROW = 2.2, HOLD = 4, FADE = 0.5, REACH = Math.hypot(7, 5) + 1, clock = K.reduced ? GROW : 0;
    function paint() {
      var front = K.clip(clock / GROW, 0, 1) * REACH, left = 1 - K.ease((clock - GROW - HOLD) / FADE);
      sides.forEach(function (p) {
        p.cells.forEach(function (q) { q.n.setAttribute("opacity", K.clip(front - q.far + 0.5, 0, 1) * left); });
        p.links.forEach(function (q) {
          var e = K.clip(front / q.far, 0, 1), x = K.lerp(p.x0 + (Q[1] + 0.5) * U, q.x, e), y = K.lerp(y0 + (Q[0] + 0.5) * U, q.y, e);
          K.set(q.line, { x2: x, y2: y, opacity: left });
          K.set(q.dot, { cx: x, cy: y, opacity: left });
        });
        p.bar.setAttribute("width", S * p.k.share * K.ease(clock / GROW) * left);
      });
    }
    K.player(root, controls, function (dt) {
      if (hover) return;
      clock += dt;
      if (clock > GROW + HOLD + FADE) clock = 0;
      paint();
    });
    function note() {
      if (hover) {
        var r = hover[0], c = hover[1];
        read.textContent = "Row " + (r + 1) + ", column " + (c + 1) + " (" + relation(r, c) + "): L " + about(ATT.L[r][c]) + ", H " + about(ATT.H[r][c]);
      } else read.textContent = "Point at a cell to compare its attention weight in the two updates.";
    }
    function at(e) {
      var box = g.getBoundingClientRect(), k = W / box.width, x = (e.clientX - box.left) * k - 1, y = (e.clientY - box.top) * k - y0;
      if (x > S + GAP / 2) x -= S + GAP;
      var c = Math.floor(x / U), r = Math.floor(y / U);
      mark(r >= 0 && r < N && c >= 0 && c < N ? [r, c] : null);
    }
    function mark(p) {
      if (p && !hover) { clock = GROW; paint(); }   /* show the finished map while reading it */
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
    paint();
    note();
    var key = h("div", "fig-key", root,
      '<span><i style="background:#1b1a17"></i>query cell</span>' +
      '<span><i style="border:1.5px dashed #1b1a17"></i>neighborhood: same row, column or box</span>' +
      '<span style="visibility:hidden"><b style="font-weight:400">&times;</b>violated cell: breaks a Sudoku rule</span>');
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
