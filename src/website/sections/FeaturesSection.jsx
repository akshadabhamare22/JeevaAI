// import Container from '../components/layout/Container';
// import SectionHeading from '../components/common/SectionHeading';
// import Card from '../components/ui/Card';
// import Badge from '../components/ui/Badge';
// import { WaveBars } from '../components/common/Waveform';
// import { features } from '../data/featuresData';

// export default function FeaturesSection() {
//   return (
//     <section id="features">
//       <Container>
//         <SectionHeading title="Everything between the ring and the result."
//           lead="One workspace to create agents, feed them knowledge, route calls in, launch campaigns out and review every conversation." />
//         <div className="bento">
//           {features.map(({ icon: Icon, title, text, span, bars, tags }) => (
//             <Card key={title} reveal className={span}>
//               <div className="ic"><Icon size={22} /></div>
//               <h3>{title}</h3><p>{text}</p>
//               {bars && <WaveBars />}
//               {tags && <div className="flex gap-2">{tags.map((t) => <Badge key={t}>{t}</Badge>)}</div>}
//             </Card>
//           ))}
//         </div>
//       </Container>
//     </section>
//   );
// }


import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { Globe, FileText, Type, Phone } from 'lucide-react';
import Container from '../components/layout/Container';
import SectionHeading from '../components/common/SectionHeading';
import { features, demoLines } from '../data/featuresData';

const CSS = `
.ravan-site .fx-wrap { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 48px; margin-top: 56px; align-items: start; }
.ravan-site .fx-rail { list-style: none; margin: 0; padding: 0 0 0 26px; position: relative; display: grid; gap: 6px; }
.ravan-site .fx-rail::before { content: ""; position: absolute; left: 7px; top: 14px; bottom: 14px; width: 2px; background: var(--line); border-radius: 2px; }
.ravan-site .fx-rail li { position: relative; border-radius: 14px; transition: background .3s; }
.ravan-site .fx-rail li::before { content: ""; position: absolute; left: -26px; top: 22px; width: 16px; height: 16px; border-radius: 50%; background: var(--bg); border: 2px solid var(--line); transition: .35s; }
.ravan-site .fx-rail li.is-on { background: var(--card); box-shadow: 0 10px 30px -12px rgba(8, 145, 178, .35); }
.ravan-site .fx-rail li.is-on::before { border-color: var(--c); background: var(--c); box-shadow: 0 0 0 6px var(--glow); }
.ravan-site .fx-rail button { all: unset; box-sizing: border-box; width: 100%; display: flex; align-items: center; gap: 14px; padding: 12px 16px; cursor: pointer; border-radius: 18px; }
.ravan-site .fx-rail button:focus-visible { outline: 2px solid var(--c); }
.ravan-site .fx-ic { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 11px; background: var(--glow); color: var(--c); flex: none; }
.ravan-site .fx-t { font: 500 17px var(--h); flex: 1; }
.ravan-site .fx-no { font: 500 12px var(--b); color: var(--mut); }
.ravan-site .fx-more { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .4s ease; }
.ravan-site .is-on .fx-more { grid-template-rows: 1fr; }
.ravan-site .fx-more > div { overflow: hidden; padding: 0 16px 0 66px; }
.ravan-site .fx-more p { margin: 0 0 12px; color: var(--mut); line-height: 1.55; font-size: 14px; }
.ravan-site .is-on .fx-more > div { padding-bottom: 15px; }
.ravan-site .fx-chips { display: flex; gap: 8px; }
.ravan-site .fx-chips span { padding: 4px 11px; border-radius: 20px; background: var(--glow); color: var(--c); font-size: 12px; font-weight: 600; }
.ravan-site .fx-prog { position: absolute; left: 18px; right: 18px; bottom: 0; height: 3px; border-radius: 3px; background: var(--c); transform-origin: left; animation: fx-fill 6s linear forwards; }
@keyframes fx-fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }

/* CENTERED SECTION HEADING */
.ravan-site .fx-section-head { text-align: center; max-width: 800px; margin: 0 auto 5px; }
.ravan-site .fx-section-head * { text-align: center !important; }
.ravan-site .fx-section-head h3,
.ravan-site .fx-section-head h3 { margin-left: auto !important; margin-right: auto !important; }
.ravan-site .fx-section-head p { margin-left: auto !important; margin-right: auto !important; }

/* REDUCED STAGE CARD HEIGHT */
.ravan-site .fx-stage { position: sticky; top: 110px; border-radius: 24px; padding: 20px; min-height: 320px; overflow: hidden; background: linear-gradient(160deg, #06303a, #08161d); color: #e6fbff; box-shadow: 0 30px 60px -24px rgba(8, 145, 178, .5); }
.ravan-site .fx-glow { position: absolute; width: 320px; height: 320px; right: -110px; top: -110px; border-radius: 50%; background: radial-gradient(circle, rgba(34, 211, 238, .45), transparent 65%); animation: fx-drift 9s ease-in-out infinite alternate; pointer-events: none; }
@keyframes fx-drift { to { transform: translate(-80px, 90px); } }
.ravan-site .fx-head { display: flex; align-items: center; gap: 10px; font: 600 14px var(--b); color: #7fe3f2; letter-spacing: .04em; text-transform: uppercase; margin-bottom: 18px; position: relative; }
.ravan-site .fx-scene { position: relative; display: grid; gap: 12px; min-height: 230px; align-content: center; }
.ravan-site .fx-scene small { color: #8fb4bd; font-size: 13px; }

/* agent builder */
.ravan-site .fx-wave { display: flex; align-items: center; gap: 4px; height: 90px; margin-bottom: 8px; }
.ravan-site .fx-wave i { flex: 1; height: var(--h); border-radius: 4px; background: linear-gradient(#22d3ee, #ff6a2b); animation: fx-eq 1.2s ease-in-out var(--d) infinite alternate; }
@keyframes fx-eq { to { transform: scaleY(.3); } }
.ravan-site .fx-slider { display: grid; grid-template-columns: 110px 1fr 40px; align-items: center; gap: 12px; font-size: 13px; }
.ravan-site .fx-slider b { height: 6px; border-radius: 6px; background: rgba(255, 255, 255, .12); position: relative; }
.ravan-site .fx-slider b::after { content: ""; position: absolute; inset: 0 auto 0 0; width: var(--w); border-radius: 6px; background: #22d3ee; transform-origin: left; animation: fx-fill 1s ease calc(var(--i) * .15s) both; }
.ravan-site .fx-slider em { font-style: normal; text-align: right; color: #7fe3f2; }

/* knowledge */
.ravan-site .fx-src { display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 12px; background: rgba(255, 255, 255, .08); width: 62%; animation: fx-in .6s ease calc(var(--i) * .15s) both; position: relative; }
.ravan-site .fx-src s { position: absolute; left: 100%; top: 50%; width: 80px; height: 2px; background: linear-gradient(90deg, #22d3ee, transparent); animation: fx-flow 1.8s linear calc(var(--i) * .4s) infinite; }
@keyframes fx-flow { from { transform: scaleX(0); transform-origin: left; opacity: 1; } to { transform: scaleX(1); opacity: 0; } }
@keyframes fx-in { from { opacity: 0; transform: translateY(18px); } }
.ravan-site .fx-core { position: absolute; right: 0; top: 50%; translate: 0 -50%; width: 120px; height: 120px; border-radius: 50%; display: grid; place-items: center; text-align: center; font: 600 12px var(--b); padding: 18px; background: radial-gradient(circle at 35% 30%, #fff3, #22d3ee55); border: 1px solid #22d3ee88; }
.ravan-site .fx-core span { position: absolute; inset: 0; border-radius: 50%; border: 2px solid #22d3ee; animation: fx-rip 3s ease-out infinite; }
.ravan-site .fx-core span + span { animation-delay: 1.5s; }
@keyframes fx-rip { from { transform: scale(1); opacity: .8; } to { transform: scale(1.7); opacity: 0; } }

/* inbound */
.ravan-site .fx-phone { position: relative; width: 70px; height: 70px; margin: 0 auto 10px; border-radius: 50%; display: grid; place-items: center; background: #0891b2; }
.ravan-site .fx-phone i { position: absolute; inset: 0; border-radius: 50%; border: 2px solid #22d3ee; animation: fx-rip 2.4s ease-out infinite; }
.ravan-site .fx-phone i:nth-child(2) { animation-delay: .8s; } .ravan-site .fx-phone i:nth-child(3) { animation-delay: 1.6s; }
.ravan-site .fx-row { display: flex; align-items: center; gap: 12px; padding: 11px 15px; border-radius: 12px; background: rgba(255, 255, 255, .08); animation: fx-in .6s ease calc(var(--i) * .18s + .2s) both; }
.ravan-site .fx-row em { margin-left: auto; font-style: normal; color: #7fe3f2; font-size: 12px; }
.ravan-site .fx-dot { width: 9px; height: 9px; border-radius: 50%; background: #4ade80; animation: fx-blink 1.6s infinite; }
@keyframes fx-blink { 50% { opacity: .3; } }

/* outbound */
.ravan-site .fx-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 10px; }
.ravan-site .fx-grid i { aspect-ratio: 1; border-radius: 50%; background: rgba(255, 255, 255, .12); animation: fx-lit 3.5s ease-in-out var(--d) infinite; }
@keyframes fx-lit { 15%, 45% { background: #22d3ee; transform: scale(1.2); box-shadow: 0 0 18px #22d3ee; } 60% { background: #ff6a2b; transform: scale(1); } }
.ravan-site .fx-bar { height: 8px; border-radius: 8px; background: rgba(255, 255, 255, .12); overflow: hidden; }
.ravan-site .fx-bar b { display: block; height: 100%; background: linear-gradient(90deg, #22d3ee, #ff6a2b); animation: fx-fill 5s ease-out infinite; transform-origin: left; }

/* call intelligence */
.ravan-site .fx-msg { margin: 0; max-width: 82%; padding: 8px 12px; border-radius: 14px; font-size: 13px; line-height: 1.4; animation: fx-in .5s ease calc(var(--i) * .5s) both; }
.ravan-site .fx-msg.a { background: rgba(255, 255, 255, .1); border-bottom-left-radius: 4px; }
.ravan-site .fx-msg.u { background: #0891b2; margin-left: auto; border-bottom-right-radius: 4px; }
.ravan-site .fx-tags { display: flex; gap: 8px; animation: fx-in .5s ease calc(var(--i) * .5s) both; }
.ravan-site .fx-tags span { padding: 4px 12px; border-radius: 20px; border: 1px solid #22d3ee88; font-size: 12px; color: #7fe3f2; }

/* numbers */
.ravan-site .fx-tile { display: flex; align-items: center; gap: 12px; padding: 16px; border-radius: 14px; background: rgba(255, 255, 255, .08); animation: fx-in .6s ease calc(var(--i) * .2s) both; }
.ravan-site .fx-tile b { width: 90px; font: 700 17px var(--h); }
.ravan-site .fx-tile i { width: 34px; height: 20px; border-radius: 6px; background: rgba(255, 255, 255, .15); animation: fx-lit 3s ease-in-out var(--d) infinite; }
.ravan-site .fx-tile em { margin-left: auto; font-style: normal; color: #7fe3f2; font-size: 12px; }

/* billing */
.ravan-site .fx-bars { display: flex; align-items: flex-end; gap: 8px; height: 160px; }
.ravan-site .fx-bars i { flex: 1; height: var(--h); border-radius: 8px 8px 2px 2px; background: linear-gradient(#22d3ee, #0891b2); transform-origin: bottom; animation: fx-grow .8s cubic-bezier(.2, .8, .2, 1) calc(var(--i) * .06s) both; }
@keyframes fx-grow { from { transform: scaleY(0); } }

@media (max-width: 900px) {
  .ravan-site .fx-wrap { grid-template-columns: 1fr; gap: 28px; }
  .ravan-site .fx-stage { position: relative; top: 0; order: -1; min-height: 300px; }
  .ravan-site .fx-core { display: none; }
  .ravan-site .fx-src { width: 100%; }
}
@media (prefers-reduced-motion: reduce) { .ravan-site .fx *, .ravan-site .fx-glow { animation: none !important; } }
`;

const n = (c, f) => Array.from({ length: c }, f);

const scenes = [
  () => (
    <div className="fx-scene">
      <div className="fx-wave">{n(30, (_, i) => <i key={i} style={{ '--d': `${-i * 0.09}s`, '--h': `${25 + ((i * 37) % 70)}%` }} />)}</div>
      {[['Speech speed', '1.1×', 55], ['Interruption', '0.7', 70], ['Background', 'Café', 40]].map(([l, v, w], i) => (
        <div className="fx-slider" key={l}><span>{l}</span><b style={{ '--w': `${w}%`, '--i': i }} /><em>{v}</em></div>
      ))}
    </div>
  ),
  () => (
    <div className="fx-scene fx-kb">
      {[[Globe, 'Website'], [Type, 'Text'], [FileText, 'Document']].map(([I, l], i) => (
        <div className="fx-src" key={l} style={{ '--i': i }}><I size={18} />{l}<s /></div>
      ))}
      <div className="fx-core"><span /><span />Answer from your facts</div>
    </div>
  ),
  () => (
    <div className="fx-scene fx-in">
      <div className="fx-phone"><i /><i /><i /><Phone size={26} /></div>
      {['agent', 'Support agent', 'Sales agent'].map((r, i) => (
        <div className="fx-row" key={r} style={{ '--i': i }}><span className="fx-dot" />{r}<em>Active</em></div>
      ))}
    </div>
  ),
  () => (
    <div className="fx-scene fx-out">
      <div className="fx-grid">{n(35, (_, i) => <i key={i} style={{ '--d': `${(i % 7) * 0.12 + Math.floor(i / 7) * 0.35}s` }} />)}</div>
      <div className="fx-bar"><b /></div><small>Campaign running · results tracked live</small>
    </div>
  ),
  () => (
    <div className="fx-scene fx-ci">
      {demoLines.slice(0, 4).map((l, i) => <p key={i} className={`fx-msg ${l.who}`} style={{ '--i': i }}>{l.text}</p>)}
      <div className="fx-tags" style={{ '--i': 4 }}><span>Positive</span><span>1m 42s</span><span>Recording</span></div>
    </div>
  ),
  () => (
    <div className="fx-scene fx-num">
      {['Twilio', 'Telnyx'].map((p, i) => <div className="fx-tile" key={p} style={{ '--i': i }}><b>{p}</b>{n(3, (_, k) => <i key={k} style={{ '--d': `${k * 0.3 + i * 0.15}s` }} />)}<em>Provisioned</em></div>)}
    </div>
  ),
  () => (
    <div className="fx-scene fx-bill">
      <div className="fx-bars">{n(12, (_, i) => <i key={i} style={{ '--h': `${18 + ((i * 53) % 70)}%`, '--i': i }} />)}</div>
      <small>Usage over time · credit balance · every transaction</small>
    </div>
  ),
];

export default function FeaturesSection() {
  const [on, setOn] = useState(0);
  const [hold, setHold] = useState(false);
  const wrap = useRef(null);
  const seen = useInView(wrap, { margin: '-25% 0px' });
  const still = useReducedMotion();
  const auto = seen && !hold && !still;
  const Scene = scenes[on];
  const F = features[on];

  return (
    <section id="features" className="fx">
      <style>{CSS}</style>
      <Container>
        <div className="fx-section-head">
          <SectionHeading
            title="Everything between the ring and the result."
            lead="One workspace to create agents, feed them knowledge, route calls in, launch campaigns out and review every conversation."
          />
        </div>
        <div className="fx-wrap" ref={wrap} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
          <ol className="fx-rail">
            {features.map(({ icon: Icon, title, text, tags }, i) => (
              <motion.li key={title} initial={still ? false : { opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }} transition={{ delay: i * 0.06, duration: 0.5 }} className={i === on ? 'is-on' : ''}>
                <button onClick={() => setOn(i)} aria-expanded={i === on}>
                  <span className="fx-ic"><Icon size={18} /></span>
                  <span className="fx-t">{title}</span><span className="fx-no">0{i + 1}</span>
                </button>
                <div className="fx-more"><div>
                  <p>{text}</p>
                  {tags && <div className="fx-chips">{tags.map((t) => <span key={t}>{t}</span>)}</div>}
                </div></div>
                {i === on && auto && <i className="fx-prog" onAnimationEnd={() => setOn((on + 1) % features.length)} />}
              </motion.li>
            ))}
          </ol>
          <div className="fx-stage" aria-live="polite">
            <div className="fx-glow" />
            <AnimatePresence mode="wait">
              <motion.div key={on} initial={{ opacity: 0, y: 24, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: .98 }} transition={{ duration: .35 }}>
                <div className="fx-head"><F.icon size={18} />{F.title}</div>
                <Scene />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}