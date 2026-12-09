import Container from '../components/layout/Container';
import SectionHeading from '../components/common/SectionHeading';
import RevealAnimation from '../components/common/RevealAnimation';
import Accordion from '../components/ui/Accordion';
import { faqs } from '../data/faqData';

export default function FAQSection() {
  return (
    <section id="faq">
      <Container>
        <SectionHeading title="Questions teams ask first." />
        <RevealAnimation><Accordion items={faqs} /></RevealAnimation>
      </Container>
    </section>
  );
}
