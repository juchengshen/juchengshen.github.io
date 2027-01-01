/* A copy button on the citation block. Built here, so a page without JavaScript shows no dead button. */
(function () {
  var pre = document.currentScript.previousElementSibling;
  var box = document.createElement("div"), button = document.createElement("button");
  var svg = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var copy = svg + '<rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 5.5V4A1.5 1.5 0 0 0 9 2.5H4A1.5 1.5 0 0 0 2.5 4v5A1.5 1.5 0 0 0 4 10.5h1.5"/></svg>';
  var check = svg + '<path d="M3 8.5l3.2 3.2L13 4.8"/></svg>';
  var timer;
  function show(icon, label) { button.innerHTML = icon; button.title = label; button.setAttribute("aria-label", label); }
  function rest() { button.classList.remove("done"); show(copy, "Copy BibTeX"); }
  function select() { getSelection().selectAllChildren(pre); } /* clipboard refused: leave the text selected */
  box.className = "cite";
  button.type = "button";
  rest();
  pre.replaceWith(box);
  box.append(pre, button);
  button.addEventListener("click", function () {
    if (!navigator.clipboard) return select();
    navigator.clipboard.writeText(pre.textContent.trim() + "\n").then(function () {
      button.classList.add("done");
      show(check, "Copied");
      clearTimeout(timer);
      timer = setTimeout(rest, 1600);
    }, select);
  });
})();
