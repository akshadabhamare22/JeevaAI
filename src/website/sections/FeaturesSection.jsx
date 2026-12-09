import Container from '../components/layout/Container';
import SectionHeading from '../components/common/SectionHeading';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { WaveBars } from '../components/common/Waveform';
import { features } from '../data/featuresData';

export default function FeaturesSection() {
  return (
    <section id="features">
      <Container>
        <SectionHeading title="Everything between the ring and the result."
          lead="One workspace to create agents, feed them knowledge, route calls in, launch campaigns out and review every conversation." />
        <div className="bento">
          {features.map(({ icon: Icon, title, text, span, bars, tags }) => (
            <Card key={title} reveal className={span}>
              <div className="ic"><Icon size={22} /></div>
              <h3>{title}</h3><p>{text}</p>
              {bars && <WaveBars />}
              {tags && <div className="flex gap-2">{tags.map((t) => <Badge key={t}>{t}</Badge>)}</div>}
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
