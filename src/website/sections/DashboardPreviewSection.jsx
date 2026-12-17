// import { useEffect, useState } from 'react';
// import { LayoutDashboard, Bot, PhoneCall, Megaphone, Hash, CreditCard, Timer, Smile, Radio, Plus, Search } from 'lucide-react';
// import Container from '../components/layout/Container';
// import SectionHeading from '../components/common/SectionHeading';
// import useReveal from '../hooks/useReveal';
// import { prefersReducedMotion } from '../hooks/useReducedMotion';
// import { WaveBars } from '../components/common/Waveform';
// import { dashboard } from '../data/featuresData';
// import DROP_IMG from '../../assets/water-drop.png';

// /* ---------- sample data (the numbers come from data/featuresData.js) ---------- */
// const NAV_ICONS = [LayoutDashboard, Bot, PhoneCall, Megaphone, Hash, CreditCard];
// const KPI_ICONS = [PhoneCall, Timer, Smile];
// const RANGES = {
//   Day: { line: 'M0 118C50 110 80 126 130 96S210 70 260 84 340 48 400 62 500 30 600 38', y: 38, note: 'Last 24 hours' },
//   Week: { line: 'M0 124C60 104 100 112 150 82S240 96 290 62 380 78 430 44 540 58 600 24', y: 24, note: 'Last 7 days' },
//   Month: { line: 'M0 130C70 112 96 124 150 90S230 100 280 66 380 84 440 40 540 50 600 16', y: 16, note: 'Last 30 days' },
// };

// /* counts a "2,481" / "87%" style value up once the preview is visible; other values (e.g. "1m 48s") show as-is */
// function useCountUp(text, run) {
//   const m = /^(\d[\d,]*)(%?)$/.exec(text);
//   const target = m ? Number(m[1].replace(/,/g, '')) : null;
//   const [v, setV] = useState(() => (target === null || prefersReducedMotion() ? target : 0));
//   useEffect(() => {
//     if (target === null || !run || prefersReducedMotion()) return undefined;
//     let raf; const t0 = performance.now();
//     const tick = (n) => {
//       const p = Math.min((n - t0) / 1600, 1);
//       setV(Math.round(target * (1 - Math.pow(1 - p, 4))));
//       if (p < 1) raf = requestAnimationFrame(tick);
//     };
//     raf = requestAnimationFrame(tick);
//     return () => cancelAnimationFrame(raf);
//   }, [target, run]);
//   if (target === null) return text;
//   return `${(v ?? target).toLocaleString('en-US')}${m[2]}`;
// }

// function Kpi({ icon: Icon, label, value, run, i }) {
//   const shown = useCountUp(value, run);
//   return (
//     <div className="dp-card dp-kpi dp-in" style={{ '--i': i }}>
//       <span className="dp-ic"><Icon size={15} /></span>
//       <small>{label}</small>
//       <b>{shown}</b>
//     </div>
//   );
// }

// export default function DashboardPreviewSection() {
//   const [stageRef, on] = useReveal();
//   const [range, setRange] = useState('Month');
//   const [live, setLive] = useState(3);

//   /* "live calls" drifts up and down while the preview is on screen (static if reduced motion) */
//   useEffect(() => {
//     if (!on || prefersReducedMotion()) return undefined;
//     const id = setInterval(() => setLive((n) => Math.max(2, Math.min(9, n + (Math.random() > 0.5 ? 1 : -1)))), 2600);
//     return () => clearInterval(id);
//   }, [on]);

//   const r = RANGES[range];

//   return (
//     <section id="product">
//       <style>{CSS}</style>
//       <Container>
//         <SectionHeading title="See the whole operation on one screen."
//           lead="Live volume, sentiment and every call in one dashboard, with the same agent on a caller’s phone. Sample data shown." />
//         <div ref={stageRef} className={`stage rv ${on ? 'on' : ''}`}>
//           <div className="dash">
//             <div className="bar"><i /><i /><i /></div>
//             <div className="dp">
//               <aside className="dp-side">
//                 <div className="dp-brand"><img src={DROP_IMG} alt="" width="26" height="26" />JEEVA</div>
//                 <div className="dp-lbl">Platform</div>
//                 {dashboard.nav.map((n, i) => {
//                   const Icon = NAV_ICONS[i % NAV_ICONS.length];
//                   return <span key={n} className={`dp-nav dp-in${i === 0 ? ' a' : ''}`} style={{ '--i': i }}><Icon size={15} />{n}</span>;
//                 })}
//                 <div className="dp-user"><i>AA</i><span>admin<em>Admin</em></span></div>
//               </aside>

//               <main className="dp-main">
//                 <div className="dp-top dp-in" style={{ '--i': 0 }}>
//                   <div>
//                     <h4>Good afternoon</h4>
//                     <p>Your agents handled <b>{dashboard.kpis[0][1]}</b> calls today with <b className="dp-ok">{dashboard.kpis[2][1]}</b> positive sentiment.</p>
//                   </div>
//                   <div className="dp-actions"><span className="dp-sq"><Search size={14} /></span><span className="dp-new"><Plus size={14} />New agent</span></div>
//                 </div>

//                 <div className="dp-kpis">
//                   {dashboard.kpis.map(([l, v], i) => <Kpi key={l} icon={KPI_ICONS[i % KPI_ICONS.length]} label={l} value={v} run={on} i={i + 1} />)}
//                   <div className="dp-card dp-kpi dp-livecard dp-in" style={{ '--i': dashboard.kpis.length + 1 }}>
//                     <span className="dp-ic"><Radio size={15} /></span><span className="dp-badge"><i />Live</span>
//                     <small>Live calls</small>
//                     <b key={live} className="dp-tick">{live}</b>
//                     <WaveBars count={16} />
//                   </div>
//                 </div>

//                 <div className="dp-panels">
//                   <div className="dp-card dp-chartcard dp-in" style={{ '--i': 6 }}>
//                     <div className="dp-ch-top">
//                       <div><strong>Usage trends</strong><small>{r.note}</small></div>
//                       <div className="dp-seg" role="group" aria-label="Range">
//                         {Object.keys(RANGES).map((k) => (
//                           <button key={k} type="button" aria-pressed={k === range} className={k === range ? 'on' : ''} onClick={() => setRange(k)}>{k}</button>
//                         ))}
//                       </div>
//                     </div>
//                     <div className="dp-plot">
//                       <svg viewBox="0 0 600 160" preserveAspectRatio="none" aria-hidden="true">
//                         <defs>
//                           <linearGradient id="dp-fill" x1="0" y1="0" x2="0" y2="1">
//                             <stop offset="0" stopColor="var(--c)" stopOpacity=".32" />
//                             <stop offset="1" stopColor="var(--c)" stopOpacity="0" />
//                           </linearGradient>
//                         </defs>
//                         {[40, 80, 120].map((y) => <line key={y} x1="0" x2="600" y1={y} y2={y} className="dp-grid" />)}
//                         <path key={`a${range}`} className="dp-area" d={`${r.line}V160H0Z`} fill="url(#dp-fill)" />
//                         <path key={`l${range}`} className="dp-line" d={r.line} pathLength="1" />
//                       </svg>
//                       <span key={`d${range}`} className="dp-dot" style={{ top: `${(r.y / 160) * 100}%` }} />
//                     </div>
//                   </div>

//                   <div className="dp-card dp-calls dp-in" style={{ '--i': 7 }}>
//                     <strong>Recent calls</strong>
//                     {dashboard.rows.map(([a, b, c, tone]) => (
//                       <div key={a} className="dp-row">
//                         <i>{a.charAt(0)}</i>
//                         <span>{a}</span>
//                         <em className={tone === 'pp' ? 'ok' : 'warn'}>{b}</em>
//                         <small>{c}</small>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </main>
//             </div>
//           </div>

       
//         </div>
//       </Container>
//     </section>
//   );
// }

// /* ---------- component styles (scoped to .ravan-site; they use the site tokens) ---------- */
// const CSS = `
// .ravan-site .dp{display:grid;grid-template-columns:188px minmax(0,1fr);min-height:440px;font-size:13px}
// .ravan-site .dp-side{padding:16px 12px;border-right:1px solid var(--line);display:flex;flex-direction:column;gap:2px;background:linear-gradient(180deg,var(--card-2),transparent)}
// .ravan-site .dp-brand{display:flex;align-items:center;gap:9px;margin:2px 8px 18px;font:600 13px var(--h);letter-spacing:.12em}
// .ravan-site .dp-brand img{width:26px;height:26px;object-fit:contain;filter:drop-shadow(0 0 8px var(--glow))}
// .ravan-site .dp-lbl{margin:0 10px 8px;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--mut)}
// .ravan-site .dp-nav{position:relative;display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:9px;color:var(--mut);transition:background .25s,color .25s}
// .ravan-site .dp-nav:hover{color:var(--fg);background:var(--c-soft)}
// .ravan-site .dp-nav.a{color:var(--fg);background:var(--c-soft)}
// .ravan-site .dp-nav.a svg{color:var(--c)}
// .ravan-site .dp-nav.a::before{content:"";position:absolute;left:-12px;top:8px;bottom:8px;width:3px;border-radius:0 3px 3px 0;background:var(--c)}
// .ravan-site .dp-user{margin-top:auto;display:flex;align-items:center;gap:9px;padding:10px 8px 0;border-top:1px solid var(--line)}
// .ravan-site .dp-user i{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font:600 10px var(--h);font-style:normal;background:var(--c-soft);color:var(--c);border:1px solid var(--line-2)}
// .ravan-site .dp-user span{display:flex;flex-direction:column;line-height:1.25;font-size:12px}
// .ravan-site .dp-user em{font-style:normal;font-size:10px;color:var(--mut)}

// .ravan-site .dp-main{padding:18px 20px 20px;min-width:0;position:relative;overflow:hidden}
// .ravan-site .dp-main::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 35%,var(--glow) 50%,transparent 65%);transform:translateX(-120%)}
// .ravan-site .stage.on .dp-main::after{animation:dp-sweep 2.4s .5s var(--ease) 1 both}
// .ravan-site .dp-top{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:16px}
// .ravan-site .dp-top h4{font:600 20px/1.2 var(--h);letter-spacing:-.03em;margin:0}
// .ravan-site .dp-top p{margin:4px 0 0;color:var(--mut);font-size:12.5px;line-height:1.5}
// .ravan-site .dp-top p b{color:var(--fg);font-weight:600}
// .ravan-site .dp-top p b.dp-ok{color:var(--ok)}
// .ravan-site .dp-actions{display:flex;gap:8px;flex-shrink:0}
// .ravan-site .dp-sq{width:32px;height:32px;border-radius:9px;display:grid;place-items:center;border:1px solid var(--line-2);color:var(--mut)}
// .ravan-site .dp-new{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border-radius:9px;font-weight:600;background:var(--c);color:var(--bg);box-shadow:0 6px 18px -6px var(--c)}

// .ravan-site .dp-card{border:1px solid var(--line);border-radius:14px;background:var(--card-2);transition:border-color .3s}
// .ravan-site .dp-card:hover{border-color:var(--line-2)}
// .ravan-site .dp-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}
// .ravan-site .dp-kpi{position:relative;padding:12px;display:flex;flex-direction:column;gap:2px;min-width:0}
// .ravan-site .dp-ic{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;margin-bottom:10px;background:var(--bg-2);border:1px solid var(--line);color:var(--mut)}
// .ravan-site .dp-kpi small{font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--mut)}
// .ravan-site .dp-kpi b{font:600 22px/1.2 var(--h);letter-spacing:-.03em;font-variant-numeric:tabular-nums}
// .ravan-site .dp-livecard{border-color:color-mix(in srgb,var(--c) 40%,transparent);background:linear-gradient(160deg,var(--c-soft),var(--card-2))}
// .ravan-site .dp-livecard .dp-ic{color:var(--c);background:var(--c-soft)}
// .ravan-site .dp-badge{position:absolute;top:12px;right:12px;display:inline-flex;align-items:center;gap:6px;font-size:9.5px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--c)}
// .ravan-site .dp-badge i{width:6px;height:6px;border-radius:50%;background:var(--c);box-shadow:0 0 0 0 var(--c);animation:rv-pl 1.8s infinite}
// .ravan-site .dp-livecard .bars{height:16px;margin-top:6px;gap:3px}
// .ravan-site .dp-tick{animation:dp-pop .45s var(--ease)}

// .ravan-site .dp-panels{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:10px;margin-top:10px}
// .ravan-site .dp-chartcard,.ravan-site .dp-calls{padding:14px;min-width:0}
// .ravan-site .dp-ch-top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap}
// .ravan-site .dp-ch-top strong,.ravan-site .dp-calls>strong{display:block;font:600 13px var(--h);letter-spacing:-.01em}
// .ravan-site .dp-ch-top small{color:var(--mut);font-size:11px}
// .ravan-site .dp-seg{display:inline-flex;padding:3px;gap:2px;border:1px solid var(--line);border-radius:9px;background:var(--bg-2)}
// .ravan-site .dp-seg button{min-height:0;padding:4px 10px;border:0;border-radius:7px;background:none;color:var(--mut);font:500 11.5px var(--b);cursor:pointer;transition:background .2s,color .2s}
// .ravan-site .dp-seg button.on{background:var(--c-soft);color:var(--c)}
// .ravan-site .dp-plot{position:relative;height:132px;margin-top:10px}
// .ravan-site .dp-plot svg{width:100%;height:100%;overflow:visible}
// .ravan-site .dp-grid{stroke:var(--line);stroke-width:1;vector-effect:non-scaling-stroke;stroke-dasharray:3 5}
// .ravan-site .dp-line{fill:none;stroke:var(--c);stroke-width:2.2;stroke-linecap:round;vector-effect:non-scaling-stroke;stroke-dasharray:1;stroke-dashoffset:0}
// .ravan-site .stage.on .dp-line{animation:dp-draw 1.8s .3s var(--ease) both}
// .ravan-site .stage.on .dp-area{animation:dp-fade 1.2s 1s ease both}
// .ravan-site .dp-dot{position:absolute;right:-4px;width:9px;height:9px;margin-top:-4.5px;border-radius:50%;background:var(--c);box-shadow:0 0 0 0 var(--c);animation:rv-pl 2s infinite,dp-fade .4s 1.6s both}

// .ravan-site .dp-calls{display:flex;flex-direction:column;gap:2px}
// .ravan-site .dp-row{display:grid;grid-template-columns:24px minmax(0,1fr) auto;column-gap:9px;align-items:center;padding:8px 0;border-top:1px solid var(--line);font-size:12px}
// .ravan-site .dp-calls>strong{margin-bottom:6px}
// .ravan-site .dp-row i{grid-row:span 2;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font:600 10px var(--h);font-style:normal;background:var(--bg-2);border:1px solid var(--line);color:var(--fg-2)}
// .ravan-site .dp-row span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--fg-2)}
// .ravan-site .dp-row em{font-style:normal;font-size:10.5px;font-weight:600;padding:2px 8px;border-radius:99px}
// .ravan-site .dp-row em.ok{color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,transparent)}
// .ravan-site .dp-row em.warn{color:var(--warn);background:color-mix(in srgb,var(--warn) 14%,transparent)}
// .ravan-site .dp-row small{grid-column:2/4;color:var(--mut);font-size:11px}

// .ravan-site .stage.on .dp-in{animation:dp-in .7s var(--ease) both;animation-delay:calc(var(--i,0) * 70ms + .15s)}
// @keyframes dp-in{from{opacity:0;transform:translateY(12px)}}
// @keyframes dp-draw{from{stroke-dashoffset:1}}
// @keyframes dp-fade{from{opacity:0}}
// @keyframes dp-pop{from{opacity:0;transform:translateY(6px) scale(.9)}}
// @keyframes dp-sweep{to{transform:translateX(120%)}}

// .ravan-site .stage{padding-bottom:236px;perspective:none}
// .ravan-site .stage .dash{transform:none !important;transition:none}
// .ravan-site .stage .phone{right:-18px;bottom:-4px;width:190px;transform:none;animation:none}

// @media(max-width:900px){
//   .ravan-site .stage{padding-bottom:0}
//   .ravan-site .dp{grid-template-columns:1fr;min-height:0}
//   .ravan-site .dp-side{display:none}
//   .ravan-site .dp-panels{grid-template-columns:1fr}
// }
// @media(max-width:520px){
//   .ravan-site .dp-top{flex-direction:column}
//   .ravan-site .dp-main{padding:16px 14px}
//   .ravan-site .dp-kpis{grid-template-columns:1fr 1fr}
// }
// `;




import { useEffect, useRef, useState } from 'react';
import { Phone } from 'lucide-react';
import Container from '../components/layout/Container';
import SectionHeading from '../components/common/SectionHeading';
import useReveal from '../hooks/useReveal';
import { WaveBars } from '../components/common/Waveform';
import { dashboard } from '../data/featuresData';

const CSS = `
/* light (default) + dark theme tokens */
.ravan-site .gx { --gx-bg: linear-gradient(160deg,#ffffff,#eef5f8); --gx-fg: #0b1f26; --gx-mut: #4b6672; --gx-acc: #0e7490; --gx-acc2: #0e7490; --gx-n1: #0b1f26; --gx-n2: #0e7490; --gx-line: rgba(14,116,144,.35); --gx-sweep: rgba(14,116,144,.10); --gx-glow: rgba(14,116,144,.18); --gx-shadow: rgba(11,31,38,.25); --gx-o1: rgba(14,116,144,.6); --gx-o2: rgba(22,163,74,.55); --gx-od: #0e7490; --gx-odg: rgba(14,116,144,.5); --gx-edge: 1px solid rgba(11,31,38,.1); }
.dark .ravan-site .gx { --gx-bg: radial-gradient(ellipse at 50% 45%, #0b4a58 0%, #061d26 50%, #03090d 100%); --gx-fg: #e6fbff; --gx-mut: #9ec3cc; --gx-acc: #22d3ee; --gx-acc2: #7fe3f2; --gx-n1: #fff; --gx-n2: #7fe3f2; --gx-line: rgba(127,227,242,.2); --gx-sweep: var(--gx-sweep); --gx-glow: rgba(34,211,238,.28); --gx-shadow: rgba(8,145,178,.6); --gx-o1: rgba(127,227,242,.35); --gx-o2: rgba(74,222,128,.35); --gx-od: #fff; --gx-odg: #22d3ee; --gx-edge: 0 solid transparent; }
.ravan-site .gx { position: relative; margin-top: 56px; border-radius: 40px; overflow: hidden; border: var(--gx-edge); padding: 12px 40px 0; color: var(--gx-fg); background: var(--gx-bg); box-shadow: 0 50px 100px -40px var(--gx-shadow); }
.ravan-site .gx::before { content: ""; position: absolute; inset: -50%; background: conic-gradient(from 0deg, transparent, rgba(34,211,238,.10), transparent 25%); animation: gx-spin 14s linear infinite; }
@keyframes gx-spin { to { transform: rotate(360deg); } }
.ravan-site .gx-grid { position: relative; display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1.15fr) minmax(0,1fr); gap: 24px; align-items: center; }
.ravan-site .gx-num { font-family: ui-monospace, 'SF Mono', Consolas, monospace; font-variant-numeric: tabular-nums; }
.ravan-site .gx-st { position: relative; padding: 22px 0; opacity: 0; transform: translateX(-30px); transition: .8s cubic-bezier(.2,.8,.2,1); transition-delay: calc(var(--i) * .2s + .3s); }
.ravan-site .gx.on .gx-st { opacity: 1; transform: none; }
.ravan-site .gx-st small { display: block; font: 600 12px var(--b); letter-spacing: .14em; text-transform: uppercase; color: var(--gx-acc2); }
.ravan-site .gx-st b { display: block; font-size: clamp(26px, 2.8vw, 40px); line-height: 1.05; font-weight: 700; background: linear-gradient(180deg, var(--gx-n1), var(--gx-n2)); -webkit-background-clip: text; background-clip: text; color: transparent; }
.ravan-site .gx-st::after { content: ""; position: absolute; left: 0; right: -40px; bottom: 6px; height: 1px; background: linear-gradient(90deg, var(--gx-acc), transparent); transform-origin: left; transform: scaleX(0); transition: transform 1.2s ease; transition-delay: calc(var(--i) * .2s + .9s); }
.ravan-site .gx.on .gx-st::after { transform: scaleX(1); }
.ravan-site .gx-st::before { content: ""; position: absolute; right: -40px; bottom: 3px; width: 7px; height: 7px; border-radius: 50%; background: var(--gx-acc); box-shadow: 0 0 12px var(--gx-acc); animation: gx-pulse 2s infinite; }
@keyframes gx-pulse { 50% { transform: scale(1.8); opacity: .4; } }
.ravan-site .gx-globe { position: relative; width: 100%; max-width: 470px; margin: 0 auto; aspect-ratio: 1; opacity: 0; transform: scale(.7); transition: 1.4s cubic-bezier(.2,.8,.2,1); }
.ravan-site .gx.on .gx-globe { opacity: 1; transform: none; }
.ravan-site .gx-globe canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.ravan-site .gx-globe::before { content: ""; position: absolute; inset: 8%; border-radius: 50%; background: radial-gradient(circle at 35% 30%, var(--gx-glow), transparent 62%); box-shadow: 0 0 90px var(--gx-glow); }
.ravan-site .gx-orb { position: absolute; inset: -4%; border: 1.5px solid var(--gx-o1); border-radius: 50%; transform: rotateX(72deg) rotate(0deg); animation: gx-orb 9s linear infinite; }
.ravan-site .gx-orb + .gx-orb { inset: 4%; transform: rotateX(72deg) rotateY(25deg); animation-duration: 14s; animation-direction: reverse; border-color: var(--gx-o2); }
.ravan-site .gx-orb i { position: absolute; top: -5px; left: 50%; width: 10px; height: 10px; border-radius: 50%; background: var(--gx-od); box-shadow: 0 0 14px 3px var(--gx-odg); }
@keyframes gx-orb { to { transform: rotateX(72deg) rotate(360deg); } }
.ravan-site .gx-side { display: grid; gap: 30px; }
.ravan-site .gx-feed { display: grid; gap: 14px; }
.ravan-site .gx-row { display: grid; grid-template-columns: 12px 1fr auto; gap: 12px; align-items: center; font-size: 15px; opacity: 0; transform: translateX(30px); transition: opacity .8s, transform .8s, color .4s; transition-delay: calc(var(--i) * .2s + .6s), calc(var(--i) * .2s + .6s), 0s; color: var(--gx-mut); }
.ravan-site .gx.on .gx-row { opacity: .55; transform: none; }
.ravan-site .gx.on .gx-row.hot { opacity: 1; color: var(--gx-fg); transition-delay: 0s; }
.ravan-site .gx-row i { width: 10px; height: 10px; border-radius: 50%; background: #4ade80; }
.ravan-site .gx-row.nn i { background: #fbbf24; }
.ravan-site .gx-row.hot i { box-shadow: 0 0 0 0 #4ade80; animation: gx-ping 1.4s infinite; }
@keyframes gx-ping { to { box-shadow: 0 0 0 10px transparent; } }
.ravan-site .gx-row em { font-style: normal; font-size: 13px; }
.ravan-site .gx-call { display: grid; grid-template-columns: 64px 1fr; gap: 14px 16px; align-items: center; opacity: 0; transition: opacity 1s 1.2s; }
.ravan-site .gx.on .gx-call { opacity: 1; }
.ravan-site .gx-av { position: relative; width: 64px; height: 64px; border-radius: 50%; display: grid; place-items: center; font: 700 24px var(--h); background: linear-gradient(135deg, #22d3ee, #0891b2); color: #fff; }
.ravan-site .gx-av::before, .ravan-site .gx-av::after { content: ""; position: absolute; inset: 0; border-radius: 50%; border: 2px solid var(--gx-acc); animation: gx-rip 2.4s ease-out infinite; }
.ravan-site .gx-av::after { animation-delay: 1.2s; }
@keyframes gx-rip { from { transform: scale(1); opacity: .8; } to { transform: scale(2.1); opacity: 0; } }
.ravan-site .gx-call small { color: var(--gx-acc2); font-size: 15px; }
.ravan-site .gx-call .bars { margin: 0; }
.ravan-site .gx-end { grid-column: 1 / -1; justify-self: start; padding: 8px 22px; border-radius: 30px; background: #ef4444; font-weight: 700; font-size: 14px; }
.ravan-site .gx-spark { position: relative; height: 80px; margin: 0 -40px; }
.ravan-site .gx-spark svg { width: 100%; height: 100%; display: block; }
.ravan-site .gx-spark .ln { fill: none; stroke: var(--gx-acc); stroke-width: 2.5; stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 3s ease 1s; filter: drop-shadow(0 0 6px var(--gx-acc)); }
.ravan-site .gx.on .gx-spark .ln { stroke-dashoffset: 0; }
.ravan-site .gx-spark .ar { opacity: 0; transition: opacity 1.5s 3s; } .ravan-site .gx.on .gx-spark .ar { opacity: 1; }
.ravan-site .gx-tick { position: relative; overflow: hidden; margin: 0 -40px; padding: 10px 0; border-top: 1px solid var(--gx-line); mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
.ravan-site .gx-tick div { display: flex; width: max-content; gap: 48px; animation: gx-marq 28s linear infinite; font-size: 14px; color: var(--gx-mut); white-space: nowrap; }
.ravan-site .gx-tick span::before { content: "●"; margin-right: 10px; color: #4ade80; font-size: 10px; }
.ravan-site .gx-tick span.nn::before { color: #fbbf24; }
@keyframes gx-marq { to { transform: translateX(-50%); } }
@media (max-width: 960px) { .ravan-site .gx { padding: 36px 22px 0; } .ravan-site .gx-grid { grid-template-columns: 1fr; } .ravan-site .gx-globe { order: -1; max-width: 360px; } .ravan-site .gx-st::before, .ravan-site .gx-st::after { display: none; } .ravan-site .gx-spark, .ravan-site .gx-tick { margin-left: -22px; margin-right: -22px; } }
@media (prefers-reduced-motion: reduce) { .ravan-site .gx *, .ravan-site .gx::before { animation: none !important; } }
`;

function useCount(to, go) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!go) return;
    let raf, t0;
    const step = (t) => { t0 = t0 || t; const k = Math.min((t - t0) / 2000, 1); setV(Math.round(to * (1 - (1 - k) ** 3))); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, go]);
  return v;
}

/* Rotating dot globe with live "call" pings. Reacts to the pointer. */
function Globe({ run }) {
  const cv = useRef(null);
  useEffect(() => {
    if (!run) return;
    const c = cv.current, ctx = c.getContext('2d'), S = 560, dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = c.height = S * dpr; ctx.scale(dpr, dpr);
    const N = 900, pts = Array.from({ length: N }, (_, i) => { const y = 1 - (2 * (i + .5)) / N; return [Math.asin(y), (i * 2.399963) % (Math.PI * 2)]; });
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stars = Array.from({ length: 22 }, () => ({ la: (Math.random() - .5) * 2.6, lo: Math.random() * 6.28, ph: Math.random() * 6.28, sp: .002 + Math.random() * .003, sz: 4 + Math.random() * 6 }));
    let rot = 0, tilt = .35, tt = .35, spd = .004, ts = .004, pings = [], last = 0, raf;
    const proj = (la, lo) => { const x = Math.cos(la) * Math.sin(lo + rot), y0 = Math.sin(la), z0 = Math.cos(la) * Math.cos(lo + rot); return [x, y0 * Math.cos(tilt) - z0 * Math.sin(tilt), y0 * Math.sin(tilt) + z0 * Math.cos(tilt)]; };
    const R = S * .43, mid = S / 2;
    const move = (e) => { const b = c.getBoundingClientRect(); tt = .35 + ((e.clientY - b.top) / b.height - .5) * .5; ts = .004 + ((e.clientX - b.left) / b.width - .5) * .012; };
    window.addEventListener('pointermove', move);
    const draw = (t) => {
      const dk = document.documentElement.classList.contains('dark'), rgb = dk ? '34,211,238' : '14,116,144', base = dk ? .25 : .4, back = dk ? .07 : .16;
      rot += spd; spd += (ts - spd) * .05; tilt += (tt - tilt) * .05;
      ctx.clearRect(0, 0, S, S);
      pts.forEach(([la, lo]) => { const [x, y, z] = proj(la, lo); ctx.fillStyle = z > 0 ? `rgba(${rgb},${base + z * (1 - base)})` : `rgba(${rgb},${back})`; ctx.beginPath(); ctx.arc(mid + x * R, mid - y * R, z > 0 ? 1.1 + z * 1.2 : .8, 0, 7); ctx.fill(); });
      stars.forEach((st) => {
        const [x, y, z] = proj(st.la, st.lo); if (z < .05) return;
        const k = Math.max(0, Math.sin(t * st.sp + st.ph)), sz = st.sz * k * (.5 + z * .5); if (sz < .6) return;
        ctx.save(); ctx.translate(mid + x * R, mid - y * R); ctx.globalAlpha = Math.min(1, k * 1.2);
        ctx.shadowBlur = 14; ctx.shadowColor = dk ? '#22d3ee' : 'rgba(14,116,144,.8)'; ctx.fillStyle = dk ? '#ffffff' : '#0e7490';
        ctx.beginPath(); ctx.moveTo(0, -sz); ctx.quadraticCurveTo(0, 0, sz, 0); ctx.quadraticCurveTo(0, 0, 0, sz); ctx.quadraticCurveTo(0, 0, -sz, 0); ctx.quadraticCurveTo(0, 0, 0, -sz); ctx.fill();
        ctx.restore();
      });
      if (t - last > 900 && pings.length < 6) { last = t; pings.push({ la: (Math.random() - .5) * 2.2, lo: Math.random() * 6.28 - rot, t0: t }); }
      pings = pings.filter((p) => t - p.t0 < 2600);
      pings.forEach((p) => { const [x, y, z] = proj(p.la, p.lo + rot * 0); if (z < 0) return; const k = (t - p.t0) / 2600, px = mid + x * R, py = mid - y * R; ctx.fillStyle = dk ? '#fff' : '#0b1f26'; ctx.beginPath(); ctx.arc(px, py, 3, 0, 7); ctx.fill(); ctx.strokeStyle = `rgba(74,222,128,${1 - k})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px, py, 4 + k * 34, 0, 7); ctx.stroke(); });
      raf = requestAnimationFrame(draw);
    };
    still ? draw(0) : (raf = requestAnimationFrame(draw));
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); };
  }, [run]);
  return <canvas ref={cv} aria-hidden="true" />;
}

export default function DashboardPreviewSection() {
  const [ref, on] = useReveal(0.2);
  const [hot, setHot] = useState(0);
  const [k0, k1, k2] = dashboard.kpis;
  const calls = useCount(parseInt(k0[1].replace(/\D/g, ''), 10), on);
  const pct = useCount(parseInt(k2[1], 10), on);
  useEffect(() => {
    if (!on) return;
    const a = setInterval(() => setHot((h) => (h + 1) % dashboard.rows.length), 2400);
    return () => { clearInterval(a); };
  }, [on]);
  const tick = [...dashboard.rows, ...dashboard.rows, ...dashboard.rows, ...dashboard.rows];

  return (
    <section id="product">
      <style>{CSS}</style>
      <Container>
        <SectionHeading title="See the whole operation on one screen."
          lead="Live volume, sentiment and every call in one dashboard, with the same agent on a caller’s phone. Sample data shown." />
        <div ref={ref} className={`gx ${on ? 'on' : ''}`}>
          <div className="gx-grid">
            <div>
              <div className="gx-st" style={{ '--i': 0 }}><small>{k0[0]}</small><b className="gx-num">{calls.toLocaleString()}</b></div>
              <div className="gx-st" style={{ '--i': 1 }}><small>{k1[0]}</small><b className="gx-num">{k1[1]}</b></div>
              <div className="gx-st" style={{ '--i': 2 }}><small>{k2[0]}</small><b className="gx-num">{pct}%</b></div>
            </div>
            <div className="gx-globe">
              <div className="gx-orb"><i /></div><div className="gx-orb"><i /></div>
              <Globe run={on} />
            </div>
            <div className="gx-side">
              <div className="gx-feed">
                {dashboard.rows.map(([a, b, c, tone], i) => (
                  <div key={a} className={`gx-row ${tone} ${hot === i ? 'hot' : ''}`} style={{ '--i': i }}><i /><span>{a}</span><em>{c}</em></div>
                ))}
              </div>
              <div className="gx-call">
                <div className="gx-av"><Phone size={26} /></div>
                <WaveBars count={24} />
                <div className="gx-end">End call</div>
              </div>
            </div>
          </div>
          <div className="gx-spark">
            <svg viewBox="0 0 1000 110" preserveAspectRatio="none" aria-hidden="true">
              <defs><linearGradient id="gxa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0e7490" stopOpacity=".3" /><stop offset="1" stopColor="#22d3ee" stopOpacity="0" /></linearGradient></defs>
              <path className="ar" fill="url(#gxa)" d="M0 100C100 85 150 95 230 65S380 75 460 45 620 60 700 20S860 40 1000 8V110H0Z" />
              <path className="ln" pathLength="1" d="M0 100C100 85 150 95 230 65S380 75 460 45 620 60 700 20S860 40 1000 8" />
            </svg>
          </div>
          <div className="gx-tick"><div>{tick.map(([a, b, c, tone], i) => <span key={i} className={tone}>{a} — {b} — {c}</span>)}</div></div>
        </div>
      </Container>
    </section>
  );
}