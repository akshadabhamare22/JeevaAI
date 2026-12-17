import Container from '../components/layout/Container';
import SectionHeading from '../components/common/SectionHeading';
import Card from '../components/ui/Card';
import Tabs from '../components/ui/Tabs';
import { builderTabs } from '../data/featuresData';

function Panel({ tab }) {
  return (
    <>
      <div>
        <h3>{tab.title}</h3>
        <p>{tab.text}</p>
      </div>
      {tab.sliders && (
        <div>
          {tab.sliders.map(([label, display, pct]) => (
            <div className="row" key={label}>
              <label>
                {label}
                <span>{display}</span>
              </label>
              <div className="trk">
                <i style={{ '--v': `${pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}
      {tab.chips && (
        <div className="fn">
          {tab.chips.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      )}
    </>
  );
}

export default function AgentBuilderSection() {
  return (
    <section id="builder" className="ravan-site">
      <style>{`
        .ravan-site .ab-section {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: 95px 0 105px;
          background:
            radial-gradient(ellipse at 50% 0%, rgba(42, 130, 255, .12), transparent 48%),
            radial-gradient(ellipse at 85% 70%, rgba(91, 70, 255, .08), transparent 40%);
        }

        .ravan-site .ab-section::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          opacity: .22;
          background-image:
            linear-gradient(rgba(130,160,210,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(130,160,210,.08) 1px, transparent 1px);
          background-size: 55px 55px;
          mask-image: linear-gradient(to bottom, black, transparent 90%);
        }

        /* CENTERED HEADING */
        .ravan-site .ab-head {
          text-align: center;
          max-width: 820px;
          margin: 0 auto 10px;
        }
        .ravan-site .ab-head * {
          text-align: center !important;
        }
        .ravan-site .ab-head h2,
        .ravan-site .ab-head h3 {
          margin-left: auto !important;
          margin-right: auto !important;
        }
        .ravan-site .ab-head p {
          margin-left: auto !important;
          margin-right: auto !important;
        }

        /* CARD REDESIGN + ENTRANCE */
        .ravan-site .ab-card {
          position: relative;
          margin-top: 44px;
          padding: 34px 36px;
          border: 1px solid var(--line, rgba(140,170,220,.2));
          border-radius: 26px;
          background:
            linear-gradient(145deg, rgba(90,130,190,.10), transparent 55%),
            var(--card, #0d1824);
          box-shadow: 0 24px 70px rgba(0,0,0,.18);
          overflow: hidden;
          animation: abCardIn .65s cubic-bezier(.2,.8,.2,1) both;
          transition: transform .35s ease, border-color .35s ease, box-shadow .35s ease;
        }

        .ravan-site .ab-card:hover {
          transform: translateY(-4px);
          border-color: rgba(91,151,255,.42);
          box-shadow: 0 30px 90px rgba(0,0,0,.24);
        }

        .ravan-site .ab-card::before {
          content: "";
          position: absolute;
          width: 320px;
          height: 320px;
          right: -120px;
          top: -140px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(65,130,255,.20), transparent 65%);
          pointer-events: none;
          animation: abFloat 9s ease-in-out infinite alternate;
        }

        @keyframes abCardIn {
          from { opacity: 0; transform: translateY(22px) scale(.985); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes abFloat {
          to { transform: translate(-60px, 70px); }
        }

        /* PANEL CONTENT */
        .ravan-site .ab-card h3 {
          margin: 0 0 8px;
          font-size: 20px;
          font-weight: 800;
          letter-spacing: -0.4px;
          color: var(--text, var(--fg, #eaf2ff));
          animation: abFadeUp .5s ease both;
        }

        .ravan-site .ab-card p {
          margin: 0 0 22px;
          max-width: 640px;
          color: var(--mut, #8ca0bb);
          font-size: 14px;
          line-height: 1.75;
          animation: abFadeUp .55s ease .06s both;
        }

        /* SLIDERS */
        .ravan-site .ab-card .row {
          margin-bottom: 16px;
          animation: abFadeUp .5s ease both;
        }
        .ravan-site .ab-card .row:nth-child(1) { animation-delay: .08s; }
        .ravan-site .ab-card .row:nth-child(2) { animation-delay: .14s; }
        .ravan-site .ab-card .row:nth-child(3) { animation-delay: .20s; }
        .ravan-site .ab-card .row:nth-child(4) { animation-delay: .26s; }

        .ravan-site .ab-card label {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
          color: var(--text, var(--fg, #eaf2ff));
          font-size: 13px;
          font-weight: 700;
        }

        .ravan-site .ab-card label span {
          color: #6fb3ff;
          font-weight: 800;
          font-variant-numeric: tabular-nums;
        }

        .ravan-site .ab-card .trk {
          position: relative;
          height: 7px;
          border-radius: 10px;
          background: rgba(130,160,210,.16);
          overflow: hidden;
        }

        .ravan-site .ab-card .trk i {
          display: block;
          height: 100%;
          width: var(--v);
          border-radius: 10px;
          background: linear-gradient(90deg, #4b8dff, #53d6e5);
          transform-origin: left;
          animation: abBarGrow .9s cubic-bezier(.2,.8,.2,1) both;
          box-shadow: 0 0 16px rgba(75,141,255,.45);
        }

        @keyframes abBarGrow {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }

        /* CHIPS */
        .ravan-site .ab-card .fn {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 6px;
        }

        .ravan-site .ab-card .fn span {
          padding: 5px 12px;
          border-radius: 20px;
          border: 1px solid rgba(91,151,255,.25);
          background: rgba(65,125,255,.09);
          color: #7fb2ff;
          font-size: 12px;
          font-weight: 600;
          animation: abFadeUp .45s ease both;
        }

        .ravan-site .ab-card .fn span:nth-child(1) { animation-delay: .10s; }
        .ravan-site .ab-card .fn span:nth-child(2) { animation-delay: .16s; }
        .ravan-site .ab-card .fn span:nth-child(3) { animation-delay: .22s; }
        .ravan-site .ab-card .fn span:nth-child(4) { animation-delay: .28s; }

        @keyframes abFadeUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 800px) {
          .ravan-site .ab-section { padding: 70px 0; }
          .ravan-site .ab-card { padding: 22px 18px; border-radius: 20px; }
          .ravan-site .ab-card h3 { font-size: 18px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .ravan-site .ab-card,
          .ravan-site .ab-card::before,
          .ravan-site .ab-card h3,
          .ravan-site .ab-card p,
          .ravan-site .ab-card .row,
          .ravan-site .ab-card .trk i,
          .ravan-site .ab-card .fn span {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div className="ab-section">
        <Container>
          <div className="ab-head">
            <SectionHeading title="Control the agent down to the second." />
          </div>

          <div className="ab-card">
            <Tabs items={builderTabs} render={(tab) => <Panel tab={tab} />} />
          </div>
        </Container>
      </div>
    </section>
  );
}