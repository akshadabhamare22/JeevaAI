
// import { useEffect, useRef } from 'react';
// import { motion } from 'framer-motion';
// import {
//   Globe2,
//   AudioLines,
//   Radio,
//   Languages,
//   Sparkles,
//   ArrowUpRight,
// } from 'lucide-react';

// import Container from '../components/layout/Container';
// import { languageChips } from '../data/languagesData';

// export default function LanguagesSection() {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     const ctx = canvas.getContext('2d');
//     if (!ctx) return;

//     let animationId;
//     let rotation = 0;
//     let width = 0;
//     let height = 0;
//     let dpr = 1;

//     const resize = () => {
//       const rect = canvas.getBoundingClientRect();

//       width = rect.width;
//       height = rect.height;
//       dpr = Math.min(window.devicePixelRatio || 1, 2);

//       canvas.width = width * dpr;
//       canvas.height = height * dpr;

//       ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//     };

//     const draw = () => {
//       ctx.clearRect(0, 0, width, height);

//       const cx = width / 2;
//       const cy = height / 2;
//       const radius = Math.min(width, height) * 0.34;

//       // Ambient glow
//       const glow = ctx.createRadialGradient(
//         cx, cy, radius * 0.2,
//         cx, cy, radius * 1.65
//       );

//       glow.addColorStop(0, 'rgba(37, 180, 255, 0.20)');
//       glow.addColorStop(0.45, 'rgba(66, 92, 255, 0.12)');
//       glow.addColorStop(1, 'rgba(0, 0, 0, 0)');

//       ctx.fillStyle = glow;
//       ctx.fillRect(0, 0, width, height);

//       // Globe sphere
//       const sphere = ctx.createRadialGradient(
//         cx - radius * 0.35,
//         cy - radius * 0.4,
//         radius * 0.05,
//         cx,
//         cy,
//         radius * 1.1
//       );

//       sphere.addColorStop(0, 'rgba(34, 129, 218, 0.32)');
//       sphere.addColorStop(0.5, 'rgba(14, 51, 112, 0.55)');
//       sphere.addColorStop(1, 'rgba(4, 13, 39, 0.95)');

//       ctx.beginPath();
//       ctx.arc(cx, cy, radius, 0, Math.PI * 2);
//       ctx.fillStyle = sphere;
//       ctx.fill();

//       // Clip globe details
//       ctx.save();
//       ctx.beginPath();
//       ctx.arc(cx, cy, radius, 0, Math.PI * 2);
//       ctx.clip();

//       // Latitude lines
//       for (let lat = -75; lat <= 75; lat += 25) {
//         const angle = lat * Math.PI / 180;
//         const y = Math.sin(angle) * radius;
//         const rx = Math.cos(angle) * radius;

//         ctx.beginPath();
//         ctx.ellipse(
//           cx,
//           cy + y,
//           rx,
//           Math.max(2, rx * 0.22),
//           0,
//           0,
//           Math.PI * 2
//         );

//         ctx.strokeStyle = 'rgba(84, 177, 255, 0.42)';
//         ctx.lineWidth = 1;
//         ctx.stroke();
//       }

//       // Longitude lines
//       for (let i = 0; i < 8; i++) {
//         const angle = (i * Math.PI) / 8 + rotation;

//         ctx.beginPath();
//         ctx.ellipse(
//           cx,
//           cy,
//           Math.max(3, Math.abs(Math.cos(angle)) * radius),
//           radius,
//           0,
//           0,
//           Math.PI * 2
//         );

//         ctx.strokeStyle = 'rgba(89, 169, 255, 0.42)';
//         ctx.lineWidth = 1;
//         ctx.stroke();
//       }

//       // Digital connection points
//       for (let i = 0; i < 65; i++) {
//         const lat = Math.sin(i * 12.9898) * 1.25;
//         const lon = i * 2.399 + rotation;

//         const x = cx + radius * Math.cos(lat) * Math.sin(lon);
//         const y = cy + radius * Math.sin(lat);
//         const depth = Math.cos(lon);

//         if (depth > -0.15) {
//           const size = i % 5 === 0 ? 2.5 : 1.3;

//           ctx.beginPath();
//           ctx.arc(x, y, size, 0, Math.PI * 2);

//           ctx.fillStyle = i % 4 === 0
//             ? '#8ee7ff'
//             : 'rgba(94, 167, 255, 0.9)';

//           ctx.shadowColor = '#36aaff';
//           ctx.shadowBlur = 12;
//           ctx.fill();
//           ctx.shadowBlur = 0;
//         }
//       }

//       ctx.restore();

//       // Outer globe border
//       ctx.beginPath();
//       ctx.arc(cx, cy, radius, 0, Math.PI * 2);
//       ctx.strokeStyle = 'rgba(91, 177, 255, 0.85)';
//       ctx.lineWidth = 1.5;
//       ctx.shadowColor = '#269bff';
//       ctx.shadowBlur = 22;
//       ctx.stroke();
//       ctx.shadowBlur = 0;

//       // Rotating orbital ring
//       ctx.save();
//       ctx.translate(cx, cy);
//       ctx.rotate(-0.35 + rotation * 0.3);

//       ctx.beginPath();
//       ctx.ellipse(
//         0, 0,
//         radius * 1.48,
//         radius * 0.42,
//         0,
//         0,
//         Math.PI * 2
//       );

//       ctx.strokeStyle = 'rgba(77, 158, 255, 0.48)';
//       ctx.lineWidth = 1.3;
//       ctx.stroke();

//       // Orbiting light
//       const orbitX = Math.cos(rotation * 2.2) * radius * 1.48;
//       const orbitY = Math.sin(rotation * 2.2) * radius * 0.42;

//       ctx.beginPath();
//       ctx.arc(orbitX, orbitY, 4, 0, Math.PI * 2);
//       ctx.fillStyle = '#a5eaff';
//       ctx.shadowColor = '#37baff';
//       ctx.shadowBlur = 18;
//       ctx.fill();
//       ctx.shadowBlur = 0;

//       ctx.restore();

//       rotation += 0.0025;
//       animationId = requestAnimationFrame(draw);
//     };

//     resize();
//     draw();

//     const observer = new ResizeObserver(resize);
//     observer.observe(canvas);

//     return () => {
//       cancelAnimationFrame(animationId);
//       observer.disconnect();
//     };
//   }, []);

//   return (
//     <section id="reach" className="languages-showcase">
//       <style>{`
//         .ravan-site .languages-showcase {
//           position: relative;
//           padding: 105px 0 100px;
//           overflow: hidden;
//           isolation: isolate;
//           background:
//             radial-gradient(ellipse at 78% 48%, rgba(24, 86, 180, .10), transparent 38%),
//             radial-gradient(ellipse at 12% 80%, rgba(40, 70, 160, .07), transparent 35%);
//         }

//         .ravan-site .languages-showcase::before {
//           content: "";
//           position: absolute;
//           width: 650px;
//           height: 650px;
//           right: -230px;
//           top: 0;
//           border-radius: 50%;
//           background: radial-gradient(circle, rgba(29, 155, 255, .12), transparent 68%);
//           filter: blur(35px);
//           pointer-events: none;
//           animation: languageAmbient 9s ease-in-out infinite alternate;
//           z-index: -1;
//         }

//         .ravan-site .languages-container {
//           position: relative;
//           z-index: 2;
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           align-items: center;
//           gap: 45px;
//         }

//         .ravan-site .language-copy {
//           max-width: 650px;
//           position: relative;
//           z-index: 3;
//         }

//         .ravan-site .language-eyebrow {
//           display: inline-flex;
//           align-items: center;
//           gap: 9px;
//           padding: 9px 15px;
//           border: 1px solid rgba(75, 173, 255, .25);
//           background: rgba(40, 120, 210, .08);
//           border-radius: 30px;
//           color: #80caff;
//           font-size: 12px;
//           font-weight: 700;
//           letter-spacing: 1.2px;
//           text-transform: uppercase;
//           margin-bottom: 25px;
//         }

//         .ravan-site .language-eyebrow svg {
//           width: 15px;
//           height: 15px;
//         }

//         .ravan-site .language-title {
//           font-size: clamp(42px, 5.2vw, 70px);
//           line-height: 1.08;
//           letter-spacing: -2.8px;
//           font-weight: 800;
//           margin: 0 0 25px;
//           max-width: 650px;
//         }

//         .ravan-site .language-title span {
//           display: block;
//           background: linear-gradient(100deg, #36c7f5, #728aff 55%, #a68aff);
//           -webkit-background-clip: text;
//           background-clip: text;
//           color: transparent;
//           background-size: 200% auto;
//           animation: languageTextShine 7s linear infinite;
//         }

//         .ravan-site .language-description {
//           max-width: 570px;
//           color: var(--mut);
//           font-size: 17px;
//           line-height: 1.85;
//           margin: 0;
//         }

//         .ravan-site .language-chip-list {
//           display: flex;
//           flex-wrap: wrap;
//           gap: 11px;
//           margin-top: 32px;
//           max-width: 590px;
//         }

//         .ravan-site .language-chip-item {
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//           padding: 10px 16px;
//           border-radius: 30px;
//           border: 1px solid rgba(140, 160, 190, .18);
//           background: rgba(255, 255, 255, .035);
//           color: #e5eaf4;
//           font-size: 13px;
//           font-weight: 600;
//           backdrop-filter: blur(12px);
//           transition: .3s ease;
//           cursor: default;
//         }

//         .ravan-site .language-chip-item:hover {
//           transform: translateY(-5px);
//           border-color: rgba(58, 190, 255, .55);
//           background: rgba(35, 135, 220, .12);
//           box-shadow: 0 8px 25px rgba(35, 135, 255, .12);
//         }

//         .ravan-site .language-chip-item::before {
//           content: "";
//           width: 6px;
//           height: 6px;
//           border-radius: 50%;
//           background: #43caff;
//           box-shadow: 0 0 10px #43caff;
//         }

//         .ravan-site .language-bottom-note {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           margin-top: 35px;
//           color: var(--mut);
//           font-size: 13px;
//         }

//         .ravan-site .language-bottom-note svg {
//           color: #62cfff;
//           width: 18px;
//           height: 18px;
//           flex-shrink: 0;
//         }

//         .ravan-site .language-visual {
//           position: relative;
//           width: 100%;
//           max-width: 620px;
//           aspect-ratio: 1;
//           margin: auto;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           isolation: isolate;
//         }

//         .ravan-site .language-canvas {
//           display: block;
//           width: 100%;
//           height: 100%;
//           position: relative;
//           z-index: 2;
//         }

//         .ravan-site .language-orbit {
//           position: absolute;
//           width: 88%;
//           aspect-ratio: 1;
//           border: 1px solid rgba(89, 157, 255, .13);
//           border-radius: 50%;
//           pointer-events: none;
//           z-index: 1;
//         }

//         .ravan-site .language-orbit.one {
//           transform: rotateX(65deg) rotate(-20deg);
//           animation: languageOrbit 18s linear infinite;
//         }

//         .ravan-site .language-orbit.two {
//           width: 105%;
//           transform: rotateY(65deg) rotate(25deg);
//           border-style: dashed;
//           opacity: .65;
//           animation: languageOrbitReverse 26s linear infinite;
//         }

//         .ravan-site .language-orbit.three {
//           width: 75%;
//           transform: rotateX(70deg) rotate(55deg);
//           border-color: rgba(60, 190, 255, .18);
//           animation: languageOrbit 30s linear infinite;
//         }

//         .ravan-site .language-globe-glow {
//           position: absolute;
//           width: 65%;
//           aspect-ratio: 1;
//           border-radius: 50%;
//           background: radial-gradient(circle, rgba(30, 142, 255, .20), rgba(88, 70, 255, .08) 48%, transparent 72%);
//           filter: blur(40px);
//           z-index: 0;
//           animation: languagePulse 5s ease-in-out infinite;
//         }

//         .ravan-site .language-floating-card {
//           position: absolute;
//           z-index: 4;
//           display: flex;
//           align-items: center;
//           gap: 11px;
//           padding: 13px 17px;
//           border: 1px solid rgba(112, 160, 220, .22);
//           border-radius: 15px;
//           background: rgba(12, 20, 38, .82);
//           color: #eef5ff;
//           backdrop-filter: blur(18px);
//           box-shadow: 0 15px 45px rgba(0, 0, 0, .28);
//           animation: languageFloat 5s ease-in-out infinite;
//         }

//         .ravan-site .language-floating-card svg {
//           width: 19px;
//           height: 19px;
//           color: #6dcfff;
//         }

//         .ravan-site .language-floating-card strong {
//           display: block;
//           font-size: 12px;
//           font-weight: 700;
//         }

//         .ravan-site .language-floating-card small {
//           display: block;
//           margin-top: 3px;
//           color: #91a1b9;
//           font-size: 10px;
//         }

//         .ravan-site .language-card-top {
//           top: 15%;
//           right: -2%;
//         }

//         .ravan-site .language-card-bottom {
//           bottom: 13%;
//           left: -2%;
//           animation-delay: -2.5s;
//         }

//         .ravan-site .language-card-side {
//           bottom: 29%;
//           right: -7%;
//           animation-delay: -1.5s;
//         }

//         .ravan-site .language-live-dot {
//           width: 7px;
//           height: 7px;
//           display: inline-block;
//           border-radius: 50%;
//           background: #45e6a2;
//           box-shadow: 0 0 12px #45e6a2;
//           margin-right: 5px;
//         }

//         .ravan-site .language-coverage {
//           display: flex;
//           align-items: center;
//           gap: 24px;
//           flex-wrap: wrap;
//           margin-top: 38px;
//           padding-top: 25px;
//           border-top: 1px solid rgba(140, 160, 190, .13);
//         }

//         .ravan-site .language-coverage-item {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           color: var(--mut);
//           font-size: 12px;
//         }

//         .ravan-site .language-coverage-item svg {
//           width: 18px;
//           height: 18px;
//           color: #64cfff;
//         }

//         @keyframes languageFloat {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-12px); }
//         }

//         @keyframes languagePulse {
//           0%, 100% { transform: scale(.88); opacity: .55; }
//           50% { transform: scale(1.12); opacity: 1; }
//         }

//         @keyframes languageOrbit {
//           from { rotate: 0deg; }
//           to { rotate: 360deg; }
//         }

//         @keyframes languageOrbitReverse {
//           from { rotate: 360deg; }
//           to { rotate: 0deg; }
//         }

//         @keyframes languageAmbient {
//           from { transform: scale(.85); opacity: .45; }
//           to { transform: scale(1.15); opacity: .9; }
//         }

//         @keyframes languageTextShine {
//           from { background-position: 0% center; }
//           to { background-position: 200% center; }
//         }

//         @media (max-width: 1000px) {
//           .ravan-site .languages-container {
//             grid-template-columns: 1fr 1fr;
//             gap: 15px;
//           }

//           .ravan-site .language-title {
//             font-size: clamp(38px, 5vw, 55px);
//           }

//           .ravan-site .language-visual {
//             max-width: 520px;
//           }

//           .ravan-site .language-card-side {
//             right: -2%;
//           }
//         }

//         @media (max-width: 760px) {
//           .ravan-site .languages-showcase {
//             padding: 75px 0 70px;
//           }

//           .ravan-site .languages-container {
//             grid-template-columns: 1fr;
//             gap: 20px;
//           }

//           .ravan-site .language-copy {
//             max-width: 100%;
//           }

//           .ravan-site .language-title {
//             font-size: clamp(40px, 9vw, 58px);
//             letter-spacing: -2px;
//           }

//           .ravan-site .language-description {
//             font-size: 15px;
//           }

//           .ravan-site .language-visual {
//             width: 100%;
//             max-width: 520px;
//           }

//           .ravan-site .language-coverage {
//             justify-content: center;
//           }
//         }

//         @media (max-width: 480px) {
//           .ravan-site .languages-showcase {
//             padding: 60px 0;
//           }

//           .ravan-site .language-title {
//             font-size: 39px;
//           }

//           .ravan-site .language-chip-list {
//             gap: 8px;
//           }

//           .ravan-site .language-chip-item {
//             padding: 8px 12px;
//             font-size: 11px;
//           }

//           .ravan-site .language-visual {
//             max-width: 390px;
//           }

//           .ravan-site .language-floating-card {
//             padding: 9px 11px;
//             gap: 7px;
//           }

//           .ravan-site .language-floating-card strong {
//             font-size: 10px;
//           }

//           .ravan-site .language-floating-card small {
//             font-size: 9px;
//           }

//           .ravan-site .language-card-side {
//             display: none;
//           }

//           .ravan-site .language-coverage {
//             gap: 15px;
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .ravan-site .languages-showcase *,
//           .ravan-site .languages-showcase::before {
//             animation: none !important;
//             transition: none !important;
//           }
//         }
//       `}</style>

//       <Container className="languages-container">
//         {/* LEFT CONTENT */}
//         <motion.div
//           className="language-copy"
//           initial={{ opacity: 0, x: -45 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true, amount: 0.2 }}
//           transition={{ duration: 0.8 }}
//         >
//           <div className="language-eyebrow">
//             <Globe2 />
//             Global voice intelligence
//           </div>

//           <h2 className="language-title">
//             Every accent.
//             <span>Every market.</span>
//           </h2>

//           <p className="language-description">
//             Speak your customers' language, wherever they are.
//             JeevaAI understands regional accents and delivers
//             natural conversations across 100+ languages — all
//             from one intelligent voice platform.
//           </p>

//           <div className="language-chip-list">
//             {languageChips.map((language, index) => (
//               <motion.span
//                 key={language}
//                 className="language-chip-item"
//                 initial={{ opacity: 0, y: 18 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{
//                   duration: 0.45,
//                   delay: index * 0.07,
//                 }}
//               >
//                 {language}
//               </motion.span>
//             ))}
//           </div>

//           <div className="language-bottom-note">
//             <Sparkles />
//             Natural conversations. Local accents. Global reach.
//           </div>

//           <div className="language-coverage">
//             <div className="language-coverage-item">
//               <Languages />
//               100+ languages
//             </div>

//             <div className="language-coverage-item">
//               <AudioLines />
//               Regional accents
//             </div>

//             <div className="language-coverage-item">
//               <Radio />
//               Always connected
//             </div>
//           </div>
//         </motion.div>

//         {/* RIGHT GLOBE VISUAL */}
//         <motion.div
//           className="language-visual"
//           initial={{ opacity: 0, scale: 0.78 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           viewport={{ once: true, amount: 0.2 }}
//           transition={{ duration: 1.1, ease: 'easeOut' }}
//         >
//           <div className="language-globe-glow" />

//           <div className="language-orbit one" />
//           <div className="language-orbit two" />
//           <div className="language-orbit three" />

//           <canvas
//             ref={canvasRef}
//             className="language-canvas"
//             aria-label="Animated digital globe showing global connectivity"
//           />

//           <div className="language-floating-card language-card-top">
//             <Globe2 />
//             <div>
//               <strong>Global connectivity</strong>
//               <small>
//                 <span className="language-live-dot" />
//                 Live network
//               </small>
//             </div>
//           </div>

//           <div className="language-floating-card language-card-bottom">
//             <Languages />
//             <div>
//               <strong>100+ Languages</strong>
//               <small>One intelligent platform</small>
//             </div>
//           </div>

//           <div className="language-floating-card language-card-side">
//             <AudioLines />
//             <div>
//               <strong>Voice intelligence</strong>
//               <small>Natural conversations</small>
//             </div>
//           </div>
//         </motion.div>
//       </Container>
//     </section>
//   );
// }








import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Globe2,
  AudioLines,
  Radio,
  Languages,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';

import Container from '../components/layout/Container';
import { languageChips } from '../data/languagesData';

// one spoken line per language chip, in the same order as languageChips
const GREETINGS = [
  'Hello! How can I help you today?',
  'नमस्ते! मैं आपकी क्या मदद कर सकती हूँ?',
  'Hello ji! Aapki kya help kar sakti hoon?',
  'नमस्कार! मी तुमची काय मदत करू?',
  'Hola · வணக்கம் · こんにちは · Bonjour',
];

// [greeting, latitude, longitude]
const CITIES = [
  ['नमस्ते', 28, 77],
  ['Hello', 51, 0],
  ['नमस्कार', 19, 73],
  ['Hola', 19, -99],
  ['こんにちは', 36, 140],
  ['வணக்கம்', 8, 80],
  ['Bonjour', 46, 2],
  ['مرحبا', 25, 55],
  ['Olá', -23, -46],
  ['G’day', -34, 151],
];
const ROUTES = [[0, 1], [0, 4], [2, 7], [1, 3], [7, 6], [5, 9], [3, 8], [4, 9], [2, 6]];

const toVector = (lat, lon) => {
  const a = (lat * Math.PI) / 180;
  const o = (lon * Math.PI) / 180;
  return [Math.cos(a) * Math.sin(o), Math.sin(a), Math.cos(a) * Math.cos(o)];
};

export default function LanguagesSection() {
  const canvasRef = useRef(null);
  const [active, setActive] = useState(0);

  // the speaking language moves on by itself; choosing a chip restarts the timer
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % languageChips.length), 3000);
    return () => clearTimeout(timer);
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let size = 0;
    let frame = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // evenly spread dots over the sphere
    const dots = Array.from({ length: 900 }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / 900;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.39996;
      return [Math.cos(a) * r, y, Math.sin(a) * r];
    });
    const cities = CITIES.map(([, lat, lon]) => toVector(lat, lon));

    const draw = (now = 0) => {
      const time = now / 1000;
      const spin = time * 0.22 - 1.2;
      const c = size / 2;
      const radius = size * 0.36;
      ctx.clearRect(0, 0, size, size);

      // turn with the globe and tilt towards the viewer
      const project = ([x, y, z], lift = 1) => {
        const x1 = x * Math.cos(spin) + z * Math.sin(spin);
        const z1 = z * Math.cos(spin) - x * Math.sin(spin);
        const y2 = y * Math.cos(0.35) - z1 * Math.sin(0.35);
        const z2 = y * Math.sin(0.35) + z1 * Math.cos(0.35);
        return [c + x1 * radius * lift, c - y2 * radius * lift, z2];
      };

      const halo = ctx.createRadialGradient(c, c, radius * 0.9, c, c, radius * 1.35);
      halo.addColorStop(0, 'rgba(34,190,255,0.35)');
      halo.addColorStop(1, 'rgba(34,190,255,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, size, size);

      const sea = ctx.createRadialGradient(c - radius * 0.4, c - radius * 0.45, 0, c, c, radius);
      sea.addColorStop(0, '#1d5c9e');
      sea.addColorStop(0.6, '#0b2654');
      sea.addColorStop(1, '#051028');
      ctx.fillStyle = sea;
      ctx.beginPath();
      ctx.arc(c, c, radius, 0, Math.PI * 2);
      ctx.fill();

      dots.forEach((dot, i) => {
        const [x, y, z] = project(dot);
        if (z < 0) return;
        ctx.fillStyle = `rgba(126,214,255,${0.15 + z * (i % 7 === 0 ? 0.85 : 0.5)})`;
        ctx.fillRect(x, y, 1.8, 1.8);
      });

      // call routes arc above the surface with a travelling pulse
      ROUTES.forEach(([from, to], i) => {
        const at = (t) => {
          const v = cities[from].map((n, k) => n * (1 - t) + cities[to][k] * t);
          const length = Math.hypot(...v);
          return project(v.map((n) => n / length), 1 + 0.28 * Math.sin(Math.PI * t));
        };
        ctx.lineWidth = 1.2;
        for (let k = 0; k < 30; k += 1) {
          const a = at(k / 30);
          const b = at((k + 1) / 30);
          if (a[2] < 0) continue;
          const head = (time * 0.35 + i * 0.23) % 1;
          const behind = head - k / 30;
          const lit = behind > 0 && behind < 0.25 ? 1 - behind / 0.25 : 0;
          ctx.strokeStyle = `rgba(${lit ? '180,245,255' : '80,170,255'},${0.2 + lit * 0.8})`;
          ctx.lineWidth = 1.2 + lit * 2;
          ctx.beginPath();
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
          ctx.stroke();
        }
      });

      // cities ping and show their greeting while facing the viewer
      ctx.font = '600 12px "DM Sans", system-ui, sans-serif';
      ctx.textBaseline = 'middle';
      const taken = [];
      cities.forEach((city, i) => {
        const [x, y, z] = project(city);
        if (z < 0.15) return;
        const ping = (time * 0.8 + i * 0.3) % 1;
        ctx.strokeStyle = `rgba(110,231,255,${(1 - ping) * z})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x, y, 4 + ping * 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#dffaff';
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();

        const word = CITIES[i][0];
        const width = ctx.measureText(word).width + 18;
        const box = [x + 9, y - 27, width, 22];
        const clash = taken.some(
          (t) => box[0] < t[0] + t[2] && box[0] + width > t[0] && box[1] < t[1] + t[3] && box[1] + 22 > t[1]
        );
        if (z < 0.45 || clash) return;
        taken.push(box);
        ctx.globalAlpha = Math.min((z - 0.45) * 4, 1);
        ctx.fillStyle = 'rgba(6,18,40,0.85)';
        ctx.strokeStyle = 'rgba(110,231,255,0.6)';
        ctx.beginPath();
        ctx.roundRect?.(...box, 11);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#eafcff';
        ctx.fillText(word, box[0] + 9, box[1] + 11.5);
        ctx.globalAlpha = 1;
      });

      if (!still && visible) frame = requestAnimationFrame(draw);
    };

    resize();
    draw();

    const sizeWatcher = new ResizeObserver(() => {
      resize();
      if (still) draw();
    });
    sizeWatcher.observe(canvas);

    // stop drawing while the section is off screen
    const viewWatcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible && !still) frame = requestAnimationFrame(draw);
    });
    viewWatcher.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      sizeWatcher.disconnect();
      viewWatcher.disconnect();
    };
  }, []);

  return (
    <section id="reach" className="languages-showcase">
      <style>{`
        .ravan-site .languages-showcase {
          position: relative;
          padding: 105px 0 100px;
          overflow: hidden;
          isolation: isolate;
          background:
            radial-gradient(ellipse at 78% 48%, rgba(24, 86, 180, .10), transparent 38%),
            radial-gradient(ellipse at 12% 80%, rgba(40, 70, 160, .07), transparent 35%);
        }

        .ravan-site .languages-showcase::before {
          content: "";
          position: absolute;
          width: 650px;
          height: 650px;
          right: -230px;
          top: 0;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(29, 155, 255, .12), transparent 68%);
          filter: blur(35px);
          pointer-events: none;
          animation: languageAmbient 9s ease-in-out infinite alternate;
          z-index: -1;
        }

        .ravan-site .languages-container {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 45px;
        }

        .ravan-site .language-copy {
          max-width: 650px;
          position: relative;
          z-index: 3;
        }

        .ravan-site .language-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 9px 15px;
          border: 1px solid rgba(75, 173, 255, .25);
          background: rgba(40, 120, 210, .08);
          border-radius: 30px;
          color: #80caff;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          margin-bottom: 25px;
        }

        .ravan-site .language-eyebrow svg {
          width: 15px;
          height: 15px;
        }

        .ravan-site .language-title {
          font-size: clamp(42px, 5.2vw, 70px);
          line-height: 1.08;
          letter-spacing: -2.8px;
          font-weight: 800;
          margin: 0 0 25px;
          max-width: 650px;
        }

        .ravan-site .language-title span {
          display: block;
          background: linear-gradient(100deg, #36c7f5, #728aff 55%, #a68aff);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          background-size: 200% auto;
          animation: languageTextShine 7s linear infinite;
        }

        .ravan-site .language-description {
          max-width: 570px;
          color: var(--mut);
          font-size: 17px;
          line-height: 1.85;
          margin: 0;
        }

        .ravan-site .language-chip-list {
          display: flex;
          flex-wrap: wrap;
          gap: 11px;
          margin-top: 32px;
          max-width: 590px;
        }

        .ravan-site .language-chip-item {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          border-radius: 30px;
          border: 1px solid rgba(140, 160, 190, .18);
          background: rgba(255, 255, 255, .035);
          color: #e5eaf4;
          font-size: 13px;
          font-weight: 600;
          backdrop-filter: blur(12px);
          transition: .3s ease;
          cursor: default;
        }

        .ravan-site .language-chip-item:hover {
          transform: translateY(-5px);
          border-color: rgba(58, 190, 255, .55);
          background: rgba(35, 135, 220, .12);
          box-shadow: 0 8px 25px rgba(35, 135, 255, .12);
        }

        .ravan-site .language-chip-item::before {
          content: "";
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #43caff;
          box-shadow: 0 0 10px #43caff;
        }

        .ravan-site button.language-chip-item {
          color: inherit;
          font-family: inherit;
          cursor: pointer;
          border-color: rgba(60, 130, 200, .3);
        }

        .ravan-site button.language-chip-item.active {
          color: #fff;
          border-color: transparent;
          background: linear-gradient(100deg, #0891b2, #5b6cff);
          box-shadow: 0 8px 24px rgba(60, 110, 255, .35);
          transform: translateY(-3px);
        }

        .ravan-site button.language-chip-item.active::before {
          background: #fff;
          animation: languageBlink 1s ease-in-out infinite;
        }

        .ravan-site .language-speech {
          display: flex;
          align-items: center;
          gap: 16px;
          max-width: 570px;
          min-height: 76px;
          margin-top: 20px;
          padding: 14px 20px;
          border-radius: 20px;
          border: 1px solid rgba(60, 150, 230, .3);
          background: linear-gradient(120deg, rgba(8, 145, 178, .10), rgba(91, 108, 255, .10));
          font-size: 16px;
          font-weight: 600;
        }

        .ravan-site .language-wave {
          display: flex;
          align-items: center;
          gap: 3px;
          height: 36px;
          flex-shrink: 0;
        }

        .ravan-site .language-wave i {
          width: 3px;
          height: 100%;
          border-radius: 3px;
          background: linear-gradient(#36c7f5, #8a7bff);
          animation: languageWave .9s ease-in-out infinite alternate;
        }

        @keyframes languageWave {
          from { transform: scaleY(.2); }
          to { transform: scaleY(1); }
        }

        @keyframes languageBlink {
          50% { opacity: .3; }
        }

        .ravan-site .language-bottom-note {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 35px;
          color: var(--mut);
          font-size: 13px;
        }

        .ravan-site .language-bottom-note svg {
          color: #62cfff;
          width: 18px;
          height: 18px;
          flex-shrink: 0;
        }

        .ravan-site .language-visual {
          position: relative;
          width: 100%;
          max-width: 620px;
          aspect-ratio: 1;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: center;
          isolation: isolate;
        }

        .ravan-site .language-canvas {
          display: block;
          width: 100%;
          height: 100%;
          position: relative;
          z-index: 2;
        }

        .ravan-site .language-orbit {
          position: absolute;
          width: 88%;
          aspect-ratio: 1;
          border: 1px solid rgba(89, 157, 255, .13);
          border-radius: 50%;
          pointer-events: none;
          z-index: 1;
        }

        .ravan-site .language-orbit.one {
          transform: rotateX(65deg) rotate(-20deg);
          animation: languageOrbit 18s linear infinite;
        }

        .ravan-site .language-orbit.two {
          width: 105%;
          transform: rotateY(65deg) rotate(25deg);
          border-style: dashed;
          opacity: .65;
          animation: languageOrbitReverse 26s linear infinite;
        }

        .ravan-site .language-orbit.three {
          width: 75%;
          transform: rotateX(70deg) rotate(55deg);
          border-color: rgba(60, 190, 255, .18);
          animation: languageOrbit 30s linear infinite;
        }

        .ravan-site .language-globe-glow {
          position: absolute;
          width: 65%;
          aspect-ratio: 1;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(30, 142, 255, .20), rgba(88, 70, 255, .08) 48%, transparent 72%);
          filter: blur(40px);
          z-index: 0;
          animation: languagePulse 5s ease-in-out infinite;
        }

        .ravan-site .language-floating-card {
          position: absolute;
          z-index: 4;
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 13px 17px;
          border: 1px solid rgba(112, 160, 220, .22);
          border-radius: 15px;
          background: rgba(12, 20, 38, .82);
          color: #eef5ff;
          backdrop-filter: blur(18px);
          box-shadow: 0 15px 45px rgba(0, 0, 0, .28);
          animation: languageFloat 5s ease-in-out infinite;
        }

        .ravan-site .language-floating-card svg {
          width: 19px;
          height: 19px;
          color: #6dcfff;
        }

        .ravan-site .language-floating-card strong {
          display: block;
          font-size: 12px;
          font-weight: 700;
        }

        .ravan-site .language-floating-card small {
          display: block;
          margin-top: 3px;
          color: #91a1b9;
          font-size: 10px;
        }

        .ravan-site .language-card-top {
          top: 15%;
          right: -2%;
        }

        .ravan-site .language-card-bottom {
          bottom: 13%;
          left: -2%;
          animation-delay: -2.5s;
        }

        .ravan-site .language-card-side {
          bottom: 29%;
          right: -7%;
          animation-delay: -1.5s;
        }

        .ravan-site .language-live-dot {
          width: 7px;
          height: 7px;
          display: inline-block;
          border-radius: 50%;
          background: #45e6a2;
          box-shadow: 0 0 12px #45e6a2;
          margin-right: 5px;
        }

        .ravan-site .language-coverage {
          display: flex;
          align-items: center;
          gap: 24px;
          flex-wrap: wrap;
          margin-top: 38px;
          padding-top: 25px;
          border-top: 1px solid rgba(140, 160, 190, .13);
        }

        .ravan-site .language-coverage-item {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--mut);
          font-size: 12px;
        }

        .ravan-site .language-coverage-item svg {
          width: 18px;
          height: 18px;
          color: #64cfff;
        }

        @keyframes languageFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        @keyframes languagePulse {
          0%, 100% { transform: scale(.88); opacity: .55; }
          50% { transform: scale(1.12); opacity: 1; }
        }

        @keyframes languageOrbit {
          from { rotate: 0deg; }
          to { rotate: 360deg; }
        }

        @keyframes languageOrbitReverse {
          from { rotate: 360deg; }
          to { rotate: 0deg; }
        }

        @keyframes languageAmbient {
          from { transform: scale(.85); opacity: .45; }
          to { transform: scale(1.15); opacity: .9; }
        }

        @keyframes languageTextShine {
          from { background-position: 0% center; }
          to { background-position: 200% center; }
        }

        @media (max-width: 1000px) {
          .ravan-site .languages-container {
            grid-template-columns: 1fr 1fr;
            gap: 15px;
          }

          .ravan-site .language-title {
            font-size: clamp(38px, 5vw, 55px);
          }

          .ravan-site .language-visual {
            max-width: 520px;
          }

          .ravan-site .language-card-side {
            right: -2%;
          }
        }

        @media (max-width: 760px) {
          .ravan-site .languages-showcase {
            padding: 75px 0 70px;
          }

          .ravan-site .languages-container {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .ravan-site .language-copy {
            max-width: 100%;
          }

          .ravan-site .language-title {
            font-size: clamp(40px, 9vw, 58px);
            letter-spacing: -2px;
          }

          .ravan-site .language-description {
            font-size: 15px;
          }

          .ravan-site .language-visual {
            width: 100%;
            max-width: 520px;
          }

          .ravan-site .language-coverage {
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .ravan-site .languages-showcase {
            padding: 60px 0;
          }

          .ravan-site .language-title {
            font-size: 39px;
          }

          .ravan-site .language-chip-list {
            gap: 8px;
          }

          .ravan-site .language-chip-item {
            padding: 8px 12px;
            font-size: 11px;
          }

          .ravan-site .language-visual {
            max-width: 390px;
          }

          .ravan-site .language-floating-card {
            padding: 9px 11px;
            gap: 7px;
          }

          .ravan-site .language-floating-card strong {
            font-size: 10px;
          }

          .ravan-site .language-floating-card small {
            font-size: 9px;
          }

          .ravan-site .language-card-side {
            display: none;
          }

          .ravan-site .language-coverage {
            gap: 15px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ravan-site .languages-showcase *,
          .ravan-site .languages-showcase::before {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <Container className="languages-container">
        {/* LEFT CONTENT */}
        <motion.div
          className="language-copy"
          initial={{ opacity: 0, x: -45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="language-eyebrow">
            <Globe2 />
            Global voice intelligence
          </div>

          <h2 className="language-title">
            Every accent.
            <span>Every market.</span>
          </h2>

          <p className="language-description">
            Speak your customers' language, wherever they are.
            JeevaAI understands regional accents and delivers
            natural conversations across 100+ languages — all
            from one intelligent voice platform.
          </p>

          <div className="language-chip-list">
            {languageChips.map((language, index) => (
              <motion.button
                type="button"
                key={language}
                className={`language-chip-item ${index === active ? 'active' : ''}`}
                aria-pressed={index === active}
                onClick={() => setActive(index)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.07,
                }}
              >
                {language}
              </motion.button>
            ))}
          </div>

          <div className="language-speech">
            <span className="language-wave" aria-hidden="true">
              {[0, 0.35, 0.6, 0.15, 0.5, 0.25, 0.7].map((delay) => (
                <i key={delay} style={{ animationDelay: `-${delay}s` }} />
              ))}
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3 }}
              >
                {GREETINGS[active % GREETINGS.length]}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="language-bottom-note">
            <Sparkles />
            Natural conversations. Local accents. Global reach.
          </div>

          <div className="language-coverage">
            <div className="language-coverage-item">
              <Languages />
              100+ languages
            </div>

            <div className="language-coverage-item">
              <AudioLines />
              Regional accents
            </div>

            <div className="language-coverage-item">
              <Radio />
              Always connected
            </div>
          </div>
        </motion.div>

        {/* RIGHT GLOBE VISUAL */}
        <motion.div
          className="language-visual"
          initial={{ opacity: 0, scale: 0.78 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        >
          <div className="language-globe-glow" />

          <div className="language-orbit one" />
          <div className="language-orbit two" />
          <div className="language-orbit three" />

          <canvas
            ref={canvasRef}
            className="language-canvas"
            role="img"
            aria-label="Animated digital globe showing global connectivity"
          />

          <div className="language-floating-card language-card-top">
            <Globe2 />
            <div>
              <strong>Global connectivity</strong>
              <small>
                <span className="language-live-dot" />
                Live network
              </small>
            </div>
          </div>

          <div className="language-floating-card language-card-bottom">
            <Languages />
            <div>
              <strong>100+ Languages</strong>
              <small>One intelligent platform</small>
            </div>
          </div>

          <div className="language-floating-card language-card-side">
            <AudioLines />
            <div>
              <strong>Voice intelligence</strong>
              <small>Natural conversations</small>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}