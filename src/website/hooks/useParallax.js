import { useEffect } from 'react';
import { prefersReducedMotion } from './useReducedMotion';

// Moves an absolutely-positioned element at its own speed while its parent scrolls past.
export default function useParallax(ref, speed = 0.08) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const update = () => {
      const r = el.parentNode.getBoundingClientRect();
      el.style.transform = `translateY(${(r.top + r.height / 2 - innerHeight / 2) * speed * -1}px)`;
    };
    addEventListener('scroll', update, { passive: true });
    update();
    return () => removeEventListener('scroll', update);
  }, [ref, speed]);
}
