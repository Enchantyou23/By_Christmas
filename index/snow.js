// Romantic Christmas background: string lights, falling snow, floating hearts.
(function () {
  // ---- String lights ----
  const lights = document.createElement("div");
  lights.className = "lights";
  lights.setAttribute("aria-hidden", "true");
  const count = Math.max(10, Math.round(window.innerWidth / 70));
  for (let i = 0; i < count; i++) {
    const b = document.createElement("span");
    b.className = "bulb";
    lights.appendChild(b);
  }
  document.body.appendChild(lights);

  // ---- Snowy ground ----
  const ground = document.createElement("div");
  ground.className = "snow-ground";
  ground.setAttribute("aria-hidden", "true");
  document.body.appendChild(ground);

  // ---- Canvas ----
  const canvas = document.createElement("canvas");
  canvas.id = "fx-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, dpr;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  const rand = (a, b) => a + Math.random() * (b - a);

  // Snowflakes
  const flakeCount = Math.round(Math.min(140, Math.max(50, (w * h) / 11000)));
  const flakes = Array.from({ length: flakeCount }, () => ({
    x: rand(0, w),
    y: rand(0, h),
    r: rand(1.2, 4.2),
    speed: rand(0.4, 1.4),
    drift: rand(0.4, 1.2),
    phase: rand(0, Math.PI * 2),
    alpha: rand(0.55, 1),
  }));

  // Floating hearts (rise slowly)
  const heartColors = ["#ff7a9c", "#ffa6bf", "#e8486f", "#ffc2d1"];
  const hearts = Array.from({ length: 14 }, () => newHeart(true));

  function newHeart(randomY) {
    return {
      x: rand(0, w),
      y: randomY ? rand(0, h) : h + 30,
      size: rand(10, 24),
      speed: rand(0.25, 0.7),
      sway: rand(0.4, 1.1),
      phase: rand(0, Math.PI * 2),
      alpha: rand(0.25, 0.6),
      color: heartColors[Math.floor(rand(0, heartColors.length))],
    };
  }

  function drawHeart(x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.3);
    ctx.bezierCurveTo(x, y - s * 0.2, x - s * 0.7, y - s * 0.2, x - s * 0.7, y + s * 0.25);
    ctx.bezierCurveTo(x - s * 0.7, y + s * 0.65, x, y + s * 0.85, x, y + s * 1.05);
    ctx.bezierCurveTo(x, y + s * 0.85, x + s * 0.7, y + s * 0.65, x + s * 0.7, y + s * 0.25);
    ctx.bezierCurveTo(x + s * 0.7, y - s * 0.2, x, y - s * 0.2, x, y + s * 0.3);
    ctx.closePath();
    ctx.fill();
  }

  let t = 0;
  function frame() {
    t += 0.01;
    ctx.clearRect(0, 0, w, h);

    // hearts
    for (const p of hearts) {
      p.y -= p.speed;
      p.x += Math.sin(t * p.sway + p.phase) * 0.5;
      if (p.y < -40) Object.assign(p, newHeart(false), { x: rand(0, w) });
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      drawHeart(p.x, p.y, p.size);
    }

    // snow (white with a soft rose halo so it shows on light backgrounds)
    for (const f of flakes) {
      f.y += f.speed;
      f.x += Math.sin(t * f.drift + f.phase) * 0.6;
      if (f.y > h + 5) { f.y = -5; f.x = rand(0, w); }
      if (f.x > w + 5) f.x = -5;
      if (f.x < -5) f.x = w + 5;
      ctx.globalAlpha = f.alpha;
      ctx.shadowColor = "rgba(247, 163, 184, 0.9)";
      ctx.shadowBlur = 4;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
    ctx.globalAlpha = 1;

    if (!reduceMotion) requestAnimationFrame(frame);
  }
  frame(); // with reduced motion this draws one still frame
})();
