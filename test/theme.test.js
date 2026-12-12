const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");

const themeScript = readFileSync(join(__dirname, "../assets/js/theme.js"), "utf8");

function createElement() {
  const attributes = {};
  const listeners = {};
  return {
    getAttribute(name) {
      return attributes[name] ?? null;
    },
    setAttribute(name, value) {
      attributes[name] = value;
    },
    addEventListener(event, listener) {
      listeners[event] = listener;
    },
    click() {
      listeners.click?.();
    },
  };
}

function loadTheme({ savedTheme = null, prefersDark = false } = {}) {
  const root = createElement();
  const meta = createElement();
  const button = createElement();
  const mediaListeners = [];
  const media = {
    matches: prefersDark,
    addEventListener(event, listener) {
      if (event === "change") mediaListeners.push(listener);
    },
  };
  const storage = {
    getItem() {
      return savedTheme;
    },
    setItem(_key, value) {
      savedTheme = value;
    },
  };
  const document = {
    readyState: "complete",
    documentElement: root,
    getElementById(id) {
      return {
        themeColorMeta: meta,
        themeToggle: button,
      }[id] ?? null;
    },
  };

  runInNewContext(themeScript, {
    document,
    localStorage: storage,
    window: { matchMedia: () => media },
  });

  return {
    button,
    mediaListeners,
    root,
    setSystemTheme(theme) {
      media.matches = theme === "dark";
      mediaListeners.forEach((listener) => listener());
    },
    getSavedTheme() {
      return savedTheme;
    },
  };
}

test("a user's theme choice is not overridden by later system changes", () => {
  const { button, root, setSystemTheme, getSavedTheme } = loadTheme();

  button.click();
  assert.equal(root.getAttribute("data-theme"), "dark");
  assert.equal(getSavedTheme(), "dark");

  setSystemTheme("light");
  assert.equal(root.getAttribute("data-theme"), "dark");
  assert.equal(button.getAttribute("aria-label"), "Switch to light mode");
});

test("an invalid saved theme falls back to system preference changes", () => {
  const { root, setSystemTheme } = loadTheme({
    savedTheme: "sepia",
    prefersDark: false,
  });

  assert.equal(root.getAttribute("data-theme"), "light");
  setSystemTheme("dark");
  assert.equal(root.getAttribute("data-theme"), "dark");
});
