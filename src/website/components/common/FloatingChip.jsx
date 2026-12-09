export default function FloatingChip({ icon: Icon, label, value, style }) {
  return (
    <span className="chip flex items-center gap-1.5" style={style}>
      {Icon && <Icon size={14} className="text-[var(--c)]" />}{label} <b>{value}</b>
    </span>
  );
}
