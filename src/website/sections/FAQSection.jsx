
import Container from '../components/layout/Container';
import RevealAnimation from '../components/common/RevealAnimation';
import Accordion from '../components/ui/Accordion';

import { faqs } from '../data/faqData';

export default function FAQSection() {
  return (
    <section id="faq" className="faq-showcase">

      <style>{`
        /* =====================================
           JEEVAAI - FAQ SECTION
        ===================================== */

        .ravan-site .faq-showcase {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: 110px 0;
          background:
            radial-gradient(ellipse at 50% 0%, rgba(70,110,255,.10), transparent 48%),
            radial-gradient(ellipse at 10% 90%, rgba(40,150,255,.06), transparent 40%);
        }

        .ravan-site .faq-showcase::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          opacity: .13;
          background-image:
            linear-gradient(rgba(120,150,220,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(120,150,220,.08) 1px, transparent 1px);
          background-size: 55px 55px;
          mask-image: linear-gradient(to bottom, transparent, black 20%, black 80%, transparent);
        }

        .ravan-site .faq-showcase::after {
          content: "";
          position: absolute;
          width: 480px;
          height: 480px;
          top: 20%;
          left: 50%;
          transform: translateX(-50%);
          border-radius: 50%;
          background: radial-gradient(circle, rgba(65,105,255,.10), transparent 70%);
          filter: blur(45px);
          z-index: -1;
          pointer-events: none;
        }

        /* CENTERED HEADER */

        .ravan-site .faq-header {
          max-width: 760px;
          margin: 0 auto 48px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .ravan-site .faq-eyebrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 9px 16px;
          margin-bottom: 22px;
          border: 1px solid rgba(100,160,255,.24);
          border-radius: 30px;
          background: rgba(70,120,255,.08);
          color: #85caff;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.4px;
          text-transform: uppercase;
        }

        .ravan-site .faq-eyebrow span {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #52dca8;
          box-shadow: 0 0 12px #52dca8;
        }

        .ravan-site .faq-title {
          margin: 0;
          font-size: clamp(38px, 5vw, 62px);
          line-height: 1.12;
          letter-spacing: -2.3px;
          font-weight: 800;
          color: var(--text);
        }

        .ravan-site .faq-title span {
          display: block;
          background: linear-gradient(100deg, #42c9f5, #788cff 55%, #ac8aff);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          background-size: 200% auto;
          animation: faqGradient 7s linear infinite;
        }

        .ravan-site .faq-description {
          max-width: 570px;
          margin: 18px auto 0;
          color: var(--mut);
          font-size: 15px;
          line-height: 1.8;
        }

        /* FAQ CONTAINER */

        .ravan-site .faq-content {
          width: 100%;
          max-width: 850px;
          margin: 0 auto;
          position: relative;
        }

        .ravan-site .faq-content > div {
          width: 100%;
        }

        /* COMMON ACCORDION OVERRIDES */

        .ravan-site .faq-content .accordion,
        .ravan-site .faq-content [class*="accordion"] {
          max-width: 100%;
        }

        .ravan-site .faq-content button {
          transition: color .3s ease, background .3s ease;
        }

        .ravan-site .faq-content button:hover {
          color: #85caff;
        }

        /* BOTTOM NOTE */

        .ravan-site .faq-bottom {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin: 32px auto 0;
          color: var(--mut);
          font-size: 13px;
          text-align: center;
        }

        .ravan-site .faq-bottom span {
          color: #83caff;
          font-size: 17px;
        }

        .ravan-site .faq-bottom strong {
          color: var(--text);
          font-weight: 650;
        }

        /* ANIMATION */

        @keyframes faqGradient {
          from { background-position: 0% center; }
          to { background-position: 200% center; }
        }

        /* RESPONSIVE */

        @media (max-width: 650px) {
          .ravan-site .faq-showcase {
            padding: 75px 0;
          }

          .ravan-site .faq-header {
            margin-bottom: 35px;
          }

          .ravan-site .faq-title {
            font-size: 39px;
            letter-spacing: -1.7px;
          }

          .ravan-site .faq-description {
            font-size: 14px;
          }

          .ravan-site .faq-bottom {
            font-size: 11px;
            flex-wrap: wrap;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ravan-site .faq-showcase *,
          .ravan-site .faq-showcase::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <Container>

        {/* CENTERED FAQ HEADER */}
        <div className="faq-header">

          <RevealAnimation>
            <div className="faq-eyebrow">
              <span />
              Frequently asked questions
            </div>

            <h2 className="faq-title">
              Questions teams
              <span>ask first.</span>
            </h2>

            <p className="faq-description">
              Everything you need to know about JeevaAI,
              voice automation, campaign management and
              getting started with your AI voice agents.
            </p>
          </RevealAnimation>

        </div>

        {/* CENTERED ACCORDION */}
        <div className="faq-content">
          <RevealAnimation>
            <Accordion items={faqs} />
          </RevealAnimation>
        </div>

        {/* BOTTOM NOTE */}
        <div className="faq-bottom">
          <span>✦</span>
          <strong>Still have questions?</strong>
          We're here to help you get started.
        </div>

      </Container>
    </section>
  );
}
