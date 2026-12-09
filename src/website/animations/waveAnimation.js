import { prefersReducedMotion } from '../hooks/useReducedMotion';

// 2D radial voice waveform (also the fallback when WebGL is unavailable).
export function startWave(canvas) {
  const css = (n) => getComputedStyle(canvas).getPropertyValue(n).trim();
  const o = canvas.getContext('2d');
  const still = prefersReducedMotion();
  let t = 0, raf = 0, visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(canvas);

  function draw() {
    raf = requestAnimationFrame(draw);
    if (!visible) return;
    const W = 900, c = W / 2, N = 120, a = css('--c'), b = css('--e');
    o.clearRect(0, 0, W, W);
    if (!still) t += 0.025;
    for (let r = 0; r < 3; r++) {
      o.beginPath();
      for (let i = 0; i <= N; i++) {
        const k = (i / N) * Math.PI * 2;
        const amp = (Math.sin(k * 5 + t * 2 + r) + Math.sin(k * 9 - t * 3) * 0.6 + Math.sin(k * 2 + t)) * (14 + r * 8);
        const rad = 190 + r * 50 + amp;
        o.lineTo(c + Math.cos(k) * rad, c + Math.sin(k) * rad);
      }
      o.closePath();
      o.strokeStyle = r === 1 ? b : a;
      o.globalAlpha = 0.9 - r * 0.25;
      o.lineWidth = 3;
      o.stroke();
    }
    o.globalAlpha = 1;
    for (let i = 0; i < N; i++) {
      const k = (i / N) * Math.PI * 2;
      const h = 30 + Math.abs(Math.sin(i * 0.35 + t * 3) * Math.cos(i * 0.11 - t)) * 90;
      o.beginPath();
      o.moveTo(c + Math.cos(k) * 90, c + Math.sin(k) * 90);
      o.lineTo(c + Math.cos(k) * (90 + h * 0.6), c + Math.sin(k) * (90 + h * 0.6));
      o.strokeStyle = i % 10 === 0 ? b : a;
      o.lineWidth = 4;
      o.lineCap = 'round';
      o.stroke();
    }
    const g = o.createRadialGradient(c, c, 0, c, c, 90);
    g.addColorStop(0, a);
    g.addColorStop(1, 'transparent');
    o.globalAlpha = 0.35 + Math.sin(t * 3) * 0.15;
    o.fillStyle = g;
    o.beginPath();
    o.arc(c, c, 90, 0, 7);
    o.fill();
    o.globalAlpha = 1;
  }
  draw();
  return () => { cancelAnimationFrame(raf); io.disconnect(); };
}
