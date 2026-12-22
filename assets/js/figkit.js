/* Small helpers shared by the interactive figures in the posts. No dependencies. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function set(node, attrs) {
    for (var k in attrs) if (attrs[k] !== null && attrs[k] !== undefined) node.setAttribute(k, attrs[k]);
    return node;
  }
  function s(tag, attrs, parent, text) {
    var n = set(document.createElementNS(NS, tag), attrs || {});
    if (text !== undefined) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }
  function h(tag, cls, parent, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    if (parent) parent.appendChild(n);
    return n;
  }
  /* SVG label with italic symbols and subscripts: label(parent, attrs, ["z", "L"]) */
  function sym(parent, attrs, base, sub, after) {
    var t = s("text", attrs, parent);
    s("tspan", { "font-style": "italic", "font-family": "Georgia, serif" }, t, base);
    if (sub) s("tspan", { "font-size": "0.68em", dy: "0.3em" }, t, sub);
    if (after) s("tspan", sub ? { dy: "-0.2em" } : {}, t, after);
    return t;
  }

  /* A row of mutually exclusive buttons. */
  function choices(parent, label, names, onPick) {
    var box = h("div", "fig-choices", parent);
    set(box, { role: "group", "aria-label": label });
    var btns = names.map(function (name, i) {
      var b = h("button", "", box, name);
      b.type = "button";
      b.addEventListener("click", function () { mark(i); onPick(i); });
      return b;
    });
    function mark(i) { btns.forEach(function (b, j) { b.setAttribute("aria-pressed", String(i === j)); }); }
    mark(0);
    return { mark: mark, box: box, buttons: btns };
  }

  /* Calls tick(seconds) on every frame, only while playing and on screen. */
  function player(root, controls, tick) {
    var playing = !reduced, visible = false, last = 0, frame = 0;
    var b = h("button", "fig-play", controls);
    b.type = "button";
    function sync() {
      b.textContent = playing ? "Pause" : "Play";
      cancelAnimationFrame(frame);
      last = 0;
      if (playing && visible) frame = requestAnimationFrame(loop);
    }
    function loop(now) {
      var dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      tick(dt);
      frame = requestAnimationFrame(loop);
    }
    b.addEventListener("click", function () { playing = !playing; sync(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) {
        visible = e[e.length - 1].isIntersecting;
        sync();
      }, { threshold: 0.25 }).observe(root);
    } else { visible = true; }
    sync();
    return {
      stop: function () { playing = false; sync(); },
      start: function () { playing = true; sync(); }
    };
  }

  /* Calls draw(width) now and whenever the width of the element changes. */
  function onWidth(node, draw) {
    var w = 0;
    function check() {
      var n = Math.round(node.clientWidth);
      if (n && n !== w) { w = n; draw(n); }
    }
    check();
    window.addEventListener("resize", check);
  }

  function lerp(a, b, t) { return a + (b - a) * t; }
  function clip(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ease(t) { t = clip(t, 0, 1); return t * t * (3 - 2 * t); }
  function mix(a, b, t) {
    return "rgb(" + a.map(function (v, i) { return Math.round(lerp(v, b[i], clip(t, 0, 1))); }).join(",") + ")";
  }

  window.FigKit = {
    s: s, h: h, set: set, sym: sym, choices: choices, player: player, onWidth: onWidth,
    lerp: lerp, clip: clip, ease: ease, mix: mix, reduced: reduced,
    C: { L: "#4f7fd6", H: "#df6f64", x: "#3fa56f", Ltext: "#2d5ca8", Htext: "#b0453a", xtext: "#23704a",
         ink: "#1b1a17", grey: "#6b6860", line: "#dedbd2", open: "#d3d0c8", panel: "#faf9f6" }
  };
})();
