/**
 * =========================================================================
 *  ATMOSPHERE CANVAS (js/atmosphere.js)
 * =========================================================================
 *  Renders gentle drifting autumn/maple leaves, soft sakura petals, and
 *  warm golden sunset embers across the viewport for a vibrant shonen
 *  anime valley atmosphere. Respects prefers-reduced-motion.
 * =========================================================================
 */

(function initAtmosphere() {
  const canvas = document.getElementById("atmosphere-canvas");
  if (!canvas) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches) {
    canvas.style.display = "none";
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let animationId = null;
  let particles = [];

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createLeaf() {
    const palette = [
      "240, 146, 86",  // Sunset autumn orange
      "232, 110, 74",  // Warm vermilion leaf
      "244, 194, 182", // Soft sakura blush
      "128, 178, 116", // Valley wind green
    ];
    return {
      type: "leaf",
      x: Math.random() * width,
      y: Math.random() * height,
      size: 5 + Math.random() * 6.5,
      vx: -0.45 - Math.random() * 0.65,
      vy: 0.35 + Math.random() * 0.55,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmp: 0.45 + Math.random() * 0.65,
      alpha: 0.22 + Math.random() * 0.32,
      color: palette[Math.floor(Math.random() * palette.length)],
    };
  }

  function createEmber() {
    return {
      type: "ember",
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1.0 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.24,
      vy: -0.14 - Math.random() * 0.28,
      twinklePhase: Math.random() * Math.PI * 2,
      alpha: 0.2 + Math.random() * 0.34,
      color: Math.random() > 0.32 ? "255, 198, 108" : "245, 130, 78",
    };
  }

  function seedParticles() {
    const isSmallScreen = width < 768;
    const leafCount = isSmallScreen ? 10 : 18;
    const emberCount = isSmallScreen ? 12 : 24;
    particles = [
      ...Array.from({ length: leafCount }, createLeaf),
      ...Array.from({ length: emberCount }, createEmber),
    ];
  }

  function drawLeaf(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.bezierCurveTo(p.size * 0.72, -p.size * 0.32, p.size * 0.62, p.size * 0.68, 0, p.size);
    ctx.bezierCurveTo(-p.size * 0.62, p.size * 0.68, -p.size * 0.72, -p.size * 0.32, 0, -p.size);
    ctx.fill();
    ctx.restore();
  }

  function drawEmber(p, time) {
    const pulse = 0.5 + 0.5 * Math.sin(time * 0.0018 + p.twinklePhase);
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${p.color}, ${p.alpha * pulse})`;
    ctx.fill();
  }

  function tick(time) {
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      if (p.type === "leaf") {
        p.swayPhase += 0.014;
        p.x += p.vx + Math.sin(p.swayPhase) * p.swayAmp;
        p.y += p.vy;
        p.rotation += p.spin;

        if (p.y > height + 24) {
          p.y = -24;
          p.x = Math.random() * (width + 140);
        }
        if (p.x < -24) {
          p.x = width + 24;
        }
        drawLeaf(p);
      } else {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;
        drawEmber(p, time);
      }
    }

    animationId = window.requestAnimationFrame(tick);
  }

  resizeCanvas();
  seedParticles();
  animationId = window.requestAnimationFrame(tick);

  window.addEventListener("resize", () => {
    resizeCanvas();
    seedParticles();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && animationId) {
      window.cancelAnimationFrame(animationId);
      animationId = null;
    } else if (!document.hidden && !animationId) {
      animationId = window.requestAnimationFrame(tick);
    }
  });
})();
