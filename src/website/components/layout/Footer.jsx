// // import { useState } from 'react';
// // import { Link } from 'react-router-dom';
// // import { Mic, ArrowUpRight } from 'lucide-react';
// // import Container from './Container';
// // import { footerColumns } from '../../data/navigationData';
// // import LOGO_DROP from '../../../assets/water-drop.png';
// // import LOGO_TREE from '../../../assets/JeevaTree.png';

// // /* Exact same Logo from Navbar: water drop at rest, swirls into the tree on hover/focus */
// // function WaterLogo({ tree }) {
// //   return (
// //     <span className={`logo-orb ${tree ? 'is-tree' : 'is-drop'}`} aria-hidden="true">
// //       <span className="logo-swirl" />
// //       <span className="logo-layer logo-layer--drop">
// //         <img src={LOGO_DROP} alt="" className="logo-art logo-art--drop" />
// //       </span>
// //       <span className="logo-layer logo-layer--tree">
// //         <img src={LOGO_TREE} alt="" className="logo-art logo-art--tree" />
// //       </span>
// //     </span>
// //   );
// // }

// // export default function Footer() {
// //   const [hover, setHover] = useState(false);

// //   return (
// //     <footer className="jeeva-footer">
// //       <style>{`
// //         .ravan-site .jeeva-footer {
// //           position: relative;
// //           margin-top: 80px;
// //           padding-top: 48px;
// //           background:
// //             radial-gradient(ellipse at 50% 0%, rgba(19, 112, 169, .14), transparent 55%),
// //             linear-gradient(180deg, #04121e 0%, #020810 100%);
// //           border-top: 1px solid rgba(105, 202, 255, .14);
// //         }

// //         /* ============ NAVBAR LOGO ANIMATION (scoped to footer) ============ */
// //         .ravan-site .jeeva-footer .logo-orb {
// //           position: relative;
// //           width: 36px;
// //           height: 36px;
// //           flex-shrink: 0;
// //           display: inline-block;
// //           border-radius: 50%;
// //         }
// //         .ravan-site .jeeva-footer .logo-swirl {
// //           position: absolute;
// //           inset: -8px;
// //           border-radius: 50%;
// //           background: conic-gradient(from 0deg,
// //             transparent 0deg,
// //             rgba(0, 229, 255, .45) 70deg,
// //             transparent 150deg,
// //             rgba(72, 191, 255, .35) 230deg,
// //             transparent 320deg);
// //           filter: blur(3px);
// //           opacity: 0;
// //           transform: scale(.6);
// //           transition: opacity .35s ease, transform .55s ease;
// //           pointer-events: none;
// //         }
// //         .ravan-site .jeeva-footer .logo-layer {
// //           position: absolute;
// //           inset: 0;
// //           display: grid;
// //           place-items: center;
// //         }
// //         .ravan-site .jeeva-footer .logo-art {
// //           width: 100%;
// //           height: 100%;
// //           object-fit: contain;
// //           display: block;
// //           filter: drop-shadow(0 0 10px rgba(0, 229, 255, .45));
// //           transition: transform .6s cubic-bezier(.34, 1.4, .4, 1), opacity .5s ease, filter .5s ease;
// //         }
// //         /* Drop state */
// //         .ravan-site .jeeva-footer .logo-orb.is-drop .logo-layer--drop {
// //           opacity: 1;
// //           transform: scale(1) rotate(0deg);
// //         }
// //         .ravan-site .jeeva-footer .logo-orb.is-drop .logo-layer--tree {
// //           opacity: 0;
// //           transform: scale(.5) rotate(-40deg);
// //           pointer-events: none;
// //         }
// //         /* Tree state */
// //         .ravan-site .jeeva-footer .logo-orb.is-tree .logo-swirl {
// //           opacity: 1;
// //           transform: scale(1);
// //           animation: footerSwirlSpin 2.4s linear infinite;
// //         }
// //         .ravan-site .jeeva-footer .logo-orb.is-tree .logo-layer--drop {
// //           opacity: 0;
// //           transform: scale(1.45) rotate(140deg);
// //           pointer-events: none;
// //         }
// //         .ravan-site .jeeva-footer .logo-orb.is-tree .logo-layer--tree {
// //           opacity: 1;
// //           transform: scale(1.06) rotate(0deg);
// //           filter: drop-shadow(0 0 16px rgba(0, 229, 255, .8));
// //         }
// //         @keyframes footerSwirlSpin {
// //           from { transform: scale(1) rotate(0deg); }
// //           to   { transform: scale(1) rotate(360deg); }
// //         }

// //         /* ============ FOOTER CONTENT ============ */
// //         .ravan-site .jeeva-footer .footer-main {
// //           position: relative;
// //           z-index: 2;
// //           padding-bottom: 38px;
// //         }
// //         .ravan-site .jeeva-footer .footer-brand {
// //           display: inline-flex;
// //           align-items: center;
// //           gap: 10px;
// //           color: #f2f9ff;
// //           font-size: 24px;
// //           font-weight: 800;
// //           letter-spacing: -1px;
// //           text-decoration: none;
// //         }
// //         .ravan-site .jeeva-footer .footer-description {
// //           max-width: 330px;
// //           margin-top: 17px;
// //           color: #91a9bc;
// //           font-size: 14px;
// //           line-height: 1.9;
// //         }
// //         .ravan-site .jeeva-footer .footer-capabilities {
// //           display: inline-flex;
// //           align-items: center;
// //           gap: 9px;
// //           margin-top: 20px;
// //           color: #b7d7e9;
// //           font-size: 12px;
// //         }
// //         .ravan-site .jeeva-footer .footer-capabilities svg {
// //           color: #55caff;
// //         }

// //         .ravan-site .jeeva-footer .footer-column h4 {
// //           margin-bottom: 18px;
// //           color: #edf8ff;
// //           font-size: 14px;
// //           font-weight: 700;
// //         }
// //         .ravan-site .jeeva-footer .footer-column ul {
// //           display: flex;
// //           flex-direction: column;
// //           gap: 12px;
// //           list-style: none;
// //           padding: 0;
// //           margin: 0;
// //         }
// //         .ravan-site .jeeva-footer .footer-column a {
// //           display: inline-flex;
// //           align-items: center;
// //           gap: 5px;
// //           color: #8da5b8;
// //           font-size: 13px;
// //           text-decoration: none;
// //           transition: color .25s ease, transform .25s ease;
// //         }
// //         .ravan-site .jeeva-footer .footer-column a:hover {
// //           color: #70d6ff;
// //           transform: translateX(4px);
// //         }

// //         .ravan-site .jeeva-footer .footer-bottom {
// //           position: relative;
// //           z-index: 2;
// //           display: flex;
// //           justify-content: space-between;
// //           align-items: center;
// //           flex-wrap: wrap;
// //           gap: 14px;
// //           padding: 23px 0;
// //           border-top: 1px solid rgba(124, 187, 220, .16);
// //           color: #71899c;
// //           font-size: 12px;
// //         }
// //         .ravan-site .jeeva-footer .footer-bottom-right {
// //           color: #8caabd;
// //         }
// //         .ravan-site .jeeva-footer .footer-top-link {
// //           display: inline-flex;
// //           align-items: center;
// //           gap: 5px;
// //           color: #8bcff0;
// //           text-decoration: none;
// //           transition: color .2s ease;
// //         }
// //         .ravan-site .jeeva-footer .footer-top-link:hover {
// //           color: #fff;
// //         }

// //         @media (max-width: 640px) {
// //           .ravan-site .jeeva-footer {
// //             margin-top: 60px;
// //             padding-top: 34px;
// //           }
// //           .ravan-site .jeeva-footer .footer-main {
// //             padding-bottom: 28px;
// //           }
// //           .ravan-site .jeeva-footer .footer-bottom {
// //             align-items: flex-start;
// //             flex-direction: column;
// //           }
// //         }

// //         @media (prefers-reduced-motion: reduce) {
// //           .ravan-site .jeeva-footer .logo-swirl {
// //             animation: none !important;
// //           }
// //         }
// //       `}</style>

// //       <Container>
// //         <div className="footer-main grid w-full gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
// //           <div>
// //             <a
// //               className="footer-brand"
// //               href="#top"
// //               onMouseEnter={() => setHover(true)}
// //               onMouseLeave={() => setHover(false)}
// //               onFocus={() => setHover(true)}
// //               onBlur={() => setHover(false)}
// //             >
// //               <WaterLogo tree={hover} />
// //               JeevaAI
// //             </a>

// //             <p className="footer-description">
// //               Voice AI infrastructure for teams that live on the phone.
// //               Build, launch and review human-like voice agents.
// //             </p>

// //             <p className="footer-capabilities">
// //               <Mic size={15} />
// //               Inbound · Outbound · Web calls
// //             </p>
// //           </div>

// //           {footerColumns.map((col) => (
// //             <div key={col.title} className="footer-column">
// //               <h4>{col.title}</h4>
// //               <ul>
// //                 {col.links.map((l) => (
// //                   <li key={l.label}>
// //                     {l.to ? (
// //                       <Link to={l.to}>
// //                         {l.label}
// //                         <ArrowUpRight size={12} />
// //                       </Link>
// //                     ) : (
// //                       <a href={l.href}>
// //                         {l.label}
// //                         <ArrowUpRight size={12} />
// //                       </a>
// //                     )}
// //                   </li>
// //                 ))}
// //               </ul>
// //             </div>
// //           ))}
// //         </div>

// //         <div className="footer-bottom">
// //           <span>
// //             © {new Date().getFullYear()} JeevaAI. Voice AI infrastructure.
// //           </span>
// //           <span className="footer-bottom-right">
// //             Agents · Campaigns · Call intelligence
// //           </span>
// //           <a href="#top" className="footer-top-link">
// //             Back to top <ArrowUpRight size={13} />
// //           </a>
// //         </div>
// //       </Container>
// //     </footer>
// //   );
// // }




// // import { useState } from 'react';
// // import { Link } from 'react-router-dom';
// // import { Mic, ArrowUpRight } from 'lucide-react';
// // import Container from './Container';
// // import { footerColumns } from '../../data/navigationData';
// // import LOGO_DROP from '../../../assets/water-drop.png';
// // import LOGO_TREE from '../../../assets/JeevaTree.png';

// // /* Exact same Logo from Navbar: water drop at rest, swirls into the tree on hover/focus */
// // function WaterLogo({ tree }) {
// //   return (
// //     <span className={`logo-orb ${tree ? 'is-tree' : 'is-drop'}`} aria-hidden="true">
// //       <span className="logo-swirl" />
// //       <span className="logo-layer logo-layer--drop">
// //         <img src={LOGO_DROP} alt="" className="logo-art logo-art--drop" />
// //       </span>
// //       <span className="logo-layer logo-layer--tree">
// //         <img src={LOGO_TREE} alt="" className="logo-art logo-art--tree" />
// //       </span>
// //     </span>
// //   );
// // }

// // export default function Footer() {
// //   const [hover, setHover] = useState(false);

// //   return (
// //     <footer className="jeeva-footer">
// //       <style>{`
// //         .ravan-site .jeeva-footer {
// //           position: relative;
// //           margin-top: 80px;
// //           padding-top: 48px;
// //           background:
// //             radial-gradient(ellipse at 50% 0%, rgba(19, 112, 169, .14), transparent 55%),
// //             linear-gradient(180deg, #04121e 0%, #020810 100%);
// //           border-top: 1px solid rgba(105, 202, 255, .14);
// //         }

// //         /* ============ NAVBAR LOGO ANIMATION (scoped to footer) ============ */
// //         .ravan-site .jeeva-footer .logo-orb {
// //           position: relative;
// //           width: 36px;
// //           height: 36px;
// //           flex-shrink: 0;
// //           display: inline-block;
// //           border-radius: 50%;
// //         }
// //         .ravan-site .jeeva-footer .logo-swirl {
// //           position: absolute;
// //           inset: -8px;
// //           border-radius: 50%;
// //           background: conic-gradient(from 0deg,
// //             transparent 0deg,
// //             rgba(0, 229, 255, .45) 70deg,
// //             transparent 150deg,
// //             rgba(72, 191, 255, .35) 230deg,
// //             transparent 320deg);
// //           filter: blur(3px);
// //           opacity: 0;
// //           transform: scale(.6);
// //           transition: opacity .35s ease, transform .55s ease;
// //           pointer-events: none;
// //         }
// //         .ravan-site .jeeva-footer .logo-layer {
// //           position: absolute;
// //           inset: 0;
// //           display: grid;
// //           place-items: center;
// //         }
// //         .ravan-site .jeeva-footer .logo-art {
// //           width: 100%;
// //           height: 100%;
// //           object-fit: contain;
// //           display: block;
// //           filter: drop-shadow(0 0 10px rgba(0, 229, 255, .45));
// //           transition: transform .6s cubic-bezier(.34, 1.4, .4, 1), opacity .5s ease, filter .5s ease;
// //         }
// //         /* Drop state */
// //         .ravan-site .jeeva-footer .logo-orb.is-drop .logo-layer--drop {
// //           opacity: 1;
// //           transform: scale(1) rotate(0deg);
// //         }
// //         .ravan-site .jeeva-footer .logo-orb.is-drop .logo-layer--tree {
// //           opacity: 0;
// //           transform: scale(.5) rotate(-40deg);
// //           pointer-events: none;
// //         }
// //         /* Tree state */
// //         .ravan-site .jeeva-footer .logo-orb.is-tree .logo-swirl {
// //           opacity: 1;
// //           transform: scale(1);
// //           animation: footerSwirlSpin 2.4s linear infinite;
// //         }
// //         .ravan-site .jeeva-footer .logo-orb.is-tree .logo-layer--drop {
// //           opacity: 0;
// //           transform: scale(1.45) rotate(140deg);
// //           pointer-events: none;
// //         }
// //         .ravan-site .jeeva-footer .logo-orb.is-tree .logo-layer--tree {
// //           opacity: 1;
// //           transform: scale(1.06) rotate(0deg);
// //           filter: drop-shadow(0 0 16px rgba(0, 229, 255, .8));
// //         }
// //         @keyframes footerSwirlSpin {
// //           from { transform: scale(1) rotate(0deg); }
// //           to   { transform: scale(1) rotate(360deg); }
// //         }

// //         /* ============ FOOTER CONTENT ============ */
// //         .ravan-site .jeeva-footer .footer-main {
// //           position: relative;
// //           z-index: 2;
// //           padding-bottom: 38px;
// //         }
// //         .ravan-site .jeeva-footer .footer-brand {
// //           display: inline-flex;
// //           align-items: center;
// //           gap: 10px;
// //           color: #f2f9ff;
// //           font-size: 24px;
// //           font-weight: 800;
// //           letter-spacing: -1px;
// //           text-decoration: none;
// //         }
// //         .ravan-site .jeeva-footer .footer-description {
// //           max-width: 330px;
// //           margin-top: 17px;
// //           color: #91a9bc;
// //           font-size: 14px;
// //           line-height: 1.9;
// //         }
// //         .ravan-site .jeeva-footer .footer-capabilities {
// //           display: inline-flex;
// //           align-items: center;
// //           gap: 9px;
// //           margin-top: 20px;
// //           color: #b7d7e9;
// //           font-size: 12px;
// //         }
// //         .ravan-site .jeeva-footer .footer-capabilities svg {
// //           color: #55caff;
// //         }

// //         .ravan-site .jeeva-footer .footer-column h4 {
// //           margin-bottom: 18px;
// //           color: #edf8ff;
// //           font-size: 14px;
// //           font-weight: 700;
// //         }
// //         .ravan-site .jeeva-footer .footer-column ul {
// //           display: flex;
// //           flex-direction: column;
// //           gap: 12px;
// //           list-style: none;
// //           padding: 0;
// //           margin: 0;
// //         }
// //         .ravan-site .jeeva-footer .footer-column a {
// //           display: inline-flex;
// //           align-items: center;
// //           gap: 5px;
// //           color: #8da5b8;
// //           font-size: 13px;
// //           text-decoration: none;
// //           transition: color .25s ease, transform .25s ease;
// //         }
// //         .ravan-site .jeeva-footer .footer-column a:hover {
// //           color: #70d6ff;
// //           transform: translateX(4px);
// //         }

// //         .ravan-site .jeeva-footer .footer-bottom {
// //           position: relative;
// //           z-index: 2;
// //           display: flex;
// //           justify-content: space-between;
// //           align-items: center;
// //           flex-wrap: wrap;
// //           gap: 14px;
// //           padding: 23px 0;
// //           border-top: 1px solid rgba(124, 187, 220, .16);
// //           color: #71899c;
// //           font-size: 12px;
// //         }
// //         .ravan-site .jeeva-footer .footer-bottom-right {
// //           color: #8caabd;
// //         }
// //         .ravan-site .jeeva-footer .footer-top-link {
// //           display: inline-flex;
// //           align-items: center;
// //           gap: 5px;
// //           color: #8bcff0;
// //           text-decoration: none;
// //           transition: color .2s ease;
// //         }
// //         .ravan-site .jeeva-footer .footer-top-link:hover {
// //           color: #fff;
// //         }

// //         @media (max-width: 640px) {
// //           .ravan-site .jeeva-footer {
// //             margin-top: 60px;
// //             padding-top: 34px;
// //           }
// //           .ravan-site .jeeva-footer .footer-main {
// //             padding-bottom: 28px;
// //           }
// //           .ravan-site .jeeva-footer .footer-bottom {
// //             align-items: flex-start;
// //             flex-direction: column;
// //           }
// //         }

// //         @media (prefers-reduced-motion: reduce) {
// //           .ravan-site .jeeva-footer .logo-swirl {
// //             animation: none !important;
// //           }
// //         }
// //       `}</style>

// //       <Container>
// //         <div className="footer-main grid w-full gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
// //           <div>
// //             <a
// //               className="footer-brand"
// //               href="#top"
// //               onMouseEnter={() => setHover(true)}
// //               onMouseLeave={() => setHover(false)}
// //               onFocus={() => setHover(true)}
// //               onBlur={() => setHover(false)}
// //             >
// //               <WaterLogo tree={hover} />
// //               <span style={{ fontFamily: '"Elsie Swash Caps", serif', fontWeight: 900, fontSize: 28, lineHeight: 1.2 }}>
// //                 JeevaAI
// //               </span>
// //             </a>

// //             <p className="footer-description">
// //               Voice AI infrastructure for teams that live on the phone.
// //               Build, launch and review human-like voice agents.
// //             </p>

// //             <p className="footer-capabilities">
// //               <Mic size={15} />
// //               Inbound · Outbound · Web calls
// //             </p>
// //           </div>

// //           {footerColumns.map((col) => (
// //             <div key={col.title} className="footer-column">
// //               <h4>{col.title}</h4>
// //               <ul>
// //                 {col.links.map((l) => (
// //                   <li key={l.label}>
// //                     {l.to ? (
// //                       <Link to={l.to}>
// //                         {l.label}
// //                         <ArrowUpRight size={12} />
// //                       </Link>
// //                     ) : (
// //                       <a href={l.href}>
// //                         {l.label}
// //                         <ArrowUpRight size={12} />
// //                       </a>
// //                     )}
// //                   </li>
// //                 ))}
// //               </ul>
// //             </div>
// //           ))}
// //         </div>

// //         <div className="footer-bottom">
// //           <span>
// //             © {new Date().getFullYear()} JeevaAI. Voice AI infrastructure.
// //           </span>
// //           <span className="footer-bottom-right">
// //             Agents · Campaigns · Call intelligence
// //           </span>
// //           <a href="#top" className="footer-top-link">
// //             Back to top <ArrowUpRight size={13} />
// //           </a>
// //         </div>
// //       </Container>
// //     </footer>
// //   );
// // }


// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { Mic, ArrowUpRight, Mail } from "lucide-react";
// import { FaInstagram, FaYoutube } from "react-icons/fa";

// import Container from "./Container";
// import { footerColumns } from "../../data/navigationData";

// import LOGO_DROP from "../../../assets/water-drop.png";
// import LOGO_TREE from "../../../assets/JeevaTree.png";

// function WaterLogo({ tree }) {
//   return (
//     <span
//       className={`logo-orb ${tree ? "is-tree" : "is-drop"}`}
//       aria-hidden="true"
//     >
//       <span className="logo-swirl" />

//       <span className="logo-layer logo-layer--drop">
//         <img src={LOGO_DROP} alt="" className="logo-art logo-art--drop" />
//       </span>

//       <span className="logo-layer logo-layer--tree">
//         <img src={LOGO_TREE} alt="" className="logo-art logo-art--tree" />
//       </span>
//     </span>
//   );
// }

// export default function Footer() {
//   const [hover, setHover] = useState(false);

//   return (
//     <footer className="jeeva-footer">
//       <style>{`
//         .ravan-site .jeeva-footer {
//           position: relative;
//           margin-top: 80px;
//           padding-top: 48px;
//           background:
//             radial-gradient(ellipse at 50% 0%, rgba(19, 112, 169, .14), transparent 55%),
//             linear-gradient(180deg, #04121e 0%, #020810 100%);
//           border-top: 1px solid rgba(105, 202, 255, .14);
//           overflow: hidden;
//           width: 100%;
//         }

//         /* LOGO ANIMATION */

//         .ravan-site .jeeva-footer .logo-orb {
//           position: relative;
//           width: 36px;
//           height: 36px;
//           flex-shrink: 0;
//           display: inline-block;
//           border-radius: 50%;
//         }

//         .ravan-site .jeeva-footer .logo-swirl {
//           position: absolute;
//           inset: -8px;
//           border-radius: 50%;
//           background: conic-gradient(
//             from 0deg,
//             transparent 0deg,
//             rgba(0, 229, 255, .45) 70deg,
//             transparent 150deg,
//             rgba(72, 191, 255, .35) 230deg,
//             transparent 320deg
//           );
//           filter: blur(3px);
//           opacity: 0;
//           transform: scale(.6);
//           transition: opacity .35s ease, transform .55s ease;
//           pointer-events: none;
//         }

//         .ravan-site .jeeva-footer .logo-layer {
//           position: absolute;
//           inset: 0;
//           display: grid;
//           place-items: center;
//           transition: opacity .5s ease, transform .6s ease;
//         }

//         .ravan-site .jeeva-footer .logo-art {
//           width: 100%;
//           height: 100%;
//           object-fit: contain;
//           display: block;
//           filter: drop-shadow(0 0 10px rgba(0, 229, 255, .45));
//           transition: transform .6s cubic-bezier(.34, 1.4, .4, 1), opacity .5s ease, filter .5s ease;
//         }

//         .ravan-site .jeeva-footer .logo-orb.is-drop .logo-layer--drop {
//           opacity: 1;
//           transform: scale(1) rotate(0deg);
//         }

//         .ravan-site .jeeva-footer .logo-orb.is-drop .logo-layer--tree {
//           opacity: 0;
//           transform: scale(.5) rotate(-40deg);
//           pointer-events: none;
//         }

//         .ravan-site .jeeva-footer .logo-orb.is-tree .logo-swirl {
//           opacity: 1;
//           transform: scale(1);
//           animation: footerSwirlSpin 2.4s linear infinite;
//         }

//         .ravan-site .jeeva-footer .logo-orb.is-tree .logo-layer--drop {
//           opacity: 0;
//           transform: scale(1.45) rotate(140deg);
//           pointer-events: none;
//         }

//         .ravan-site .jeeva-footer .logo-orb.is-tree .logo-layer--tree {
//           opacity: 1;
//           transform: scale(1.06) rotate(0deg);
//           filter: drop-shadow(0 0 16px rgba(0, 229, 255, .8));
//         }

//         @keyframes footerSwirlSpin {
//           from { transform: scale(1) rotate(0deg); }
//           to { transform: scale(1) rotate(360deg); }
//         }

//         /* FOOTER CONTENT */

//         .ravan-site .jeeva-footer .footer-main {
//           position: relative;
//           z-index: 2;
//           padding-bottom: 38px;
//         }

//         .ravan-site .jeeva-footer .footer-brand {
//           display: inline-flex;
//           align-items: center;
//           gap: 10px;
//           color: #f2f9ff;
//           font-size: 24px;
//           font-weight: 800;
//           letter-spacing: -1px;
//           text-decoration: none;
//         }

//         .ravan-site .jeeva-footer .footer-description {
//           max-width: 330px;
//           margin-top: 17px;
//           color: #91a9bc;
//           font-size: 14px;
//           line-height: 1.9;
//         }

//         .ravan-site .jeeva-footer .footer-capabilities {
//           display: inline-flex;
//           align-items: center;
//           flex-wrap: wrap;
//           gap: 9px;
//           margin-top: 20px;
//           color: #b7d7e9;
//           font-size: 12px;
//         }

//         .ravan-site .jeeva-footer .footer-capabilities svg {
//           color: #55caff;
//           flex-shrink: 0;
//         }

//         .ravan-site .jeeva-footer .footer-column {
//           min-width: 0;
//         }

//         .ravan-site .jeeva-footer .footer-column h4 {
//           margin-bottom: 18px;
//           color: #edf8ff;
//           font-size: 14px;
//           font-weight: 700;
//         }

//         .ravan-site .jeeva-footer .footer-column ul {
//           display: flex;
//           flex-direction: column;
//           gap: 12px;
//           list-style: none;
//           padding: 0;
//           margin: 0;
//         }

//         .ravan-site .jeeva-footer .footer-column a {
//           display: inline-flex;
//           align-items: center;
//           gap: 5px;
//           color: #8da5b8;
//           font-size: 13px;
//           text-decoration: none;
//           transition: color .25s ease, transform .25s ease;
//           overflow-wrap: anywhere;
//         }

//         .ravan-site .jeeva-footer .footer-column a:hover {
//           color: #70d6ff;
//           transform: translateX(4px);
//         }

//         /* SOCIAL LINKS */

//         .ravan-site .jeeva-footer .footer-socials {
//           display: flex;
//           align-items: center;
//           flex-wrap: wrap;
//           gap: 10px;
//           margin-top: 22px;
//         }

//         .ravan-site .jeeva-footer .footer-socials a {
//           width: 38px;
//           height: 38px;
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           border: 1px solid rgba(105, 202, 255, .22);
//           border-radius: 50%;
//           color: #8bcff0;
//           background: rgba(105, 202, 255, .04);
//           transition: all .3s ease;
//           text-decoration: none;
//         }

//         .ravan-site .jeeva-footer .footer-socials a:hover {
//           color: #04121e;
//           background: #70d6ff;
//           border-color: #70d6ff;
//           transform: translateY(-3px);
//           box-shadow: 0 0 18px rgba(85, 202, 255, .2);
//         }

//         /* CONTACT */

//         .ravan-site .jeeva-footer .footer-contact {
//           display: flex;
//           align-items: flex-start;
//           gap: 10px;
//           margin-top: 20px;
//           color: #8da5b8;
//           font-size: 13px;
//           min-width: 0;
//         }

//         .ravan-site .jeeva-footer .footer-contact svg {
//           flex-shrink: 0;
//           color: #55caff;
//           margin-top: 2px;
//         }

//         .ravan-site .jeeva-footer .footer-contact a {
//           color: #8da5b8;
//           text-decoration: none;
//           overflow-wrap: anywhere;
//           transition: color .25s ease;
//         }

//         .ravan-site .jeeva-footer .footer-contact a:hover {
//           color: #70d6ff;
//         }

//         /* BOTTOM FOOTER */

//         .ravan-site .jeeva-footer .footer-bottom {
//           position: relative;
//           z-index: 2;
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           flex-wrap: wrap;
//           gap: 14px;
//           padding: 23px 0;
//           border-top: 1px solid rgba(124, 187, 220, .16);
//           color: #71899c;
//           font-size: 12px;
//         }

//         .ravan-site .jeeva-footer .footer-bottom-right {
//           color: #8caabd;
//         }

//         .ravan-site .jeeva-footer .footer-top-link {
//           display: inline-flex;
//           align-items: center;
//           gap: 5px;
//           color: #8bcff0;
//           text-decoration: none;
//           transition: color .2s ease;
//         }

//         .ravan-site .jeeva-footer .footer-top-link:hover {
//           color: #fff;
//         }

//         /* TABLET */

//         @media (max-width: 900px) {
//           .ravan-site .jeeva-footer {
//             margin-top: 65px;
//           }

//           .ravan-site .jeeva-footer .footer-main {
//             gap: 36px 28px;
//           }
//         }

//         /* MOBILE */

//         @media (max-width: 640px) {
//           .ravan-site .jeeva-footer {
//             margin-top: 50px;
//             padding-top: 34px;
//           }

//           .ravan-site .jeeva-footer .footer-main {
//             padding-bottom: 28px;
//             gap: 32px;
//           }

//           .ravan-site .jeeva-footer .footer-description {
//             max-width: 100%;
//             font-size: 13px;
//           }

//           .ravan-site .jeeva-footer .footer-column h4 {
//             margin-bottom: 14px;
//           }

//           .ravan-site .jeeva-footer .footer-column ul {
//             gap: 11px;
//           }

//           .ravan-site .jeeva-footer .footer-bottom {
//             align-items: flex-start;
//             flex-direction: column;
//             gap: 12px;
//             padding: 20px 0;
//           }
//         }

//         /* SMALL MOBILE */

//         @media (max-width: 380px) {
//           .ravan-site .jeeva-footer .footer-brand {
//             font-size: 21px;
//           }

//           .ravan-site .jeeva-footer .footer-description {
//             font-size: 12px;
//           }

//           .ravan-site .jeeva-footer .footer-bottom {
//             font-size: 11px;
//           }
//         }

//         /* REDUCED MOTION */

//         @media (prefers-reduced-motion: reduce) {
//           .ravan-site .jeeva-footer *,
//           .ravan-site .jeeva-footer *::before,
//           .ravan-site .jeeva-footer *::after {
//             animation-duration: .01ms !important;
//             animation-iteration-count: 1 !important;
//             scroll-behavior: auto !important;
//             transition-duration: .01ms !important;
//           }
//         }
//       `}</style>

//       <Container>
//         {/* MAIN FOOTER */}
//         <div className="footer-main grid w-full grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)] lg:gap-8">

//           {/* BRAND */}
//           <div className="min-w-0">
//             <a
//               className="footer-brand"
//               href="#top"
//               onMouseEnter={() => setHover(true)}
//               onMouseLeave={() => setHover(false)}
//               onFocus={() => setHover(true)}
//               onBlur={() => setHover(false)}
//             >
//               <WaterLogo tree={hover} />

//               <span
//                 style={{
//                   fontFamily: '"Elsie Swash Caps", serif',
//                   fontWeight: 900,
//                   fontSize: 28,
//                   lineHeight: 1.2,
//                 }}
//               >
//                 JeevaAI
//               </span>
//             </a>

//             <p className="footer-description">
//               Voice AI infrastructure for teams that live on the phone.
//               Build, launch and review human-like voice agents.
//             </p>

//             <p className="footer-capabilities">
//               <Mic size={15} />
//               Inbound · Outbound · Web calls
//             </p>

//             {/* SOCIAL LINKS */}
//             <div className="footer-socials">
//               <a
//                 href="https://www.instagram.com/jeeva_ai_?utm_source=qr&jplx=MWVndGI1dXpmdWowMw=="
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label="JeevaAI Instagram"
//                 title="Instagram"
//               >
//                 <FaInstagram size={19} />
//               </a>

//               <a
//                 href="https://www.youtube.com/@JeevaAi-j1c"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label="JeevaAI YouTube"
//                 title="YouTube"
//               >
//                 <FaYoutube size={20} />
//               </a>
//             </div>

//             {/* EMAIL */}
//             <div className="footer-contact">
//               <Mail size={16} />
//               <a
//                 href="https://mail.google.com/mail/?view=cm&fs=1&to=jeeva.voiceai@gmail.com"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 jeeva.voiceai@gmail.com
//               </a>
//             </div>
//           </div>

//           {/* NAVIGATION COLUMNS */}
//           {footerColumns.map((col) => (
//             <div key={col.title} className="footer-column">
//               <h4>{col.title}</h4>

//               <ul>
//                 {col.links.map((l) => (
//                   <li key={l.label}>
//                     {l.to ? (
//                       <Link to={l.to}>
//                         {l.label}
//                         <ArrowUpRight size={12} />
//                       </Link>
//                     ) : (
//                       <a href={l.href}>
//                         {l.label}
//                         <ArrowUpRight size={12} />
//                       </a>
//                     )}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>

//         {/* BOTTOM FOOTER */}
//         <div className="footer-bottom">
//           <span>
//             © {new Date().getFullYear()} JeevaAI. Voice AI infrastructure.
//           </span>

//           <span className="footer-bottom-right">
//             Agents · Campaigns · Call intelligence
//           </span>

//           <a href="#top" className="footer-top-link">
//             Back to top <ArrowUpRight size={13} />
//           </a>
//         </div>
//       </Container>
//     </footer>
//   );
// }




import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mic,
  ArrowUpRight,
  Mail,
  Phone,
} from "lucide-react";
import {
  FaInstagram,
  FaYoutube,
  FaFacebookF,
} from "react-icons/fa";

import Container from "./Container";
import { footerColumns } from "../../data/navigationData";

import LOGO_DROP from "../../../assets/water-drop.png";
import LOGO_TREE from "../../../assets/JeevaTree.png";

function WaterLogo({ tree }) {
  return (
    <span
      className={`logo-orb ${tree ? "is-tree" : "is-drop"}`}
      aria-hidden="true"
    >
      <span className="logo-swirl" />

      <span className="logo-layer logo-layer--drop">
        <img src={LOGO_DROP} alt="" className="logo-art" />
      </span>

      <span className="logo-layer logo-layer--tree">
        <img src={LOGO_TREE} alt="" className="logo-art" />
      </span>
    </span>
  );
}

export default function Footer() {
  const [hover, setHover] = useState(false);

  const socialLinks = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/jeeva_ai_?utm_source=qr&jplx=MWVndGI1dXpmdWowMw==",
      icon: <FaInstagram size={19} />,
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/@JeevaAi-j1c",
      icon: <FaYoutube size={20} />,
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/share/19mo1x83nk/?mibextid=wwXIfr",
      icon: <FaFacebookF size={17} />,
    },
  ];

  return (
    <footer className="jeeva-footer">
      <style>{`
        .ravan-site .jeeva-footer {
          position: relative;
          margin-top: 80px;
          padding-top: 48px;
          background:
            radial-gradient(ellipse at 50% 0%, rgba(19,112,169,.14), transparent 55%),
            linear-gradient(180deg, #04121e 0%, #020810 100%);
          border-top: 1px solid rgba(105,202,255,.14);
          overflow: hidden;
          width: 100%;
        }

        /* LOGO ANIMATION */

        .ravan-site .jeeva-footer .logo-orb {
          position: relative;
          width: 36px;
          height: 36px;
          flex-shrink: 0;
          display: inline-block;
          border-radius: 50%;
        }

        .ravan-site .jeeva-footer .logo-swirl {
          position: absolute;
          inset: -8px;
          border-radius: 50%;
          background: conic-gradient(
            from 0deg,
            transparent 0deg,
            rgba(0,229,255,.45) 70deg,
            transparent 150deg,
            rgba(72,191,255,.35) 230deg,
            transparent 320deg
          );
          filter: blur(3px);
          opacity: 0;
          transform: scale(.6);
          transition: opacity .35s ease, transform .55s ease;
          pointer-events: none;
        }

        .ravan-site .jeeva-footer .logo-layer {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          transition: opacity .5s ease, transform .6s ease;
        }

        .ravan-site .jeeva-footer .logo-art {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          filter: drop-shadow(0 0 10px rgba(0,229,255,.45));
          transition: transform .6s cubic-bezier(.34,1.4,.4,1),
            opacity .5s ease, filter .5s ease;
        }

        .ravan-site .jeeva-footer .logo-orb.is-drop .logo-layer--drop {
          opacity: 1;
          transform: scale(1) rotate(0deg);
        }

        .ravan-site .jeeva-footer .logo-orb.is-drop .logo-layer--tree {
          opacity: 0;
          transform: scale(.5) rotate(-40deg);
          pointer-events: none;
        }

        .ravan-site .jeeva-footer .logo-orb.is-tree .logo-swirl {
          opacity: 1;
          transform: scale(1);
          animation: footerSwirlSpin 2.4s linear infinite;
        }

        .ravan-site .jeeva-footer .logo-orb.is-tree .logo-layer--drop {
          opacity: 0;
          transform: scale(1.45) rotate(140deg);
          pointer-events: none;
        }

        .ravan-site .jeeva-footer .logo-orb.is-tree .logo-layer--tree {
          opacity: 1;
          transform: scale(1.06);
          filter: drop-shadow(0 0 16px rgba(0,229,255,.8));
        }

        @keyframes footerSwirlSpin {
          from { transform: scale(1) rotate(0deg); }
          to { transform: scale(1) rotate(360deg); }
        }

        /* FOOTER CONTENT */

        .ravan-site .jeeva-footer .footer-main {
          position: relative;
          z-index: 2;
          padding-bottom: 38px;
        }

        .ravan-site .jeeva-footer .footer-brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #f2f9ff;
          font-size: 24px;
          font-weight: 800;
          letter-spacing: -1px;
          text-decoration: none;
        }

        .ravan-site .jeeva-footer .footer-description {
          max-width: 330px;
          margin-top: 17px;
          color: #91a9bc;
          font-size: 14px;
          line-height: 1.9;
        }

        .ravan-site .jeeva-footer .footer-capabilities {
          display: inline-flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 9px;
          margin-top: 20px;
          color: #b7d7e9;
          font-size: 12px;
        }

        .ravan-site .jeeva-footer .footer-capabilities svg,
        .ravan-site .jeeva-footer .footer-contact svg {
          color: #55caff;
          flex-shrink: 0;
        }

        .ravan-site .jeeva-footer .footer-column {
          min-width: 0;
        }

        .ravan-site .jeeva-footer .footer-column h4 {
          margin-bottom: 18px;
          color: #edf8ff;
          font-size: 14px;
          font-weight: 700;
        }

        .ravan-site .jeeva-footer .footer-column ul {
          display: flex;
          flex-direction: column;
          gap: 12px;
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .ravan-site .jeeva-footer .footer-column a {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          color: #8da5b8;
          font-size: 13px;
          text-decoration: none;
          transition: color .25s ease, transform .25s ease;
          overflow-wrap: anywhere;
        }

        .ravan-site .jeeva-footer .footer-column a:hover {
          color: #70d6ff;
          transform: translateX(4px);
        }

        /* SOCIAL LINKS */

        .ravan-site .jeeva-footer .footer-socials {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 22px;
        }

        .ravan-site .jeeva-footer .footer-socials a {
          width: 38px;
          height: 38px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(105,202,255,.22);
          border-radius: 50%;
          color: #8bcff0;
          background: rgba(105,202,255,.04);
          transition: all .3s ease;
          text-decoration: none;
        }

        .ravan-site .jeeva-footer .footer-socials a:hover {
          color: #04121e;
          background: #70d6ff;
          border-color: #70d6ff;
          transform: translateY(-3px);
          box-shadow: 0 0 18px rgba(85,202,255,.2);
        }

        /* CONTACT DETAILS */

        .ravan-site .jeeva-footer .footer-contact {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-top: 18px;
          color: #8da5b8;
          font-size: 13px;
          min-width: 0;
        }

        .ravan-site .jeeva-footer .footer-contact a {
          color: #8da5b8;
          text-decoration: none;
          overflow-wrap: anywhere;
          transition: color .25s ease;
        }

        .ravan-site .jeeva-footer .footer-contact a:hover {
          color: #70d6ff;
        }

        /* BOTTOM FOOTER */

        .ravan-site .jeeva-footer .footer-bottom {
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 14px;
          padding: 23px 0;
          border-top: 1px solid rgba(124,187,220,.16);
          color: #71899c;
          font-size: 12px;
        }

        .ravan-site .jeeva-footer .footer-bottom-right {
          color: #8caabd;
        }

        .ravan-site .jeeva-footer .footer-top-link {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          color: #8bcff0;
          text-decoration: none;
          transition: color .2s ease;
        }

        .ravan-site .jeeva-footer .footer-top-link:hover {
          color: #fff;
        }

        /* TABLET */

        @media (max-width: 900px) {
          .ravan-site .jeeva-footer {
            margin-top: 65px;
          }

          .ravan-site .jeeva-footer .footer-main {
            gap: 36px 28px;
          }
        }

        /* MOBILE */

        @media (max-width: 640px) {
          .ravan-site .jeeva-footer {
            margin-top: 50px;
            padding-top: 34px;
          }

          .ravan-site .jeeva-footer .footer-main {
            padding-bottom: 28px;
            gap: 32px;
          }

          .ravan-site .jeeva-footer .footer-description {
            max-width: 100%;
            font-size: 13px;
          }

          .ravan-site .jeeva-footer .footer-column h4 {
            margin-bottom: 14px;
          }

          .ravan-site .jeeva-footer .footer-column ul {
            gap: 11px;
          }

          .ravan-site .jeeva-footer .footer-bottom {
            align-items: flex-start;
            flex-direction: column;
            gap: 12px;
            padding: 20px 0;
          }
        }

        @media (max-width: 380px) {
          .ravan-site .jeeva-footer .footer-brand {
            font-size: 21px;
          }

          .ravan-site .jeeva-footer .footer-description {
            font-size: 12px;
          }

          .ravan-site .jeeva-footer .footer-bottom {
            font-size: 11px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ravan-site .jeeva-footer *,
          .ravan-site .jeeva-footer *::before,
          .ravan-site .jeeva-footer *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <Container>
        <div className="footer-main grid w-full grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)] lg:gap-8">

          {/* BRAND */}
          <div className="min-w-0">
            <a
              className="footer-brand"
              href="#top"
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
              onFocus={() => setHover(true)}
              onBlur={() => setHover(false)}
            >
              <WaterLogo tree={hover} />

              <span
                style={{
                  fontFamily: '"Elsie Swash Caps", serif',
                  fontWeight: 900,
                  fontSize: 28,
                  lineHeight: 1.2,
                }}
              >
                JeevaAI
              </span>
            </a>

            <p className="footer-description">
              Voice AI infrastructure for teams that live on the phone.
              Build, launch and review human-like voice agents.
            </p>

            <p className="footer-capabilities">
              <Mic size={15} />
              Inbound · Outbound · Web calls
            </p>

            {/* SOCIAL LINKS */}
            <div className="footer-socials">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`JeevaAI ${social.name}`}
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
{/* EMAIL */}
<div className="footer-contact">
  <Mail size={16} />
  <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=jeeva.voiceai@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
>
  jeeva.voiceai@gmail.com
</a>
</div>
            {/* PHONE */}
            <div className="footer-contact">
              <Phone size={16} />
              <a href="tel:+918007770031">
                +91 80077 70031
              </a>
            </div>
          </div>

          {/* NAVIGATION COLUMNS */}
          {footerColumns.map((col) => (
            <div key={col.title} className="footer-column">
              <h4>{col.title}</h4>

              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.to ? (
                      <Link to={l.to}>
                        {l.label}
                        <ArrowUpRight size={12} />
                      </Link>
                    ) : (
                      <a href={l.href}>
                        {l.label}
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* BOTTOM FOOTER */}
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} JeevaAI. Voice AI infrastructure.
          </span>

          <span className="footer-bottom-right">
            Agents · Campaigns · Call intelligence
          </span>

          <a href="#top" className="footer-top-link">
            Back to top <ArrowUpRight size={13} />
          </a>
        </div>
      </Container>
    </footer>
  );
}
