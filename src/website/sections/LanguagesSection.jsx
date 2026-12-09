import { useEffect, useRef } from 'react';
import Container from '../components/layout/Container';
import SectionHeading from '../components/common/SectionHeading';
import { startGlobe } from '../animations/globeAnimation';
import { languageChips } from '../data/languagesData';

export default function LanguagesSection() {
  const canvas = useRef(null);
  useEffect(() => startGlobe(canvas.current), []);
  return (
    <section id="reach">
      <Container className="globe">
        <div>
          <SectionHeading title="Every accent. Every market."
            lead="Serve callers in more than 100 languages, with regional accents that sound local. Run it from one console, from any time zone." />
          <div className="langs">
            {languageChips.map((l, i) => <span key={l} style={{ animationDelay: `${-i}s` }}>{l}</span>)}
          </div>
        </div>
        <canvas id="gl" ref={canvas} width="800" height="800" aria-label="Rotating globe" />
      </Container>
    </section>
  );
}
