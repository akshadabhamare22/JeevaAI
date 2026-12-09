// import { useId } from 'react';

// // Glass sphere with a live flame. The parent sets --lvl (agent voice level) and --mic (your voice level) on this element.
// const SPARKS = [[28, 0, 3.4], [44, 1.1, 2.8], [58, .4, 3.8], [70, 1.9, 3], [36, 2.4, 4], [62, 2.9, 3.3], [50, .8, 4.2]];

// export default function DemoOrb({ status, speaking, fxRef }) {
//   const id = useId().replace(/:/g, '');
//   const cls = `tdm-orb ${status}${status === 'live' ? ' on' : ''}${speaking ? ' talk' : ''}`;
//   return (
//     <div className={cls} ref={fxRef} aria-hidden="true">
//       <i className="tdm-ring r1" /><i className="tdm-ring r2" /><i className="tdm-mic" /><i className="tdm-spin" />
//       <div className="tdm-glass">
//         <svg viewBox="0 0 200 200" className="tdm-flame">
//           <defs>
//             <radialGradient id={`c${id}`} cx="50%" cy="72%" r="62%">
//               <stop offset="0" stopColor="#fff2c2" /><stop offset=".35" stopColor="#ffb02e" />
//               <stop offset=".75" stopColor="#ff6a2b" /><stop offset="1" stopColor="#b3200a" />
//             </radialGradient>
//             <filter id={`w${id}`} x="-20%" y="-20%" width="140%" height="140%">
//               <feTurbulence type="fractalNoise" baseFrequency="0.018 0.045" numOctaves="2" seed="4">
//                 <animate attributeName="baseFrequency" dur="5s" values="0.018 0.045;0.028 0.065;0.018 0.045" repeatCount="indefinite" />
//               </feTurbulence>
//               <feDisplacementMap in="SourceGraphic" scale="22" />
//             </filter>
//             <filter id={`b${id}`}><feGaussianBlur stdDeviation="5" /></filter>
//           </defs>
//           <g filter={`url(#w${id})`} className="tdm-fl">
//             <path d="M100 18C112 52 150 72 150 118c0 34-22 60-50 60s-50-26-50-60c0-22 10-34 20-46 2 16 10 24 18 26-6-26 2-56 12-80z" fill={`url(#c${id})`} />
//             <path d="M100 74c8 24 32 38 32 64 0 20-14 34-32 34s-32-14-32-34c0-14 8-22 14-30 2 10 8 14 12 15-3-18 0-34 6-49z" fill="#ffd36b" opacity=".85" filter={`url(#b${id})`} />
//           </g>
//         </svg>
//         {SPARKS.map(([x, d, t], i) => <b key={i} className="tdm-sp" style={{ '--x': `${x}%`, '--d': `${d}s`, '--t': `${t}s` }} />)}
//         <span className="tdm-shine" />
//       </div>
//     </div>
//   );
// }





import { useId } from 'react';

export default function DemoOrb({ status, speaking, fxRef }) {
  const id = useId().replace(/:/g, '');
  const cls = `tdm-orb ${status}${status === 'live' ? ' on' : ''}${speaking ? ' talk' : ''}`;
  
  return (
    <div className={cls} ref={fxRef} aria-hidden="true">
      <i className="tdm-ring r1" />
      <i className="tdm-ring r2" />
      <i className="tdm-mic" />
      <i className="tdm-spin" />
      
      <div className="tdm-glass">
         {/* The actual core visual is now handled by CSS and the image/video */}
         <span className="tdm-shine" />
      </div>
    </div>
  );
}