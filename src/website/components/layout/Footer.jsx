// import { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Mic, ArrowUpRight } from 'lucide-react';
// import Container from './Container';
// import { footerColumns } from '../../data/navigationData';
// import LOGO_DROP from '../../../assets/water-drop.png';
// import LOGO_TREE from '../../../assets/JeevaTree.png';

// /* Exact same Logo from Navbar: water drop at rest, swirls into the tree on hover/focus */
// function WaterLogo({ tree }) {
//   return (
//     <span className={`logo-orb ${tree ? 'is-tree' : 'is-drop'}`} aria-hidden="true">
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
//         }

//         /* ============ NAVBAR LOGO ANIMATION (scoped to footer) ============ */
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
//           background: conic-gradient(from 0deg,
//             transparent 0deg,
//             rgba(0, 229, 255, .45) 70deg,
//             transparent 150deg,
//             rgba(72, 191, 255, .35) 230deg,
//             transparent 320deg);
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
//         }
//         .ravan-site .jeeva-footer .logo-art {
//           width: 100%;
//           height: 100%;
//           object-fit: contain;
//           display: block;
//           filter: drop-shadow(0 0 10px rgba(0, 229, 255, .45));
//           transition: transform .6s cubic-bezier(.34, 1.4, .4, 1), opacity .5s ease, filter .5s ease;
//         }
//         /* Drop state */
//         .ravan-site .jeeva-footer .logo-orb.is-drop .logo-layer--drop {
//           opacity: 1;
//           transform: scale(1) rotate(0deg);
//         }
//         .ravan-site .jeeva-footer .logo-orb.is-drop .logo-layer--tree {
//           opacity: 0;
//           transform: scale(.5) rotate(-40deg);
//           pointer-events: none;
//         }
//         /* Tree state */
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
//           to   { transform: scale(1) rotate(360deg); }
//         }

//         /* ============ FOOTER CONTENT ============ */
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
//           gap: 9px;
//           margin-top: 20px;
//           color: #b7d7e9;
//           font-size: 12px;
//         }
//         .ravan-site .jeeva-footer .footer-capabilities svg {
//           color: #55caff;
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
//         }
//         .ravan-site .jeeva-footer .footer-column a:hover {
//           color: #70d6ff;
//           transform: translateX(4px);
//         }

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

//         @media (max-width: 640px) {
//           .ravan-site .jeeva-footer {
//             margin-top: 60px;
//             padding-top: 34px;
//           }
//           .ravan-site .jeeva-footer .footer-main {
//             padding-bottom: 28px;
//           }
//           .ravan-site .jeeva-footer .footer-bottom {
//             align-items: flex-start;
//             flex-direction: column;
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .ravan-site .jeeva-footer .logo-swirl {
//             animation: none !important;
//           }
//         }
//       `}</style>

//       <Container>
//         <div className="footer-main grid w-full gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
//           <div>
//             <a
//               className="footer-brand"
//               href="#top"
//               onMouseEnter={() => setHover(true)}
//               onMouseLeave={() => setHover(false)}
//               onFocus={() => setHover(true)}
//               onBlur={() => setHover(false)}
//             >
//               <WaterLogo tree={hover} />
//               JeevaAI
//             </a>

//             <p className="footer-description">
//               Voice AI infrastructure for teams that live on the phone.
//               Build, launch and review human-like voice agents.
//             </p>

//             <p className="footer-capabilities">
//               <Mic size={15} />
//               Inbound · Outbound · Web calls
//             </p>
//           </div>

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




import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mic, ArrowUpRight } from 'lucide-react';
import Container from './Container';
import { footerColumns } from '../../data/navigationData';
import LOGO_DROP from '../../../assets/water-drop.png';
import LOGO_TREE from '../../../assets/JeevaTree.png';

/* Exact same Logo from Navbar: water drop at rest, swirls into the tree on hover/focus */
function WaterLogo({ tree }) {
  return (
    <span className={`logo-orb ${tree ? 'is-tree' : 'is-drop'}`} aria-hidden="true">
      <span className="logo-swirl" />
      <span className="logo-layer logo-layer--drop">
        <img src={LOGO_DROP} alt="" className="logo-art logo-art--drop" />
      </span>
      <span className="logo-layer logo-layer--tree">
        <img src={LOGO_TREE} alt="" className="logo-art logo-art--tree" />
      </span>
    </span>
  );
}

export default function Footer() {
  const [hover, setHover] = useState(false);

  return (
    <footer className="jeeva-footer">
      <style>{`
        .ravan-site .jeeva-footer {
          position: relative;
          margin-top: 80px;
          padding-top: 48px;
          background:
            radial-gradient(ellipse at 50% 0%, rgba(19, 112, 169, .14), transparent 55%),
            linear-gradient(180deg, #04121e 0%, #020810 100%);
          border-top: 1px solid rgba(105, 202, 255, .14);
        }

        /* ============ NAVBAR LOGO ANIMATION (scoped to footer) ============ */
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
          background: conic-gradient(from 0deg,
            transparent 0deg,
            rgba(0, 229, 255, .45) 70deg,
            transparent 150deg,
            rgba(72, 191, 255, .35) 230deg,
            transparent 320deg);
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
        }
        .ravan-site .jeeva-footer .logo-art {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          filter: drop-shadow(0 0 10px rgba(0, 229, 255, .45));
          transition: transform .6s cubic-bezier(.34, 1.4, .4, 1), opacity .5s ease, filter .5s ease;
        }
        /* Drop state */
        .ravan-site .jeeva-footer .logo-orb.is-drop .logo-layer--drop {
          opacity: 1;
          transform: scale(1) rotate(0deg);
        }
        .ravan-site .jeeva-footer .logo-orb.is-drop .logo-layer--tree {
          opacity: 0;
          transform: scale(.5) rotate(-40deg);
          pointer-events: none;
        }
        /* Tree state */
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
          transform: scale(1.06) rotate(0deg);
          filter: drop-shadow(0 0 16px rgba(0, 229, 255, .8));
        }
        @keyframes footerSwirlSpin {
          from { transform: scale(1) rotate(0deg); }
          to   { transform: scale(1) rotate(360deg); }
        }

        /* ============ FOOTER CONTENT ============ */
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
          gap: 9px;
          margin-top: 20px;
          color: #b7d7e9;
          font-size: 12px;
        }
        .ravan-site .jeeva-footer .footer-capabilities svg {
          color: #55caff;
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
        }
        .ravan-site .jeeva-footer .footer-column a:hover {
          color: #70d6ff;
          transform: translateX(4px);
        }

        .ravan-site .jeeva-footer .footer-bottom {
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 14px;
          padding: 23px 0;
          border-top: 1px solid rgba(124, 187, 220, .16);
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

        @media (max-width: 640px) {
          .ravan-site .jeeva-footer {
            margin-top: 60px;
            padding-top: 34px;
          }
          .ravan-site .jeeva-footer .footer-main {
            padding-bottom: 28px;
          }
          .ravan-site .jeeva-footer .footer-bottom {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ravan-site .jeeva-footer .logo-swirl {
            animation: none !important;
          }
        }
      `}</style>

      <Container>
        <div className="footer-main grid w-full gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <a
              className="footer-brand"
              href="#top"
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
              onFocus={() => setHover(true)}
              onBlur={() => setHover(false)}
            >
              <WaterLogo tree={hover} />
              <span style={{ fontFamily: '"Elsie Swash Caps", serif', fontWeight: 900, fontSize: 28, lineHeight: 1.2 }}>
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
          </div>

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