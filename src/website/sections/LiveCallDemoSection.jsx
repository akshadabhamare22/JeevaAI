import { useEffect, useRef, useState } from 'react';
import Container from '../components/layout/Container';
import SectionHeading from '../components/common/SectionHeading';
import RevealAnimation from '../components/common/RevealAnimation';
import Card from '../components/ui/Card';
import { demoLines, extractedFields } from '../data/featuresData';
import { prefersReducedMotion } from '../hooks/useReducedMotion';

export default function LiveCallDemoSection() {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const [shown, setShown] = useState(0);
  const [rows, setRows] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const fast = prefersReducedMotion(), timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const run = () => {
      setShown(0); setRows(0);
      let i = 0;
      const step = () => {
        if (i >= demoLines.length) {
          extractedFields.forEach((_, k) => later(() => setRows(k + 1), k * 350));
          later(run, 9000 + extractedFields.length * 350);
          return;
        }
        i += 1; setShown(i); later(step, fast ? 100 : 1900);
      };
      later(step, 300);
    };
    run();
    return () => timers.forEach(clearTimeout);
  }, [started]);

  return (
    <section id="demo" ref={ref}>
      <Container>
        <SectionHeading title="Listen to a call, then read what it produced."
          lead="An agent greets the caller, answers from your knowledge base, books the slot and hands your team structured data when the call ends. This is an illustrative example." />
        <RevealAnimation className="demo">
          <Card variant="pane">
            <div className="top"><span className="dot" />Live call · inbound · Hinglish</div>
            <div id="chat">
              {demoLines.slice(0, shown).map((m, i) => (
                <div key={i} className={`m ${m.who}`}><em>{m.who === 'a' ? 'Agent' : 'Caller'}</em>{m.text}</div>
              ))}
            </div>
          </Card>
          <Card variant="pane">
            <div className="top">Post-call extraction</div>
            <div id="ex">
              {extractedFields.map(([k, v], i) => (
                <div key={k} className={i < rows ? 'on' : ''}><span>{k}</span><b>{v}</b></div>
              ))}
            </div>
          </Card>
        </RevealAnimation>
      </Container>
    </section>
  );
}
