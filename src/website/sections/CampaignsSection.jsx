import Container from '../components/layout/Container';
import SectionHeading from '../components/common/SectionHeading';
import RevealAnimation from '../components/common/RevealAnimation';
import { campaigns } from '../data/campaignsData';

export default function CampaignsSection() {
  return (
    <section id="campaigns">
      <Container>
        <SectionHeading title="Outbound campaigns that do the dialling for you."
          lead="Upload a contact list, pick an agent and launch. Hover or tap a card to see what the agent does." />
        <RevealAnimation className="fg">
          {campaigns.map(({ icon: Icon, title, team, text }) => (
            <div className="fc" tabIndex={0} key={title}>
              <div className="fi">
                <div><div className="ic"><Icon size={22} /></div><div><h3>{title}</h3><small>{team}</small></div></div>
                <div className="bk">{text}</div>
              </div>
            </div>
          ))}
        </RevealAnimation>
      </Container>
    </section>
  );
}
