import { useEffect, useState } from 'react';

export default function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const update = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setPct(h > 0 ? (scrollY / h) * 100 : 0);
    };
    addEventListener('scroll', update, { passive: true });
    update();
    return () => removeEventListener('scroll', update);
  }, []);
  return <div className="pg" style={{ width: `${pct}%` }} />;
}
