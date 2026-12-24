// The blue light glides after the mouse
const glow = document.getElementById('glow');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let x = innerWidth / 2, y = 240, toX = x, toY = y;

addEventListener('pointermove', e => {
  toX = e.clientX;
  toY = e.clientY;
  // Light up the edge of the cards near the mouse
  document.querySelectorAll('.spot').forEach(card => {
    const box = card.getBoundingClientRect();
    card.style.setProperty('--x', (e.clientX - box.left) + 'px');
    card.style.setProperty('--y', (e.clientY - box.top) + 'px');
  });
});

function move() {
  x += (toX - x) * (calm ? 1 : 0.08);
  y += (toY - y) * (calm ? 1 : 0.08);
  glow.style.transform = `translate(${x}px, ${y}px)`;
  requestAnimationFrame(move);
}
move();

// Fade sections in when they appear
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const watcher = new IntersectionObserver(items => items.forEach(item => {
    if (item.isIntersecting) {
      item.target.classList.add('in');
      watcher.unobserve(item.target);
    }
  }));
  document.querySelectorAll('.reveal').forEach(el => watcher.observe(el));
}

// Decoration under the headline: a moving frame-time style line (not a measurement)
const trace = document.getElementById('trace');   // only the home page has it
const pen = trace && trace.getContext('2d');

function draw(time) {
  const ratio = devicePixelRatio || 1, w = trace.clientWidth, h = trace.clientHeight;
  if (trace.width !== Math.round(w * ratio)) { trace.width = Math.round(w * ratio); trace.height = Math.round(h * ratio); }
  pen.setTransform(ratio, 0, 0, ratio, 0, 0);
  pen.clearRect(0, 0, w, h);

  const fade = pen.createLinearGradient(0, 0, w, 0);
  fade.addColorStop(0, 'rgba(47,116,255,0)');
  fade.addColorStop(0.5, '#5A9BFF');
  fade.addColorStop(1, 'rgba(47,116,255,0)');
  pen.strokeStyle = fade;
  pen.lineWidth = 2;
  pen.shadowColor = '#2F74FF';
  pen.shadowBlur = 14;

  const t = calm ? 0 : time / 1000;
  pen.beginPath();
  for (let px = 0; px <= w; px += 4) {
    const p = px / 90 - t * 2.4;
    const spike = Math.pow(Math.max(0, Math.sin(p * 0.7)), 24) * 34;
    const py = h / 2 + Math.sin(p * 3.1) * 7 + Math.sin(p * 7.3) * 4 - spike;
    px ? pen.lineTo(px, py) : pen.moveTo(px, py);
  }
  pen.stroke();
  if (!calm) requestAnimationFrame(draw);
}
if (trace) requestAnimationFrame(draw);
