import Container from '../components/layout/Container';
import RevealAnimation from '../components/common/RevealAnimation';
import { campaigns } from '../data/campaignsData';

export default function CampaignsSection() {
  return (
    <section id="campaigns" className="campaigns-showcase ravan-site">

      <style>{`
        /* =====================================
           JEEVAAI - CAMPAIGNS SHOWCASE
           (CENTERED HEADER + LIGHT/DARK FIX)
        ===================================== */

        .ravan-site .campaigns-showcase {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: 100px 0;
          background:
            radial-gradient(ellipse at 85% 20%, rgba(60,100,230,.08), transparent 38%),
            radial-gradient(ellipse at 10% 85%, rgba(30,160,255,.06), transparent 38%);
        }

        .ravan-site .campaigns-showcase::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          opacity: .16;
          background-image:
            linear-gradient(rgba(120,150,220,.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(120,150,220,.07) 1px, transparent 1px);
          background-size: 55px 55px;
          mask-image: linear-gradient(to bottom, transparent, black 20%, black 80%, transparent);
        }

        .ravan-site .campaigns-showcase::after {
          content: "";
          position: absolute;
          width: 520px;
          height: 520px;
          left: -280px;
          top: 15%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(60,110,255,.10), transparent 70%);
          filter: blur(45px);
          pointer-events: none;
          z-index: -1;
          animation: campaignAmbient 9s ease-in-out infinite alternate;
        }

        /* ============ HEADER — CENTERED ============ */

        .ravan-site .campaigns-header {
          max-width: 820px;
          margin: 0 auto 48px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .ravan-site .campaigns-header > * {
          text-align: center !important;
        }

        .ravan-site .campaigns-eyebrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 9px 15px;
          border-radius: 30px;
          border: 1px solid rgba(70,130,255,.25);
          background: rgba(50,120,230,.08);
          color: #2563eb;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.3px;
          text-transform: uppercase;
          margin: 0 auto 22px;
        }

        .ravan-site .campaigns-eyebrow span {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #10b981;
          box-shadow: 0 0 10px #10b981;
        }

        .ravan-site .campaigns-title {
          font-size: clamp(36px, 4.8vw, 60px);
          line-height: 1.12;
          letter-spacing: -2.4px;
          font-weight: 800;
          margin: 0 auto;
          max-width: 780px;
          text-align: center;
          color: var(--text, var(--fg, #0f172a));
        }

        .ravan-site .campaigns-title span {
          display: block;
          background: linear-gradient(100deg, #0891b2, #4f46e5 55%, #7c3aed);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          background-size: 200% auto;
          animation: campaignTextShine 7s linear infinite;
        }

        .ravan-site .campaigns-description {
          max-width: 650px;
          color: var(--mut, #475569);
          font-size: 15px;
          line-height: 1.8;
          margin: 18px auto 0;
          text-align: center;
        }

        .ravan-site .campaigns-hint {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          margin: 20px auto 0;
          color: var(--mut, #475569);
          font-size: 12px;
          text-align: center;
        }

        .ravan-site .campaigns-hint span {
          color: #2563eb;
          font-size: 16px;
        }

        /* ============ FOUR CARDS IN ONE ROW ============ */

        .ravan-site .campaigns-showcase .fg {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          align-items: stretch;
          width: 100%;
        }

        /* CARD */

        .ravan-site .campaigns-showcase .fc {
          position: relative;
          min-width: 0;
          min-height: 275px;
          perspective: 1200px;
          outline: none;
          border-radius: 22px;
          cursor: pointer;
        }

        .ravan-site .campaigns-showcase .fi {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 275px;
          transform-style: preserve-3d;
          transition: transform .75s cubic-bezier(.2,.75,.25,1);
          border-radius: 22px;
        }

        .ravan-site .campaigns-showcase .fc:hover .fi,
        .ravan-site .campaigns-showcase .fc:focus .fi,
        .ravan-site .campaigns-showcase .fc:focus-within .fi {
          transform: rotateY(180deg);
        }

        /* FRONT FACE — LIGHT/DARK FIXED */

        .ravan-site .campaigns-showcase .fi > div:first-child {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 22px;
          border-radius: 22px;
          border: 1px solid var(--line, rgba(120,145,190,.22));
          background: var(--card, rgba(255,255,255,.78));
          box-shadow: 0 6px 24px rgba(0,0,0,.05);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          overflow: hidden;
          transition: border-color .4s ease, box-shadow .4s ease, background .4s ease;
        }

        .ravan-site .campaigns-showcase .fi > div:first-child::before {
          content: "";
          position: absolute;
          width: 200px;
          height: 200px;
          top: -120px;
          right: -90px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(65,135,255,.14), transparent 70%);
          transition: transform .5s ease;
          pointer-events: none;
        }

        .ravan-site .campaigns-showcase .fc:hover .fi > div:first-child,
        .ravan-site .campaigns-showcase .fc:focus .fi > div:first-child {
          border-color: rgba(59,130,246,.45);
          background: var(--card, rgba(255,255,255,.95));
          box-shadow: 0 16px 40px rgba(0,0,0,.10);
        }

        .ravan-site .campaigns-showcase .fc:hover .fi > div:first-child::before {
          transform: scale(1.4);
        }

        .ravan-site .campaign-card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          position: relative;
          z-index: 1;
        }

        .ravan-site .campaign-card-index {
          color: rgba(100,116,139,.55);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.5px;
        }

        .ravan-site .campaign-icon {
          width: 50px;
          height: 50px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 15px;
          color: #2563eb;
          background: rgba(59,130,246,.10);
          border: 1px solid rgba(59,130,246,.24);
          transition: transform .4s ease, background .4s ease;
        }

        .ravan-site .campaign-icon svg {
          width: 22px;
          height: 22px;
          stroke-width: 1.8;
        }

        .ravan-site .campaigns-showcase .fc:hover .campaign-icon {
          transform: rotate(-6deg) scale(1.05);
          background: rgba(59,130,246,.16);
        }

        .ravan-site .campaign-card-content {
          position: relative;
          z-index: 1;
          margin-top: 24px;
        }

        .ravan-site .campaign-card-content h3 {
          color: var(--text, var(--fg, #0f172a));
          font-size: clamp(16px, 1.35vw, 18px);
          font-weight: 750;
          line-height: 1.4;
          margin: 0 0 10px;
          overflow-wrap: anywhere;
        }

        .ravan-site .campaign-card-content small {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #2563eb;
          font-size: 11px;
          font-weight: 600;
        }

        .ravan-site .campaign-card-content small::before {
          content: "";
          width: 6px;
          height: 6px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #10b981;
          box-shadow: 0 0 8px #10b981;
        }

        .ravan-site .campaign-card-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
          position: relative;
          z-index: 1;
          margin-top: 18px;
          padding-top: 14px;
          border-top: 1px solid var(--line, rgba(120,145,190,.18));
          color: var(--mut, #475569);
          font-size: 10px;
        }

        .ravan-site .campaign-card-bottom span:last-child {
          color: #2563eb;
          font-weight: 650;
        }

        /* BACK FACE — readable in both modes */

        .ravan-site .campaigns-showcase .bk {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 23px;
          border-radius: 22px;
          border: 1px solid rgba(59,130,246,.45);
          background:
            radial-gradient(circle at 90% 10%, rgba(65,125,255,.16), transparent 45%),
            #0f1a30;
          color: #eaf2ff;
          font-size: 13px;
          line-height: 1.8;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          transform: rotateY(180deg);
          box-shadow: inset 0 0 40px rgba(60,110,255,.06);
        }

        .ravan-site .campaign-back-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #7fb8ff;
          font-size: 10px;
          font-weight: 750;
          letter-spacing: 1.3px;
          text-transform: uppercase;
          margin-bottom: 14px;
        }

        .ravan-site .campaign-back-label span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #4edca7;
          box-shadow: 0 0 10px #4edca7;
        }

        .ravan-site .campaigns-showcase .bk p {
          margin: 0;
          color: #c7d4e8;
          font-size: 13px;
          line-height: 1.75;
        }

        .ravan-site .campaign-back-footer {
          display: flex;
          align-items: center;
          gap: 7px;
          margin-top: 16px;
          color: #7fb8ff;
          font-size: 10px;
          font-weight: 650;
        }

        /* ANIMATIONS */

        @keyframes campaignAmbient {
          from { transform: scale(.85); opacity: .4; }
          to { transform: scale(1.15); opacity: .9; }
        }

        @keyframes campaignTextShine {
          from { background-position: 0% center; }
          to { background-position: 200% center; }
        }

        /* RESPONSIVE */

        @media (max-width: 1100px) {
          .ravan-site .campaigns-showcase .fg {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 18px;
          }

          .ravan-site .campaigns-showcase .fc,
          .ravan-site .campaigns-showcase .fi {
            min-height: 265px;
          }

          .ravan-site .campaign-card-content h3 {
            font-size: 18px;
          }
        }

        @media (max-width: 650px) {
          .ravan-site .campaigns-showcase {
            padding: 75px 0;
          }

          .ravan-site .campaigns-title {
            font-size: 36px;
            letter-spacing: -1.5px;
          }

          .ravan-site .campaigns-description {
            font-size: 14px;
          }

          .ravan-site .campaigns-showcase .fg {
            grid-template-columns: 1fr;
            gap: 15px;
          }

          .ravan-site .campaigns-showcase .fc,
          .ravan-site .campaigns-showcase .fi {
            min-height: 245px;
          }

          .ravan-site .campaigns-showcase .fi > div:first-child {
            padding: 23px;
          }

          .ravan-site .campaigns-showcase .bk {
            padding: 25px;
          }
        }

        @media (hover: none) {
          .ravan-site .campaigns-showcase .fc:hover .fi {
            transform: none;
          }

          .ravan-site .campaigns-showcase .fc:focus .fi,
          .ravan-site .campaigns-showcase .fc:focus-within .fi {
            transform: rotateY(180deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ravan-site .campaigns-showcase *,
          .ravan-site .campaigns-showcase::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <Container>

        {/* HEADER — CENTERED */}
        <div className="campaigns-header">
          <RevealAnimation>
            <div className="campaigns-eyebrow">
              <span />
              Intelligent outbound automation
            </div>

            <h2 className="campaigns-title">
              Outbound campaigns
              <span>that do the dialling for you.</span>
            </h2>

            <p className="campaigns-description">
              Turn your contact lists into meaningful conversations.
              Choose an AI agent, launch your campaign and let JeevaAI
              handle the calls while your team focuses on results.
            </p>

            <div className="campaigns-hint">
              <span>✦</span>
              Hover or tap a campaign card to explore how it works.
            </div>
          </RevealAnimation>
        </div>

        {/* CAMPAIGN CARDS */}
        <RevealAnimation className="fg">
          {campaigns.map(({ icon: Icon, title, team, text }, index) => (
            <div
              className="fc"
              tabIndex={0}
              role="button"
              aria-label={`${title}. Focus or hover to view campaign details.`}
              key={title}
            >
              <div className="fi">

                {/* FRONT */}
                <div>
                  <div className="campaign-card-top">
                    <div className="campaign-icon">
                      <Icon size={24} />
                    </div>

                    <span className="campaign-card-index">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="campaign-card-content">
                    <h3>{title}</h3>
                    <small>{team}</small>
                  </div>

                  <div className="campaign-card-bottom">
                    <span>AI-powered campaign</span>
                    <span>Explore details ↗</span>
                  </div>
                </div>

                {/* BACK */}
                <div className="bk">
                  <div className="campaign-back-label">
                    <span />
                    Campaign overview
                  </div>

                  <p>{text}</p>

                  <div className="campaign-back-footer">
                    Discover campaign workflow ↗
                  </div>
                </div>

              </div>
            </div>
          ))}
        </RevealAnimation>

      </Container>
    </section>
  );
}