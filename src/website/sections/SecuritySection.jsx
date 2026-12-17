import { motion } from 'framer-motion';
import { ArrowUpRight, ShieldCheck, LockKeyhole } from 'lucide-react';

import Container from '../components/layout/Container';
import { securityItems } from '../data/featuresData';

export default function SecuritySection() {
  return (
    <section id="security" className="security-showcase ravan-site">

      <style>{`
        /* ==================================
           JEEVAAI SECURITY SECTION — MINIMAL + LIGHT/DARK FIX
        ================================== */

        .ravan-site .security-showcase {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: 110px 0 115px;
          background:
            radial-gradient(ellipse at 50% 0%, rgba(60, 90, 200, .07), transparent 45%);
        }

        .ravan-site .security-showcase::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          opacity: .16;
          background-image:
            linear-gradient(rgba(120, 150, 220, .06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(120, 150, 220, .06) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: linear-gradient(to bottom, transparent, black 25%, black 75%, transparent);
        }

        /* ============ HEADER — CENTERED ============ */

        .ravan-site .security-header {
          max-width: 820px;
          margin: 0 auto 52px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .ravan-site .security-eyebrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 7px 14px;
          margin-bottom: 20px;
          border: 1px solid rgba(70, 130, 255, .25);
          border-radius: 30px;
          background: rgba(70, 120, 255, .08);
          color: #2563eb;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.3px;
          text-transform: uppercase;
        }

        .ravan-site .security-eyebrow svg {
          width: 14px;
          height: 14px;
        }

        .ravan-site .security-heading {
          font-size: clamp(36px, 4.6vw, 58px);
          line-height: 1.12;
          letter-spacing: -2px;
          font-weight: 800;
          margin: 0 auto;
          max-width: 780px;
          text-align: center;
          color: var(--text, var(--fg, #0f172a));
        }

        .ravan-site .security-heading span {
          display: block;
          background: linear-gradient(100deg, #0891b2, #4f46e5 55%, #7c3aed);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          background-size: 200% auto;
          animation: securityText 8s linear infinite;
        }

        .ravan-site .security-subtitle {
          color: var(--mut, #475569);
          font-size: 15px;
          line-height: 1.8;
          max-width: 600px;
          margin: 18px auto 0;
          text-align: center;
        }

        /* ============ BENTO GRID — MINIMAL CARDS ============ */

        .ravan-site .security-bento {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
          align-items: stretch;
        }

        .ravan-site .security-card {
          position: relative;
          min-height: 210px;
          padding: 26px;
          overflow: hidden;
          border: 1px solid var(--line, rgba(120, 145, 190, .22));
          border-radius: 18px;
          background: var(--card, rgba(255, 255, 255, .75));
          box-shadow: 0 4px 20px rgba(0, 0, 0, .04);
          transition:
            transform .35s ease,
            border-color .35s ease,
            background .35s ease,
            box-shadow .35s ease;
        }

        .ravan-site .security-card:hover {
          transform: translateY(-4px);
          border-color: rgba(59, 130, 246, .45);
          background: var(--card, rgba(255, 255, 255, .95));
          box-shadow: 0 12px 30px rgba(0, 0, 0, .08);
        }

        /* Card icon */
        .ravan-site .security-icon {
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          border: 1px solid rgba(59, 130, 246, .22);
          background: rgba(59, 130, 246, .10);
          color: #2563eb;
          margin-bottom: 24px;
          transition: transform .35s ease, background .35s ease;
        }

        .ravan-site .security-icon svg {
          width: 20px;
          height: 20px;
          stroke-width: 1.8;
        }

        .ravan-site .security-card:hover .security-icon {
          transform: translateY(-2px);
          background: rgba(59, 130, 246, .16);
        }

        /* Card content — explicit strong colors for light & dark */
        .ravan-site .security-card h3 {
          font-size: 17px;
          line-height: 1.35;
          font-weight: 700;
          margin: 0 0 10px;
          color: var(--text, var(--fg, #0f172a));
        }

        .ravan-site .security-card p {
          color: var(--mut, #475569);
          font-size: 13.5px;
          line-height: 1.75;
          margin: 0;
          max-width: 360px;
        }

        .ravan-site .security-number {
          position: absolute;
          top: 22px;
          right: 22px;
          color: rgba(100, 116, 139, .55);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .ravan-site .security-arrow {
          position: absolute;
          right: 22px;
          bottom: 22px;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(100, 116, 139, .25);
          border-radius: 50%;
          color: #2563eb;
          opacity: .6;
          transition: .35s ease;
        }

        .ravan-site .security-arrow svg {
          width: 14px;
          height: 14px;
        }

        .ravan-site .security-card:hover .security-arrow {
          opacity: 1;
          transform: rotate(45deg);
          background: rgba(59, 130, 246, .12);
          border-color: rgba(59, 130, 246, .45);
        }

        /* ============ BOTTOM STRIP — MINIMAL ============ */

        .ravan-site .security-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-top: 22px;
          padding: 20px 24px;
          border: 1px solid var(--line, rgba(120, 145, 190, .22));
          border-radius: 16px;
          background: var(--card, rgba(255, 255, 255, .75));
          box-shadow: 0 4px 20px rgba(0, 0, 0, .04);
        }

        .ravan-site .security-footer-left {
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .ravan-site .security-footer-icon {
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 11px;
          color: #2563eb;
          background: rgba(59, 130, 246, .10);
        }

        .ravan-site .security-footer-icon svg {
          width: 18px;
          height: 18px;
        }

        .ravan-site .security-footer strong {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: var(--text, var(--fg, #0f172a));
        }

        .ravan-site .security-footer small {
          display: block;
          margin-top: 3px;
          color: var(--mut, #475569);
          font-size: 11px;
        }

        .ravan-site .security-footer-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #059669;
          font-size: 12px;
          font-weight: 600;
        }

        .ravan-site .security-footer-tag span {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #10b981;
          box-shadow: 0 0 10px #10b981;
        }

        /* ============ ANIMATION ============ */

        @keyframes securityText {
          from { background-position: 0% center; }
          to { background-position: 200% center; }
        }

        /* ============ RESPONSIVE ============ */

        @media (max-width: 950px) {
          .ravan-site .security-bento {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .ravan-site .security-header {
            margin-bottom: 38px;
          }
        }

        @media (max-width: 600px) {
          .ravan-site .security-showcase {
            padding: 75px 0;
          }

          .ravan-site .security-heading {
            font-size: 34px;
            letter-spacing: -1.4px;
          }

          .ravan-site .security-subtitle {
            font-size: 14px;
          }

          .ravan-site .security-bento {
            grid-template-columns: 1fr;
            gap: 13px;
          }

          .ravan-site .security-card {
            min-height: 190px;
            padding: 22px;
          }

          .ravan-site .security-icon {
            margin-bottom: 20px;
          }

          .ravan-site .security-footer {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ravan-site .security-showcase * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <Container>
        {/* SECTION HEADER — CENTERED */}
        <motion.div
          className="security-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="security-eyebrow">
            <ShieldCheck />
            Enterprise-ready security
          </div>

          <h2 className="security-heading">
            Built for teams,
            <span>with the controls IT asks for.</span>
          </h2>

          <p className="security-subtitle">
            Powerful voice AI needs the right controls.
            Give your team the visibility, security and
            management capabilities it needs to operate confidently.
          </p>
        </motion.div>

        {/* SECURITY BENTO GRID */}
        <div className="security-bento">
          {securityItems.map(({ icon: Icon, title, text }, index) => (
            <motion.article
              key={title}
              className="security-card"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.5,
                delay: (index % 3) * 0.08,
              }}
            >
              <span className="security-number">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div className="security-icon">
                <Icon size={20} />
              </div>

              <h3>{title}</h3>
              <p>{text}</p>

              <div className="security-arrow">
                <ArrowUpRight />
              </div>
            </motion.article>
          ))}
        </div>

        {/* BOTTOM STRIP */}
        <motion.div
          className="security-footer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="security-footer-left">
            <div className="security-footer-icon">
              <LockKeyhole />
            </div>

            <div>
              <strong>Control your voice AI operations</strong>
              <small>Designed for teams and enterprise workflows.</small>
            </div>
          </div>

          <div className="security-footer-tag">
            <span />
            Built for business teams
          </div>
        </motion.div>
      </Container>
    </section>
  );
}