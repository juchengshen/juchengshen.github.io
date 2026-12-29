/* Wide screens: contents stay open in the left margin. Narrow: a closed fold above the summary. */
(function () {
  var toc = document.getElementById("toc"), wide = matchMedia("(min-width: 1180px)");
  function set() { toc.open = wide.matches; }
  set(); wide.addEventListener("change", set);
  toc.addEventListener("click", function (e) { if (!wide.matches && e.target.closest("a")) toc.open = false; });
  document.addEventListener("DOMContentLoaded", function () {
    var links = [].slice.call(toc.querySelectorAll("a"));
    var heads = links.map(function (a) { return document.getElementById(a.hash.slice(1)); });
    function mark() {
      var now = -1;
      heads.forEach(function (h, i) { if (h.getBoundingClientRect().top < 140) now = i; });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) now = links.length - 1;
      links.forEach(function (a, i) { if (i === now) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    }
    addEventListener("scroll", mark, { passive: true });
    addEventListener("resize", mark);
    mark();
  });
})();
