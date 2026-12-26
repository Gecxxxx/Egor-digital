const menu = document.querySelector("#navigation");
const toggle = document.querySelector(".toggle");

function showMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
}

toggle.hidden = false;
toggle.addEventListener("click", () => {
  const open = !menu.classList.contains("open");
  showMenu(open);
  if (open) menu.querySelector("a").focus({ preventScroll: true });
});
document.addEventListener("click", event => {
  if (!toggle.contains(event.target)) showMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    showMenu(false);
    toggle.focus();
  }
});
matchMedia("(max-width: 800px)").addEventListener("change", () => showMenu(false));

const preview = document.querySelector(".preview");
const title = preview.querySelector("h2");
const sample = preview.querySelector(".sample");
const counter = preview.querySelector(".counter");
const pages = 3;
let current;
let guide;

function showPage(number) {
  current = (number + pages) % pages;
  sample.src = "/reels/media/" + guide + "-" + (current + 1) + ".webp";
  sample.alt = title.textContent + ", страница " + (current + 1);
  counter.textContent = "Фрагмент гайда · " + (current + 1) + " из " + pages;
}

// Without dialog support, a cover is still a direct link to the first page.
if (preview.showModal) {
  for (const trigger of document.querySelectorAll("[data-preview]")) {
    trigger.hidden = false;
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const card = trigger.closest(".guide");
      guide = card.dataset.key;
      title.textContent = card.querySelector("h3").getAttribute("aria-label");
      preview.classList.toggle("twin", guide === "twin");
      const action = card.querySelector("[data-bot]").cloneNode(true);
      action.dataset.bot = guide + "_preview";
      preview.querySelector(".preview-cta").replaceChildren(action);
      showPage(0);
      preview.showModal();
    });
  }
}

preview.querySelector(".dismiss").addEventListener("click", () => preview.close());
preview.addEventListener("click", event => {
  if (event.target === preview) preview.close();
});
preview.querySelector(".prev").addEventListener("click", () => showPage(current - 1));
preview.querySelector(".next").addEventListener("click", () => showPage(current + 1));
preview.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") showPage(current + 1);
  if (event.key === "ArrowLeft") showPage(current - 1);
});

let touch;
sample.addEventListener("touchstart", event => {
  touch = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });
sample.addEventListener("touchend", event => {
  if (!touch) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - touch.clientX;
  const dy = end.clientY - touch.clientY;
  if (Math.abs(dx) > Math.max(40, Math.abs(dy))) {
    if (event.cancelable) event.preventDefault();
    showPage(current + (dx < 0 ? 1 : -1));
  }
  touch = null;
});
sample.addEventListener("click", () => showPage(current + 1));

if (location.hostname === "egordigital.site") {
  const id = 111655243;
  window.ym = window.ym || function () {
    (window.ym.a = window.ym.a || []).push(arguments);
  };
  window.ym.l = Date.now();
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://mc.yandex.ru/metrika/tag.js?id=" + id;
  document.head.append(script);
  window.ym(id, "init", {
    webvisor: true, clickmap: true, trackLinks: true, accurateTrackBounce: true,
  });
  document.addEventListener("click", event => {
    const link = event.target.closest('a[href^="https://t.me/"]');
    if (link) window.ym(id, "reachGoal", "telegram_click", { source: "reels_" + (link.dataset.bot || "author") });
  });
}
