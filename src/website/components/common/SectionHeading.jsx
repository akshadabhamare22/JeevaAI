import RevealAnimation from './RevealAnimation';

export default function SectionHeading({ title, lead, align = 'left' }) {
  return (
    <>
      <RevealAnimation as="h2" style={align === 'center' ? { margin: 'auto' } : undefined}>{title}</RevealAnimation>
      {lead && <RevealAnimation as="p" className="lead">{lead}</RevealAnimation>}
    </>
  );
}
