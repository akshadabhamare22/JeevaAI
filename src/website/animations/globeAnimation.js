import { prefersReducedMotion } from '../hooks/useReducedMotion';

// Dotted rotating globe with glowing hubs and connection arcs.
export function startGlobe(canvas) {
  const css = (n) => getComputedStyle(canvas).getPropertyValue(n).trim();
  const g = canvas.getContext('2d');
  const still = prefersReducedMotion();
  const P = [];
  for (let i = 0; i < 900; i++) {
    const y = 1 - i / 450, rr = Math.sqrt(1 - y * y), th = i * 2.399963;
    P.push([Math.cos(th) * rr, y, Math.sin(th) * rr]);
  }
  let rot = 0, raf = 0, visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(canvas);

  function draw() {
    raf = requestAnimationFrame(draw);
    if (!visible) return;
    const W = 800, c = W / 2, R = 300, a = css('--c'), b = css('--e');
    g.clearRect(0, 0, W, W);
    if (!still) rot += 0.004;
    const cs = Math.cos(rot), sn = Math.sin(rot), hubs = [];
    P.forEach((p, i) => {
      const x = p[0] * cs + p[2] * sn, z = -p[0] * sn + p[2] * cs;
      if (z < -0.05) return;
      const hub = i % 97 === 0;
      g.globalAlpha = 0.25 + z * 0.6;
      g.fillStyle = hub ? b : a;
      g.beginPath();
      g.arc(c + x * R, c - p[1] * R, hub ? 6 + Math.sin(rot * 40 + i) * 2 : 2.2, 0, 7);
      g.fill();
      if (hub) hubs.push([c + x * R, c - p[1] * R]);
    });
    g.globalAlpha = 0.4;
    g.strokeStyle = b;
    g.lineWidth = 1.5;
    for (let i = 0; i < hubs.length - 1; i++) {
      g.beginPath();
      g.moveTo(hubs[i][0], hubs[i][1]);
      g.quadraticCurveTo((hubs[i][0] + hubs[i + 1][0]) / 2, Math.min(hubs[i][1], hubs[i + 1][1]) - 70, hubs[i + 1][0], hubs[i + 1][1]);
      g.stroke();
    }
    g.globalAlpha = 1;
  }
  draw();
  return () => { cancelAnimationFrame(raf); io.disconnect(); };
}
