/* The language menu is a <details>: it opens, and its links work, with no
   script. This only closes it, as on the home pages. The station card's
   print button is here too. */
(function () {
  "use strict";
  var print = document.getElementById("print");
  if (print) print.addEventListener("click", function () { window.print(); });
  var menu = document.querySelector("details.lang");
  if (!menu) return;
  function close() { menu.open = false; }
  document.addEventListener("click", function (e) { if (menu.open && !menu.contains(e.target)) close(); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || !menu.open) return;
    var inside = menu.contains(document.activeElement);
    close();
    if (inside) menu.querySelector("summary").focus();
  });
  window.addEventListener("pageshow", close);
})();
