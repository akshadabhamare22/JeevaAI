import { useEffect, useState } from 'react';

// Panel mounts fresh for each tab; it gets the "on" class one frame later so slider bars animate in.
function Panel({ children }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)));
    return () => cancelAnimationFrame(id);
  }, []);
  return <div role="tabpanel" className={`tp ${ready ? 'on' : ''}`}>{children}</div>;
}

// items: [{ id, label }]; render(item) returns the panel content.
export default function Tabs({ items, render }) {
  const [active, setActive] = useState(0);
  return (
    <>
      <div className="tabs" role="tablist">
        {items.map((t, i) => (
          <button key={t.id} role="tab" aria-selected={i === active} onClick={() => setActive(i)}>{t.label}</button>
        ))}
      </div>
      <Panel key={active}>{render(items[active])}</Panel>
    </>
  );
}
