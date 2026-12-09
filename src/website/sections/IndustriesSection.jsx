import { useRef } from 'react';
import Container from '../components/layout/Container';
import SectionHeading from '../components/common/SectionHeading';
import RevealAnimation from '../components/common/RevealAnimation';
import useParallax from '../hooks/useParallax';
import { industries } from '../data/industriesData';

export default function IndustriesSection() {
  const blob = useRef(null);
  useParallax(blob, 0.08);
  return (
    <section id="industries" style={{ position: 'relative', overflow: 'hidden' }}>
      <div ref={blob} className="blob" style={{ right: -120, top: 40 }} />
      <Container>
        <SectionHeading title="One platform, every kind of phone line."
          lead="Wherever calls pile up, an agent can pick up, follow your script and log the result." />
        <div className="ig">
          {industries.map((it) => (
            <RevealAnimation key={it.title} className="ind">
              <svg viewBox="0 0 120 90" aria-hidden="true">
                {it.paths.map((p, i) => <path key={i} className={`dr ${p.accent ? 'e' : ''}`} d={p.d} />)}
              </svg>
              <h3>{it.title}</h3><p>{it.text}</p>
            </RevealAnimation>
          ))}
        </div>
      </Container>
    </section>
  );
}
