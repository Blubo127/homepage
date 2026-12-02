/**
 * Lightweight interactive particle-network background (modernized canvas-nest).
 * Subtle floating nodes connected by hairline edges that gently follow the mouse.
 */
(function () {
  "use strict";

  const reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  const canvas = document.createElement("canvas");
  canvas.id = "bg-canvas";
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    zIndex: "0",
    pointerEvents: "none",
  });

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const NODE_COUNT = 76;
  const LINK_DIST_SQ = 7200;
  const MOUSE_DIST_SQ = 22000;

  let width = 0;
  let height = 0;
  let nodes = [];
  const mouse = { x: null, y: null, max: MOUSE_DIST_SQ };

  function getStrokeRGB() {
    return document.documentElement.getAttribute("data-theme") === "dark"
      ? "122, 167, 232"
      : "44, 91, 158";
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initNodes() {
    nodes = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() * 2 - 1) * 0.7,
        vy: (Math.random() * 2 - 1) * 0.7,
        max: LINK_DIST_SQ,
      });
    }
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);
    const rgb = getStrokeRGB();
    const all = [mouse].concat(nodes);

    for (let i = 0; i < nodes.length; i++) {
      const p = nodes[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x > width || p.x < 0) p.vx *= -1;
      if (p.y > height || p.y < 0) p.vy *= -1;

      ctx.fillStyle = `rgba(${rgb}, 0.35)`;
      ctx.fillRect(p.x - 0.75, p.y - 0.75, 1.5, 1.5);

      for (let j = 0; j < all.length; j++) {
        const q = all[j];
        if (p === q || q.x === null || q.y === null) continue;
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < q.max) {
          if (q === mouse && distSq >= q.max / 2) {
            p.x -= 0.03 * dx;
            p.y -= 0.03 * dy;
          }
          const ratio = (q.max - distSq) / q.max;
          const alpha = ratio * (q === mouse ? 0.34 : 0.24);
          ctx.beginPath();
          ctx.lineWidth = q === mouse ? 0.35 + ratio * 0.65 : 0.3 + ratio * 0.4;
          ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    }

    window.requestAnimationFrame(tick);
  }

  function start() {
    document.body.prepend(canvas);
    resize();
    initNodes();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener(
      "mousemove",
      (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      },
      { passive: true }
    );
    window.addEventListener(
      "mouseout",
      () => {
        mouse.x = null;
        mouse.y = null;
      },
      { passive: true }
    );
    window.requestAnimationFrame(tick);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
