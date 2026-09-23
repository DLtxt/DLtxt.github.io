// Homepage landscape: ridges that shift with depth as the pointer moves, and a sun you can
// drag. Pull it down behind the hills for the dark theme, lift it into the sky for the
// light theme, or just click it. Scroll sinking and fog drift are pure CSS (site.css).

const land = document.querySelector("[data-land]");
if (land) initLand(land);

function initLand(land) {
  const root = document.documentElement;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const theme = () => (root.dataset.theme === "light" ? "light" : "dark");

  // ---- Depth parallax -----------------------------------------------------
  const layers = [...land.querySelectorAll(".land__layer")].map((el) => ({ el, depth: Number(el.dataset.depth) }));
  let target = { x: 0, y: 0 };
  let current = { x: 0, y: 0 };
  let frame = 0;
  let visible = true;
  let dragging = false;

  function render() {
    current.x += (target.x - current.x) * 0.07;
    current.y += (target.y - current.y) * 0.07;
    for (const { el, depth } of layers) {
      el.style.transform = `translate3d(${(-current.x * depth * 7).toFixed(2)}px, ${(-current.y * depth * 3).toFixed(2)}px, 0)`;
    }
    const settled = Math.abs(target.x - current.x) < 0.001 && Math.abs(target.y - current.y) < 0.001;
    frame = settled ? 0 : requestAnimationFrame(render);
  }
  const animate = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };

  addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse" || !finePointer.matches || reducedMotion.matches || !visible || dragging) return;
      target = { x: (event.clientX / innerWidth) * 2 - 1, y: (event.clientY / innerHeight) * 2 - 1 };
      animate();
    },
    { passive: true },
  );
  root.addEventListener("pointerleave", () => {
    target = { x: 0, y: 0 };
    animate();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  }).observe(land);

  // ---- The sun ------------------------------------------------------------
  const sky = land.querySelector(".land__sky");
  const hit = land.querySelector(".sun-hit");
  const sun = land.querySelector(".sun");
  const sunX = land.querySelector(".sun-x");
  const sunY = land.querySelector(".sun-y");
  const hint = land.querySelector(".land__hint");

  // Circle centre in the markup (= the dark theme's resting spot), in viewBox units.
  const SUN = { x: 1128, y: 150 };
  // The current theme's resting offset comes from CSS (--sun-rest-x/y), so it can vary by theme
  // and screen size.
  const rest = () => {
    const style = getComputedStyle(land);
    return {
      x: parseFloat(style.getPropertyValue("--sun-rest-x")) || 0,
      y: parseFloat(style.getPropertyValue("--sun-rest-y")) || 0,
    };
  };

  let drag = null;
  const toViewBox = (event) => new DOMPoint(event.clientX, event.clientY).matrixTransform(sky.getScreenCTM().inverse());

  // The theme the sun would pick if it were let go right now: lifted well above the
  // hills means day, pulled back down to the ridgeline means night.
  function landing() {
    const now = theme();
    const y = SUN.y + drag.offset.y;
    if (now === "light" && y > SUN.y - 10) return "dark";
    if (now === "dark" && y < SUN.y - 55) return "light";
    return now;
  }

  function showHint() {
    const now = theme();
    if (drag?.moved) {
      const next = landing();
      hint.textContent =
        next !== now ? `Let go for ${next === "dark" ? "night" : "day"}` : now === "dark" ? "Higher for day" : "Lower for night";
    } else {
      hint.textContent = now === "dark" ? "Drag up or click for day" : "Drag down or click for night";
    }
    const s = sun.getBoundingClientRect();
    const box = land.getBoundingClientRect();
    hint.style.left = `${s.left - box.left + s.width / 2}px`;
    hint.style.top = `${s.top - box.top - 14}px`;
  }

  // Hover (mouse only): the hint follows the sun, including after it springs to a new spot.
  const hover = (event) => {
    if (event.pointerType !== "mouse" || drag) return;
    land.classList.add("is-hover");
    showHint();
  };
  hit.addEventListener("pointerenter", hover);
  hit.addEventListener("pointermove", hover);
  hit.addEventListener("pointerleave", () => land.classList.remove("is-hover"));

  // touch-action is ignored on SVG shapes, so stop a touch on the sun from scrolling the page.
  hit.addEventListener("touchstart", (event) => event.preventDefault(), { passive: false });

  hit.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    hit.setPointerCapture(event.pointerId);
    cancelAnimationFrame(frame);
    frame = 0;
    dragging = true;
    const base = rest();
    drag = { id: event.pointerId, start: toViewBox(event), base, offset: base, moved: false };
    land.classList.remove("is-springing");
    land.classList.add("is-dragging");
    showHint();
  });

  hit.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const point = toViewBox(event);
    const dx = point.x - drag.start.x;
    const dy = point.y - drag.start.y;
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    drag.moved = true;
    drag.offset = {
      x: clamp(drag.base.x + dx, 90 - SUN.x, 1510 - SUN.x),
      y: clamp(drag.base.y + dy, -170 - SUN.y, 330 - SUN.y),
    };
    sunX.style.transform = `translateX(${drag.offset.x}px)`;
    sunY.style.transform = `translateY(${drag.offset.y}px)`;
    showHint();
  });

  function release(event) {
    if (!drag || event.pointerId !== drag.id) return;
    const now = theme();
    let next = drag.moved ? landing() : now === "dark" ? "light" : "dark"; // a click flips it
    if (event.type === "pointercancel") next = now;
    const s = sun.getBoundingClientRect();
    drag = null;
    dragging = false;
    land.classList.remove("is-dragging", "is-hover");
    land.classList.add("is-springing");
    // Dropping the inline position lets the CSS transition carry the sun to its resting spot.
    sunX.style.transform = "";
    sunY.style.transform = "";
    if (next !== now) {
      document.dispatchEvent(
        new CustomEvent("theme:set", { detail: { theme: next, x: s.left + s.width / 2, y: s.top + s.height / 2 } }),
      );
    }
    setTimeout(() => land.classList.remove("is-springing"), 950);
    animate();
  }
  hit.addEventListener("pointerup", release);
  hit.addEventListener("pointercancel", release);
}
