import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../../hooks/useReducedMotion';

export default function AnimatedCounter({ to, suffix = '', decimals = 0, duration = 1800 }) {
  const [v, setV] = useState(() => (prefersReducedMotion() ? to : 0));
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf; const t0 = performance.now();
    const tick = (n) => {
      const p = Math.min((n - t0) / duration, 1);
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, duration]);
  return <>{v.toFixed(decimals)}{suffix}</>;
}
