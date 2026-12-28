// import { useEffect, useRef, useState } from 'react';
// import Container from '../components/layout/Container';
// import SectionHeading from '../components/common/SectionHeading';
// import RevealAnimation from '../components/common/RevealAnimation';
// import Card from '../components/ui/Card';
// import { demoLines, extractedFields } from '../data/featuresData';
// import { prefersReducedMotion } from '../hooks/useReducedMotion';

// export default function LiveCallDemoSection() {
//   const ref = useRef(null);
//   const [started, setStarted] = useState(false);
//   const [shown, setShown] = useState(0);
//   const [rows, setRows] = useState(0);

//   useEffect(() => {
//     const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); io.disconnect(); } }, { threshold: 0.3 });
//     io.observe(ref.current);
//     return () => io.disconnect();
//   }, []);

//   useEffect(() => {
//     if (!started) return;
//     const fast = prefersReducedMotion(), timers = [];
//     const later = (fn, ms) => timers.push(setTimeout(fn, ms));
//     const run = () => {
//       setShown(0); setRows(0);
//       let i = 0;
//       const step = () => {
//         if (i >= demoLines.length) {
//           extractedFields.forEach((_, k) => later(() => setRows(k + 1), k * 350));
//           later(run, 9000 + extractedFields.length * 350);
//           return;
//         }
//         i += 1; setShown(i); later(step, fast ? 100 : 1900);
//       };
//       later(step, 300);
//     };
//     run();
//     return () => timers.forEach(clearTimeout);
//   }, [started]);

//   return (
//     <section id="demo" ref={ref}>
//       <Container>
//         <SectionHeading title="Listen to a call, then read what it produced."
//           lead="An agent greets the caller, answers from your knowledge base, books the slot and hands your team structured data when the call ends. This is an illustrative example." />
//         <RevealAnimation className="demo">
//           <Card variant="pane">
//             <div className="top"><span className="dot" />Live call · inbound · Hinglish</div>
//             <div id="chat">
//               {demoLines.slice(0, shown).map((m, i) => (
//                 <div key={i} className={`m ${m.who}`}><em>{m.who === 'a' ? 'Agent' : 'Caller'}</em>{m.text}</div>
//               ))}
//             </div>
//           </Card>
//           <Card variant="pane">
//             <div className="top">Post-call extraction</div>
//             <div id="ex">
//               {extractedFields.map(([k, v], i) => (
//                 <div key={k} className={i < rows ? 'on' : ''}><span>{k}</span><b>{v}</b></div>
//               ))}
//             </div>
//           </Card>
//         </RevealAnimation>
//       </Container>
//     </section>
//   );
// }


// import { useEffect, useRef, useState } from 'react';
// import {
//   Activity,
//   AudioLines,
//   Check,
//   Clock3,
//   Headphones,
//   PhoneCall,
//   Sparkles,
//   UserRound,
//   Bot,
// } from 'lucide-react';

// import Container from '../components/layout/Container';
// import { demoLines, extractedFields } from '../data/featuresData';
// import { prefersReducedMotion } from '../hooks/useReducedMotion';

// export default function LiveCallDemoSection() {
//   const ref = useRef(null);
//   const [started, setStarted] = useState(false);
//   const [shown, setShown] = useState(0);
//   const [rows, setRows] = useState(0);

//   useEffect(() => {
//     const element = ref.current;
//     if (!element) return;

//     const io = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setStarted(true);
//           io.disconnect();
//         }
//       },
//       { threshold: 0.3 }
//     );

//     io.observe(element);
//     return () => io.disconnect();
//   }, []);

//   useEffect(() => {
//     if (!started) return;

//     const fast = prefersReducedMotion();
//     const timers = [];
//     const later = (fn, ms) => timers.push(setTimeout(fn, ms));

//     const run = () => {
//       setShown(0);
//       setRows(0);

//       let i = 0;

//       const step = () => {
//         if (i >= demoLines.length) {
//           extractedFields.forEach((_, k) => {
//             later(() => setRows(k + 1), k * 350);
//           });

//           later(
//             run,
//             9000 + extractedFields.length * 350
//           );
//           return;
//         }

//         i += 1;
//         setShown(i);
//         later(step, fast ? 100 : 1900);
//       };

//       later(step, 300);
//     };

//     run();

//     return () => timers.forEach(clearTimeout);
//   }, [started]);

//   return (
//     <section id="demo" ref={ref} className="ravan-site">
//       <style>{`
//         .ravan-site .live-demo-section {
//           position: relative;
//           isolation: isolate;
//           overflow: hidden;
//           padding: 90px 0 95px;
//           background:
//             radial-gradient(ellipse at 50% 0%, rgba(42, 130, 255, .13), transparent 48%),
//             radial-gradient(ellipse at 90% 65%, rgba(91, 70, 255, .09), transparent 38%);
//         }

//         .ravan-site .live-demo-section::before {
//           content: "";
//           position: absolute;
//           inset: 0;
//           z-index: -1;
//           pointer-events: none;
//           opacity: .24;
//           background-image:
//             linear-gradient(rgba(130,160,210,.08) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(130,160,210,.08) 1px, transparent 1px);
//           background-size: 55px 55px;
//           mask-image: linear-gradient(to bottom, black, transparent 90%);
//         }

//         .ravan-site .demo-heading {
//           max-width: 1100px;
//           width: 100%;
//           margin: 0 auto 38px;
//           text-align: center;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           justify-content: center;
//         }

//         .ravan-site .demo-eyebrow {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           gap: 8px;
//           padding: 7px 13px;
//           margin-bottom: 16px;
//           border: 1px solid rgba(90,150,255,.25);
//           border-radius: 100px;
//           background: rgba(55,120,255,.09);
//           color: var(--c);
//           font-size: 11px;
//           font-weight: 800;
//           letter-spacing: 1.8px;
//           text-transform: uppercase;
//         }

//         .ravan-site .demo-heading h2 {
//           width: 100%;
//           margin: 0 auto;
//           font-size: clamp(26px, 3vw, 40px);
//           line-height: 1.14;
//           letter-spacing: -1.6px;
//           font-weight: 800;
//           white-space: nowrap;
//           color: var(--text, var(--fg));
//           text-align: center;
//         }

//         .ravan-site .demo-heading h2 span {
//           background: linear-gradient(100deg, #64a5ff 0%, #a28aff 48%, #56d9e8 100%);
//           -webkit-background-clip: text;
//           background-clip: text;
//           color: transparent;
//         }

//         .ravan-site .demo-heading p {
//           max-width: 680px;
//           margin: 14px auto 0;
//           color: var(--mut);
//           font-size: 14px;
//           line-height: 1.7;
//           text-align: center;
//         }

//         .ravan-site .demo-panels {
//           display: grid;
//           grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr);
//           gap: 18px;
//           align-items: stretch;
//         }

//         .ravan-site .demo-panel {
//           position: relative;
//           min-width: 0;
//           overflow: hidden;
//           padding: 18px;
//           border: 1px solid var(--line);
//           border-radius: 20px;
//           background:
//             linear-gradient(145deg, rgba(90,130,190,.09), transparent 55%),
//             var(--card);
//           box-shadow: 0 16px 55px rgba(0,0,0,.12);
//           transition: transform .35s ease, border-color .35s ease;
//         }

//         .ravan-site .demo-panel:hover {
//           transform: translateY(-4px);
//           border-color: rgba(91,151,255,.4);
//         }

//         .ravan-site .demo-panel-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           gap: 10px;
//           padding-bottom: 14px;
//           border-bottom: 1px solid var(--line);
//         }

//         .ravan-site .demo-panel-title {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           min-width: 0;
//         }

//         .ravan-site .demo-icon {
//           display: grid;
//           width: 36px;
//           height: 36px;
//           flex: 0 0 36px;
//           place-items: center;
//           border: 1px solid rgba(91,151,255,.24);
//           border-radius: 11px;
//           background: rgba(65,125,255,.12);
//           color: #79aaff;
//         }

//         .ravan-site .demo-panel-title h3 {
//           margin: 0;
//           color: var(--text, var(--fg));
//           font-size: 14px;
//           font-weight: 800;
//         }

//         .ravan-site .demo-panel-title p {
//           margin: 3px 0 0;
//           color: var(--mut);
//           font-size: 10px;
//         }

//         .ravan-site .demo-live {
//           display: inline-flex;
//           align-items: center;
//           gap: 6px;
//           padding: 6px 9px;
//           border: 1px solid rgba(35,205,135,.2);
//           border-radius: 30px;
//           background: rgba(35,205,135,.08);
//           color: #35c98c;
//           font-size: 9px;
//           font-weight: 800;
//           letter-spacing: .8px;
//           white-space: nowrap;
//         }

//         .ravan-site .demo-live i {
//           width: 6px;
//           height: 6px;
//           border-radius: 50%;
//           background: #35c98c;
//           box-shadow: 0 0 10px #35c98c;
//           animation: demoPulse 1.5s infinite;
//         }

//         .ravan-site .demo-chat {
//           display: flex;
//           flex-direction: column;
//           gap: 12px;
//           min-height: 230px;
//           padding: 16px 0 4px;
//         }

//         .ravan-site .demo-message {
//           display: flex;
//           gap: 8px;
//           align-items: flex-start;
//           animation: demoMessageIn .45s ease both;
//         }

//         .ravan-site .demo-message.caller {
//           flex-direction: row-reverse;
//         }

//         .ravan-site .demo-avatar {
//           display: grid;
//           width: 27px;
//           height: 27px;
//           flex: 0 0 27px;
//           place-items: center;
//           border: 1px solid var(--line);
//           border-radius: 8px;
//           background: rgba(100,140,200,.1);
//           color: var(--mut);
//         }

//         .ravan-site .demo-message.agent .demo-avatar {
//           background: rgba(75,130,255,.14);
//           color: #78a8ff;
//         }

//         .ravan-site .demo-bubble {
//           max-width: 82%;
//           padding: 9px 12px;
//           border: 1px solid var(--line);
//           border-radius: 4px 13px 13px 13px;
//           background: rgba(120,150,190,.07);
//         }

//         .ravan-site .demo-message.caller .demo-bubble {
//           border-radius: 13px 4px 13px 13px;
//           background: rgba(75,130,255,.1);
//           border-color: rgba(75,130,255,.2);
//         }

//         .ravan-site .demo-bubble em {
//           display: block;
//           margin-bottom: 4px;
//           color: var(--c);
//           font-size: 9px;
//           font-style: normal;
//           font-weight: 800;
//           letter-spacing: .5px;
//           text-transform: uppercase;
//         }

//         .ravan-site .demo-bubble p {
//           margin: 0;
//           color: var(--text, var(--fg));
//           font-size: 12px;
//           line-height: 1.55;
//         }

//         .ravan-site .demo-audio-footer {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 10px;
//           padding-top: 12px;
//           border-top: 1px solid var(--line);
//           color: var(--mut);
//           font-size: 10px;
//         }

//         .ravan-site .demo-audio {
//           display: flex;
//           align-items: center;
//           gap: 3px;
//           height: 20px;
//         }

//         .ravan-site .demo-audio span {
//           display: block;
//           width: 3px;
//           height: var(--h);
//           border-radius: 10px;
//           background: linear-gradient(to top, #5a8cff, #53d6e5);
//           animation: demoWave .8s ease-in-out infinite alternate;
//           animation-delay: var(--d);
//         }

//         .ravan-site .demo-extraction {
//           display: flex;
//           flex-direction: column;
//           gap: 7px;
//           padding-top: 14px;
//         }

//         .ravan-site .demo-field {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 10px;
//           padding: 10px 11px;
//           border: 1px solid var(--line);
//           border-radius: 10px;
//           background: rgba(120,150,190,.045);
//           opacity: .35;
//           transform: translateY(6px);
//           transition: opacity .45s ease, transform .45s ease, border-color .3s ease, background .3s ease;
//         }

//         .ravan-site .demo-field.on {
//           opacity: 1;
//           transform: translateY(0);
//           border-color: rgba(50,195,140,.24);
//           background: rgba(35,190,130,.055);
//         }

//         .ravan-site .demo-field span {
//           color: var(--mut);
//           font-size: 11px;
//         }

//         .ravan-site .demo-field b {
//           color: var(--text, var(--fg));
//           font-size: 11px;
//           font-weight: 700;
//           text-align: right;
//         }

//         .ravan-site .demo-field.on b {
//           color: #35c98c;
//         }

//         .ravan-site .demo-field-check {
//           display: inline-flex;
//           align-items: center;
//           gap: 4px;
//           color: #35c98c;
//         }

//         .ravan-site .demo-summary {
//           display: flex;
//           gap: 8px;
//           align-items: flex-start;
//           margin-top: 12px;
//           padding: 11px;
//           border: 1px solid rgba(91,151,255,.2);
//           border-radius: 11px;
//           background: rgba(65,125,255,.07);
//         }

//         .ravan-site .demo-summary svg {
//           flex: 0 0 auto;
//           color: #7baaff;
//         }

//         .ravan-site .demo-summary p {
//           margin: 0;
//           color: var(--mut);
//           font-size: 10px;
//           line-height: 1.6;
//         }

//         @keyframes demoPulse {
//           50% { opacity: .45; transform: scale(.75); }
//         }

//         @keyframes demoMessageIn {
//           from { opacity: 0; transform: translateY(9px); }
//           to { opacity: 1; transform: translateY(0); }
//         }

//         @keyframes demoWave {
//           from { transform: scaleY(.45); }
//           to { transform: scaleY(1); }
//         }

//         @media (max-width: 800px) {
//           .ravan-site .live-demo-section {
//             padding: 70px 0;
//           }

//           .ravan-site .demo-panels {
//             grid-template-columns: 1fr;
//           }

//           .ravan-site .demo-chat {
//             min-height: 190px;
//           }
//         }

//         @media (max-width: 520px) {
//           .ravan-site .demo-heading {
//             margin-bottom: 28px;
//           }

//           .ravan-site .demo-heading h2 {
//             font-size: 27px;
//             letter-spacing: -1px;
//             white-space: normal;
//           }

//           .ravan-site .demo-heading p {
//             font-size: 12px;
//           }

//           .ravan-site .demo-panel {
//             padding: 13px;
//             border-radius: 16px;
//           }

//           .ravan-site .demo-panel-header {
//             align-items: flex-start;
//           }

//           .ravan-site .demo-bubble {
//             max-width: 88%;
//           }

//           .ravan-site .demo-field {
//             padding: 9px 9px;
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .ravan-site .demo-live i,
//           .ravan-site .demo-audio span {
//             animation: none;
//           }

//           .ravan-site .demo-panel,
//           .ravan-site .demo-field {
//             transition: none;
//           }
//         }
//       `}</style>

//       <div className="live-demo-section">
//         <Container>
//           <div className="demo-heading">
//             <div className="demo-eyebrow">
//               <Sparkles size={13} />
//               Experience JeevaAI
//             </div>

//             <h2>
//               Listen to a call, <span>see the intelligence.</span>
//             </h2>

//             <p>
//               Watch JeevaAI handle a real-world conversation, understand the
//               caller, and automatically turn every interaction into structured,
//               actionable information for your team.
//             </p>
//           </div>

//           <div className="demo-panels">
//             {/* Live Call Panel */}
//             <div className="demo-panel">
//               <div className="demo-panel-header">
//                 <div className="demo-panel-title">
//                   <div className="demo-icon">
//                     <Headphones size={18} />
//                   </div>
//                   <div>
//                     <h3>Live Call Conversation</h3>
//                     <p>Inbound voice interaction · Hinglish</p>
//                   </div>
//                 </div>

//                 <div className="demo-live">
//                   <i />
//                   LIVE DEMO
//                 </div>
//               </div>

//               <div className="demo-chat">
//                 {demoLines.slice(0, shown).map((m, i) => (
//                   <div
//                     key={i}
//                     className={`demo-message ${m.who === 'a' ? 'agent' : 'caller'}`}
//                   >
//                     <div className="demo-avatar">
//                       {m.who === 'a' ? (
//                         <Bot size={14} />
//                       ) : (
//                         <UserRound size={14} />
//                       )}
//                     </div>

//                     <div className="demo-bubble">
//                       <em>{m.who === 'a' ? 'JeevaAI Agent' : 'Caller'}</em>
//                       <p>{m.text}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               <div className="demo-audio-footer">
//                 <span className="inline-flex items-center gap-1.5">
//                   <PhoneCall size={12} />
//                   AI voice interaction
//                 </span>

//                 <div className="demo-audio" aria-hidden="true">
//                   {Array.from({ length: 25 }).map((_, i) => (
//                     <span
//                       key={i}
//                       style={{
//                         '--h': `${6 + ((i * 13) % 14)}px`,
//                         '--d': `${(i % 7) * -0.12}s`,
//                       }}
//                     />
//                   ))}
//                 </div>

//                 <span className="inline-flex items-center gap-1">
//                   <Activity size={12} />
//                   Active
//                 </span>
//               </div>
//             </div>

//             {/* Extraction Panel */}
//             <div className="demo-panel">
//               <div className="demo-panel-header">
//                 <div className="demo-panel-title">
//                   <div className="demo-icon">
//                     <Sparkles size={18} />
//                   </div>
//                   <div>
//                     <h3>Post-call Extraction</h3>
//                     <p>AI-generated structured information</p>
//                   </div>
//                 </div>

//                 <div className="demo-live">
//                   <i />
//                   PROCESSING
//                 </div>
//               </div>

//               <div className="demo-extraction">
//                 {extractedFields.map(([k, v], i) => (
//                   <div
//                     key={k}
//                     className={`demo-field ${i < rows ? 'on' : ''}`}
//                   >
//                     <span>{k}</span>
//                     <b>
//                       {i < rows ? (
//                         <span className="demo-field-check">
//                           <Check size={12} />
//                           {v}
//                         </span>
//                       ) : (
//                         'Waiting...'
//                       )}
//                     </b>
//                   </div>
//                 ))}
//               </div>

//               <div className="demo-summary">
//                 <Sparkles size={15} />
//                 <p>
//                   JeevaAI automatically captures important details from the
//                   conversation, helping your team save time and take action
//                   without manual data entry.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </Container>
//       </div>
//     </section>
//   );
// }


// import { useEffect, useRef, useState } from 'react';
// import Container from '../components/layout/Container';
// import SectionHeading from '../components/common/SectionHeading';
// import RevealAnimation from '../components/common/RevealAnimation';
// import Card from '../components/ui/Card';
// import { demoLines, extractedFields } from '../data/featuresData';
// import { prefersReducedMotion } from '../hooks/useReducedMotion';

// export default function LiveCallDemoSection() {
//   const ref = useRef(null);
//   const [started, setStarted] = useState(false);
//   const [shown, setShown] = useState(0);
//   const [rows, setRows] = useState(0);

//   useEffect(() => {
//     const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); io.disconnect(); } }, { threshold: 0.3 });
//     io.observe(ref.current);
//     return () => io.disconnect();
//   }, []);

//   useEffect(() => {
//     if (!started) return;
//     const fast = prefersReducedMotion(), timers = [];
//     const later = (fn, ms) => timers.push(setTimeout(fn, ms));
//     const run = () => {
//       setShown(0); setRows(0);
//       let i = 0;
//       const step = () => {
//         if (i >= demoLines.length) {
//           extractedFields.forEach((_, k) => later(() => setRows(k + 1), k * 350));
//           later(run, 9000 + extractedFields.length * 350);
//           return;
//         }
//         i += 1; setShown(i); later(step, fast ? 100 : 1900);
//       };
//       later(step, 300);
//     };
//     run();
//     return () => timers.forEach(clearTimeout);
//   }, [started]);

//   return (
//     <section id="demo" ref={ref}>
//       <Container>
//         <SectionHeading title="Listen to a call, then read what it produced."
//           lead="An agent greets the caller, answers from your knowledge base, books the slot and hands your team structured data when the call ends. This is an illustrative example." />
//         <RevealAnimation className="demo">
//           <Card variant="pane">
//             <div className="top"><span className="dot" />Live call · inbound · Hinglish</div>
//             <div id="chat">
//               {demoLines.slice(0, shown).map((m, i) => (
//                 <div key={i} className={`m ${m.who}`}><em>{m.who === 'a' ? 'Agent' : 'Caller'}</em>{m.text}</div>
//               ))}
//             </div>
//           </Card>
//           <Card variant="pane">
//             <div className="top">Post-call extraction</div>
//             <div id="ex">
//               {extractedFields.map(([k, v], i) => (
//                 <div key={k} className={i < rows ? 'on' : ''}><span>{k}</span><b>{v}</b></div>
//               ))}
//             </div>
//           </Card>
//         </RevealAnimation>
//       </Container>
//     </section>
//   );
// }


import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  AudioLines,
  Check,
  Clock3,
  Headphones,
  PhoneCall,
  Sparkles,
  UserRound,
  Bot,
} from 'lucide-react';

import Container from '../components/layout/Container';
import { demoLines, extractedFields } from '../data/featuresData';
import { prefersReducedMotion } from '../hooks/useReducedMotion';

function RunningRobot() {
  const limb = (type, x, y, back) => (
    <line
      className={`robo-limb robo-${type}${back ? ' robo-back' : ''}`}
      x1={x} y1={y} x2={x} y2={y + 13}
      stroke={back ? '#6f7fd8' : '#64a5ff'} strokeWidth="5" strokeLinecap="round"
    />
  );

  return (
    <div className="robo-track" aria-hidden="true">
      <div className="robo-runner">
        <div className="robo-jump">
          <div className="robo-turn">
            <svg width="48" height="60" viewBox="0 0 48 60">
              {limb('leg', 24, 43, true)}
              {limb('arm', 24, 30, true)}
              {limb('leg', 24, 43, false)}
              <g className="robo-body">
                <line x1="24" y1="9" x2="24" y2="3" stroke="#a28aff" strokeWidth="2" />
                <circle className="robo-antenna" cx="24" cy="3" r="3" fill="#56d9e8" />
                <rect x="10" y="8" width="28" height="19" rx="8" fill="#a28aff" />
                <rect x="17" y="12" width="20" height="11" rx="5" fill="#0d1530" />
                <circle className="robo-eye" cx="24" cy="17.5" r="2.5" fill="#56d9e8" />
                <circle className="robo-eye" cx="32" cy="17.5" r="2.5" fill="#56d9e8" />
                <rect x="14" y="28" width="20" height="17" rx="6" fill="#7b8cff" />
                <circle className="robo-antenna" cx="27" cy="36" r="3" fill="#fff" />
              </g>
              {limb('arm', 24, 30, false)}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LiveCallDemoSection() {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const [shown, setShown] = useState(0);
  const [rows, setRows] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    io.observe(element);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    const fast = prefersReducedMotion();
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));

    const run = () => {
      setShown(0);
      setRows(0);

      let i = 0;

      const step = () => {
        if (i >= demoLines.length) {
          extractedFields.forEach((_, k) => {
            later(() => setRows(k + 1), k * 350);
          });

          later(
            run,
            9000 + extractedFields.length * 350
          );
          return;
        }

        i += 1;
        setShown(i);
        later(step, fast ? 100 : 1900);
      };

      later(step, 300);
    };

    run();

    return () => timers.forEach(clearTimeout);
  }, [started]);

  return (
    <section id="demo" ref={ref} className="ravan-site">
      <style>{`
        .ravan-site .live-demo-section {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: 90px 0 95px;
          background:
            radial-gradient(ellipse at 50% 0%, rgba(42, 130, 255, .13), transparent 48%),
            radial-gradient(ellipse at 90% 65%, rgba(91, 70, 255, .09), transparent 38%);
        }

        .ravan-site .live-demo-section::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          opacity: .24;
          background-image:
            linear-gradient(rgba(130,160,210,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(130,160,210,.08) 1px, transparent 1px);
          background-size: 55px 55px;
          mask-image: linear-gradient(to bottom, black, transparent 90%);
        }

        .ravan-site .demo-heading {
          max-width: 1100px;
          width: 100%;
          margin: 0 auto 38px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .ravan-site .demo-eyebrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 7px 13px;
          margin-bottom: 16px;
          border: 1px solid rgba(90,150,255,.25);
          border-radius: 100px;
          background: rgba(55,120,255,.09);
          color: var(--c);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.8px;
          text-transform: uppercase;
        }

        .ravan-site .demo-heading h2 {
          width: 100%;
          margin: 0 auto;
          font-size: clamp(26px, 3vw, 40px);
          line-height: 1.14;
          letter-spacing: -1.6px;
          font-weight: 800;
          white-space: nowrap;
          color: var(--text, var(--fg));
          text-align: center;
        }

        .ravan-site .demo-heading h2 span {
          background: linear-gradient(100deg, #64a5ff 0%, #a28aff 48%, #56d9e8 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .ravan-site .demo-heading p {
          max-width: 680px;
          margin: 14px auto 0;
          color: var(--mut);
          font-size: 14px;
          line-height: 1.7;
          text-align: center;
        }

        .ravan-site .demo-panels {
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr);
          gap: 18px;
          align-items: stretch;
        }

        .ravan-site .demo-panel {
          position: relative;
          min-width: 0;
          overflow: hidden;
          padding: 18px;
          border: 1px solid var(--line);
          border-radius: 20px;
          background:
            linear-gradient(145deg, rgba(90,130,190,.09), transparent 55%),
            var(--card);
          box-shadow: 0 16px 55px rgba(0,0,0,.12);
          transition: transform .35s ease, border-color .35s ease;
        }

        .ravan-site .demo-panel:hover {
          transform: translateY(-4px);
          border-color: rgba(91,151,255,.4);
        }

        .ravan-site .demo-panel-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          padding-bottom: 14px;
          border-bottom: 1px solid var(--line);
        }

        .ravan-site .demo-panel-title {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }

        .ravan-site .demo-icon {
          display: grid;
          width: 36px;
          height: 36px;
          flex: 0 0 36px;
          place-items: center;
          border: 1px solid rgba(91,151,255,.24);
          border-radius: 11px;
          background: rgba(65,125,255,.12);
          color: #79aaff;
        }

        .ravan-site .demo-panel-title h3 {
          margin: 0;
          color: var(--text, var(--fg));
          font-size: 14px;
          font-weight: 800;
        }

        .ravan-site .demo-panel-title p {
          margin: 3px 0 0;
          color: var(--mut);
          font-size: 10px;
        }

        .ravan-site .demo-live {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 9px;
          border: 1px solid rgba(35,205,135,.2);
          border-radius: 30px;
          background: rgba(35,205,135,.08);
          color: #35c98c;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .8px;
          white-space: nowrap;
        }

        .ravan-site .demo-live i {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #35c98c;
          box-shadow: 0 0 10px #35c98c;
          animation: demoPulse 1.5s infinite;
        }

        .ravan-site .demo-chat {
          display: flex;
          flex-direction: column;
          gap: 12px;
          min-height: 230px;
          padding: 16px 0 4px;
        }

        .ravan-site .demo-message {
          display: flex;
          gap: 8px;
          align-items: flex-start;
          animation: demoMessageIn .45s ease both;
        }

        .ravan-site .demo-message.caller {
          flex-direction: row-reverse;
        }

        .ravan-site .demo-avatar {
          display: grid;
          width: 27px;
          height: 27px;
          flex: 0 0 27px;
          place-items: center;
          border: 1px solid var(--line);
          border-radius: 8px;
          background: rgba(100,140,200,.1);
          color: var(--mut);
        }

        .ravan-site .demo-message.agent .demo-avatar {
          background: rgba(75,130,255,.14);
          color: #78a8ff;
        }

        .ravan-site .demo-bubble {
          max-width: 82%;
          padding: 9px 12px;
          border: 1px solid var(--line);
          border-radius: 4px 13px 13px 13px;
          background: rgba(120,150,190,.07);
        }

        .ravan-site .demo-message.caller .demo-bubble {
          border-radius: 13px 4px 13px 13px;
          background: rgba(75,130,255,.1);
          border-color: rgba(75,130,255,.2);
        }

        .ravan-site .demo-bubble em {
          display: block;
          margin-bottom: 4px;
          color: var(--c);
          font-size: 9px;
          font-style: normal;
          font-weight: 800;
          letter-spacing: .5px;
          text-transform: uppercase;
        }

        .ravan-site .demo-bubble p {
          margin: 0;
          color: var(--text, var(--fg));
          font-size: 12px;
          line-height: 1.55;
        }

        .ravan-site .demo-audio-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding-top: 12px;
          border-top: 1px solid var(--line);
          color: var(--mut);
          font-size: 10px;
        }

        .ravan-site .demo-audio {
          display: flex;
          align-items: center;
          gap: 3px;
          height: 20px;
        }

        .ravan-site .demo-audio span {
          display: block;
          width: 3px;
          height: var(--h);
          border-radius: 10px;
          background: linear-gradient(to top, #5a8cff, #53d6e5);
          animation: demoWave .8s ease-in-out infinite alternate;
          animation-delay: var(--d);
        }

        .ravan-site .demo-extraction {
          display: flex;
          flex-direction: column;
          gap: 7px;
          padding-top: 14px;
        }

        .ravan-site .demo-field {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 10px 11px;
          border: 1px solid var(--line);
          border-radius: 10px;
          background: rgba(120,150,190,.045);
          opacity: .35;
          transform: translateY(6px);
          transition: opacity .45s ease, transform .45s ease, border-color .3s ease, background .3s ease;
        }

        .ravan-site .demo-field.on {
          opacity: 1;
          transform: translateY(0);
          border-color: rgba(50,195,140,.24);
          background: rgba(35,190,130,.055);
        }

        .ravan-site .demo-field span {
          color: var(--mut);
          font-size: 11px;
        }

        .ravan-site .demo-field b {
          color: var(--text, var(--fg));
          font-size: 11px;
          font-weight: 700;
          text-align: right;
        }

        .ravan-site .demo-field.on b {
          color: #35c98c;
        }

        .ravan-site .demo-field-check {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          color: #35c98c;
        }

        .ravan-site .demo-summary {
          display: flex;
          gap: 8px;
          align-items: flex-start;
          margin-top: 12px;
          padding: 11px;
          border: 1px solid rgba(91,151,255,.2);
          border-radius: 11px;
          background: rgba(65,125,255,.07);
        }

        .ravan-site .demo-summary svg {
          flex: 0 0 auto;
          color: #7baaff;
        }

        .ravan-site .demo-summary p {
          margin: 0;
          color: var(--mut);
          font-size: 10px;
          line-height: 1.6;
        }

        @keyframes demoPulse {
          50% { opacity: .45; transform: scale(.75); }
        }

        @keyframes demoMessageIn {
          from { opacity: 0; transform: translateY(9px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes demoWave {
          from { transform: scaleY(.45); }
          to { transform: scaleY(1); }
        }

        @media (max-width: 800px) {
          .ravan-site .live-demo-section {
            padding: 70px 0;
          }

          .ravan-site .demo-panels {
            grid-template-columns: 1fr;
          }

          .ravan-site .demo-chat {
            min-height: 190px;
          }
        }

        @media (max-width: 520px) {
          .ravan-site .demo-heading {
            margin-bottom: 28px;
          }

          .ravan-site .demo-heading h2 {
            font-size: 27px;
            letter-spacing: -1px;
            white-space: normal;
          }

          .ravan-site .demo-heading p {
            font-size: 12px;
          }

          .ravan-site .demo-panel {
            padding: 13px;
            border-radius: 16px;
          }

          .ravan-site .demo-panel-header {
            align-items: flex-start;
          }

          .ravan-site .demo-bubble {
            max-width: 88%;
          }

          .ravan-site .demo-field {
            padding: 9px 9px;
          }
        }

        .ravan-site .robo-track {
          position: relative;
          width: min(100%, 760px);
          height: 70px;
          margin-top: 8px;
        }

        .ravan-site .robo-track::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: 4px;
          height: 2px;
          background: linear-gradient(90deg, transparent, #64a5ff, #a28aff, #56d9e8, transparent);
          box-shadow: 0 0 12px rgba(100,165,255,.6);
        }

        .ravan-site .robo-runner {
          position: absolute;
          bottom: 5px;
          left: 0;
          width: 48px;
          height: 60px;
          animation: roboRun 10s linear infinite;
        }

        .ravan-site .robo-jump { animation: roboJump 5s ease-in-out infinite; }
        .ravan-site .robo-turn { animation: roboTurn 10s steps(1) infinite; }
        .ravan-site .robo-turn svg { display: block; overflow: visible; }
        .ravan-site .robo-body { animation: roboBob .25s ease-in-out infinite alternate; }

        .ravan-site .robo-limb {
          transform-box: view-box;
          animation: roboSwing .5s ease-in-out infinite alternate;
        }
        .ravan-site .robo-leg { transform-origin: 24px 43px; }
        .ravan-site .robo-arm { transform-origin: 24px 30px; }
        .ravan-site .robo-back { animation-delay: -.5s; }

        .ravan-site .robo-eye {
          transform-box: fill-box;
          transform-origin: center;
          animation: roboBlink 3s infinite;
        }
        .ravan-site .robo-antenna { animation: demoPulse .8s infinite; }

        @keyframes roboRun {
          0% { left: 0; }
          45%, 50% { left: calc(100% - 48px); }
          95%, 100% { left: 0; }
        }
        @keyframes roboTurn {
          0% { transform: scaleX(1); }
          48% { transform: scaleX(-1); }
          98% { transform: scaleX(1); }
        }
        @keyframes roboJump {
          0%, 38%, 58%, 100% { transform: translateY(0); }
          48% { transform: translateY(-22px); }
        }
        @keyframes roboBob { to { transform: translateY(-2px); } }
        @keyframes roboSwing {
          from { transform: rotate(38deg); }
          to { transform: rotate(-38deg); }
        }
        @keyframes roboBlink {
          0%, 92%, 100% { transform: scaleY(1); }
          96% { transform: scaleY(.1); }
        }

        @media (prefers-reduced-motion: reduce) {
          .ravan-site .robo-track * { animation: none !important; }
          .ravan-site .robo-runner { left: calc(50% - 24px); }
        }

        @media (prefers-reduced-motion: reduce) {
          .ravan-site .demo-live i,
          .ravan-site .demo-audio span {
            animation: none;
          }

          .ravan-site .demo-panel,
          .ravan-site .demo-field {
            transition: none;
          }
        }
      `}</style>

      <div className="live-demo-section">
        <Container>
          <div className="demo-heading">
            <div className="demo-eyebrow">
              <Sparkles size={13} />
              Experience JeevaAI
            </div>

            <h2>
              Listen to a call, <span>see the intelligence.</span>
            </h2>

            <RunningRobot />

            <p>
              Watch JeevaAI handle a real-world conversation, understand the
              caller, and automatically turn every interaction into structured,
              actionable information for your team.
            </p>
          </div>

          <div className="demo-panels">
            {/* Live Call Panel */}
            <div className="demo-panel">
              <div className="demo-panel-header">
                <div className="demo-panel-title">
                  <div className="demo-icon">
                    <Headphones size={18} />
                  </div>
                  <div>
                    <h3>Live Call Conversation</h3>
                    <p>Inbound voice interaction · Hinglish</p>
                  </div>
                </div>

                <div className="demo-live">
                  <i />
                  LIVE DEMO
                </div>
              </div>

              <div className="demo-chat">
                {demoLines.slice(0, shown).map((m, i) => (
                  <div
                    key={i}
                    className={`demo-message ${m.who === 'a' ? 'agent' : 'caller'}`}
                  >
                    <div className="demo-avatar">
                      {m.who === 'a' ? (
                        <Bot size={14} />
                      ) : (
                        <UserRound size={14} />
                      )}
                    </div>

                    <div className="demo-bubble">
                      <em>{m.who === 'a' ? 'JeevaAI Agent' : 'Caller'}</em>
                      <p>{m.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="demo-audio-footer">
                <span className="inline-flex items-center gap-1.5">
                  <PhoneCall size={12} />
                  AI voice interaction
                </span>

                <div className="demo-audio" aria-hidden="true">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <span
                      key={i}
                      style={{
                        '--h': `${6 + ((i * 13) % 14)}px`,
                        '--d': `${(i % 7) * -0.12}s`,
                      }}
                    />
                  ))}
                </div>

                <span className="inline-flex items-center gap-1">
                  <Activity size={12} />
                  Active
                </span>
              </div>
            </div>

            {/* Extraction Panel */}
            <div className="demo-panel">
              <div className="demo-panel-header">
                <div className="demo-panel-title">
                  <div className="demo-icon">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <h3>Post-call Extraction</h3>
                    <p>AI-generated structured information</p>
                  </div>
                </div>

                <div className="demo-live">
                  <i />
                  PROCESSING
                </div>
              </div>

              <div className="demo-extraction">
                {extractedFields.map(([k, v], i) => (
                  <div
                    key={k}
                    className={`demo-field ${i < rows ? 'on' : ''}`}
                  >
                    <span>{k}</span>
                    <b>
                      {i < rows ? (
                        <span className="demo-field-check">
                          <Check size={12} />
                          {v}
                        </span>
                      ) : (
                        'Waiting...'
                      )}
                    </b>
                  </div>
                ))}
              </div>

              <div className="demo-summary">
                <Sparkles size={15} />
                <p>
                  JeevaAI automatically captures important details from the
                  conversation, helping your team save time and take action
                  without manual data entry.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}