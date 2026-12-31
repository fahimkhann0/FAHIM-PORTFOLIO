export default function startEffect(canvas, effect, words) {
  const ctx = canvas.getContext("2d");
  const w = (canvas.width = window.innerWidth);
  const h = (canvas.height = window.innerHeight);
  const root = canvas.parentElement;
  ctx.clearRect(0, 0, w, h);
  canvas.style.zIndex = "";
  root.style.touchAction = "";
  if (effect === "none") return;

  const small = w < 600;
  const balls = words.map((s, i) => ({
    s,
    r: (small ? 26 : 38) + s.length,
    x: ((i + 0.5) * w) / words.length,
    y: 60 + (i % 3) * 60,
    vx: Math.random() * 8 - 4,
    vy: 0,
    a: 0,
  }));
  const drops = Array(Math.ceil(w / 16)).fill(0).map(() => Math.random() * -50);
  const g = effect === "antigravity" ? -0.35 : 0.6;
  const p = { x: 0, y: 0, down: false };
  const start = performance.now();
  let held = null;
  let frame;
  let before = 0;
  let shake;

  if (effect !== "matrix") {
    canvas.style.zIndex = "1";
    root.style.touchAction = "none";
  }

  const onDown = (e) => { p.x = e.clientX; p.y = e.clientY; p.down = true; };
  const onMove = (e) => { p.x = e.clientX; p.y = e.clientY; };
  const onUp = () => { p.down = false; };
  window.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);

  if (effect === "destruct") {
    shake = root.animate(
      [{ transform: "translate(8px,-5px)" }, { transform: "translate(-8px,5px)" }],
      { duration: 90, iterations: 33, direction: "alternate" }
    );
  }

  function matrix() {
    ctx.fillStyle = "rgba(0,0,0,0.08)";
    ctx.fillRect(0, 0, w, h);
    ctx.font = "16px monospace";
    drops.forEach((y, i) => {
      ctx.fillStyle = Math.random() > 0.97 ? "#fff" : "#00ff66";
      ctx.fillText(String.fromCharCode(0x30a0 + Math.random() * 96), i * 16, y * 16);
      drops[i] = y * 16 > h && Math.random() > 0.97 ? 0 : y + 1;
    });
  }

  function countdown(left) {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,0,50,0.25)";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#ff3355";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `bold ${small ? 24 : 48}px monospace`;
    ctx.fillText("SELF DESTRUCT", w / 2, h / 2 - 60);
    ctx.font = "bold 90px monospace";
    ctx.fillText(Math.ceil(left / 1000), w / 2, h / 2 + 30);
  }

  function physics() {
    const bar = root.querySelector(".bar");
    const floor = h - (bar ? bar.offsetHeight : 0);
    if (!p.down) held = null;
    else if (!held) held = balls.find((b) => Math.hypot(b.x - p.x, b.y - p.y) < b.r) || null;

    balls.forEach((b) => {
      if (b === held) {
        b.vx = (p.x - b.x) * 0.6;
        b.vy = (p.y - b.y) * 0.6;
      } else {
        b.vy += g;
        b.vx *= 0.995;
      }
      b.x += b.vx;
      b.y += b.vy;
      b.a += b.vx / b.r;
    });

    for (let n = 0; n < 3; n++) {
      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
          const a = balls[i];
          const b = balls[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 1;
          const overlap = a.r + b.r - d;
          if (overlap <= 0) continue;
          const nx = dx / d;
          const ny = dy / d;
          a.x -= (nx * overlap) / 2;
          a.y -= (ny * overlap) / 2;
          b.x += (nx * overlap) / 2;
          b.y += (ny * overlap) / 2;
          const speed = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (speed < 0) {
            a.vx += speed * 0.9 * nx;
            a.vy += speed * 0.9 * ny;
            b.vx -= speed * 0.9 * nx;
            b.vy -= speed * 0.9 * ny;
          }
        }
      }
      balls.forEach((b) => {
        if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.8; }
        if (b.x > w - b.r) { b.x = w - b.r; b.vx = -Math.abs(b.vx) * 0.8; }
        if (b.y < b.r) { b.y = b.r; b.vy = Math.abs(b.vy) * 0.6; }
        if (b.y > floor - b.r) {
          b.y = floor - b.r;
          b.vy = -Math.abs(b.vy) * 0.6;
          b.vx *= 0.97;
        }
      });
    }

    ctx.clearRect(0, 0, w, h);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `bold ${small ? 11 : 15}px monospace`;
    balls.forEach((b) => {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.a);
      ctx.beginPath();
      ctx.arc(0, 0, b.r, 0, Math.PI * 2);
      ctx.fillStyle = "#001a0a";
      ctx.strokeStyle = "#00ff66";
      ctx.lineWidth = 2;
      ctx.shadowColor = "#00ff66";
      ctx.shadowBlur = b === held ? 30 : 12;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#00ff66";
      ctx.fillText(b.s, 0, 0);
      ctx.restore();
    });
  }

  function draw(time) {
    frame = requestAnimationFrame(draw);
    if (time - before < (effect === "matrix" ? 50 : 25)) return;
    before = time;
    const left = 3000 - (time - start);
    if (effect === "matrix") matrix();
    else if (effect === "destruct" && left > 0) countdown(left);
    else physics();
  }
  frame = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frame);
    shake?.cancel();
    window.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
  };
}