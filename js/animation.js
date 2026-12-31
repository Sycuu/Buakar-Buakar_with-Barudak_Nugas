const cv = document.getElementById('fx'), cx = cv.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let parts = [], running = false;

function burst(x = Math.random() * innerWidth, y = Math.random() * innerHeight * .5, n = 45) {
  if (calm) return;
  cv.width = innerWidth; cv.height = innerHeight;
  const color = ['#F49AB9', '#FFD166', '#FFF0DD', '#9d8cff'][Math.random() * 4 | 0];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28, s = Math.random() * 5 + 1;
    parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 80, color });
  }
  if (!running) { running = true; draw(); }
}
function draw() {
  cx.clearRect(0, 0, cv.width, cv.height);
  parts = parts.filter(p => p.life-- > 0);
  parts.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += .06;
    cx.globalAlpha = p.life / 80; cx.fillStyle = p.color; cx.fillRect(p.x, p.y, 4, 4);
  });
  if (parts.length) requestAnimationFrame(draw); else running = false;
}
function confetti() { for (let i = 0; i < 6; i++) setTimeout(() => burst(), i * 250); }

for (let i = 0; i < 70; i++) {
  const s = document.createElement('i');
  s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${Math.random() * 3}s`;
  document.getElementById('stars').append(s);
}
