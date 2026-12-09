export default function Accordion({ items }) {
  return (
    <div className="fq">
      {items.map((it, i) => (
        <details key={it.q} name="faq" open={i === 0}>
          <summary>{it.q}</summary>
          <p>{it.a}</p>
        </details>
      ))}
    </div>
  );
}
