import useReveal from '../../hooks/useReveal';
import { prefersReducedMotion } from '../../hooks/useReducedMotion';

// variant "cd" = feature card (cursor glow + tilt), "pane" = panel (tilt only).
export default function Card({ variant = 'cd', reveal = false, className = '', children, ...props }) {
  const [ref, on] = useReveal();
  const move = (e) => {
    const c = e.currentTarget, r = c.getBoundingClientRect();
    c.style.setProperty('--x', `${e.clientX - r.left}px`);
    c.style.setProperty('--y', `${e.clientY - r.top}px`);
    if (prefersReducedMotion()) return;
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    c.style.transition = 'transform .1s';
    c.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
  };
  const leave = (e) => { e.currentTarget.style.transition = 'transform .6s'; e.currentTarget.style.transform = ''; };
  return (
    <div ref={ref} className={`${variant} ${reveal ? `rv ${on ? 'on' : ''}` : ''} ${className}`}
      onPointerMove={move} onPointerLeave={leave} {...props}>
      {children}
    </div>
  );
}
