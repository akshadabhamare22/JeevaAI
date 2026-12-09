// import React, { useEffect, useState } from "react";
// import { useLocation } from "react-router-dom";

// // ============================================================
// // FIRE LOADER
// // Full-screen white page, centered flame + small gray text.
// // Usage:  <FireLoader text="Loading agent details..." />
// // ============================================================

// const FireLoader = ({
//   text = "Loading agent details...",
//   fullScreen = true,
// }) => {
//   return (
//     <div
//       className={`fire-loader-wrap flex flex-col items-center justify-center bg-white ${
//         fullScreen ? "fixed inset-0 z-[9999]" : "min-h-[400px] w-full"
//       }`}
//       role="status"
//       aria-live="polite"
//     >
//       <style>{`
//         .fire-loader-wrap {
//           transition: background-color 180ms ease;
//         }

//         /* dark mode follows the same classes the rest of the app uses */
//         :root.dark .fire-loader-wrap,
//         body.dark .fire-loader-wrap,
//         :root.dark-mode .fire-loader-wrap,
//         body.dark-mode .fire-loader-wrap,
//         [data-theme="dark"] .fire-loader-wrap {
//           background-color: #09090b !important;
//         }

//         :root.dark .fire-loader-text,
//         body.dark .fire-loader-text,
//         :root.dark-mode .fire-loader-text,
//         body.dark-mode .fire-loader-text,
//         [data-theme="dark"] .fire-loader-text {
//           color: #a1a1aa !important;
//         }

//         .fire-flame {
//           transform-origin: 50% 100%;
//           animation: fireFlicker 1.1s ease-in-out infinite;
//           filter: drop-shadow(0 6px 14px rgba(249, 115, 22, 0.35));
//         }

//         .fire-flame-inner {
//           transform-origin: 50% 100%;
//           animation: fireFlickerInner 0.8s ease-in-out infinite;
//         }

//         @keyframes fireFlicker {
//           0%   { transform: scale(1, 1) rotate(0deg); }
//           25%  { transform: scale(0.96, 1.06) rotate(-1.5deg); }
//           50%  { transform: scale(1.03, 0.97) rotate(1deg); }
//           75%  { transform: scale(0.97, 1.04) rotate(-1deg); }
//           100% { transform: scale(1, 1) rotate(0deg); }
//         }

//         @keyframes fireFlickerInner {
//           0%, 100% { transform: scale(1, 1);     opacity: 0.95; }
//           50%      { transform: scale(0.9, 1.1); opacity: 0.8; }
//         }

//         .fire-loader-text {
//           animation: fireTextPulse 1.6s ease-in-out infinite;
//         }

//         @keyframes fireTextPulse {
//           0%, 100% { opacity: 1; }
//           50%      { opacity: 0.55; }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .fire-flame,
//           .fire-flame-inner,
//           .fire-loader-text {
//             animation: none;
//           }
//         }
//       `}</style>

//       <svg
//         className="fire-flame"
//         width="56"
//         height="68"
//         viewBox="0 0 100 120"
//         xmlns="http://www.w3.org/2000/svg"
//         aria-hidden="true"
//       >
//         <defs>
//           <linearGradient id="fireOuter" x1="0" y1="0" x2="0" y2="1">
//             <stop offset="0%" stopColor="#dc0b0b" />
//             <stop offset="55%" stopColor="#f2481b" />
//             <stop offset="100%" stopColor="#f97316" />
//           </linearGradient>
//           <radialGradient id="fireInner" cx="50%" cy="60%" r="55%">
//             <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.95" />
//             <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
//           </radialGradient>
//         </defs>

//         {/* outer flame */}
//         <path
//           d="M52 4 C54 22 68 30 72 46 C76 40 80 36 84 30 C92 48 96 62 91 78 C86 99 70 115 50 115 C28 115 11 99 11 78 C11 66 17 56 24 50 C26 56 29 60 33 62 C30 42 38 22 52 4 Z"
//           fill="url(#fireOuter)"
//         />

//         {/* inner glow */}
//         <ellipse
//           className="fire-flame-inner"
//           cx="50"
//           cy="84"
//           rx="27"
//           ry="26"
//           fill="url(#fireInner)"
//         />
//       </svg>

//       <p className="fire-loader-text mt-5 text-sm tracking-wide text-gray-500">
//         {text}
//       </p>
//     </div>
//   );
// };

// // ============================================================
// // WITH FIRE LOADER  (route-level wrapper, use only in App.jsx)
// // Shows the fire loader on top while the page underneath loads,
// // so the page file itself needs NO changes / NO imports.
// //
// //   <WithFireLoader>
// //     <CreateAgent />
// //   </WithFireLoader>
// // ============================================================
// export const WithFireLoader = ({
//   children,
//   text = "Loading...",
//   editText = "Loading agent details...",
//   duration = 1200,
// }) => {
//   const location = useLocation();
//   const [show, setShow] = useState(true);

//   useEffect(() => {
//     const timer = window.setTimeout(() => setShow(false), duration);
//     return () => window.clearTimeout(timer);
//   }, [duration]);

//   // opened from an existing agent card -> edit text, else create text
//   const label = location.state?.agentId ? editText : text;

//   return (
//     <>
//       {show && <FireLoader text={label} />}
//       {children}
//     </>
//   );
// };

// export default FireLoader;


// import React, { useEffect, useState } from "react";
// import { useLocation } from "react-router-dom";

// // ============================================================
// // FIRE LOADER
// // Full-screen white page, centered flame + small gray text.
// // Usage:  <FireLoader text="Loading agent details..." />
// // ============================================================

// const FireLoader = ({
//   text = "Loading agent details...",
//   fullScreen = true,
// }) => {
//   return (
//     <div
//       className={`fire-loader-wrap flex flex-col items-center justify-center bg-white ${
//         fullScreen ? "fixed inset-0 z-[9999]" : "min-h-[400px] w-full"
//       }`}
//       role="status"
//       aria-live="polite"
//     >
//       <style>{`
//         .fire-loader-wrap {
//           transition: background-color 180ms ease;
//           overflow: hidden;
//         }

//         /* dark mode follows the same classes the rest of the app uses */
//         :root.dark .fire-loader-wrap,
//         body.dark .fire-loader-wrap,
//         :root.dark-mode .fire-loader-wrap,
//         body.dark-mode .fire-loader-wrap,
//         [data-theme="dark"] .fire-loader-wrap {
//           background-color: #09090b !important;
//         }

//         :root.dark .fire-loader-text,
//         body.dark .fire-loader-text,
//         :root.dark-mode .fire-loader-text,
//         body.dark-mode .fire-loader-text,
//         [data-theme="dark"] .fire-loader-text {
//           color: #a1a1aa !important;
//         }

//         :root.dark .fire-glow,
//         body.dark .fire-glow,
//         :root.dark-mode .fire-glow,
//         body.dark-mode .fire-glow,
//         [data-theme="dark"] .fire-glow {
//           background: radial-gradient(circle, rgba(249,115,22,0.25) 0%, rgba(249,115,22,0) 70%) !important;
//         }

//         /* ---- ambient glow behind flame ---- */
//         .fire-glow {
//           position: absolute;
//           width: 220px;
//           height: 220px;
//           border-radius: 9999px;
//           background: radial-gradient(circle, rgba(249,115,22,0.18) 0%, rgba(249,115,22,0) 70%);
//           animation: fireGlowPulse 2.2s ease-in-out infinite;
//           pointer-events: none;
//         }

//         @keyframes fireGlowPulse {
//           0%, 100% { transform: scale(1);    opacity: 0.7; }
//           50%      { transform: scale(1.25); opacity: 1;   }
//         }

//         /* ---- rising ember particles ---- */
//         .fire-embers {
//           position: absolute;
//           inset: 0;
//           pointer-events: none;
//         }

//         .fire-ember {
//           position: absolute;
//           bottom: 0;
//           width: 4px;
//           height: 4px;
//           border-radius: 9999px;
//           background: #f97316;
//           box-shadow: 0 0 6px 2px rgba(249,115,22,0.6);
//           opacity: 0;
//           animation: emberRise 2.6s ease-in infinite;
//         }

//         .fire-ember:nth-child(1) { left: 42%; animation-delay: 0s;    animation-duration: 2.4s; }
//         .fire-ember:nth-child(2) { left: 50%; animation-delay: 0.3s;  animation-duration: 2.9s; }
//         .fire-ember:nth-child(3) { left: 58%; animation-delay: 0.6s;  animation-duration: 2.2s; }
//         .fire-ember:nth-child(4) { left: 46%; animation-delay: 0.9s;  animation-duration: 3.1s; }
//         .fire-ember:nth-child(5) { left: 54%; animation-delay: 1.2s;  animation-duration: 2.7s; }
//         .fire-ember:nth-child(6) { left: 48%; animation-delay: 1.5s;  animation-duration: 2.5s; }
//         .fire-ember:nth-child(7) { left: 56%; animation-delay: 1.8s;  animation-duration: 3.0s; }
//         .fire-ember:nth-child(8) { left: 44%; animation-delay: 2.1s;  animation-duration: 2.3s; }

//         @keyframes emberRise {
//           0%   { transform: translateY(0)     scale(1);   opacity: 0; }
//           10%  { opacity: 1; }
//           60%  { opacity: 0.9; }
//           100% { transform: translateY(-140px) scale(0.2); opacity: 0; }
//         }

//         /* ---- main flame ---- */
//         .fire-flame {
//           transform-origin: 50% 100%;
//           animation: fireFlicker 0.9s ease-in-out infinite;
//           filter: drop-shadow(0 6px 18px rgba(249, 115, 22, 0.45));
//         }

//         .fire-flame-inner {
//           transform-origin: 50% 100%;
//           animation: fireFlickerInner 0.6s ease-in-out infinite;
//         }

//         .fire-flame-core {
//           transform-origin: 50% 100%;
//           animation: fireCore 0.45s ease-in-out infinite;
//         }

//         @keyframes fireFlicker {
//           0%   { transform: scale(1, 1)        rotate(0deg);   }
//           20%  { transform: scale(0.95, 1.08)  rotate(-2deg);  }
//           40%  { transform: scale(1.04, 0.95)  rotate(1.5deg); }
//           60%  { transform: scale(0.97, 1.05)  rotate(-1.5deg);}
//           80%  { transform: scale(1.02, 0.98)  rotate(1deg);   }
//           100% { transform: scale(1, 1)        rotate(0deg);   }
//         }

//         @keyframes fireFlickerInner {
//           0%, 100% { transform: scale(1, 1)     opacity: 0.95; }
//           50%      { transform: scale(0.88, 1.15) opacity: 0.75; }
//         }

//         @keyframes fireCore {
//           0%, 100% { transform: scale(1, 1)      opacity: 1;   }
//           50%      { transform: scale(0.85, 1.2) opacity: 0.85;}
//         }

//         /* ---- smoke wisps ---- */
//         .fire-smoke {
//           position: absolute;
//           bottom: 55%;
//           width: 30px;
//           height: 30px;
//           border-radius: 9999px;
//           background: radial-gradient(circle, rgba(160,160,160,0.18) 0%, rgba(160,160,160,0) 70%);
//           filter: blur(4px);
//           opacity: 0;
//           animation: smokeDrift 3.5s ease-out infinite;
//           pointer-events: none;
//         }

//         .fire-smoke:nth-child(1) { left: 46%; animation-delay: 0s;   }
//         .fire-smoke:nth-child(2) { left: 52%; animation-delay: 1.2s; }
//         .fire-smoke:nth-child(3) { left: 49%; animation-delay: 2.4s; }

//         @keyframes smokeDrift {
//           0%   { transform: translateY(0)     scale(0.6); opacity: 0; }
//           20%  { opacity: 0.5; }
//           100% { transform: translateY(-90px) scale(2.2); opacity: 0; }
//         }

//         /* ---- text ---- */
//         .fire-loader-text {
//           animation: fireTextPulse 1.6s ease-in-out infinite;
//         }

//         @keyframes fireTextPulse {
//           0%, 100% { opacity: 1;    transform: translateY(0);   }
//           50%      { opacity: 0.55; transform: translateY(-2px);}
//         }

//         /* ---- animated dots ---- */
//         .fire-dots span {
//           display: inline-block;
//           animation: dotBounce 1.2s ease-in-out infinite;
//         }
//         .fire-dots span:nth-child(2) { animation-delay: 0.15s; }
//         .fire-dots span:nth-child(3) { animation-delay: 0.3s;  }

//         @keyframes dotBounce {
//           0%, 80%, 100% { transform: translateY(0);    opacity: 0.4; }
//           40%           { transform: translateY(-4px); opacity: 1;   }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .fire-flame,
//           .fire-flame-inner,
//           .fire-flame-core,
//           .fire-loader-text,
//           .fire-glow,
//           .fire-ember,
//           .fire-smoke,
//           .fire-dots span {
//             animation: none;
//           }
//         }
//       `}</style>

//       <div className="relative flex flex-col items-center">
//         {/* ambient glow */}
//         <div className="fire-glow" />

//         {/* smoke wisps */}
//         <div className="absolute inset-0 pointer-events-none">
//           <div className="fire-smoke" />
//           <div className="fire-smoke" />
//           <div className="fire-smoke" />
//         </div>

//         {/* rising embers */}
//         <div className="fire-embers">
//           <div className="fire-ember" />
//           <div className="fire-ember" />
//           <div className="fire-ember" />
//           <div className="fire-ember" />
//           <div className="fire-ember" />
//           <div className="fire-ember" />
//           <div className="fire-ember" />
//           <div className="fire-ember" />
//         </div>

//         <svg
//           className="fire-flame relative z-10"
//           width="56"
//           height="68"
//           viewBox="0 0 100 120"
//           xmlns="http://www.w3.org/2000/svg"
//           aria-hidden="true"
//         >
//           <defs>
//             <linearGradient id="fireOuter" x1="0" y1="0" x2="0" y2="1">
//               <stop offset="0%" stopColor="#dc0b0b" />
//               <stop offset="55%" stopColor="#f2481b" />
//               <stop offset="100%" stopColor="#f97316" />
//             </linearGradient>
//             <radialGradient id="fireInner" cx="50%" cy="60%" r="55%">
//               <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.95" />
//               <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
//             </radialGradient>
//             <radialGradient id="fireCore" cx="50%" cy="70%" r="50%">
//               <stop offset="0%" stopColor="#fef3c7" stopOpacity="1" />
//               <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
//             </radialGradient>
//           </defs>

//           {/* outer flame */}
//           <path
//             d="M52 4 C54 22 68 30 72 46 C76 40 80 36 84 30 C92 48 96 62 91 78 C86 99 70 115 50 115 C28 115 11 99 11 78 C11 66 17 56 24 50 C26 56 29 60 33 62 C30 42 38 22 52 4 Z"
//             fill="url(#fireOuter)"
//           />

//           {/* inner glow */}
//           <ellipse
//             className="fire-flame-inner"
//             cx="50"
//             cy="84"
//             rx="27"
//             ry="26"
//             fill="url(#fireInner)"
//           />

//           {/* bright core */}
//           <ellipse
//             className="fire-flame-core"
//             cx="50"
//             cy="90"
//             rx="14"
//             ry="13"
//             fill="url(#fireCore)"
//           />
//         </svg>

//         <p className="fire-loader-text mt-5 text-sm tracking-wide text-gray-500">
//           {text}
//           <span className="fire-dots ml-0.5">
//             <span>.</span>
//             <span>.</span>
//             <span>.</span>
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// };

// // ============================================================
// // WITH FIRE LOADER  (route-level wrapper, use only in App.jsx)
// // Shows the fire loader on top while the page underneath loads,
// // so the page file itself needs NO changes / NO imports.
// //
// //   <WithFireLoader>
// //     <CreateAgent />
// //   </WithFireLoader>
// // ============================================================
// export const WithFireLoader = ({
//   children,
//   text = "Loading...",
//   editText = "Loading agent details...",
//   duration = 1200,
// }) => {
//   const location = useLocation();
//   const [show, setShow] = useState(true);

//   useEffect(() => {
//     const timer = window.setTimeout(() => setShow(false), duration);
//     return () => window.clearTimeout(timer);
//   }, [duration]);

//   // opened from an existing agent card -> edit text, else create text
//   const label = location.state?.agentId ? editText : text;

//   return (
//     <>
//       {show && <FireLoader text={label} />}
//       {children}
//     </>
//   );
// };

// export default FireLoader;

import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

// Same artwork the website navbar, sidebar and chatbot use (src/assets)
import LOGO_DROP from "../assets/water-drop.png";
import LOGO_TREE from "../assets/JeevaTree.png";

// ============================================================
// WATER LOADER  (file name kept as FireLoader.jsx so existing
// imports keep working)
//
// Full-screen white page (dark in dark mode). A water drop
// swirls into a water tree and back again while loading, with
// ripples and rising bubbles around it.
//
// Usage:  <FireLoader text="Loading agent details..." />
// ============================================================

const FireLoader = ({
  text = "Loading agent details...",
  fullScreen = true,
  leaving = false,
}) => {
  return (
    <div
      className={`water-loader-wrap flex flex-col items-center justify-center bg-white ${
        fullScreen ? "fixed inset-0 z-[9999]" : "min-h-[400px] w-full"
      }${leaving ? " water-leaving" : ""}`}
      role="status"
      aria-live="polite"
    >
      <style>{`
        .water-loader-wrap {
          transition: background-color 180ms ease, opacity 450ms ease;
          overflow: hidden;
        }

        /* fade out once the drop has turned into the tree */
        .water-loader-wrap.water-leaving {
          opacity: 0;
          pointer-events: none;
        }

        /* dark mode follows the same classes the rest of the app uses */
        :root.dark .water-loader-wrap,
        body.dark .water-loader-wrap,
        :root.dark-mode .water-loader-wrap,
        body.dark-mode .water-loader-wrap,
        [data-theme="dark"] .water-loader-wrap {
          background-color: #09090b !important;
        }

        :root.dark .water-loader-text,
        body.dark .water-loader-text,
        :root.dark-mode .water-loader-text,
        body.dark-mode .water-loader-text,
        [data-theme="dark"] .water-loader-text {
          color: #a1a1aa !important;
        }

        :root.dark .water-glow,
        body.dark .water-glow,
        :root.dark-mode .water-glow,
        body.dark-mode .water-glow,
        [data-theme="dark"] .water-glow {
          background: radial-gradient(circle, rgba(0,229,255,0.28) 0%, rgba(0,229,255,0) 70%) !important;
        }

        /* ---- ambient glow behind the logo ---- */
        .water-glow {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 240px;
          height: 240px;
          margin: -120px 0 0 -120px;
          border-radius: 9999px;
          background: radial-gradient(circle, rgba(0,190,230,0.2) 0%, rgba(0,190,230,0) 70%);
          animation: waterGlowPulse 2.4s ease-in-out infinite;
          pointer-events: none;
        }

        @keyframes waterGlowPulse {
          0%, 100% { transform: scale(1);    opacity: 0.7; }
          50%      { transform: scale(1.25); opacity: 1;   }
        }

        /* ---- ripples on the "water surface" under the logo ---- */
        .water-ripple {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 150px;
          height: 150px;
          margin: -75px 0 0 -75px;
          border-radius: 9999px;
          border: 1.5px solid rgba(0, 200, 235, 0.55);
          opacity: 0;
          animation: waterRipple 3.6s ease-out infinite;
          pointer-events: none;
        }
        .water-ripple:nth-child(2) { animation-delay: 1.2s; }
        .water-ripple:nth-child(3) { animation-delay: 2.4s; }

        @keyframes waterRipple {
          0%   { transform: scale(0.5); opacity: 0.7; }
          100% { transform: scale(1.7); opacity: 0;   }
        }

        /* ---- rising bubbles ---- */
        .water-bubbles {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .water-bubble {
          position: absolute;
          bottom: 0;
          border-radius: 9999px;
          background: rgba(120, 225, 245, 0.35);
          border: 1px solid rgba(0, 210, 240, 0.6);
          opacity: 0;
          animation: bubbleRise 3s ease-in infinite;
        }

        .water-bubble:nth-child(1) { left: 22%; width: 7px; height: 7px; animation-delay: 0s;   animation-duration: 2.8s; }
        .water-bubble:nth-child(2) { left: 78%; width: 5px; height: 5px; animation-delay: 0.5s; animation-duration: 3.2s; }
        .water-bubble:nth-child(3) { left: 45%; width: 9px; height: 9px; animation-delay: 1s;   animation-duration: 3.4s; }
        .water-bubble:nth-child(4) { left: 62%; width: 6px; height: 6px; animation-delay: 1.5s; animation-duration: 2.6s; }
        .water-bubble:nth-child(5) { left: 33%; width: 4px; height: 4px; animation-delay: 2s;   animation-duration: 3s;   }
        .water-bubble:nth-child(6) { left: 70%; width: 8px; height: 8px; animation-delay: 2.4s; animation-duration: 3.3s; }

        @keyframes bubbleRise {
          0%   { transform: translateY(0)     scale(0.6); opacity: 0; }
          15%  { opacity: 0.9; }
          100% { transform: translateY(-170px) scale(1.1); opacity: 0; }
        }

        /* ---- logo: drop <-> tree morph (one loop = 4.8s) ---- */
        .water-logo {
          position: relative;
          width: 104px;
          height: 104px;
          z-index: 10;
          filter: drop-shadow(0 6px 18px rgba(0, 200, 235, 0.4));
        }

        .water-layer {
          position: absolute;
          inset: 0;
          will-change: transform, opacity, filter;
        }

        .water-art {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          user-select: none;
          -webkit-user-drag: none;
        }

        .water-layer--drop { animation: waterDrop 4.8s cubic-bezier(0.65, 0, 0.35, 1) infinite; }
        .water-layer--tree { animation: waterTree 4.8s cubic-bezier(0.65, 0, 0.35, 1) infinite; }
        .water-swirl       { animation: waterSwirl 4.8s ease-out infinite; }

        .water-art--tree {
          transform-origin: 50% 90%;
          animation: treeSway 3s ease-in-out infinite;
        }

        @keyframes waterDrop {
          0%, 30%  { opacity: 1; transform: rotate(0deg)   scale(1);    filter: blur(0); }
          46%, 84% { opacity: 0; transform: rotate(540deg) scale(0.2);  filter: blur(6px); }
          100%     { opacity: 1; transform: rotate(0deg)   scale(1);    filter: blur(0); }
        }

        @keyframes waterTree {
          0%, 30%  { opacity: 0; transform: rotate(-200deg) scale(0.25); filter: blur(6px); }
          46%, 84% { opacity: 1; transform: rotate(0deg)    scale(1.12); filter: blur(0); }
          100%     { opacity: 0; transform: rotate(-200deg) scale(0.25); filter: blur(6px); }
        }

        @keyframes waterSwirl {
          0%, 28%   { opacity: 0; transform: rotate(0deg)    scale(0.6); }
          36%       { opacity: 1; }
          48%       { opacity: 0; transform: rotate(360deg)  scale(1.25); }
          48.1%, 84% { opacity: 0; transform: rotate(0deg)   scale(1.25); }
          92%       { opacity: 1; }
          100%      { opacity: 0; transform: rotate(-360deg) scale(0.6); }
        }

        @keyframes treeSway {
          0%, 100% { transform: rotate(-1.5deg); }
          50%      { transform: rotate(1.5deg);  }
        }

        .water-swirl {
          position: absolute;
          inset: -6px;
          border-radius: 9999px;
          pointer-events: none;
          opacity: 0;
          background: conic-gradient(from 0deg, rgba(0,229,255,0) 0deg, rgba(0,200,235,0.75) 80deg, rgba(0,229,255,0) 180deg, rgba(90,180,255,0.6) 260deg, rgba(0,229,255,0) 360deg);
          -webkit-mask: radial-gradient(circle, transparent 58%, #000 62%, #000 76%, transparent 80%);
          mask: radial-gradient(circle, transparent 58%, #000 62%, #000 76%, transparent 80%);
        }

        /* ---- text ---- */
        .water-loader-text {
          animation: waterTextPulse 1.6s ease-in-out infinite;
        }

        @keyframes waterTextPulse {
          0%, 100% { opacity: 1;    transform: translateY(0);   }
          50%      { opacity: 0.55; transform: translateY(-2px);}
        }

        /* ---- animated dots ---- */
        .water-dots span {
          display: inline-block;
          animation: dotBounce 1.2s ease-in-out infinite;
        }
        .water-dots span:nth-child(2) { animation-delay: 0.15s; }
        .water-dots span:nth-child(3) { animation-delay: 0.3s;  }

        @keyframes dotBounce {
          0%, 80%, 100% { transform: translateY(0);    opacity: 0.4; }
          40%           { transform: translateY(-4px); opacity: 1;   }
        }

        @media (prefers-reduced-motion: reduce) {
          .water-glow,
          .water-ripple,
          .water-bubble,
          .water-swirl,
          .water-art--tree,
          .water-loader-text,
          .water-dots span {
            animation: none;
          }
          .water-layer--drop { animation: none; opacity: 1; }
          .water-layer--tree { animation: none; opacity: 0; }
        }
      `}</style>

      <div className="relative flex flex-col items-center">
        {/* logo stage: glow, ripples and bubbles are centered on the logo */}
        <div className="relative flex h-[104px] w-[104px] items-center justify-center">
          {/* ambient glow */}
          <div className="water-glow" />

          {/* ripples */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="water-ripple" />
            <div className="water-ripple" />
            <div className="water-ripple" />
          </div>

          {/* rising bubbles */}
          <div className="water-bubbles">
            <div className="water-bubble" />
            <div className="water-bubble" />
            <div className="water-bubble" />
            <div className="water-bubble" />
            <div className="water-bubble" />
            <div className="water-bubble" />
          </div>

          {/* water drop <-> water tree */}
          <div className="water-logo" aria-hidden="true">
            <span className="water-swirl" />
            <span className="water-layer water-layer--drop">
              <img src={LOGO_DROP} alt="" className="water-art" draggable={false} />
            </span>
            <span className="water-layer water-layer--tree">
              <img src={LOGO_TREE} alt="" className="water-art water-art--tree" draggable={false} />
            </span>
          </div>
        </div>

        <p className="water-loader-text mt-8 text-sm tracking-wide text-gray-500">
          {text}
          <span className="water-dots ml-0.5">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </p>
      </div>
    </div>
  );
};

// ============================================================
// WITH FIRE LOADER  (route-level wrapper, use only in App.jsx)
// Shows the loader on top while the page underneath loads,
// so the page file itself needs NO changes / NO imports.
//
//   <WithFireLoader>
//     <CreateAgent />
//   </WithFireLoader>
// ============================================================
export const WithFireLoader = ({
  children,
  text = "Loading...",
  editText = "Loading agent details...",
  // drop shows ~1.4s, swirls into the tree by ~2.2s, tree shows ~1.2s
  duration = 3400,
}) => {
  const location = useLocation();
  const [phase, setPhase] = useState("show"); // show -> leave -> done

  useEffect(() => {
    const leave = window.setTimeout(() => setPhase("leave"), duration);
    const done = window.setTimeout(() => setPhase("done"), duration + 450);
    return () => {
      window.clearTimeout(leave);
      window.clearTimeout(done);
    };
  }, [duration]);

  // opened from an existing agent card -> edit text, else create text
  const label = location.state?.agentId ? editText : text;

  return (
    <>
      {phase !== "done" && (
        <FireLoader text={label} leaving={phase === "leave"} />
      )}
      {children}
    </>
  );
};

// Optional nicer names (the old names above still work)
export const WaterLoader = FireLoader;
export const WithWaterLoader = WithFireLoader;

export default FireLoader;