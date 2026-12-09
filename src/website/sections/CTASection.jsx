import { ArrowRight } from 'lucide-react';
import Container from '../components/layout/Container';
import Button from '../components/common/Button';
import RevealAnimation from '../components/common/RevealAnimation';
import { SIGNUP_PATH, LOGIN_PATH } from '../data/navigationData';

export default function CTASection() {
  return (
    <section className="final" id="cta">
      <Container style={{ position: 'relative' }}>
        <RevealAnimation as="h2">Put a voice agent on your phones this week.</RevealAnimation>
        <RevealAnimation className="cta">
          <Button to={SIGNUP_PATH} variant="primary" icon={<ArrowRight size={18} />}>Create your account</Button>
          <Button to={LOGIN_PATH}>Log in</Button>
        </RevealAnimation>
      </Container>
    </section>
  );
}
