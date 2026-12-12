(function () {
  var STORAGE_KEY = "theme";
  var root = document.documentElement;
  var meta = document.getElementById("themeColorMeta");
  var media =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");

  function getSavedTheme() {
    try {
      var value = localStorage.getItem(STORAGE_KEY);
      if (value === "light" || value === "dark") return value;
    } catch (e) {}
    return null;
  }

  function getSystemTheme() {
    return media && media.matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#141413" : "#FAF9F6");
    }
    var btn = document.getElementById("themeToggle");
    if (btn) {
      var label =
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    }
  }

  function init() {
    var current = getSavedTheme() || getSystemTheme();
    applyTheme(current);

    var btn = document.getElementById("themeToggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var active = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
        var next = active === "dark" ? "light" : "dark";
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch (e) {}
        applyTheme(next);
      });
    }

    if (media) {
      var onMediaChange = function () {
        if (!getSavedTheme()) {
          applyTheme(getSystemTheme());
        }
      };
      if (typeof media.addEventListener === "function") {
        media.addEventListener("change", onMediaChange);
      } else if (typeof media.addListener === "function") {
        media.addListener(onMediaChange);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
