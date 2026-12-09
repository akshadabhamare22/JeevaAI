import Container from '../components/layout/Container';
import SectionHeading from '../components/common/SectionHeading';
import Card from '../components/ui/Card';
import { securityItems } from '../data/featuresData';

export default function SecuritySection() {
  return (
    <section id="security">
      <Container>
        <SectionHeading title="Built for teams, with the controls IT asks for." />
        <div className="bento">
          {securityItems.map(({ icon: Icon, title, text }) => (
            <Card key={title} reveal className="s2">
              <div className="ic"><Icon size={22} /></div><h3>{title}</h3><p>{text}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
