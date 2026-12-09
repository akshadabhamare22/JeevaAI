import Container from '../components/layout/Container';
import SectionHeading from '../components/common/SectionHeading';
import RevealAnimation from '../components/common/RevealAnimation';
import useReveal from '../hooks/useReveal';
import { steps } from '../data/featuresData';
import { integrations } from '../data/integrationsData';

export default function HowItWorksSection() {
  const [ref, on] = useReveal(0.5);
  return (
    <section id="how">
      <Container>
        <SectionHeading title="Live in four steps." />
        <div ref={ref} className={`steps rv ${on ? 'on' : ''}`} style={{ '--p': on ? '90%' : '0%' }}>
          {steps.map((s, i) => (
            <div className="st" data-n={i + 1} key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>
          ))}
        </div>
        <RevealAnimation className="int">
          {integrations.map((x) => (
            <span key={x.name} style={x.soon ? { opacity: 0.6 } : undefined}>{x.name}{x.soon ? ' · coming soon' : ''}</span>
          ))}
        </RevealAnimation>
      </Container>
    </section>
  );
}
