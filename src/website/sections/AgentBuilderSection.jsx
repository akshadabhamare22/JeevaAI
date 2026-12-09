import Container from '../components/layout/Container';
import SectionHeading from '../components/common/SectionHeading';
import Card from '../components/ui/Card';
import Tabs from '../components/ui/Tabs';
import { builderTabs } from '../data/featuresData';

function Panel({ tab }) {
  return (
    <>
      <div><h3>{tab.title}</h3><p>{tab.text}</p></div>
      {tab.sliders && (
        <div>
          {tab.sliders.map(([label, display, pct]) => (
            <div className="row" key={label}>
              <label>{label}<span>{display}</span></label>
              <div className="trk"><i style={{ '--v': `${pct}%` }} /></div>
            </div>
          ))}
        </div>
      )}
      {tab.chips && <div className="fn">{tab.chips.map((c) => <span key={c}>{c}</span>)}</div>}
    </>
  );
}

export default function AgentBuilderSection() {
  return (
    <section id="builder">
      <Container>
        <SectionHeading title="Control the agent down to the second." />
        <Card variant="pane" reveal style={{ padding: 40, marginTop: 44 }}>
          <Tabs items={builderTabs} render={(tab) => <Panel tab={tab} />} />
        </Card>
      </Container>
    </section>
  );
}
