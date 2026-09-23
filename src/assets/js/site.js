// Progressive enhancement only: every page works without this file.

const root = document.documentElement;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

// ---------------------------------------------------------------------------
// Theme. The saved choice is applied before paint by the inline script in <head>.
// Other scripts ask for a change with:
//   document.dispatchEvent(new CustomEvent("theme:set", { detail: { theme, x, y } }))
// where x/y (viewport px) is where the new theme should spread from.
const toggle = document.querySelector(".theme-toggle");

function syncThemeUi() {
  const light = root.dataset.theme === "light";
  toggle?.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", light ? "#f3eee3" : "#0d0c0b");
}

function setTheme(theme, x, y) {
  const apply = () => {
    root.dataset.theme = theme;
    try {
      localStorage.setItem("theme-v2", theme);
    } catch {}
    syncThemeUi();
    document.dispatchEvent(new CustomEvent("theme:change", { detail: { theme } }));
  };
  if (!document.startViewTransition || reducedMotion.matches) return apply();
  root.style.setProperty("--reveal-x", `${x ?? innerWidth / 2}px`);
  root.style.setProperty("--reveal-y", `${y ?? 0}px`);
  document.startViewTransition(apply);
}

document.addEventListener("theme:set", (event) => {
  const { theme, x, y } = event.detail;
  if (theme !== root.dataset.theme) setTheme(theme, x, y);
});

if (toggle) {
  toggle.hidden = false;
  syncThemeUi();
  toggle.addEventListener("click", () => {
    const box = toggle.getBoundingClientRect();
    setTheme(root.dataset.theme === "light" ? "dark" : "light", box.left + box.width / 2, box.top + box.height / 2);
  });
}

// ---------------------------------------------------------------------------
// Click-to-load YouTube: nothing is requested from YouTube until the reader presses play.
document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-youtube]");
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const iframe = document.createElement("iframe");
  iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(link.dataset.youtube)}?autoplay=1&rel=0`;
  iframe.title = link.dataset.title || "YouTube video";
  iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  link.replaceWith(iframe);
  iframe.focus();
});

// ---------------------------------------------------------------------------
// Highlight the table-of-contents entry for the section being read.
const tocLinks = [...document.querySelectorAll(".toc a")];
if (tocLinks.length) {
  const sections = tocLinks
    .map((a) => [a, document.getElementById(decodeURIComponent(a.hash.slice(1)))])
    .filter(([, heading]) => heading);
  let active;
  let queued = false;
  const update = () => {
    queued = false;
    let current = null;
    for (const [a, heading] of sections) {
      if (heading.getBoundingClientRect().top < window.innerHeight * 0.25) current = a;
    }
    if (current === active) return;
    active?.removeAttribute("aria-current");
    current?.setAttribute("aria-current", "true");
    active = current;
  };
  addEventListener(
    "scroll",
    () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
}
