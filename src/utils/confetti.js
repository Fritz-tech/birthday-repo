// Lightweight HTML5 Canvas confetti engine for celebratory bursts

const CONFETTI_COLORS = [
  "#FF5C91",
  "#FF80AA",
  "#D6336C",
  "#FFB3CC",
  "#FFD166",
  "#FFF0F5",
  "#FFFFFF",
];

/**
 * Triggers a smooth, multi-shape confetti celebration on a temporary overlay canvas.
 */
export function launchConfetti({
  particleCount = 95,
  spread = 80,
  originY = 0.55,
  duration = 3200,
} = {}) {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const canvas = document.createElement("canvas");
  canvas.style.position = "fixed";
  canvas.style.inset = "0";
  canvas.style.width = "100vw";
  canvas.style.height = "100vh";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "999";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const resize = () => {
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  const w = window.innerWidth;
  const h = window.innerHeight;
  const shapes = ["rect", "circle", "heart"];

  const particles = Array.from({ length: particleCount }, (_, idx) => {
    const fromLeft = idx % 2 === 0;
    const baseAngle = fromLeft ? -Math.PI / 3 : (-2 * Math.PI) / 3;
    const angleJitter = ((Math.random() - 0.5) * spread * Math.PI) / 180;
    const angle = baseAngle + angleJitter;
    const speed = 6 + Math.random() * 11;

    return {
      x: w * (0.28 + Math.random() * 0.44),
      y: h * originY,
      vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 4,
      vy: Math.sin(angle) * speed - Math.random() * 4,
      size: 6 + Math.random() * 6,
      color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
      shape: shapes[idx % shapes.length],
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.22,
      gravity: 0.24 + Math.random() * 0.1,
      drag: 0.985,
      opacity: 1,
    };
  });

  const start = performance.now();
  let frameId = 0;

  function drawHeart(c, size) {
    const s = size * 0.55;
    c.beginPath();
    c.moveTo(0, s * 0.4);
    c.bezierCurveTo(-s, -s * 0.5, -s * 1.6, s * 0.6, 0, s * 1.4);
    c.bezierCurveTo(s * 1.6, s * 0.6, s, -s * 0.5, 0, s * 0.4);
    c.fill();
  }

  function tick(now) {
    const elapsed = now - start;
    ctx.clearRect(0, 0, w, h);

    const fadeStart = duration * 0.65;
    const globalFade =
      elapsed > fadeStart
        ? Math.max(0, 1 - (elapsed - fadeStart) / (duration - fadeStart))
        : 1;

    for (const p of particles) {
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vr;

      ctx.save();
      ctx.globalAlpha = p.opacity * globalFade;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === "heart") {
        drawHeart(ctx, p.size);
      } else {
        ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.6);
      }
      ctx.restore();
    }

    if (elapsed < duration) {
      frameId = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(frameId);
      canvas.remove();
    }
  }

  frameId = requestAnimationFrame(tick);
}
