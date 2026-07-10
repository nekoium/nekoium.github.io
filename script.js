const root = document.documentElement;
const button = document.querySelector(".js-theme");

// Label is rendered via CSS ::after keyed on data-theme, so no JS sync needed.

button.addEventListener("click", () => {
  const dark = root.dataset.theme === "dark";
  const next = dark ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);
});

// Follow system theme changes only when user hasn't made an explicit choice
const mql = window.matchMedia("(prefers-color-scheme: light)");
mql.addEventListener("change", (e) => {
  if (!localStorage.getItem("theme")) {
    root.dataset.theme = e.matches ? "light" : "dark";
  }
});
