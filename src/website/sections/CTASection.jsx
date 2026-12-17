import { ArrowRight, PhoneCall, Sparkles, Mic } from 'lucide-react';
import Container from '../components/layout/Container';
import Button from '../components/common/Button';
import RevealAnimation from '../components/common/RevealAnimation';
import { SIGNUP_PATH, LOGIN_PATH } from '../data/navigationData';

/* [height, duration, delay] for each waveform bar */
const BARS = [
  ['62%', '.9s', '0s'], ['84%', '1.1s', '.1s'], ['48%', '1s', '.2s'], ['92%', '1.2s', '.3s'],
  ['70%', '.95s', '.4s'], ['56%', '1.05s', '.5s'], ['88%', '1.15s', '.6s'], ['64%', '.9s', '.7s'],
  ['78%', '1s', '.8s'], ['50%', '1.1s', '.9s'], ['86%', '1.2s', '1s'], ['60%', '.95s', '1.1s'],
  ['74%', '1.05s', '.15s'], ['54%', '1.1s', '.25s'], ['90%', '1.2s', '.35s'], ['66%', '1s', '.45s'],
  ['82%', '.95s', '.55s'], ['58%', '1.15s', '.65s'], ['76%', '1s', '.75s'], ['52%', '1.05s', '.85s'],
  ['88%', '1.2s', '.95s'], ['68%', '.9s', '.05s'], ['80%', '1.1s', '.15s'], ['56%', '1s', '.25s'],
];

export default function CTASection() {
  return (
    <section className="final jeeva-cta" id="cta">
      <style>{CSS}</style>

      <Container style={{ position: 'relative' }}>
        <div className="cta-wrap">
          {/* LEFT: live voice visual */}
          <div className="cta-visual" aria-hidden="true">
            <div className="call-head">
              <div className="call-agent">
                <span className="call-avatar"><Mic size={17} /></span>
                JeevaAI Agent · Live Call
              </div>
              <span className="call-live"><i /> LIVE</span>
            </div>

            <div className="waveform">
              {BARS.map(([h, dur, del], i) => (
                <span key={i} style={{ '--h': h, '--dur': dur, '--del': del }} />
              ))}
            </div>

            <div className="call-lines">
              <div className="call-line">
                <PhoneCall size={14} />
                <span><strong>Agent:</strong> Hi! How can I help you today?</span>
              </div>
              <div className="call-line">
                <Sparkles size={14} />
                <span><strong>AI:</strong> Qualifying lead · Booking demo slot</span>
              </div>
            </div>
          </div>

          {/* RIGHT: CTA content */}
          <div className="cta-content">
            <span className="cta-tag"><Sparkles size={13} /> Voice AI Infrastructure</span>

            <RevealAnimation as="h2">
              Put a voice agent on your phones <em>this week.</em>
            </RevealAnimation>

            <p className="cta-text">
              Build, launch and review human-like voice agents for inbound and outbound calls — without heavy engineering.
            </p>

            <RevealAnimation className="cta">
              <Button to={SIGNUP_PATH} variant="primary" icon={<ArrowRight size={18} />}>Create your account</Button>
              <Button to={LOGIN_PATH}>Log in</Button>
            </RevealAnimation>

            <div className="cta-note">
              <span><i /> Free to start</span>
              <span><i /> Inbound · Outbound · Web</span>
              <span><i /> Go live in minutes</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* The site switches theme with the `dark` class on <html> (the same class the app uses).
   No class = light theme, so light is the default below and `.dark` overrides it. */
const CSS = `
/* ================= LIGHT THEME (default) ================= */
.ravan-site .jeeva-cta.final {
  --cta-bg: #f6fbff;
  --cta-bg-mid: #eaf5fd;
  --cta-bg-end: #f8fbff;
  --cta-text: #0e2a40;
  --cta-muted: #536f86;
  --cta-accent: #0a8bc4;
  --cta-border: rgba(41, 133, 184, .18);
  --cta-card: rgba(255, 255, 255, .92);
  --cta-card-line: rgba(52, 147, 198, .22);
  --cta-row: rgba(44, 143, 194, .07);
  --cta-row-text: #4d6b82;
  --cta-shadow: rgba(46, 108, 150, .16);
  --cta-hl: rgba(255, 255, 255, .9);
  --cta-stripe: rgba(41, 133, 184, .06);
  --cta-glow-1: rgba(65, 185, 235, .2);
  --cta-glow-2: rgba(105, 133, 255, .13);
  --cta-live: #11894d;
  --cta-grad: linear-gradient(95deg, #0b8fc8 0%, #1a73c4 55%, #5468dc 100%);

  position: relative;
  padding: clamp(64px, 8vw, 104px) 0;
  overflow: hidden;
  text-align: left;
  color: var(--cta-text);
  background:
    radial-gradient(ellipse 55% 65% at 12% 50%, var(--cta-glow-1), transparent 68%),
    radial-gradient(ellipse 45% 60% at 90% 35%, var(--cta-glow-2), transparent 70%),
    linear-gradient(180deg, var(--cta-bg) 0%, var(--cta-bg-mid) 50%, var(--cta-bg-end) 100%);
  border-top: 1px solid var(--cta-border);
  border-bottom: 1px solid var(--cta-border);
  transition: background .35s ease, color .35s ease, border-color .35s ease;
}

/* ================= DARK THEME ================= */
.dark .ravan-site .jeeva-cta.final {
  --cta-bg: #030d17;
  --cta-bg-mid: #071a2a;
  --cta-bg-end: #020810;
  --cta-text: #f4fbff;
  --cta-muted: #91a9bd;
  --cta-accent: #43c8f5;
  --cta-border: rgba(105, 202, 255, .16);
  --cta-card: rgba(8, 36, 58, .88);
  --cta-card-line: rgba(105, 202, 255, .2);
  --cta-row: rgba(105, 202, 255, .07);
  --cta-row-text: #a9c4d7;
  --cta-shadow: rgba(0, 10, 22, .35);
  --cta-hl: rgba(255, 255, 255, .1);
  --cta-stripe: rgba(105, 202, 255, .035);
  --cta-glow-1: rgba(24, 140, 205, .22);
  --cta-glow-2: rgba(72, 120, 255, .14);
  --cta-live: #4ade80;
  --cta-grad: linear-gradient(95deg, #5fd6ff 0%, #3ba6ee 55%, #8aa2ff 100%);
}

/* Diagonal accent. Resets the generic .final::before glow so only this stripe pattern shows. */
.ravan-site .jeeva-cta.final::before {
  content: '';
  position: absolute;
  z-index: 0;
  inset: 0;
  left: 0; top: 0;
  width: auto;
  max-width: none;
  aspect-ratio: auto;
  transform: none;
  animation: none;
  pointer-events: none;
  background: repeating-linear-gradient(115deg, transparent 0, transparent 90px, var(--cta-stripe) 90px, var(--cta-stripe) 91px);
  -webkit-mask-image: linear-gradient(90deg, #000 0%, transparent 55%, #000 100%);
  mask-image: linear-gradient(90deg, #000 0%, transparent 55%, #000 100%);
}

.ravan-site .jeeva-cta .cta-wrap {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  align-items: center;
  gap: clamp(32px, 5vw, 56px);
}

/* ================= LEFT VISUAL ================= */
.ravan-site .jeeva-cta .cta-visual {
  position: relative;
  padding: 32px;
  border-radius: 24px;
  background: linear-gradient(155deg, var(--cta-card), var(--cta-bg-mid));
  border: 1px solid var(--cta-card-line);
  box-shadow: 0 26px 60px -20px var(--cta-shadow), inset 0 1px 0 var(--cta-hl);
  overflow: hidden;
  transition: background .35s ease, border-color .35s ease, box-shadow .35s ease;
}
.ravan-site .jeeva-cta .cta-visual::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 30% 20%, rgba(65, 200, 250, .16), transparent 55%);
  pointer-events: none;
}
.ravan-site .jeeva-cta .call-head {
  position: relative; z-index: 1;
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  margin-bottom: 26px;
}
.ravan-site .jeeva-cta .call-agent {
  display: inline-flex; align-items: center; gap: 11px;
  color: var(--cta-text); font-size: 14px; font-weight: 600;
}
.ravan-site .jeeva-cta .call-avatar {
  width: 38px; height: 38px; border-radius: 50%;
  display: grid; place-items: center; flex-shrink: 0;
  background: linear-gradient(135deg, #2db9ec, #3568f0);
  box-shadow: 0 0 18px rgba(56, 180, 245, .4);
  color: #fff;
}
.ravan-site .jeeva-cta .call-live {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 5px 12px; border-radius: 999px;
  background: rgba(34, 197, 94, .1);
  border: 1px solid rgba(34, 197, 94, .32);
  color: var(--cta-live);
  font-size: 11px; font-weight: 700; letter-spacing: .5px;
}
.ravan-site .jeeva-cta .call-live i {
  width: 7px; height: 7px; border-radius: 50%;
  background: #22c55e; box-shadow: 0 0 10px #4ade80;
  animation: livePulse 1.4s ease-in-out infinite;
}
@keyframes livePulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: .35; transform: scale(.75); }
}

.ravan-site .jeeva-cta .waveform {
  position: relative; z-index: 1;
  display: flex; align-items: center; justify-content: center;
  gap: 5px; height: 92px; padding: 0 6px; margin-bottom: 26px;
}
.ravan-site .jeeva-cta .waveform span {
  width: 4px; border-radius: 4px;
  background: linear-gradient(180deg, #5fd8f4 0%, #2da9e6 55%, #3568f0 100%);
  box-shadow: 0 0 8px rgba(80, 200, 255, .3);
  animation: waveBar var(--dur, 1.2s) ease-in-out infinite alternate;
  animation-delay: var(--del, 0s);
}
@keyframes waveBar {
  0% { height: 12%; opacity: .55; }
  100% { height: var(--h, 80%); opacity: 1; }
}

.ravan-site .jeeva-cta .call-lines {
  position: relative; z-index: 1;
  display: flex; flex-direction: column; gap: 12px;
}
.ravan-site .jeeva-cta .call-line {
  display: flex; align-items: center; gap: 10px;
  padding: 11px 14px; border-radius: 12px;
  background: var(--cta-row);
  border: 1px solid var(--cta-card-line);
  color: var(--cta-row-text);
  font-size: 13px;
  transition: background .35s ease;
}
.ravan-site .jeeva-cta .call-line strong { color: var(--cta-text); font-weight: 600; }
.ravan-site .jeeva-cta .call-line svg { color: var(--cta-accent); flex-shrink: 0; }

/* ================= RIGHT CONTENT ================= */
.ravan-site .jeeva-cta .cta-content {
  display: flex; flex-direction: column; align-items: flex-start; text-align: left;
}
.ravan-site .jeeva-cta .cta-tag {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 6px 14px; margin-bottom: 20px; border-radius: 999px;
  background: rgba(45, 180, 235, .1);
  border: 1px solid var(--cta-border);
  color: var(--cta-accent);
  font-size: 12px; font-weight: 600;
}
.ravan-site .jeeva-cta.final h2 {
  margin: 0;
  max-width: 14em;
  font-size: clamp(30px, 4vw, 48px);
  line-height: 1.1;
  font-weight: 600;
  letter-spacing: -.04em;
  color: var(--cta-text);
}
.ravan-site .jeeva-cta h2 em {
  font-style: normal;
  background: var(--cta-grad);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.ravan-site .jeeva-cta .cta-text {
  margin-top: 18px; max-width: 440px;
  color: var(--cta-muted);
  font-size: 15.5px; line-height: 1.75;
}
.ravan-site .jeeva-cta.final .cta {
  display: flex; flex-wrap: wrap; justify-content: flex-start;
  gap: 12px; margin-top: 32px;
}
/* secondary button stays readable on both themes */
.ravan-site .jeeva-cta .cta .btn:not(.p) {
  color: var(--cta-text);
  border-color: var(--cta-card-line);
  background: var(--cta-row);
}
.ravan-site .jeeva-cta .cta .btn:not(.p):hover {
  border-color: var(--cta-accent);
  background: var(--cta-card);
}
.ravan-site .jeeva-cta .cta-note {
  margin-top: 22px; display: flex; flex-wrap: wrap; gap: 8px 18px;
  color: var(--cta-muted); font-size: 12.5px;
}
.ravan-site .jeeva-cta .cta-note span { display: inline-flex; align-items: center; gap: 7px; }
.ravan-site .jeeva-cta .cta-note i {
  width: 5px; height: 5px; border-radius: 50%;
  background: var(--cta-accent); box-shadow: 0 0 8px rgba(79, 208, 255, .6);
}

/* ================= RESPONSIVE ================= */
@media (max-width: 900px) {
  .ravan-site .jeeva-cta .cta-wrap { grid-template-columns: 1fr; gap: 40px; }
  .ravan-site .jeeva-cta .cta-visual { order: 2; }
  .ravan-site .jeeva-cta .cta-content { order: 1; }
}
@media (max-width: 640px) {
  .ravan-site .jeeva-cta .cta-visual { padding: 24px 18px; border-radius: 18px; }
  .ravan-site .jeeva-cta .waveform { gap: 4px; height: 74px; }
  .ravan-site .jeeva-cta.final .cta { flex-direction: column; align-items: stretch; width: 100%; }
  .ravan-site .jeeva-cta .cta > * { width: 100%; justify-content: center; }
}
@media (prefers-reduced-motion: reduce) {
  .ravan-site .jeeva-cta .waveform span,
  .ravan-site .jeeva-cta .call-live i { animation: none !important; }
}
`;