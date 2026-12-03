/* Light / dark toggle. The first theme is set by a small script in <head>
   (saved choice, else the system setting); this file wires up the button. */
(function () {
  "use strict";

  var root = document.documentElement;
  var button = document.getElementById("theme-toggle");
  var system = window.matchMedia("(prefers-color-scheme: dark)");

  function saved() {
    try {
      var t = localStorage.getItem("theme");
      return t === "light" || t === "dark" ? t : null;
    } catch (e) {
      return null;
    }
  }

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

  // Follow the system setting until the visitor picks a theme themselves.
  function onSystemChange(e) {
    if (!saved()) apply(e.matches ? "dark" : "light");
  }
  if (system.addEventListener) system.addEventListener("change", onSystemChange);
  else if (system.addListener) system.addListener(onSystemChange);
})();
