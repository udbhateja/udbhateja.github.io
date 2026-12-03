/* Light / dark toggle. Light is the default; a small script in <head>
   switches to dark before paint only if the visitor picked dark before.
   This file wires up the button and saves the choice. */
(function () {
  "use strict";

  var root = document.documentElement;
  var button = document.getElementById("theme-toggle");

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    if (!button) return;
    var next = theme === "dark" ? "light" : "dark";
    var label = "Switch to " + next + " mode";
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
  }

  apply(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  if (button) {
    button.addEventListener("click", function () {
      var theme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(theme);
      try { localStorage.setItem("theme", theme); } catch (e) { /* private mode */ }
    });
  }
})();
