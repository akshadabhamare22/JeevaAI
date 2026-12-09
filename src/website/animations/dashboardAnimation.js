import { prefersReducedMotion } from '../hooks/useReducedMotion';

// Tilts the dashboard in 3D as it scrolls through the viewport and when the pointer moves over it.
export function attachDashboardTilt(stage, dash) {
  if (prefersReducedMotion()) return () => {};
  let px = 0;
  const update = () => {
    const r = stage.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight + r.height * 0.2)));
    const k = 0.55 - p;
    dash.style.transform = `rotateX(${k * 40}deg) rotateY(${-k * 28 + px * 10}deg)`;
  };
  const onMove = (e) => {
    const r = stage.getBoundingClientRect();
    px = (e.clientX - r.left) / r.width - 0.5;
    update();
  };
  addEventListener('scroll', update, { passive: true });
  stage.addEventListener('pointermove', onMove);
  update();
  return () => { removeEventListener('scroll', update); stage.removeEventListener('pointermove', onMove); };
}
