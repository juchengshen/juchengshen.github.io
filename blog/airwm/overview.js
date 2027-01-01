/* The overview figure of "Two Roles in a World Model", laid out like Figure 1 of the AIR paper. */
(function () {
  "use strict";
  var K = window.FigKit, s = K.s, h = K.h;
  var C = Object.assign({}, K.C, { L: "#71c1d1", H: "#c8553d", x: "#f2b35a" });   /* the paper's colors */
  /* Three time steps of one cup-catch episode (air, seed 0): the 8th frame is the last real one.
     The sheet holds real frame 8 and air's frames 9, 10 and 11. */
  var SHEET = "../../assets/img/posts/airwm/overview-frames.webp?v=20261231-1";
  var STEPS = [[8, "L"], [8, "H"], [9, "L"], [9, "H"], [10, "L"], [10, "H"]];
  /* Velocity probe on cup-catch while imagining, mean of 3 seeds: the numbers of Section 2. */
  var R2 = [["L", 0.78], ["H", 0.30], ["one frame", 0]], R2TEXT = ["0.78", "0.30", "\u22120.01"];
  var PANEL = "#f7f6f3", WEDGE = "#eceae5", BOX = [226, 224, 218], TINT = { L: [160, 212, 223], H: [226, 158, 142] };
  var root = document.getElementById("fig-overview"), T = 2.6;

  var controls = h("div", "fig-controls", root);
  var pick = K.choices(controls, "Update", STEPS.map(function (q) { return q[0] + "\u2009" + q[1]; }), function (i) {
    rest = false; step = i; t = 1; play.stop(); paint();
  });
  var stage = h("div", "", root), read = h("div", "fig-read", root);
  var rest = K.reduced, step = 0, t = rest ? 1 : 0, parts = null, mode = null;
  if (rest) pick.mark(-1);

  function draw(w) {
    var wide = w > 520;
    if (mode === wide) return;
    mode = wide;
    /* Wide: panels on the outside, each update runs upward. Narrow: two columns, each update runs downward. */
    var D = wide
      ? { W: 660, H: 352, cx: { L: 246, H: 414 }, px: { L: 1, H: 501 }, pw: 158, ph: 169, im: 132, res: 1, inp: 182, title: 21, out: 84, os: 42, f: 218, fw: 68, fh: 52, ins: 331, is: 33, gap: 16 }
      : { W: 340, H: 584, cx: { L: 82, H: 258 }, px: { L: 1, H: 177 }, pw: 162, ph: 172, im: 134, res: 411, inp: 24, title: 14, out: 372, os: 38, f: 304, fw: 68, fh: 42, ins: 233, is: 32, gap: 16 };
    var dir = wide ? -1 : 1;
    stage.innerHTML = "";
    var g = s("svg", { viewBox: "0 0 " + D.W + " " + D.H, role: "img",
      "aria-label": "One shared network used in two updates. The L-update adds the input, z_L and z_H; z_L carries velocity, with a probe R squared of 0.78 against 0.30 for z_H. The H-update adds z_H and z_L without the input; the next frame is read from z_H." }, stage);
    parts = {};
    function label(n, x, y, size, str, more) { return s("text", Object.assign({ x: x, y: y, "text-anchor": "middle", "font-size": size, fill: C.ink }, more), n, str); }
    function shot(n, i, o) {   /* frame i of the sheet, clipped to the square at o */
      var v = s("svg", { x: o.x, y: o.y, width: D.im, height: D.im, viewBox: (i * 100) + " 0 100 100" }, n);
      s("image", { href: SHEET, x: 0, y: 0, width: 400, height: 100, preserveAspectRatio: "none" }, v);
      return v;
    }
    ["L", "H"].forEach(function (m) {
      var n = s("g", {}, g), x = D.cx[m], left = m === "L", p = { g: n, d: D, x: x };
      label(n, x, D.title, wide ? 16 : 14, m + "-update");
      /* The wedge opens from the new state to what it holds. */
      var half = D.os / 2, pts;
      if (wide) {
        var a = left ? D.px.L + D.pw : D.px.H, b = left ? x - half : x + half;
        pts = [[a, D.res + 8], [b, D.out - half + 4], [b, D.out + half - 4], [a, D.res + D.ph - 8]];
      } else pts = [[D.px[m] + 8, D.res], [x - half + 4, D.out + half], [x + half - 4, D.out + half], [D.px[m] + D.pw - 8, D.res]];
      s("polygon", { points: pts.map(function (q) { return q.join(","); }).join(" "), fill: WEDGE }, n);
      [[0, 1], [3, 2]].forEach(function (e) { s("line", { x1: pts[e[0]][0], y1: pts[e[0]][1], x2: pts[e[1]][0], y2: pts[e[1]][1], stroke: C.ink, "stroke-width": 1.2 }, n); });

      function panel(top, none) {
        s("rect", { x: D.px[m] + .2, y: top, width: D.pw, height: D.ph, rx: 8, fill: none ? "#fff" : PANEL, stroke: C.ink, "stroke-width": none ? 1.1 : 1.4, "stroke-dasharray": none ? "4 3.5" : null }, n);
        return { x: D.px[m] + (D.pw - D.im) / 2, y: top + D.ph - D.im - (D.pw - D.im) / 2 + 1, mid: D.px[m] + D.pw / 2, lab: top + 18, top: top };
      }
      /* What the new state holds. */
      var o = panel(D.res);
      if (left) {
        var ti = label(n, o.mid, o.lab, 13, "");
        K.sym(n, { x: o.mid - 55, y: o.lab, "font-size": 15, fill: C.ink }, "z", "L"); ti.textContent = "carries velocity"; ti.setAttribute("x", o.mid + 12);
        var bx = o.x + 2, bw = D.im - 4, y0 = o.y + 12;
        R2.forEach(function (r, i) {
          var y = y0 + i * 36;
          if (r[0].length === 1) K.sym(n, { x: bx, y: y + 4, "font-size": 15, fill: C.ink }, "z", r[0]); else s("text", { x: bx, y: y + 3, "font-size": 11.5, fill: C.ink }, n, r[0]);
          s("text", { x: bx + bw, y: y + 3, "text-anchor": "end", "font-size": 12, fill: C.ink }, n, R2TEXT[i]);
          s("rect", { x: bx, y: y + 10, width: bw, height: 7, rx: 2, fill: "#e6e3db" }, n);
          if (r[1]) s("rect", { x: bx, y: y + 10, width: bw * r[1], height: 7, rx: 2, fill: C[r[0]] }, n);
        });
        s("text", { x: bx, y: y0 + 112, "font-size": 11, fill: C.grey }, n, "how well a probe reads it");
      } else {
        p.next = label(n, o.mid, o.lab, 13, "next frame");
        s("rect", { x: o.x, y: o.y, width: D.im, height: D.im, fill: "#fff", stroke: "#bdbab1", "stroke-width": 1 }, n);
        p.shots = [1, 2, 3].map(function (i) { return shot(n, i, o); });
      }
      /* What comes in from outside. */
      var q = panel(D.inp, !left);
      if (left) {
        p.now = label(n, q.mid, q.lab, 13, "frame 8");
        s("rect", { x: q.x, y: q.y, width: D.im, height: D.im, fill: "#fff", stroke: "#bdbab1", "stroke-width": 1 }, n);
        p.blank = s("g", {}, n); label(p.blank, q.mid, q.y + D.im / 2, 13, "no frame,", { fill: C.grey }); label(p.blank, q.mid, q.y + D.im / 2 + 18, 13, "only the action", { fill: C.grey });
        p.real = shot(n, 0, q);
      } else { label(n, q.mid, q.top + D.ph / 2 - 4, 13, "no frame,", { fill: C.grey }); label(n, q.mid, q.top + D.ph / 2 + 14, 13, "no action", { fill: C.grey }); }

      function arrow(y1, y2) {
        s("line", { x1: x, x2: x, y1: y1, y2: y2 - dir * 6, stroke: C.ink, "stroke-width": 1.3 }, n);
        s("path", { d: "M" + x + " " + y2 + "l-3.6 " + (-dir * 8) + "h7.2z", fill: C.ink }, n);
      }
      p.a = [D.ins + dir * (D.is / 2 + 3), D.f - dir * (D.fh / 2 + 2)];
      p.b = [D.f + dir * (D.fh / 2 + 2), D.out - dir * (D.os / 2 + 2)];
      arrow(p.a[0], p.a[1]); arrow(p.b[0], p.b[1]);

      p.dots = [];
      (left ? ["x", "L", "H"] : ["H", "L", "x"]).forEach(function (name, i) {
        var tx = x + (i - 1) * (D.is + D.gap), none = name === "x" && !left, hs = D.is / 2;
        s("rect", { x: tx - hs, y: D.ins - hs, width: D.is, height: D.is, rx: 5, stroke: C.ink, "stroke-width": 1.2, fill: none ? "#fff" : C[name], "stroke-dasharray": none ? "3.5 3" : null }, n);
        if (none) {
          var no = label(n, tx, D.ins + 4, 11.5, "no ");
          s("tspan", { "font-style": "italic", "font-family": "Georgia, serif", "font-size": 13 }, no, "x");
        } else {
          K.sym(n, { x: tx, y: D.ins + 5, "text-anchor": "middle", "font-size": 18, fill: name === "H" ? "#fff" : C.ink }, name === "x" ? "x" : "z", name === "x" ? "t" : name);
          p.dots.push({ x: tx, n: s("circle", { r: 4, fill: C[name], stroke: C.ink, "stroke-width": 0.8, opacity: 0 }, n) });
          if (name === "x") {   /* from the panel into the input */
            var from = wide ? [D.px.L + D.pw + 1, D.ins] : [tx, D.inp + D.ph + 1], to = wide ? [tx - hs - 1, D.ins] : [tx, D.ins - hs - 1];
            s("line", { x1: from[0], y1: from[1], x2: to[0], y2: to[1], stroke: C.ink, "stroke-width": 1.3 }, n);
            s("path", { d: "M" + to.join(" ") + (wide ? "l-7 -3.4v6.8z" : "l-3.4 -7h6.8z"), fill: C.ink }, n);
          }
        }
        if (i < 2) label(n, tx + (D.is + D.gap) / 2, D.ins + 5, 15, "+");
      });

      p.f = s("rect", { x: x - D.fw / 2, y: D.f - D.fh / 2, width: D.fw, height: D.fh, rx: 7, stroke: C.ink, "stroke-width": 1.4 }, n);
      K.sym(n, { x: x, y: D.f + 6, "text-anchor": "middle", "font-size": 21, fill: C.ink }, "f", "\u03b8");
      s("rect", { x: x - half, y: D.out - half, width: D.os, height: D.os, rx: 6, fill: "#fff", stroke: C.ink, "stroke-width": 1.4 }, n);
      p.out = s("rect", { x: x - half, y: D.out - half, width: D.os, height: D.os, rx: 6, fill: C[m], stroke: C.ink, "stroke-width": 1.4 }, n);
      p.sym = K.sym(n, { x: x, y: D.out + 6, "text-anchor": "middle", "font-size": 20, fill: left ? C.ink : "#fff" }, "z", m, "\u2032");
      p.dot = s("circle", { cx: x, r: 4, fill: C[m], stroke: C.ink, "stroke-width": 0.8, opacity: 0 }, n);
      parts[m] = p;
    });
    var x1 = D.cx.L + D.fw / 2, x2 = D.cx.H - D.fw / 2, mid = (x1 + x2) / 2;
    s("line", { x1: x1 + 1, x2: x2 - 1, y1: D.f, y2: D.f, stroke: C.ink, "stroke-width": 1.2, "stroke-dasharray": "5 3.5" }, g);
    label(g, mid, D.f - 8, 13, "shared"); label(g, mid, D.f + 18, 13, "weights");
    paint();
  }

  function paint() {
    if (!parts) return;
    var frameNo = STEPS[step][0], now = STEPS[step][1], before = STEPS[(step + 5) % 6][1], swap = K.ease(t / 0.1);
    ["L", "H"].forEach(function (m) {
      var p = parts[m], on = m === now && !rest, u = on ? t : 1;
      p.g.setAttribute("opacity", K.lerp(0.38, 1, rest ? 1 : K.lerp(before === m ? 1 : 0, m === now ? 1 : 0, swap)));
      var go = K.ease((u - 0.08) / 0.24);
      p.dots.forEach(function (d) { K.set(d.n, { cx: K.lerp(d.x, p.x, K.ease(go * 1.5)), cy: K.lerp(p.a[0], p.a[1], go), opacity: u > 0.08 && u < 0.32 ? 1 : 0 }); });
      p.f.setAttribute("fill", K.mix(BOX, TINT[m], on ? K.ease((u - 0.3) / 0.08) * (1 - K.ease((u - 0.6) / 0.14)) : 0));
      K.set(p.dot, { cy: K.lerp(p.b[0], p.b[1], K.ease((u - 0.48) / 0.14)), opacity: u > 0.48 && u < 0.62 ? 1 : 0 });
      var made = u < 0.3 ? 1 - K.ease((u - 0.02) / 0.16) : K.ease((u - 0.61) / 0.08);
      p.out.setAttribute("opacity", made);
      p.sym.setAttribute("fill", m === "H" ? K.mix([27, 26, 23], [255, 255, 255], made) : C.ink);
    });
    parts.L.real.setAttribute("opacity", frameNo === 8 ? 1 : 0);
    parts.L.blank.setAttribute("opacity", frameNo === 8 ? 0 : 1);
    parts.L.now.textContent = "frame " + frameNo;
    /* The newest prediction on show; none before the first H-update. */
    var k = rest ? 1 : Math.floor(step / 2) + (now === "H" && t > 0.7 ? 1 : 0);
    parts.H.shots.forEach(function (n, i) { n.setAttribute("opacity", i + 1 === k ? 1 : 0); });
    parts.H.next.textContent = k ? "next frame: " + (8 + k) : "next frame";
    read.innerHTML = rest ? "Both updates use the same <i>f</i><sub>&theta;</sub>. Only the L-update receives the input <i>x</i><sub><i>t</i></sub>."
      : (frameNo === 8 ? "Step 8, the last real frame, " : "Step " + frameNo + ", imagining, ") + (now === "L"
        ? "L-update: <i>z</i><sub>L</sub> &larr; <i>f</i>(<i>z</i><sub>L</sub> + <i>z</i><sub>H</sub> + <i>x</i><sub><i>t</i></sub>; &theta;)"
        : "H-update: <i>z</i><sub>H</sub> &larr; <i>f</i>(<i>z</i><sub>H</sub> + <i>z</i><sub>L</sub>; &theta;)");
  }
  var play = K.player(root, controls, function (dt) {
    if (rest) { rest = false; t = 0; pick.mark(step); }
    t += dt / T;
    if (t >= 1) { t = 0; step = (step + 1) % STEPS.length; pick.mark(step); }
    paint();
  });
  K.onWidth(stage, draw);
})();
