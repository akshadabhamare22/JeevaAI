export default function Marquee({ items }) {
  return (
    <div className="mq" aria-hidden="true">
      <div className="mt">{[...items, ...items].map((s, i) => <span key={i}>{s}</span>)}</div>
    </div>
  );
}
