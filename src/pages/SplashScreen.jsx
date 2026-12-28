// import React, { useEffect, useState, useMemo, useRef, useCallback } from "react";

// export default function SplashScreen({ onComplete }) {
//   const [progress, setProgress] = useState(0);
//   const [phase, setPhase] = useState("boot");
//   const [sparks, setSparks] = useState([]);
//   const [isRestarting, setIsRestarting] = useState(false);
//   const sparkIdRef = useRef(0);

//   const [theme, setTheme] = useState(() => {
//     if (typeof window !== "undefined" && window.matchMedia) {
//       return window.matchMedia("(prefers-color-scheme: light)").matches
//         ? "light"
//         : "dark";
//     }
//     return "dark";
//   });

//   const isLight = theme === "light";

//   const toggleTheme = useCallback(() => {
//     setIsRestarting(true);
//     setProgress(0);
//     setPhase("boot");
//     setSparks([]);
//     sparkIdRef.current = 0;
//     setTheme((t) => (t === "dark" ? "light" : "dark"));
//     setTimeout(() => setIsRestarting(false), 350);
//   }, []);

//   const particles = useMemo(
//     () =>
//       Array.from({ length: 50 }, (_, i) => ({
//         id: i,
//         left: Math.random() * 100,
//         top: Math.random() * 100,
//         size: Math.random() * 2.5 + 1,
//         delay: Math.random() * 4,
//         duration: Math.random() * 4 + 4,
//         opacity: Math.random() * 0.5 + 0.2,
//       })),
//     [theme]
//   );

//   const shootingStars = useMemo(
//     () =>
//       Array.from({ length: 5 }, (_, i) => ({
//         id: i,
//         top: Math.random() * 60,
//         left: Math.random() * 40,
//         delay: Math.random() * 5,
//         duration: Math.random() * 1.5 + 2,
//       })),
//     [theme]
//   );

//   const matrixColumns = useMemo(
//     () =>
//       Array.from({ length: 14 }, (_, i) => ({
//         id: i,
//         left: (i / 14) * 100 + Math.random() * 4,
//         delay: Math.random() * 3,
//         duration: Math.random() * 3 + 4,
//         chars: Array.from({ length: 18 }, () =>
//           "01アイウエオカキクケコ".charAt(Math.floor(Math.random() * 19))
//         ),
//       })),
//     [theme]
//   );

//   useEffect(() => {
//     if (isRestarting) return;

//     const duration = 1800;
//     const intervalTime = 16;
//     const increment = 100 / (duration / intervalTime);

//     const interval = setInterval(() => {
//       setProgress((prev) => {
//         const next = prev + increment;
//         if (next >= 100) {
//           clearInterval(interval);
//           setPhase("ready");
//           setTimeout(() => onComplete(), 300);
//           return 100;
//         }
//         if (next > 25 && phase === "boot") setPhase("reveal");
//         return next;
//       });
//     }, intervalTime);

//     return () => clearInterval(interval);
//   }, [onComplete, isRestarting, theme]);

//   useEffect(() => {
//     if (isRestarting) return;

//     const sparkInterval = setInterval(() => {
//       const newSparks = Array.from({ length: 8 }, () => {
//         const angle = Math.random() * Math.PI * 2;
//         const distance = Math.random() * 160 + 60;
//         return {
//           id: sparkIdRef.current++,
//           x: Math.cos(angle) * distance,
//           y: Math.sin(angle) * distance,
//           size: Math.random() * 3 + 2,
//           duration: Math.random() * 0.6 + 0.6,
//         };
//       });
//       setSparks((prev) => [...prev.slice(-20), ...newSparks]);
//     }, 600);

//     return () => clearInterval(sparkInterval);
//   }, [isRestarting, theme]);

//   const themeKey = theme + "-" + (isRestarting ? "r" : "n");

//   return (
//     <div
//       className={`splash-root fixed inset-0 z-[9999] flex min-h-screen items-center justify-center overflow-hidden antialiased transition-colors duration-700 ${
//         isLight
//           ? "bg-[#dbe7f5] text-slate-900 light-mode"
//           : "bg-[#030407] text-white dark-mode"
//       }`}
//     >
//       {/* LIGHT MODE MULTI-LAYER BACKGROUND */}
//       {isLight && (
//         <div className="pointer-events-none absolute inset-0 overflow-hidden">
//           <div className="absolute inset-0 bg-gradient-to-br from-[#e8f0fb] via-[#d4e4f7] to-[#c5d9f0]" />
//           <div className="absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-cyan-300/30 blur-[140px]" />
//           <div className="absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full bg-indigo-300/30 blur-[140px]" />
//           <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-200/40 blur-[160px]" />
//           <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(180,200,230,0.35)_70%,rgba(140,170,210,0.55)_100%)]" />
//           <div className="absolute inset-0 light-noise" />
//         </div>
//       )}

//       {isRestarting && (
//         <div className="pointer-events-none absolute inset-0 z-50 theme-flash" />
//       )}

//       {/* AURORA */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <div className="aurora aurora-1" />
//         <div className="aurora aurora-2" />
//         <div className="aurora aurora-3" />
//       </div>

//       {/* PLASMA ORB */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <div className="plasma-orb" />
//       </div>

//       {/* MATRIX */}
//       <div
//         className={`pointer-events-none absolute inset-0 overflow-hidden ${
//           isLight ? "opacity-[0.06]" : "opacity-[0.08]"
//         }`}
//       >
//         {matrixColumns.map((col) => (
//           <div
//             key={`${theme}-${col.id}`}
//             className="matrix-col"
//             style={{
//               left: `${col.left}%`,
//               animationDelay: `${col.delay}s`,
//               animationDuration: `${col.duration}s`,
//             }}
//           >
//             {col.chars.map((c, idx) => (
//               <span key={idx}>{c}</span>
//             ))}
//           </div>
//         ))}
//       </div>

//       {/* GRID */}
//       <div className="pointer-events-none absolute inset-0 grid-overlay" />

//       {/* VIGNETTE (only dark now) */}
//       {!isLight && (
//         <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.45)_60%,rgba(0,0,0,0.95)_100%)]" />
//       )}

//       {/* PARTICLES */}
//       <div className="pointer-events-none absolute inset-0">
//         {particles.map((p) => (
//           <span
//             key={`${theme}-${p.id}`}
//             className="particle"
//             style={{
//               left: `${p.left}%`,
//               top: `${p.top}%`,
//               width: `${p.size}px`,
//               height: `${p.size}px`,
//               opacity: p.opacity,
//               animationDelay: `${p.delay}s`,
//               animationDuration: `${p.duration}s`,
//             }}
//           />
//         ))}
//       </div>

//       {/* SHOOTING STARS */}
//       <div className="pointer-events-none absolute inset-0">
//         {shootingStars.map((s) => (
//           <span
//             key={`${theme}-${s.id}`}
//             className="shooting-star"
//             style={{
//               top: `${s.top}%`,
//               left: `${s.left}%`,
//               animationDelay: `${s.delay}s`,
//               animationDuration: `${s.duration}s`,
//             }}
//           />
//         ))}
//       </div>

//       {/* CORNER GLOWS */}
//       <div className="pointer-events-none absolute -left-32 -top-32 h-[400px] w-[400px] rounded-full bg-cyan-500/[0.08] blur-[120px]" />
//       <div className="pointer-events-none absolute -bottom-32 -right-32 h-[400px] w-[400px] rounded-full bg-blue-500/[0.06] blur-[120px]" />
//       <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/[0.05] blur-[140px] animate-pulse-slow" />

//       {/* THEME TOGGLE */}
//       <button
//         onClick={toggleTheme}
//         aria-label="Toggle theme and restart"
//         className={`theme-toggle fixed right-5 top-5 z-[60] flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-500 hover:scale-110 active:scale-95 ${
//           isLight
//             ? "border-slate-300/70 bg-white/70 text-slate-700 shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
//             : "border-cyan-400/30 bg-white/5 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.25)]"
//         }`}
//       >
//         <span className="relative block h-5 w-5">
//           <svg
//             viewBox="0 0 24 24"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             strokeLinecap="round"
//             className={`absolute inset-0 h-5 w-5 transition-all duration-500 ${
//               isLight ? "rotate-0 opacity-100" : "rotate-180 opacity-0"
//             }`}
//           >
//             <circle cx="12" cy="12" r="4" />
//             <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
//           </svg>
//           <svg
//             viewBox="0 0 24 24"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             className={`absolute inset-0 h-5 w-5 transition-all duration-500 ${
//               isLight ? "-rotate-180 opacity-0" : "rotate-0 opacity-100"
//             }`}
//           >
//             <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
//           </svg>
//         </span>
//       </button>

//       {/* MAIN CONTENT */}
//       <div className="relative flex w-full flex-col items-center px-6">
//         <div className="loader-wrapper">
//           <div className="electric-arc arc-1" />
//           <div className="electric-arc arc-2" />
//           <div className="electric-arc arc-3" />

//           <div className="ripple ripple-1" />
//           <div className="ripple ripple-2" />

//           <div className="ring ring-outer" />
//           <div className="ring ring-middle" />
//           <div className="ring ring-inner" />

//           <div className="gemini-loader">
//             <div className="gemini-triangle tri-1" />
//             <div className="gemini-triangle tri-2" />
//             <div className="gemini-triangle tri-3" />
//             <div className="gemini-core" />
//             <div className="gemini-core-halo" />
//           </div>

//           <div className="sound-wave sw-1" />
//           <div className="sound-wave sw-2" />
//           <div className="sound-wave sw-3" />

//           {sparks.map((s) => (
//             <span
//               key={s.id}
//               className="spark"
//               style={{
//                 "--spark-x": `${s.x}px`,
//                 "--spark-y": `${s.y}px`,
//                 width: `${s.size}px`,
//                 height: `${s.size}px`,
//                 animationDuration: `${s.duration}s`,
//               }}
//             />
//           ))}
//         </div>

//         {/* BRAND */}
//         <div className="mt-10 text-center" key={themeKey}>
//           <h1 className="text-4xl font-bold tracking-[-0.03em] flex items-center justify-center chroma-flicker">
//             <span className={`letter letter-1 glow-text ${isLight ? "text-slate-800" : "text-white"}`}>J</span>
//             <span className={`letter letter-2 glow-text ${isLight ? "text-slate-800" : "text-white"}`}>E</span>
//             <span className={`letter letter-3 glow-text ${isLight ? "text-slate-800" : "text-white"}`}>E</span>
//             <span className={`letter letter-4 glow-text ${isLight ? "text-slate-800" : "text-white"}`}>V</span>
//             <span className={`letter letter-5 glow-text ${isLight ? "text-slate-800" : "text-white"}`}>A</span>
//             <span className="ml-2 letter letter-6 text-cyan-600 glow-text-cyan">A</span>
//             <span className="letter letter-7 text-cyan-600 glow-text-cyan">I</span>
//           </h1>
//           <div
//             className={`splash-divider mx-auto mt-3 h-[1px] w-40 ${
//               isLight
//                 ? "bg-gradient-to-r from-transparent via-cyan-600/70 to-transparent"
//                 : "bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent"
//             }`}
//           />
//           <p
//             className={`splash-subtitle mt-3 text-sm tracking-wide ${
//               isLight ? "text-slate-600" : "text-zinc-500"
//             }`}
//           >
//             Voice AI Platform
//           </p>
//         </div>

//         {/* PROGRESS BAR */}
//         <div className="mt-10 w-full max-w-[280px]">
//           <div
//             className={`relative h-[3px] overflow-hidden rounded-full ${
//               isLight ? "bg-slate-900/[0.12]" : "bg-white/[0.08]"
//             }`}
//           >
//             <div className="absolute inset-0 shimmer" />
//             <div
//               className="relative h-full rounded-full bg-gradient-to-r from-cyan-600 via-cyan-500 to-cyan-400 transition-[width] duration-75 ease-linear"
//               style={{
//                 width: `${progress}%`,
//                 boxShadow: isLight
//                   ? "0 0 10px rgba(6,182,212,0.6)"
//                   : "0 0 14px rgba(34,211,238,0.8)",
//               }}
//             >
//               <div
//                 className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-cyan-500 animate-ping-slow"
//                 style={{
//                   boxShadow: isLight
//                     ? "0 0 10px rgba(6,182,212,0.9)"
//                     : "0 0 14px rgba(34,211,238,1)",
//                 }}
//               />
//             </div>
//           </div>

//           <div
//             className={`mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] ${
//               isLight ? "text-slate-600" : "text-zinc-600"
//             }`}
//           >
//             <span className="flex items-center gap-2">
//               <span className="inline-block h-1 w-1 animate-ping rounded-full bg-cyan-500" />
//               {isRestarting
//                 ? "Restarting"
//                 : phase === "ready"
//                 ? "Ready"
//                 : "Initializing"}
//             </span>
//             <span
//               className={`font-mono ${
//                 isLight ? "text-cyan-700" : "text-cyan-400/70"
//               }`}
//             >
//               {Math.round(progress)}%
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* BOTTOM */}
//       <div className="absolute bottom-7 left-0 right-0 text-center">
//         <p
//           className={`bottom-text text-[10px] tracking-[0.35em] ${
//             isLight ? "text-slate-500" : "text-zinc-700"
//           }`}
//         >
//           POWERED BY JEEVA AI
//         </p>
//       </div>

//       <style>{`
//         .dark-mode {
//           --grid-color: rgba(34,211,238,0.045);
//           --particle-glow: rgba(34,211,238,0.7);
//           --matrix-color: #22d3ee;
//         }
//         .light-mode {
//           --grid-color: rgba(30,64,120,0.28);
//           --particle-glow: rgba(6,182,212,0.8);
//           --matrix-color: #0891b2;
//         }

//         .splash-root,
//         .splash-root * {
//           transition-property: color, background-color, border-color, box-shadow, opacity;
//           transition-duration: 500ms;
//           transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
//         }

//         /* Light mode subtle noise/texture */
//         .light-noise {
//           background-image:
//             radial-gradient(rgba(100,130,180,0.08) 1px, transparent 1px),
//             radial-gradient(rgba(100,130,180,0.06) 1px, transparent 1px);
//           background-size: 22px 22px, 40px 40px;
//           background-position: 0 0, 11px 11px;
//           mix-blend-mode: multiply;
//           opacity: 0.7;
//         }

//         .theme-flash {
//           background: radial-gradient(
//             circle at center,
//             rgba(34,211,238,0.55) 0%,
//             rgba(34,211,238,0.15) 40%,
//             transparent 70%
//           );
//           animation: flashExpand 500ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
//         }
//         @keyframes flashExpand {
//           0% { opacity: 0; transform: scale(0.4); }
//           40% { opacity: 1; transform: scale(1); }
//           100% { opacity: 0; transform: scale(2.2); }
//         }

//         .aurora {
//           position: absolute;
//           border-radius: 50%;
//           filter: blur(100px);
//           mix-blend-mode: screen;
//         }
//         .dark-mode .aurora { opacity: 0.55; }
//         .light-mode .aurora { opacity: 0.55; mix-blend-mode: multiply; }

//         .aurora-1 {
//           width: 55%; height: 55%; top: -10%; left: -10%;
//           background: radial-gradient(circle, rgba(34,211,238,0.35) 0%, transparent 65%);
//           animation: auroraFloat1 10s ease-in-out infinite;
//         }
//         .light-mode .aurora-1 {
//           background: radial-gradient(circle, rgba(8,145,178,0.45) 0%, transparent 65%);
//         }
//         .aurora-2 {
//           width: 60%; height: 60%; bottom: -15%; right: -15%;
//           background: radial-gradient(circle, rgba(59,130,246,0.28) 0%, transparent 65%);
//           animation: auroraFloat2 12s ease-in-out infinite;
//         }
//         .light-mode .aurora-2 {
//           background: radial-gradient(circle, rgba(79,70,229,0.4) 0%, transparent 65%);
//         }
//         .aurora-3 {
//           width: 45%; height: 45%; top: 40%; left: 50%;
//           background: radial-gradient(circle, rgba(139,92,246,0.22) 0%, transparent 65%);
//           animation: auroraFloat3 14s ease-in-out infinite;
//         }
//         .light-mode .aurora-3 {
//           background: radial-gradient(circle, rgba(147,51,234,0.35) 0%, transparent 65%);
//         }
//         @keyframes auroraFloat1 {
//           0%,100% { transform: translate(0,0) scale(1); }
//           50% { transform: translate(80px,60px) scale(1.15); }
//         }
//         @keyframes auroraFloat2 {
//           0%,100% { transform: translate(0,0) scale(1); }
//           50% { transform: translate(-70px,-50px) scale(1.2); }
//         }
//         @keyframes auroraFloat3 {
//           0%,100% { transform: translate(-50%,-50%) scale(1); }
//           50% { transform: translate(-45%,-55%) scale(1.25); }
//         }

//         .plasma-orb {
//           position: absolute;
//           top: 50%; left: 50%;
//           width: 500px; height: 500px;
//           margin-left: -250px; margin-top: -250px;
//           border-radius: 50%;
//           background:
//             radial-gradient(circle at 30% 30%, rgba(34,211,238,0.15) 0%, transparent 50%),
//             radial-gradient(circle at 70% 60%, rgba(139,92,246,0.12) 0%, transparent 50%),
//             radial-gradient(circle at 50% 80%, rgba(59,130,246,0.12) 0%, transparent 50%);
//           filter: blur(40px);
//           animation: plasmaShift 8s ease-in-out infinite;
//           mix-blend-mode: screen;
//         }
//         .light-mode .plasma-orb {
//           background:
//             radial-gradient(circle at 30% 30%, rgba(6,182,212,0.28) 0%, transparent 50%),
//             radial-gradient(circle at 70% 60%, rgba(168,85,247,0.24) 0%, transparent 50%),
//             radial-gradient(circle at 50% 80%, rgba(99,102,241,0.22) 0%, transparent 50%);
//           mix-blend-mode: multiply;
//         }
//         @keyframes plasmaShift {
//           0%,100% { transform: scale(1) rotate(0deg); opacity: 0.7; }
//           33% { transform: scale(1.15) rotate(120deg); opacity: 1; }
//           66% { transform: scale(1.05) rotate(240deg); opacity: 0.85; }
//         }

//         .matrix-col {
//           position: absolute;
//           top: -100%;
//           display: flex;
//           flex-direction: column;
//           gap: 4px;
//           font-family: monospace;
//           font-size: 12px;
//           color: var(--matrix-color);
//           text-shadow: 0 0 6px var(--particle-glow);
//           animation: matrixFall linear infinite;
//         }
//         @keyframes matrixFall {
//           0% { transform: translateY(0); opacity: 0; }
//           10% { opacity: 1; }
//           100% { transform: translateY(200vh); opacity: 0; }
//         }

//         .grid-overlay {
//           background-image:
//             linear-gradient(var(--grid-color) 1px, transparent 1px),
//             linear-gradient(90deg, var(--grid-color) 1px, transparent 1px);
//           background-size: 55px 55px;
//           mask-image: radial-gradient(ellipse at center, black 20%, transparent 75%);
//           -webkit-mask-image: radial-gradient(ellipse at center, black 20%, transparent 75%);
//           animation: gridPan 18s linear infinite;
//         }
//         @keyframes gridPan {
//           0% { background-position: 0 0; }
//           100% { background-position: 55px 55px; }
//         }

//         .particle {
//           position: absolute;
//           border-radius: 50%;
//           background: radial-gradient(circle, #67e8f9 0%, #22d3ee 40%, transparent 75%);
//           box-shadow: 0 0 8px var(--particle-glow);
//           animation: particleFloat linear infinite;
//         }
//         .light-mode .particle {
//           background: radial-gradient(circle, #0891b2 0%, #06b6d4 40%, transparent 75%);
//         }
//         @keyframes particleFloat {
//           0% { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
//           10% { opacity: 1; }
//           90% { opacity: 1; }
//           100% { transform: translateY(-120px) translateX(40px) scale(0.4); opacity: 0; }
//         }

//         .shooting-star {
//           position: absolute;
//           width: 2px; height: 2px;
//           background: #67e8f9;
//           border-radius: 50%;
//           box-shadow: 0 0 8px 2px rgba(103,232,249,0.9);
//           animation: shoot linear infinite;
//           opacity: 0;
//         }
//         .light-mode .shooting-star {
//           background: #0891b2;
//           box-shadow: 0 0 8px 2px rgba(6,182,212,0.8);
//         }
//         .shooting-star::after {
//           content: "";
//           position: absolute;
//           top: 50%; right: 0;
//           width: 90px; height: 1px;
//           transform: translateY(-50%);
//           background: linear-gradient(to left, rgba(103,232,249,0.9), transparent);
//         }
//         .light-mode .shooting-star::after {
//           background: linear-gradient(to left, rgba(6,182,212,0.9), transparent);
//         }
//         @keyframes shoot {
//           0% { transform: translate(0,0) rotate(-35deg); opacity: 0; }
//           5% { opacity: 1; }
//           35% { transform: translate(500px, 350px) rotate(-35deg); opacity: 0; }
//           100% { transform: translate(500px, 350px) rotate(-35deg); opacity: 0; }
//         }

//         .loader-wrapper {
//           position: relative;
//           width: 240px;
//           height: 240px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//         .electric-arc {
//           position: absolute;
//           inset: 20px;
//           border-radius: 50%;
//           border: 2px solid transparent;
//           border-top-color: rgba(103,232,249,0.9);
//           border-right-color: rgba(34,211,238,0.3);
//           filter: drop-shadow(0 0 6px rgba(103,232,249,1));
//           animation: arcRotate 2s linear infinite;
//         }
//         .light-mode .electric-arc {
//           border-top-color: rgba(6,182,212,0.95);
//           border-right-color: rgba(6,182,212,0.4);
//           filter: drop-shadow(0 0 6px rgba(6,182,212,0.9));
//         }
//         .arc-1 { animation-duration: 2s; }
//         .arc-2 {
//           inset: 32px;
//           border-top-color: rgba(59,130,246,0.8);
//           border-left-color: rgba(59,130,246,0.3);
//           animation-duration: 1.6s;
//           animation-direction: reverse;
//         }
//         .light-mode .arc-2 {
//           border-top-color: rgba(99,102,241,0.9);
//           border-left-color: rgba(99,102,241,0.4);
//         }
//         .arc-3 {
//           inset: 44px;
//           border-bottom-color: rgba(139,92,246,0.7);
//           border-right-color: rgba(139,92,246,0.3);
//           animation-duration: 2.4s;
//         }
//         .light-mode .arc-3 {
//           border-bottom-color: rgba(168,85,247,0.85);
//           border-right-color: rgba(168,85,247,0.4);
//         }
//         @keyframes arcRotate {
//           to { transform: rotate(360deg); }
//         }

//         .ripple {
//           position: absolute;
//           width: 120px; height: 120px;
//           border-radius: 50%;
//           border: 2px solid rgba(34,211,238,0.7);
//           animation: rippleExpand 1.6s ease-out infinite;
//         }
//         .light-mode .ripple {
//           border-color: rgba(6,182,212,0.85);
//         }
//         .ripple-2 { animation-delay: 0.8s; }
//         @keyframes rippleExpand {
//           0% {
//             transform: scale(0.4);
//             opacity: 1;
//             border-width: 3px;
//           }
//           100% {
//             transform: scale(2.4);
//             opacity: 0;
//             border-width: 1px;
//           }
//         }

//         .ring {
//           position: absolute;
//           border-radius: 50%;
//           border: 1px solid transparent;
//         }
//         .ring-outer {
//           inset: 0;
//           border-top-color: rgba(34,211,238,0.5);
//           border-right-color: rgba(34,211,238,0.15);
//           animation: spinCW 5s linear infinite;
//           filter: drop-shadow(0 0 6px rgba(34,211,238,0.6));
//         }
//         .light-mode .ring-outer {
//           border-top-color: rgba(6,182,212,0.75);
//           border-right-color: rgba(6,182,212,0.25);
//         }
//         .ring-middle {
//           inset: 22px;
//           border-bottom-color: rgba(56,189,248,0.4);
//           border-left-color: rgba(56,189,248,0.1);
//           animation: spinCCW 4s linear infinite;
//           filter: drop-shadow(0 0 5px rgba(56,189,248,0.5));
//         }
//         .light-mode .ring-middle {
//           border-bottom-color: rgba(99,102,241,0.7);
//           border-left-color: rgba(99,102,241,0.2);
//         }
//         .ring-inner {
//           inset: 46px;
//           border-top-color: rgba(103,232,249,0.35);
//           border-left-color: rgba(103,232,249,0.1);
//           animation: spinCW 2.8s linear infinite;
//         }
//         .light-mode .ring-inner {
//           border-top-color: rgba(6,182,212,0.65);
//           border-left-color: rgba(6,182,212,0.2);
//         }
//         @keyframes spinCW { to { transform: rotate(360deg); } }
//         @keyframes spinCCW { to { transform: rotate(-360deg); } }

//         .gemini-loader {
//           position: relative;
//           width: 120px; height: 120px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           filter: drop-shadow(0 0 30px rgba(34,211,238,0.45));
//         }
//         .light-mode .gemini-loader {
//           filter: drop-shadow(0 0 30px rgba(6,182,212,0.55));
//         }
//         .gemini-core {
//           position: absolute;
//           width: 14px; height: 14px;
//           border-radius: 50%;
//           background: radial-gradient(circle, #ffffff 0%, #67e8f9 40%, #22d3ee 70%, transparent 100%);
//           box-shadow:
//             0 0 20px rgba(34,211,238,1),
//             0 0 40px rgba(34,211,238,0.6),
//             0 0 70px rgba(34,211,238,0.35);
//           animation: corePulse 1.1s ease-in-out infinite;
//           z-index: 5;
//         }
//         .light-mode .gemini-core {
//           background: radial-gradient(circle, #ffffff 0%, #22d3ee 40%, #0891b2 70%, transparent 100%);
//           box-shadow:
//             0 0 20px rgba(6,182,212,1),
//             0 0 40px rgba(6,182,212,0.7),
//             0 0 70px rgba(6,182,212,0.4);
//         }
//         .gemini-core-halo {
//           position: absolute;
//           width: 60px; height: 60px;
//           border-radius: 50%;
//           background: radial-gradient(circle, rgba(34,211,238,0.3) 0%, transparent 70%);
//           animation: haloPulse 1.6s ease-in-out infinite;
//           z-index: 1;
//         }
//         .light-mode .gemini-core-halo {
//           background: radial-gradient(circle, rgba(6,182,212,0.45) 0%, transparent 70%);
//         }
//         @keyframes corePulse {
//           0%,100% { transform: scale(1); opacity: 1; }
//           50% { transform: scale(1.5); opacity: 0.75; }
//         }
//         @keyframes haloPulse {
//           0%,100% { transform: scale(1); opacity: 0.6; }
//           50% { transform: scale(1.8); opacity: 0.2; }
//         }

//         .gemini-triangle {
//           position: absolute;
//           width: 0; height: 0;
//           border-style: solid;
//           border-width: 0 26px 45px 26px;
//           border-color: transparent transparent rgba(34,211,238,0.9) transparent;
//           filter: drop-shadow(0 0 10px rgba(34,211,238,0.7));
//           transform-origin: 50% 70%;
//           animation-duration: 1.6s;
//           animation-iteration-count: infinite;
//           animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1);
//           opacity: 0.92;
//         }
//         .light-mode .gemini-triangle {
//           filter: drop-shadow(0 0 10px rgba(6,182,212,0.7));
//         }
//         .tri-1 { animation-name: orbit1; border-bottom-color: rgba(34,211,238,1); }
//         .tri-2 { animation-name: orbit2; border-bottom-color: rgba(56,189,248,0.9); }
//         .tri-3 { animation-name: orbit3; border-bottom-color: rgba(103,232,249,0.85); }
//         .light-mode .tri-1 { border-bottom-color: rgba(8,145,178,1); }
//         .light-mode .tri-2 { border-bottom-color: rgba(6,182,212,0.95); }
//         .light-mode .tri-3 { border-bottom-color: rgba(34,211,238,0.9); }

//         @keyframes orbit1 {
//           0%   { transform: rotate(0deg) translateY(-34px) rotate(0deg) scale(1); opacity: 0.95; }
//           33%  { transform: rotate(120deg) translateY(-34px) rotate(-120deg) scale(1.18); opacity: 1; }
//           66%  { transform: rotate(240deg) translateY(-34px) rotate(-240deg) scale(0.88); opacity: 0.8; }
//           100% { transform: rotate(360deg) translateY(-34px) rotate(-360deg) scale(1); opacity: 0.95; }
//         }
//         @keyframes orbit2 {
//           0%   { transform: rotate(120deg) translateY(-34px) rotate(-120deg) scale(0.88); opacity: 0.8; }
//           33%  { transform: rotate(240deg) translateY(-34px) rotate(-240deg) scale(1); opacity: 0.95; }
//           66%  { transform: rotate(360deg) translateY(-34px) rotate(-360deg) scale(1.18); opacity: 1; }
//           100% { transform: rotate(480deg) translateY(-34px) rotate(-480deg) scale(0.88); opacity: 0.8; }
//         }
//         @keyframes orbit3 {
//           0%   { transform: rotate(240deg) translateY(-34px) rotate(-240deg) scale(1.18); opacity: 1; }
//           33%  { transform: rotate(360deg) translateY(-34px) rotate(-360deg) scale(0.88); opacity: 0.8; }
//           66%  { transform: rotate(480deg) translateY(-34px) rotate(-480deg) scale(1); opacity: 0.95; }
//           100% { transform: rotate(600deg) translateY(-34px) rotate(-600deg) scale(1.18); opacity: 1; }
//         }

//         .sound-wave {
//           position: absolute;
//           width: 120px; height: 120px;
//           border-radius: 50%;
//           border: 1px solid rgba(34,211,238,0.5);
//           animation: waveEmit 2s ease-out infinite;
//         }
//         .light-mode .sound-wave {
//           border-color: rgba(6,182,212,0.7);
//         }
//         .sw-1 { animation-delay: 0s; }
//         .sw-2 { animation-delay: 0.66s; }
//         .sw-3 { animation-delay: 1.33s; }
//         @keyframes waveEmit {
//           0% { transform: scale(0.6); opacity: 0.9; border-color: rgba(34,211,238,0.8); }
//           100% { transform: scale(2.2); opacity: 0; border-color: rgba(34,211,238,0); }
//         }

//         .spark {
//           position: absolute;
//           top: 50%; left: 50%;
//           border-radius: 50%;
//           background: radial-gradient(circle, #ffffff 0%, #67e8f9 50%, transparent 100%);
//           box-shadow: 0 0 10px rgba(103,232,249,1);
//           pointer-events: none;
//           animation: sparkFly linear forwards;
//         }
//         .light-mode .spark {
//           background: radial-gradient(circle, #ffffff 0%, #22d3ee 50%, transparent 100%);
//           box-shadow: 0 0 10px rgba(6,182,212,1);
//         }
//         @keyframes sparkFly {
//           0% {
//             transform: translate(-50%, -50%) translate(0,0) scale(1);
//             opacity: 1;
//           }
//           100% {
//             transform: translate(-50%, -50%) translate(var(--spark-x), var(--spark-y)) scale(0.2);
//             opacity: 0;
//           }
//         }

//         .letter {
//           display: inline-block;
//           opacity: 0;
//           transform: translateY(24px) rotateX(-90deg);
//           animation: letterReveal 500ms cubic-bezier(.22,1,.36,1) forwards;
//         }
//         .letter-1 { animation-delay: 480ms; }
//         .letter-2 { animation-delay: 550ms; }
//         .letter-3 { animation-delay: 620ms; }
//         .letter-4 { animation-delay: 690ms; }
//         .letter-5 { animation-delay: 760ms; }
//         .letter-6 { animation-delay: 870ms; }
//         .letter-7 { animation-delay: 940ms; }

//         @keyframes letterReveal {
//           0% { opacity: 0; transform: translateY(24px) rotateX(-90deg); filter: blur(8px); }
//           100% { opacity: 1; transform: translateY(0) rotateX(0); filter: blur(0); }
//         }

//         .chroma-flicker {
//           animation: chromaFlicker 3s ease-in-out infinite;
//           animation-delay: 1.5s;
//         }
//         @keyframes chromaFlicker {
//           0%, 92%, 100% { text-shadow: none; }
//           93% { text-shadow: -2px 0 rgba(255,0,80,0.7), 2px 0 rgba(0,255,255,0.7); }
//           94% { text-shadow: 2px 0 rgba(255,0,80,0.7), -2px 0 rgba(0,255,255,0.7); }
//           95% { text-shadow: -1px 0 rgba(255,0,80,0.5), 1px 0 rgba(0,255,255,0.5); }
//         }

//         .glow-text {
//           text-shadow: 0 0 20px rgba(255,255,255,0.35);
//         }
//         .light-mode .glow-text {
//           text-shadow: 0 0 16px rgba(71,85,105,0.2);
//         }
//         .glow-text-cyan {
//           text-shadow:
//             0 0 14px rgba(34,211,238,0.9),
//             0 0 30px rgba(34,211,238,0.5);
//         }
//         .light-mode .glow-text-cyan {
//           text-shadow:
//             0 0 12px rgba(6,182,212,0.6),
//             0 0 24px rgba(6,182,212,0.35);
//         }

//         .splash-divider {
//           animation: dividerGrow 700ms 1050ms cubic-bezier(.22,1,.36,1) both;
//         }
//         .splash-subtitle {
//           animation: splashSubtitle 500ms 1150ms cubic-bezier(.22,1,.36,1) both;
//         }
//         .bottom-text {
//           animation: splashSubtitle 600ms 1300ms cubic-bezier(.22,1,.36,1) both;
//         }
//         @keyframes splashSubtitle {
//           0% { opacity: 0; transform: translateY(12px); }
//           100% { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes dividerGrow {
//           0% { opacity: 0; transform: scaleX(0); }
//           100% { opacity: 1; transform: scaleX(1); }
//         }

//         .shimmer {
//           background: linear-gradient(
//             90deg,
//             transparent 0%,
//             rgba(34,211,238,0.35) 50%,
//             transparent 100%
//           );
//           animation: shimmerMove 1.2s linear infinite;
//         }
//         .light-mode .shimmer {
//           background: linear-gradient(
//             90deg,
//             transparent 0%,
//             rgba(6,182,212,0.5) 50%,
//             transparent 100%
//           );
//         }
//         @keyframes shimmerMove {
//           0% { transform: translateX(-100%); }
//           100% { transform: translateX(100%); }
//         }

//         .animate-ping-slow {
//           animation: pingSlow 1.4s cubic-bezier(0, 0, 0.2, 1) infinite;
//         }
//         @keyframes pingSlow {
//           0% { transform: translate(50%, -50%) scale(1); opacity: 1; }
//           75%, 100% { transform: translate(50%, -50%) scale(2); opacity: 0; }
//         }

//         .animate-pulse-slow {
//           animation: ambientPulse 3.5s ease-in-out infinite;
//         }
//         @keyframes ambientPulse {
//           0%,100% { opacity: 0.5; transform: translate(-50%,-50%) scale(1); }
//           50% { opacity: 0.9; transform: translate(-50%,-50%) scale(1.15); }
//         }

//         .theme-toggle {
//           transition: all 500ms cubic-bezier(0.4, 0, 0.2, 1);
//         }
//         .theme-toggle::before {
//           content: "";
//           position: absolute;
//           inset: -6px;
//           border-radius: 9999px;
//           background: radial-gradient(circle, rgba(34,211,238,0.15) 0%, transparent 70%);
//           opacity: 0;
//           transition: opacity 400ms ease;
//         }
//         .theme-toggle:hover::before {
//           opacity: 1;
//         }
//       `}</style>
//     </div>
//   );
// }







// import React, { useCallback, useEffect, useRef, useState } from "react";
// import LOGO_DROP from "../assets/water-drop.png";
// import LOGO_TREE from "../assets/JeevaTree.png";

// const DURATION = 5200;
// const BLAST = 2.2; // seconds: when the vortex explodes
// const RING = 2 * Math.PI * 140;

// // Full-screen water: vortex (slow to fast), collapse into the centre, sea-wave blast, then calm tides.
// function WaterStorm({ isLight }) {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas?.getContext("2d");
//     if (!ctx || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

//     let W = 0;
//     let H = 0;
//     let R = 0;
//     const resize = () => {
//       const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
//       W = window.innerWidth;
//       H = window.innerHeight;
//       R = Math.hypot(W, H) / 2;
//       canvas.width = W * ratio;
//       canvas.height = H * ratio;
//       ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
//     };
//     resize();
//     window.addEventListener("resize", resize);

//     const water = isLight ? "8,120,160" : "34,211,238";
//     const deep = isLight ? "14,90,150" : "20,110,190";
//     const foam = isLight ? "10,110,150" : "225,252,255";
//     const rnd = Math.random;
//     const clamp = (v) => Math.min(Math.max(v, 0), 1);

//     const swirl = Array.from({ length: 900 }, (_, i) => {
//       const radius = 0.06 + rnd() * 1.02;
//       return {
//         radius,
//         angle: ((i % 5) * Math.PI * 2) / 5 + radius * 5 + (rnd() - 0.5) * 0.9,
//         width: 1 + rnd() * 3,
//         light: rnd(),
//       };
//     });
//     const spray = Array.from({ length: 650 }, () => ({
//       angle: rnd() * Math.PI * 2,
//       speed: 0.15 + rnd() * rnd() * 1.1,
//       size: 0.8 + rnd() * 3.2,
//       life: 0.7 + rnd() * 1.1,
//     }));

//     // position of a swirling drop at time t
//     const spin = (drop, t) => {
//       const p = clamp(t / BLAST);
//       const radius = drop.radius * R * (1 - p ** 3);
//       const angle = drop.angle + t * 0.7 + 13 * p ** 3;
//       return [W / 2 + Math.cos(angle) * radius, H * 0.5 + Math.sin(angle) * radius * 0.85];
//     };

//     const line = (from, to, width, style) => {
//       ctx.lineWidth = width;
//       ctx.strokeStyle = style;
//       ctx.beginPath();
//       ctx.moveTo(from[0], from[1]);
//       ctx.lineTo(to[0], to[1]);
//       ctx.stroke();
//     };

//     const drawVortex = (t) => {
//       const fade = clamp(t / 0.35);
//       const p = clamp(t / BLAST);

//       // broad spiral currents
//       for (let arm = 0; arm < 5; arm += 1) {
//         ctx.beginPath();
//         for (let k = 0; k <= 60; k += 1) {
//           const radius = 0.03 + (k / 60) * 1.1;
//           const point = spin({ radius, angle: (arm * Math.PI * 2) / 5 + radius * 5 }, t);
//           if (k === 0) ctx.moveTo(point[0], point[1]);
//           else ctx.lineTo(point[0], point[1]);
//         }
//         ctx.lineWidth = 46 * (1 - p * 0.6);
//         ctx.strokeStyle = `rgba(${deep},${0.13 * fade})`;
//         ctx.stroke();
//         ctx.lineWidth = 12;
//         ctx.strokeStyle = `rgba(${water},${0.18 * fade})`;
//         ctx.stroke();
//       }

//       swirl.forEach((drop) => {
//         const tone = drop.light > 0.8 ? foam : drop.light > 0.3 ? water : deep;
//         line(spin(drop, t - 0.03 - p * 0.05), spin(drop, t), drop.width, `rgba(${tone},${0.85 * fade})`);
//       });

//       // energy building in the centre
//       const core = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, 40 + 190 * p ** 4);
//       core.addColorStop(0, `rgba(${foam},${p ** 3})`);
//       core.addColorStop(0.35, `rgba(${water},${0.6 * p ** 2})`);
//       core.addColorStop(1, `rgba(${water},0)`);
//       ctx.fillStyle = core;
//       ctx.fillRect(0, 0, W, H);
//     };

//     // one ragged sea-wave ring with a foaming crest
//     const wave = (u, delay, strength) => {
//       const age = (u - delay) / 1.5;
//       if (age <= 0 || age >= 1) return;
//       const radius = R * 1.25 * (1 - (1 - age) ** 2.4);
//       const alpha = (1 - age) * strength;
//       const edge = (angle, scale) =>
//         radius *
//         scale *
//         (1 +
//           0.05 * Math.sin(angle * 9 + u * 7 + delay * 20) +
//           0.03 * Math.sin(angle * 17 - u * 11) +
//           0.014 * Math.sin(angle * 41 + u * 17));
//       const trace = (scale) => {
//         for (let k = 0; k <= 180; k += 1) {
//           const a = (k / 180) * Math.PI * 2;
//           const r = edge(a, scale);
//           const x = W / 2 + Math.cos(a) * r;
//           const y = H / 2 + Math.sin(a) * r;
//           if (k === 0) ctx.moveTo(x, y);
//           else ctx.lineTo(x, y);
//         }
//         ctx.closePath();
//       };

//       const body = ctx.createRadialGradient(W / 2, H / 2, radius * 0.55, W / 2, H / 2, radius * 1.05);
//       body.addColorStop(0, `rgba(${deep},0)`);
//       body.addColorStop(0.75, `rgba(${deep},${0.45 * alpha})`);
//       body.addColorStop(1, `rgba(${water},${0.75 * alpha})`);
//       ctx.fillStyle = body;
//       ctx.beginPath();
//       trace(1);
//       trace(0.55);
//       ctx.fill("evenodd");

//       ctx.beginPath();
//       trace(1);
//       ctx.lineWidth = 3 + 9 * (1 - age);
//       ctx.strokeStyle = `rgba(${foam},${alpha})`;
//       ctx.stroke();

//       ctx.fillStyle = `rgba(${foam},${alpha})`;
//       for (let k = 0; k < 110; k += 1) {
//         const a = (k / 110) * Math.PI * 2 + delay;
//         const r = edge(a, 1) + 8 + ((k * 37) % 29);
//         ctx.beginPath();
//         ctx.arc(W / 2 + Math.cos(a) * r, H / 2 + Math.sin(a) * r, 1 + ((k * 13) % 4), 0, Math.PI * 2);
//         ctx.fill();
//       }
//     };

//     const drawBlast = (u) => {
//       [0, 0.13, 0.28, 0.46, 0.68].forEach((delay, i) => wave(u, delay, 1 - i * 0.13));

//       spray.forEach((drop) => {
//         const at = (time) => {
//           const dist = drop.speed * R * 1.5 * (1 - Math.exp(-2.4 * time)) * 0.9;
//           return [
//             W / 2 + Math.cos(drop.angle) * dist,
//             H / 2 + Math.sin(drop.angle) * dist + 130 * time * time,
//           ];
//         };
//         if (u >= drop.life) return;
//         line(at(Math.max(u - 0.045, 0)), at(u), drop.size, `rgba(${foam},${1 - u / drop.life})`);
//       });

//       const flash = 1 - u / 0.45;
//       if (flash > 0) {
//         ctx.fillStyle = `rgba(${isLight ? "255,255,255" : "190,245,255"},${flash * 0.85})`;
//         ctx.fillRect(0, 0, W, H);
//       }
//     };

//     // calm sea that stays alive behind the logo
//     const drawTides = (t) => {
//       const rise = clamp((t - BLAST - 0.5) / 1.2);
//       [0, 1, 2].forEach((n) => {
//         const base = H - (110 - n * 32) * rise;
//         ctx.beginPath();
//         ctx.moveTo(0, H);
//         for (let x = 0; x <= W + 20; x += 20) {
//           ctx.lineTo(
//             x,
//             base + 18 * Math.sin(x / (150 - n * 28) + t * (1.8 + n * 0.7) * (n % 2 ? -1 : 1))
//           );
//         }
//         ctx.lineTo(W, H);
//         ctx.fillStyle = `rgba(${n % 2 ? deep : water},${0.13 * rise})`;
//         ctx.fill();
//         ctx.lineWidth = 1.5;
//         ctx.strokeStyle = `rgba(${foam},${0.28 * rise})`;
//         ctx.stroke();
//       });
//     };

//     let frame = 0;
//     const start = performance.now();
//     const draw = () => {
//       const t = (performance.now() - start) / 1000;
//       ctx.clearRect(0, 0, W, H);
//       ctx.lineCap = "round";
//       ctx.globalCompositeOperation = isLight ? "source-over" : "lighter";
//       if (t < BLAST) drawVortex(t);
//       else {
//         drawBlast(t - BLAST);
//         drawTides(t);
//       }
//       frame = requestAnimationFrame(draw);
//     };
//     draw();

//     return () => {
//       cancelAnimationFrame(frame);
//       window.removeEventListener("resize", resize);
//     };
//   }, [isLight]);

//   return <canvas ref={canvasRef} aria-hidden="true" className="sp-sea" />;
// }

// export default function SplashScreen({ onComplete }) {
//   const [progress, setProgress] = useState(0);
//   const [run, setRun] = useState(0); // bumps to restart the animation
//   const [theme, setTheme] = useState(() =>
//     window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark"
//   );
//   const completeRef = useRef(onComplete);
//   completeRef.current = onComplete;
//   const isLight = theme === "light";

//   const toggleTheme = useCallback(() => {
//     setTheme((t) => (t === "dark" ? "light" : "dark"));
//     setProgress(0);
//     setRun((r) => r + 1);
//   }, []);

//   useEffect(() => {
//     const start = performance.now();
//     const interval = setInterval(() => {
//       setProgress(Math.min(((performance.now() - start) / DURATION) * 100, 100));
//     }, 16);
//     return () => clearInterval(interval);
//   }, [run]);

//   const done = progress >= 100;
//   useEffect(() => {
//     if (!done) return;
//     const timer = setTimeout(() => completeRef.current(), 300);
//     return () => clearTimeout(timer);
//   }, [done]);

//   return (
//     <div className={`sp ${isLight ? "sp--light" : ""}`}>
//       <style>{CSS}</style>

//       <button
//         type="button"
//         onClick={toggleTheme}
//         aria-label="Toggle theme and restart"
//         className="sp-theme"
//       >
//         {isLight ? "☀" : "☾"}
//       </button>

//       <div key={run} className="sp-stage">
//         <span className="sp-light sp-light--a" />
//         <span className="sp-light sp-light--b" />
//         <WaterStorm isLight={isLight} />

//         <div className="sp-logo">
//           {/* ripples after the blast */}
//           {[0, 1, 2].map((i) => (
//             <span key={i} className="sp-ripple" style={{ animationDelay: `${2.6 + i * 0.3}s` }} />
//           ))}

//           {/* curved brand name */}
//           <svg className="sp-arc" viewBox="0 0 300 300" aria-label="JeevaAI">
//             <path id="sp-arc-path" d="M 24 150 A 126 126 0 0 1 276 150" fill="none" />
//             <text className="sp-name" transform="translate(0 -36)">
//               <textPath href="#sp-arc-path" startOffset="50%" textAnchor="middle">
//                 Jeeva<tspan className="sp-ai">AI</tspan>
//               </textPath>
//             </text>
//           </svg>

//           {/* progress ring */}
//           <svg className="sp-ring" viewBox="0 0 300 300" aria-hidden="true">
//             <circle className="sp-track" cx="150" cy="150" r="140" />
//             <circle
//               className="sp-bar"
//               cx="150"
//               cy="150"
//               r="140"
//               strokeDasharray={RING}
//               strokeDashoffset={RING * (1 - progress / 100)}
//             />
//           </svg>

//           {/* water drop swirls into the water tree */}
//           <span className="sp-orb">
//             <img src={LOGO_DROP} alt="" className="sp-art sp-art--drop" />
//             <img src={LOGO_TREE} alt="" className="sp-art sp-art--tree" />
//             <span className="sp-shine" />
//           </span>
//         </div>

//         {/* voice wave */}
//         <div className="sp-voice" aria-hidden="true">
//           {Array.from({ length: 33 }, (_, i) => (
//             <span
//               key={i}
//               style={{
//                 height: `${8 + 26 * Math.sin((Math.PI * (i + 1)) / 34)}px`,
//                 animationDelay: `${-((i * 7) % 11) / 10}s`,
//               }}
//             />
//           ))}
//         </div>

//         <p className="sp-sub">Voice AI Platform</p>
//         <p className="sp-status" role="status">
//           {done ? "Ready" : "Initializing"} · {Math.round(progress)}%
//         </p>
//         <p className="sp-powered">POWERED BY JEEVA AI</p>
//       </div>
//     </div>
//   );
// }

// const CSS = `
// @import url("https://fonts.googleapis.com/css2?family=Elsie+Swash+Caps:wght@900&display=swap");

// .sp{--bg:#0b1716;--text:#eafcff;--mut:#7f9a9d;--acc:#22d3ee;
//   position:fixed;inset:0;z-index:9999;overflow:hidden;color:var(--text);
//   background:radial-gradient(circle at 50% 42%,#12302f 0%,var(--bg) 55%,#050a0a 100%)}
// .sp--light{--bg:#e6f4f7;--text:#0b2f38;--mut:#4d6e75;--acc:#0891b2;
//   background:radial-gradient(circle at 50% 42%,#fff 0%,var(--bg) 55%,#cfe6ec 100%)}
// .sp-stage{position:relative;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center}

// .sp-theme{position:absolute;top:20px;right:20px;z-index:2;width:44px;height:44px;border-radius:50%;
//   border:1px solid rgba(34,211,238,.35);background:transparent;color:var(--acc);font-size:20px;cursor:pointer}

// .sp-light{position:absolute;width:55vmax;height:55vmax;border-radius:50%;filter:blur(70px);pointer-events:none;
//   background:radial-gradient(circle,rgba(34,211,238,.16),transparent 65%);animation:sp-drift 6s ease-in-out infinite alternate}
// .sp-light--a{top:-25vmax;left:-15vmax}
// .sp-light--b{bottom:-28vmax;right:-15vmax;animation-delay:-3s}

// .sp-logo{position:relative;width:min(300px,78vw,48vh);aspect-ratio:1}
// .sp-logo>*{position:absolute}
// .sp-arc,.sp-ring{inset:0;width:100%;height:100%;overflow:visible}
// .sp-name{font:900 38px "Elsie Swash Caps",serif;letter-spacing:2px;fill:var(--text);
//   filter:drop-shadow(0 0 8px rgba(34,211,238,.7));opacity:0;animation:sp-fade .7s 3.9s ease-out forwards}
// .sp-ai{fill:var(--acc)}

// .sp-ring{transform:rotate(-90deg);opacity:0;animation:sp-fade .5s 2.5s forwards}
// .sp-sea{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
// .sp-track,.sp-bar{fill:none;stroke-width:2}
// .sp-track{stroke:rgba(34,211,238,.14)}
// .sp-bar{stroke:var(--acc);stroke-linecap:round;filter:drop-shadow(0 0 6px var(--acc))}

// .sp-orb{inset:11%;border-radius:50%;overflow:hidden;background:#02070d;
//   box-shadow:0 0 50px rgba(34,211,238,.45),inset 0 0 30px rgba(34,211,238,.3);
//   opacity:0;animation:sp-born .7s 2.4s cubic-bezier(.34,1.56,.64,1) forwards}
// .sp-art{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:50%}
// .sp-art--drop{animation:sp-swirl-out .65s 3.3s ease-in forwards}
// .sp-art--tree{opacity:0;animation:sp-swirl-in .75s 3.75s ease-out forwards}
// .sp-shine{position:absolute;inset:0;transform:translateX(-120%);
//   background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.35) 50%,transparent 65%);
//   animation:sp-shine 1.6s 2.9s ease-in-out infinite}

// .sp-ripple{inset:11%;border-radius:50%;border:1px solid var(--acc);opacity:0;
//   animation:sp-ripple 1.4s ease-out forwards}

// .sp-voice{display:flex;align-items:center;gap:4px;height:40px;margin-top:30px;opacity:0;animation:sp-fade .7s 4s forwards}
// .sp-logo,.sp-voice,.sp-sub,.sp-status,.sp-powered{position:relative;z-index:1}
// .sp-voice span{width:3px;border-radius:3px;background:var(--acc);box-shadow:0 0 8px rgba(34,211,238,.6);
//   animation:sp-voice .9s ease-in-out infinite alternate}
// .sp-sub{margin:16px 0 0;font-size:13px;letter-spacing:6px;text-transform:uppercase;color:var(--mut);
//   opacity:0;animation:sp-fade .7s 4.1s ease-out forwards}
// .sp-status{margin:12px 0 0;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:var(--acc)}
// .sp-stage .sp-powered{position:absolute;bottom:24px;margin:0;font-size:10px;letter-spacing:4px;color:var(--mut)}

// @keyframes sp-drift{to{transform:translate(8vmax,6vmax) scale(1.2)}}
// @keyframes sp-fade{to{opacity:1}}
// @keyframes sp-ripple{0%{transform:scale(.1);opacity:1}100%{transform:scale(2.6);opacity:0}}
// @keyframes sp-born{0%{opacity:0;transform:scale(.1)}100%{opacity:1;transform:scale(1)}}
// @keyframes sp-swirl-out{to{opacity:0;transform:rotate(360deg) scale(.1)}}
// @keyframes sp-swirl-in{from{opacity:0;transform:rotate(-360deg) scale(.1)}to{opacity:1;transform:none}}
// @keyframes sp-shine{60%,100%{transform:translateX(120%)}}
// @keyframes sp-voice{from{transform:scaleY(.3);opacity:.5}to{transform:scaleY(1.1);opacity:1}}

// @media (prefers-reduced-motion:reduce){
//   .sp *{animation:none!important}
//   .sp-name,.sp-orb,.sp-sub,.sp-ring,.sp-voice{opacity:1}
//   .sp-art--drop{opacity:1}
//   .sp-shine{display:none}
// }
// `;





// import React, { useCallback, useEffect, useRef, useState } from "react";
// import LOGO_DROP from "../assets/water-drop.png";
// import LOGO_TREE from "../assets/JeevaTree.png";

// const DURATION = 3600;
// const BLAST = 1.3; // seconds: when the vortex explodes
// const RING = 2 * Math.PI * 140;

// // Full-screen water: vortex (slow to fast), collapse into the centre, sea-wave blast, then calm tides.
// function WaterStorm({ isLight }) {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas?.getContext("2d");
//     if (!ctx || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

//     let W = 0;
//     let H = 0;
//     let R = 0;
//     const resize = () => {
//       const ratio = 1;
//       W = window.innerWidth;
//       H = window.innerHeight;
//       R = Math.hypot(W, H) / 2;
//       canvas.width = W * ratio;
//       canvas.height = H * ratio;
//       ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
//     };
//     resize();
//     window.addEventListener("resize", resize);

//     const water = isLight ? "8,120,160" : "34,211,238";
//     const deep = isLight ? "14,90,150" : "20,110,190";
//     const foam = isLight ? "10,110,150" : "225,252,255";
//     const rnd = Math.random;
//     const clamp = (v) => Math.min(Math.max(v, 0), 1);

//     // paint the water once onto three layers, then just spin them (smooth and cheap)
//     const SIZE = 800;
//     const makeLayer = (count, from, to, maxWidth, colors) => {
//       const layer = document.createElement("canvas");
//       layer.width = SIZE;
//       layer.height = SIZE;
//       const g = layer.getContext("2d");
//       g.translate(SIZE / 2, SIZE / 2);
//       g.lineCap = "round";
//       for (let i = 0; i < count; i += 1) {
//         const radius = (from + (to - from) * rnd()) * (SIZE / 2);
//         const begin = rnd() * Math.PI * 2;
//         const sweep = 0.015 + rnd() * rnd() * 0.3;
//         g.globalAlpha = 0.18 + rnd() * 0.55;
//         g.strokeStyle = colors[Math.floor(rnd() * colors.length)];
//         g.lineWidth = 1 + rnd() * rnd() * maxWidth;
//         g.beginPath();
//         g.arc(rnd() * 8 - 4, rnd() * 8 - 4, radius, begin, begin + sweep);
//         g.stroke();
//       }
//       return layer;
//     };
//     const blues = ["#0a63c9", "#1583e0", "#35a7f0", "#7ccdfa", "#c4ecff", "#ffffff"];
//     const layers = [
//       // soft outer water
//       { image: makeLayer(1100, 0.34, 1, 18, ["#35a7f0", "#7ccdfa", "#c4ecff", "#ffffff"]), speed: 1 },
//       // thick inner current
//       { image: makeLayer(1000, 0.27, 0.66, 10, blues), speed: 1.35 },
//       // sharp dark rims of the whirlpool
//       { image: makeLayer(160, 0.29, 0.33, 5, ["#054a9c", "#0a63c9", "#1583e0"]), speed: 1.8 },
//       { image: makeLayer(200, 0.52, 0.57, 6, ["#054a9c", "#0a63c9", "#35a7f0"]), speed: 1.55 },
//     ];

//     const line = (from, to, width, style) => {
//       ctx.lineWidth = width;
//       ctx.strokeStyle = style;
//       ctx.beginPath();
//       ctx.moveTo(from[0], from[1]);
//       ctx.lineTo(to[0], to[1]);
//       ctx.stroke();
//     };

//     // water whirlpool: spins slow to fast, then is sucked into the centre
//     const drawVortex = (t) => {
//       const fade = clamp(t / 0.3);
//       const p = clamp(t / BLAST);
//       const pull = clamp((p - 0.68) / 0.32) ** 2;
//       const scale = (1.18 - 0.18 * clamp(p / 0.68)) * (1 - 0.94 * pull);
//       const turn = t * 0.9 + 11 * p ** 3;

//       // bright watery backdrop with a white eye
//       const sky = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, R);
//       sky.addColorStop(0, "#ffffff");
//       sky.addColorStop(0.28, "#ffffff");
//       sky.addColorStop(0.42, "#a9defc");
//       sky.addColorStop(0.7, "#8fd2fb");
//       sky.addColorStop(1, "#d6f1ff");
//       ctx.globalAlpha = fade * (1 - pull);
//       ctx.fillStyle = sky;
//       ctx.fillRect(0, 0, W, H);

//       ctx.globalAlpha = fade;
//       const side = R * 2.3 * scale;
//       layers.forEach(({ image, speed }) => {
//         ctx.save();
//         ctx.translate(W / 2, H / 2);
//         ctx.rotate(turn * speed);
//         ctx.drawImage(image, -side / 2, -side / 2, side, side);
//         ctx.restore();
//       });
//       ctx.globalAlpha = 1;
//     };

//     // calm sea that stays alive behind the logo
//     const drawTides = (t) => {
//       const rise = clamp((t - BLAST - 0.5) / 1.2);
//       [0, 1, 2].forEach((n) => {
//         const base = H - (110 - n * 32) * rise;
//         ctx.beginPath();
//         ctx.moveTo(0, H);
//         for (let x = 0; x <= W + 20; x += 20) {
//           ctx.lineTo(
//             x,
//             base + 18 * Math.sin(x / (150 - n * 28) + t * (1.8 + n * 0.7) * (n % 2 ? -1 : 1))
//           );
//         }
//         ctx.lineTo(W, H);
//         ctx.fillStyle = `rgba(${n % 2 ? deep : water},${0.13 * rise})`;
//         ctx.fill();
//         ctx.lineWidth = 1.5;
//         ctx.strokeStyle = `rgba(${foam},${0.28 * rise})`;
//         ctx.stroke();
//       });
//     };

//     let frame = 0;
//     const start = performance.now();
//     const draw = () => {
//       const t = (performance.now() - start) / 1000;
//       ctx.clearRect(0, 0, W, H);
//       ctx.lineCap = "round";
//       ctx.globalCompositeOperation = isLight || t < BLAST ? "source-over" : "lighter";
//       if (t < BLAST) drawVortex(t);
//       else drawTides(t);
//       frame = requestAnimationFrame(draw);
//     };
//     draw();

//     return () => {
//       cancelAnimationFrame(frame);
//       window.removeEventListener("resize", resize);
//     };
//   }, [isLight]);

//   return <canvas ref={canvasRef} aria-hidden="true" className="sp-sea" />;
// }

// // Liquid splash at the centre: particles are merged on the GPU and shaded like real water.
// function WaterBlast({ isLight }) {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const gl = canvas?.getContext("webgl", { premultipliedAlpha: true, antialias: false });
//     if (!gl || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

//     const shader = (type, source) => {
//       const s = gl.createShader(type);
//       gl.shaderSource(s, source);
//       gl.compileShader(s);
//       return s;
//     };
//     const program = (vs, fs) => {
//       const p = gl.createProgram();
//       gl.attachShader(p, shader(gl.VERTEX_SHADER, vs));
//       gl.attachShader(p, shader(gl.FRAGMENT_SHADER, fs));
//       gl.linkProgram(p);
//       return p;
//     };

//     // pass 1: every particle adds a soft blob, so neighbours melt together
//     const blobs = program(
//       `attribute vec3 p; uniform vec2 res;
//        void main(){ gl_Position=vec4(p.x/res.x*2.-1., 1.-p.y/res.y*2., 0., 1.); gl_PointSize=p.z; }`,
//       `precision mediump float;
//        void main(){ vec2 d=gl_PointCoord*2.-1.; float r=dot(d,d); if(r>1.) discard;
//          gl_FragColor=vec4((1.-r)*(1.-r)*.7); }`
//     );
//     // pass 2: turn the blob density into a lit, see-through water surface
//     const water = program(
//       `attribute vec2 p; varying vec2 uv; void main(){ uv=p*.5+.5; gl_Position=vec4(p,0.,1.); }`,
//       `precision mediump float; varying vec2 uv; uniform sampler2D tex; uniform vec2 px; uniform float light, fade, time;
//        float h(vec2 o){ return sqrt(texture2D(tex, uv+o*px).r); }
//        void main(){
//          float d=texture2D(tex,uv).r;
//          float a=smoothstep(.16,.27,d);
//          if(a<=0.){ gl_FragColor=vec4(0.); return; }
//          vec3 n=normalize(vec3(h(vec2(-2.,0.))-h(vec2(2.,0.)), h(vec2(0.,-2.))-h(vec2(0.,2.)), .22));
//          n=normalize(n+vec3(.28*sin(uv.x*55.+uv.y*31.+time*9.)*sin(uv.y*47.-time*7.), .28*sin(uv.y*61.-uv.x*23.+time*8.), 0.));
//          vec3 L=normalize(vec3(-.45,.7,.55));
//          float spec=pow(max(dot(reflect(-L,n),vec3(0.,0.,1.)),0.),22.);
//          float rim=pow(1.-n.z,1.6);
//          vec3 deep=mix(vec3(.02,.30,.50), vec3(.03,.36,.60), light);
//          vec3 clear=mix(vec3(.38,.86,.98), vec3(.45,.80,.95), light);
//          vec3 col=mix(deep, clear, max(dot(n,L),0.)*.8);
//          col=mix(col, vec3(.80,.97,1.), rim*.85);
//          col+=spec*1.1;
//          float alpha=a*clamp(.62+rim*.4+spec,0.,1.)*fade;
//          gl_FragColor=vec4(min(col,1.)*alpha, alpha);
//        }`
//     );

//     const target = gl.createTexture();
//     const frameBuffer = gl.createFramebuffer();
//     const points = gl.createBuffer();
//     const quad = gl.createBuffer();
//     gl.bindBuffer(gl.ARRAY_BUFFER, quad);
//     gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

//     let W = 0;
//     let H = 0;
//     const resize = () => {
//       W = Math.round(window.innerWidth * 0.75);
//       H = Math.round(window.innerHeight * 0.75);
//       canvas.width = W;
//       canvas.height = H;
//       gl.bindTexture(gl.TEXTURE_2D, target);
//       gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
//       gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
//       gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
//       gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
//       gl.bindFramebuffer(gl.FRAMEBUFFER, frameBuffer);
//       gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target, 0);
//     };
//     resize();
//     window.addEventListener("resize", resize);

//     const rnd = Math.random;
//     const drops = [];
//     // long water tongues that stretch and break into drops
//     for (let s = 0; s < 46; s += 1) {
//       const angle = (s / 46) * Math.PI * 2 + rnd() * 0.25;
//       const speed = 0.3 + rnd() * rnd() * 0.75;
//       const thick = 0.022 + rnd() * 0.03;
//       const bend = (rnd() - 0.5) * 0.09;
//       for (let k = 0; k < 34; k += 1) {
//         const f = k / 33;
//         const tip = k > 30 ? 1.45 : 1;
//         drops.push({
//           angle: angle + (rnd() - 0.5) * 0.09,
//           speed: speed * (0.12 + 0.88 * f) * (0.93 + rnd() * 0.14),
//           size: thick * (1.5 - f) * tip * (0.8 + rnd() * 0.4),
//           bend: bend * f,
//           life: 0.55 + rnd() * 0.75,
//         });
//       }
//     }
//     // heavy core of water and fine flying drops
//     for (let i = 0; i < 170; i += 1) {
//       drops.push({ angle: rnd() * 6.283, speed: 0.04 + rnd() * 0.3, size: 0.02 + rnd() * 0.07, bend: 0, life: 0.3 + rnd() * 0.35 });
//     }
//     for (let i = 0; i < 700; i += 1) {
//       drops.push({ angle: rnd() * 6.283, speed: 0.25 + rnd() * 1.05, size: 0.007 + rnd() * rnd() * 0.022, bend: 0, life: 0.6 + rnd() * 0.9 });
//     }
//     const data = new Float32Array(drops.length * 3);

//     let frame = 0;
//     const start = performance.now();
//     const draw = () => {
//       frame = requestAnimationFrame(draw);
//       const u = (performance.now() - start) / 1000 - BLAST;
//       gl.bindFramebuffer(gl.FRAMEBUFFER, null);
//       gl.clear(gl.COLOR_BUFFER_BIT);
//       if (u < 0) return;
//       if (u > 1.7) {
//         cancelAnimationFrame(frame);
//         return;
//       }

//       const unit = Math.min(W * 0.75, H);
//       const reach = 1 - Math.exp(-3.6 * u);
//       let n = 0;
//       drops.forEach((d) => {
//         const left = 1 - u / (d.life * 1.25);
//         if (left <= 0) return;
//         const dist = d.speed * unit * (0.04 + reach) * 1.05;
//         const a = d.angle + d.bend * u * 4;
//         data[n] = W / 2 + Math.cos(a) * dist * 1.2;
//         data[n + 1] = H / 2 + Math.sin(a) * dist + unit * 0.45 * u * u;
//         data[n + 2] = Math.min(d.size * unit * Math.sqrt(left) * 1.5, 64);
//         n += 3;
//       });

//       gl.bindFramebuffer(gl.FRAMEBUFFER, frameBuffer);
//       gl.viewport(0, 0, W, H);
//       gl.clear(gl.COLOR_BUFFER_BIT);
//       gl.enable(gl.BLEND);
//       gl.blendFunc(gl.ONE, gl.ONE);
//       gl.useProgram(blobs);
//       gl.uniform2f(gl.getUniformLocation(blobs, "res"), W, H);
//       gl.bindBuffer(gl.ARRAY_BUFFER, points);
//       gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, n), gl.DYNAMIC_DRAW);
//       const blobAt = gl.getAttribLocation(blobs, "p");
//       gl.enableVertexAttribArray(blobAt);
//       gl.vertexAttribPointer(blobAt, 3, gl.FLOAT, false, 0, 0);
//       gl.drawArrays(gl.POINTS, 0, n / 3);

//       gl.bindFramebuffer(gl.FRAMEBUFFER, null);
//       gl.disable(gl.BLEND);
//       gl.useProgram(water);
//       gl.bindTexture(gl.TEXTURE_2D, target);
//       gl.uniform2f(gl.getUniformLocation(water, "px"), 1 / W, 1 / H);
//       gl.uniform1f(gl.getUniformLocation(water, "time"), u);
//       gl.uniform1f(gl.getUniformLocation(water, "light"), isLight ? 1 : 0);
//       gl.uniform1f(gl.getUniformLocation(water, "fade"), Math.min(Math.max((1.7 - u) / 0.5, 0), 1));
//       gl.bindBuffer(gl.ARRAY_BUFFER, quad);
//       const quadAt = gl.getAttribLocation(water, "p");
//       gl.enableVertexAttribArray(quadAt);
//       gl.vertexAttribPointer(quadAt, 2, gl.FLOAT, false, 0, 0);
//       gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
//     };
//     draw();

//     return () => {
//       cancelAnimationFrame(frame);
//       window.removeEventListener("resize", resize);
//     };
//   }, [isLight]);

//   return <canvas ref={canvasRef} aria-hidden="true" className="sp-sea" />;
// }

// export default function SplashScreen({ onComplete }) {
//   const [progress, setProgress] = useState(0);
//   const [run, setRun] = useState(0); // bumps to restart the animation
//   const [theme, setTheme] = useState(() =>
//     window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark"
//   );
//   const completeRef = useRef(onComplete);
//   completeRef.current = onComplete;
//   const isLight = theme === "light";

//   const toggleTheme = useCallback(() => {
//     setTheme((t) => (t === "dark" ? "light" : "dark"));
//     setProgress(0);
//     setRun((r) => r + 1);
//   }, []);

//   useEffect(() => {
//     const start = performance.now();
//     const interval = setInterval(() => {
//       setProgress(Math.min(((performance.now() - start) / DURATION) * 100, 100));
//     }, 16);
//     return () => clearInterval(interval);
//   }, [run]);

//   const done = progress >= 100;
//   useEffect(() => {
//     if (!done) return;
//     const timer = setTimeout(() => completeRef.current(), 300);
//     return () => clearTimeout(timer);
//   }, [done]);

//   return (
//     <div className={`sp ${isLight ? "sp--light" : ""}`}>
//       <style>{CSS}</style>

//       <button
//         type="button"
//         onClick={toggleTheme}
//         aria-label="Toggle theme and restart"
//         className="sp-theme"
//       >
//         {isLight ? "☀" : "☾"}
//       </button>

//       <div key={run} className="sp-stage">
//         <span className="sp-light sp-light--a" />
//         <span className="sp-light sp-light--b" />
//         <WaterStorm isLight={isLight} />
//         <WaterBlast isLight={isLight} />

//         <div className="sp-logo">
//           {/* ripples after the blast */}
//           {[0, 1, 2].map((i) => (
//             <span key={i} className="sp-ripple" style={{ animationDelay: `${2 + i * 0.25}s` }} />
//           ))}

//           {/* curved brand name */}
//           <svg className="sp-arc" viewBox="0 0 300 300" aria-label="JeevaAI">
//             <path id="sp-arc-path" d="M 24 150 A 126 126 0 0 1 276 150" fill="none" />
//             <text className="sp-name" transform="translate(0 -36)">
//               <textPath href="#sp-arc-path" startOffset="50%" textAnchor="middle">
//                 Jeeva<tspan className="sp-ai">AI</tspan>
//               </textPath>
//             </text>
//           </svg>

//           {/* progress ring */}
//           <svg className="sp-ring" viewBox="0 0 300 300" aria-hidden="true">
//             <circle className="sp-track" cx="150" cy="150" r="140" />
//             <circle
//               className="sp-bar"
//               cx="150"
//               cy="150"
//               r="140"
//               strokeDasharray={RING}
//               strokeDashoffset={RING * (1 - progress / 100)}
//             />
//           </svg>

//           {/* water drop swirls into the water tree */}
//           <span className="sp-orb">
//             <img src={LOGO_DROP} alt="" className="sp-art sp-art--drop" />
//             <img src={LOGO_TREE} alt="" className="sp-art sp-art--tree" />
//             <span className="sp-shine" />
//           </span>
//         </div>

//         {/* voice wave */}
//         <div className="sp-voice" aria-hidden="true">
//           {Array.from({ length: 33 }, (_, i) => (
//             <span
//               key={i}
//               style={{
//                 height: `${8 + 26 * Math.sin((Math.PI * (i + 1)) / 34)}px`,
//                 animationDelay: `${-((i * 7) % 11) / 10}s`,
//               }}
//             />
//           ))}
//         </div>

//         <p className="sp-sub">Voice AI Platform</p>
//         <p className="sp-status" role="status">
//           {done ? "Ready" : "Initializing"} · {Math.round(progress)}%
//         </p>
//         <p className="sp-powered">POWERED BY JEEVA AI</p>
//       </div>
//     </div>
//   );
// }

// const CSS = `
// @import url("https://fonts.googleapis.com/css2?family=Elsie+Swash+Caps:wght@900&display=swap");

// .sp{--bg:#0b1716;--text:#eafcff;--mut:#7f9a9d;--acc:#22d3ee;
//   position:fixed;inset:0;z-index:9999;overflow:hidden;color:var(--text);
//   background:radial-gradient(circle at 50% 42%,#12302f 0%,var(--bg) 55%,#050a0a 100%)}
// .sp--light{--bg:#e6f4f7;--text:#0b2f38;--mut:#4d6e75;--acc:#0891b2;
//   background:radial-gradient(circle at 50% 42%,#fff 0%,var(--bg) 55%,#cfe6ec 100%)}
// .sp-stage{position:relative;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center}

// .sp-theme{position:absolute;top:20px;right:20px;z-index:2;width:44px;height:44px;border-radius:50%;
//   border:1px solid rgba(34,211,238,.35);background:transparent;color:var(--acc);font-size:20px;cursor:pointer}

// .sp-light{position:absolute;width:55vmax;height:55vmax;border-radius:50%;filter:blur(70px);pointer-events:none;
//   background:radial-gradient(circle,rgba(34,211,238,.16),transparent 65%);animation:sp-drift 6s ease-in-out infinite alternate}
// .sp-light--a{top:-25vmax;left:-15vmax}
// .sp-light--b{bottom:-28vmax;right:-15vmax;animation-delay:-3s}

// .sp-logo{position:relative;width:min(300px,78vw,48vh);aspect-ratio:1}
// .sp-logo>*{position:absolute}
// .sp-arc,.sp-ring{inset:0;width:100%;height:100%;overflow:visible}
// .sp-name{font:900 38px "Elsie Swash Caps",serif;letter-spacing:2px;fill:var(--text);
//   filter:drop-shadow(0 0 8px rgba(34,211,238,.7));opacity:0;animation:sp-fade .5s 2.7s ease-out forwards}
// .sp-ai{fill:var(--acc)}

// .sp-ring{transform:rotate(-90deg);opacity:0;animation:sp-fade .4s 1.8s forwards}
// .sp-sea{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
// .sp-track,.sp-bar{fill:none;stroke-width:2}
// .sp-track{stroke:rgba(34,211,238,.14)}
// .sp-bar{stroke:var(--acc);stroke-linecap:round;filter:drop-shadow(0 0 6px var(--acc))}

// .sp-orb{inset:11%;border-radius:50%;overflow:hidden;background:#02070d;
//   box-shadow:0 0 50px rgba(34,211,238,.45),inset 0 0 30px rgba(34,211,238,.3);
//   opacity:0;animation:sp-born .55s 1.75s cubic-bezier(.34,1.56,.64,1) forwards}
// .sp-art{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:50%}
// .sp-art--drop{animation:sp-swirl-out .4s 2.5s ease-in forwards}
// .sp-art--tree{opacity:0;animation:sp-swirl-in .5s 2.75s ease-out forwards}
// .sp-shine{position:absolute;inset:0;transform:translateX(-120%);
//   background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.35) 50%,transparent 65%);
//   animation:sp-shine 1.6s 2.4s ease-in-out infinite}

// .sp-ripple{inset:11%;border-radius:50%;border:1px solid var(--acc);opacity:0;
//   animation:sp-ripple 1.4s ease-out forwards}

// .sp-voice{display:flex;align-items:center;gap:4px;height:40px;margin-top:30px;opacity:0;animation:sp-fade .5s 2.8s forwards}
// .sp-logo,.sp-voice,.sp-sub,.sp-status,.sp-powered{position:relative;z-index:1}
// .sp-voice span{width:3px;border-radius:3px;background:var(--acc);box-shadow:0 0 8px rgba(34,211,238,.6);
//   animation:sp-voice .9s ease-in-out infinite alternate}
// .sp-sub{margin:16px 0 0;font-size:13px;letter-spacing:6px;text-transform:uppercase;color:var(--mut);
//   opacity:0;animation:sp-fade .5s 2.8s ease-out forwards}
// .sp-status{margin:12px 0 0;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:var(--acc)}
// .sp-stage .sp-powered{position:absolute;bottom:24px;margin:0;font-size:10px;letter-spacing:4px;color:var(--mut)}

// @keyframes sp-drift{to{transform:translate(8vmax,6vmax) scale(1.2)}}
// @keyframes sp-fade{to{opacity:1}}
// @keyframes sp-ripple{0%{transform:scale(.1);opacity:1}100%{transform:scale(2.6);opacity:0}}
// @keyframes sp-born{0%{opacity:0;transform:scale(.1)}100%{opacity:1;transform:scale(1)}}
// @keyframes sp-swirl-out{to{opacity:0;transform:rotate(360deg) scale(.1)}}
// @keyframes sp-swirl-in{from{opacity:0;transform:rotate(-360deg) scale(.1)}to{opacity:1;transform:none}}
// @keyframes sp-shine{60%,100%{transform:translateX(120%)}}
// @keyframes sp-voice{from{transform:scaleY(.3);opacity:.5}to{transform:scaleY(1.1);opacity:1}}

// @media (prefers-reduced-motion:reduce){
//   .sp *{animation:none!important}
//   .sp-name,.sp-orb,.sp-sub,.sp-ring,.sp-voice{opacity:1}
//   .sp-art--drop{opacity:1}
//   .sp-shine{display:none}
// }
// `;






import React, { useCallback, useEffect, useRef, useState } from "react";
import LOGO_DROP from "../assets/water-drop.png";
import LOGO_TREE from "../assets/JeevaTree.png";

const DURATION = 3600;
const BLAST = 1.3; // seconds: when the vortex explodes
const RING = 2 * Math.PI * 140;

// Full-screen water: vortex (slow to fast), collapse into the centre, sea-wave blast, then calm tides.
function WaterStorm({ isLight }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let W = 0;
    let H = 0;
    let R = 0;
    const resize = () => {
      const ratio = 1;
      W = window.innerWidth;
      H = window.innerHeight;
      R = Math.hypot(W, H) / 2;
      canvas.width = W * ratio;
      canvas.height = H * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const water = isLight ? "8,120,160" : "34,211,238";
    const deep = isLight ? "14,90,150" : "20,110,190";
    const foam = isLight ? "10,110,150" : "225,252,255";
    const rnd = Math.random;
    const clamp = (v) => Math.min(Math.max(v, 0), 1);

    // paint the water once onto three layers, then just spin them (smooth and cheap)
    const SIZE = 800;
    const makeLayer = (count, from, to, maxWidth, colors) => {
      const layer = document.createElement("canvas");
      layer.width = SIZE;
      layer.height = SIZE;
      const g = layer.getContext("2d");
      g.translate(SIZE / 2, SIZE / 2);
      g.lineCap = "round";
      for (let i = 0; i < count; i += 1) {
        const radius = (from + (to - from) * rnd()) * (SIZE / 2);
        const begin = rnd() * Math.PI * 2;
        const sweep = 0.015 + rnd() * rnd() * 0.3;
        g.globalAlpha = 0.18 + rnd() * 0.55;
        g.strokeStyle = colors[Math.floor(rnd() * colors.length)];
        g.lineWidth = 1 + rnd() * rnd() * maxWidth;
        g.beginPath();
        g.arc(rnd() * 8 - 4, rnd() * 8 - 4, radius, begin, begin + sweep);
        g.stroke();
      }
      return layer;
    };
    const blues = ["#0a63c9", "#1583e0", "#35a7f0", "#7ccdfa", "#c4ecff", "#ffffff"];
    const layers = [
      // soft outer water
      { image: makeLayer(1100, 0.34, 1, 18, ["#35a7f0", "#7ccdfa", "#c4ecff", "#ffffff"]), speed: 1 },
      // thick inner current
      { image: makeLayer(1000, 0.27, 0.66, 10, blues), speed: 1.35 },
      // sharp dark rims of the whirlpool
      { image: makeLayer(160, 0.29, 0.33, 5, ["#054a9c", "#0a63c9", "#1583e0"]), speed: 1.8 },
      { image: makeLayer(200, 0.52, 0.57, 6, ["#054a9c", "#0a63c9", "#35a7f0"]), speed: 1.55 },
    ];

    const line = (from, to, width, style) => {
      ctx.lineWidth = width;
      ctx.strokeStyle = style;
      ctx.beginPath();
      ctx.moveTo(from[0], from[1]);
      ctx.lineTo(to[0], to[1]);
      ctx.stroke();
    };

    // water whirlpool: spins slow to fast, then is sucked into the centre
    const drawVortex = (t) => {
      const fade = clamp(t / 0.3);
      const p = clamp(t / BLAST);
      const pull = clamp((p - 0.68) / 0.32) ** 2;
      const scale = (1.18 - 0.18 * clamp(p / 0.68)) * (1 - 0.94 * pull);
      const turn = t * 0.9 + 11 * p ** 3;

      // bright watery backdrop with a white eye
      const sky = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, R);
      sky.addColorStop(0, "#ffffff");
      sky.addColorStop(0.28, "#ffffff");
      sky.addColorStop(0.42, "#a9defc");
      sky.addColorStop(0.7, "#8fd2fb");
      sky.addColorStop(1, "#d6f1ff");
      ctx.globalAlpha = fade * (1 - pull);
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      ctx.globalAlpha = fade;
      const side = R * 2.3 * scale;
      layers.forEach(({ image, speed }) => {
        ctx.save();
        ctx.translate(W / 2, H / 2);
        ctx.rotate(turn * speed);
        ctx.drawImage(image, -side / 2, -side / 2, side, side);
        ctx.restore();
      });
      ctx.globalAlpha = 1;
    };

    // calm sea that stays alive behind the logo
    const drawTides = (t) => {
      const rise = clamp((t - BLAST - 0.5) / 1.2);
      [0, 1, 2].forEach((n) => {
        const base = H - (110 - n * 32) * rise;
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let x = 0; x <= W + 20; x += 20) {
          ctx.lineTo(
            x,
            base + 18 * Math.sin(x / (150 - n * 28) + t * (1.8 + n * 0.7) * (n % 2 ? -1 : 1))
          );
        }
        ctx.lineTo(W, H);
        ctx.fillStyle = `rgba(${n % 2 ? deep : water},${0.13 * rise})`;
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = `rgba(${foam},${0.28 * rise})`;
        ctx.stroke();
      });
    };

    let frame = 0;
    const start = performance.now();
    const draw = () => {
      const t = (performance.now() - start) / 1000;
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = "round";
      ctx.globalCompositeOperation = isLight || t < BLAST ? "source-over" : "lighter";
      if (t < BLAST) drawVortex(t);
      else drawTides(t);
      frame = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [isLight]);

  return <canvas ref={canvasRef} aria-hidden="true" className="sp-sea" />;
}

// Liquid splash at the centre: particles are merged on the GPU and shaded like real water.
function WaterBlast({ isLight }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { premultipliedAlpha: true, antialias: false });
    if (!gl || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const shader = (type, source) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, source);
      gl.compileShader(s);
      return s;
    };
    const program = (vs, fs) => {
      const p = gl.createProgram();
      gl.attachShader(p, shader(gl.VERTEX_SHADER, vs));
      gl.attachShader(p, shader(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(p);
      return p;
    };

    // pass 1: every particle adds a soft blob, so neighbours melt together
    const blobs = program(
      `attribute vec3 p; uniform vec2 res;
       void main(){ gl_Position=vec4(p.x/res.x*2.-1., 1.-p.y/res.y*2., 0., 1.); gl_PointSize=p.z; }`,
      `precision mediump float;
       void main(){ vec2 d=gl_PointCoord*2.-1.; float r=dot(d,d); if(r>1.) discard;
         gl_FragColor=vec4((1.-r)*(1.-r)*.7); }`
    );
    // pass 2: turn the blob density into a lit, see-through water surface
    const water = program(
      `attribute vec2 p; varying vec2 uv; void main(){ uv=p*.5+.5; gl_Position=vec4(p,0.,1.); }`,
      `precision mediump float; varying vec2 uv; uniform sampler2D tex; uniform vec2 px; uniform float light, fade, time;
       float h(vec2 o){ return sqrt(texture2D(tex, uv+o*px).r); }
       void main(){
         float d=texture2D(tex,uv).r;
         float a=smoothstep(.16,.27,d);
         if(a<=0.){ gl_FragColor=vec4(0.); return; }
         vec3 n=normalize(vec3(h(vec2(-2.,0.))-h(vec2(2.,0.)), h(vec2(0.,-2.))-h(vec2(0.,2.)), .22));
         n=normalize(n+vec3(.28*sin(uv.x*55.+uv.y*31.+time*9.)*sin(uv.y*47.-time*7.), .28*sin(uv.y*61.-uv.x*23.+time*8.), 0.));
         vec3 L=normalize(vec3(-.45,.7,.55));
         float spec=pow(max(dot(reflect(-L,n),vec3(0.,0.,1.)),0.),22.);
         float rim=pow(1.-n.z,1.6);
         vec3 deep=mix(vec3(.02,.30,.50), vec3(.03,.36,.60), light);
         vec3 clear=mix(vec3(.38,.86,.98), vec3(.45,.80,.95), light);
         vec3 col=mix(deep, clear, max(dot(n,L),0.)*.8);
         col=mix(col, vec3(.80,.97,1.), rim*.85);
         col+=spec*1.1;
         float alpha=a*clamp(.62+rim*.4+spec,0.,1.)*fade;
         gl_FragColor=vec4(min(col,1.)*alpha, alpha);
       }`
    );

    const target = gl.createTexture();
    const frameBuffer = gl.createFramebuffer();
    const points = gl.createBuffer();
    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    let W = 0;
    let H = 0;
    const resize = () => {
      W = Math.round(window.innerWidth * 0.75);
      H = Math.round(window.innerHeight * 0.75);
      canvas.width = W;
      canvas.height = H;
      gl.bindTexture(gl.TEXTURE_2D, target);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, frameBuffer);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const rnd = Math.random;
    const drops = [];
    // long water tongues that stretch and break into drops
    for (let s = 0; s < 62; s += 1) {
      const angle = (s / 62) * Math.PI * 2 + rnd() * 0.25;
      const speed = 0.45 + rnd() * rnd() * 1.05;
      const thick = 0.028 + rnd() * 0.04;
      const bend = (rnd() - 0.5) * 0.09;
      for (let k = 0; k < 34; k += 1) {
        const f = k / 33;
        const tip = k > 30 ? 1.45 : 1;
        drops.push({
          angle: angle + (rnd() - 0.5) * 0.09,
          speed: speed * (0.12 + 0.88 * f) * (0.93 + rnd() * 0.14),
          size: thick * (1.5 - f) * tip * (0.8 + rnd() * 0.4),
          bend: bend * f,
          life: 0.55 + rnd() * 0.75,
        });
      }
    }
    // heavy core of water and fine flying drops
    for (let i = 0; i < 260; i += 1) {
      drops.push({ angle: rnd() * 6.283, speed: 0.05 + rnd() * 0.45, size: 0.03 + rnd() * 0.08, bend: 0, life: 0.3 + rnd() * 0.35 });
    }
    for (let i = 0; i < 1300; i += 1) {
      drops.push({ angle: rnd() * 6.283, speed: 0.35 + rnd() * 1.55, size: 0.008 + rnd() * rnd() * 0.03, bend: 0, life: 0.6 + rnd() * 0.9 });
    }
    // a second surge right after the first hit
    for (let i = 0; i < 420; i += 1) {
      drops.push({ angle: rnd() * 6.283, speed: 0.3 + rnd() * 0.9, size: 0.012 + rnd() * rnd() * 0.05, bend: 0, life: 0.6 + rnd() * 0.6, delay: 0.17 });
    }
    const data = new Float32Array(drops.length * 3);

    let frame = 0;
    const start = performance.now();
    const draw = () => {
      frame = requestAnimationFrame(draw);
      const u = (performance.now() - start) / 1000 - BLAST;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (u < 0) return;
      if (u > 1.7) {
        cancelAnimationFrame(frame);
        return;
      }

      const unit = Math.min(W * 0.75, H);
            let n = 0;
      drops.forEach((d) => {
        const age = u - (d.delay || 0);
        const left = 1 - age / (d.life * 1.25);
        if (age < 0 || left <= 0) return;
        const reach = 1 - Math.exp(-5 * age);
        const dist = d.speed * unit * (0.04 + reach) * 1.05;
        const a = d.angle + d.bend * u * 4;
        data[n] = W / 2 + Math.cos(a) * dist * 1.2;
        data[n + 1] = H / 2 + Math.sin(a) * dist + unit * 0.45 * age * age;
        data[n + 2] = Math.min(d.size * unit * Math.sqrt(left) * 1.5, 64);
        n += 3;
      });

      gl.bindFramebuffer(gl.FRAMEBUFFER, frameBuffer);
      gl.viewport(0, 0, W, H);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.useProgram(blobs);
      gl.uniform2f(gl.getUniformLocation(blobs, "res"), W, H);
      gl.bindBuffer(gl.ARRAY_BUFFER, points);
      gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, n), gl.DYNAMIC_DRAW);
      const blobAt = gl.getAttribLocation(blobs, "p");
      gl.enableVertexAttribArray(blobAt);
      gl.vertexAttribPointer(blobAt, 3, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.POINTS, 0, n / 3);

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.disable(gl.BLEND);
      gl.useProgram(water);
      gl.bindTexture(gl.TEXTURE_2D, target);
      gl.uniform2f(gl.getUniformLocation(water, "px"), 1 / W, 1 / H);
      gl.uniform1f(gl.getUniformLocation(water, "time"), u);
      gl.uniform1f(gl.getUniformLocation(water, "light"), isLight ? 1 : 0);
      gl.uniform1f(gl.getUniformLocation(water, "fade"), Math.min(Math.max((1.7 - u) / 0.5, 0), 1));
      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      const quadAt = gl.getAttribLocation(water, "p");
      gl.enableVertexAttribArray(quadAt);
      gl.vertexAttribPointer(quadAt, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    draw();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [isLight]);

  return <canvas ref={canvasRef} aria-hidden="true" className="sp-sea" />;
}

export default function SplashScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [run, setRun] = useState(0); // bumps to restart the animation
  const [theme, setTheme] = useState(() =>
    window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark"
  );
  const completeRef = useRef(onComplete);
  completeRef.current = onComplete;
  const isLight = theme === "light";

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
    setProgress(0);
    setRun((r) => r + 1);
  }, []);

  useEffect(() => {
    const start = performance.now();
    const interval = setInterval(() => {
      setProgress(Math.min(((performance.now() - start) / DURATION) * 100, 100));
    }, 16);
    return () => clearInterval(interval);
  }, [run]);

  const done = progress >= 100;
  useEffect(() => {
    if (!done) return;
    const timer = setTimeout(() => completeRef.current(), 300);
    return () => clearTimeout(timer);
  }, [done]);

  return (
    <div className={`sp ${isLight ? "sp--light" : ""}`}>
      <style>{CSS}</style>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle theme and restart"
        className="sp-theme"
      >
        {isLight ? "☀" : "☾"}
      </button>

      <div key={run} className="sp-stage">
        <span className="sp-light sp-light--a" />
        <span className="sp-light sp-light--b" />
        <WaterStorm isLight={isLight} />
        <WaterBlast isLight={isLight} />
        <span className="sp-flash" aria-hidden="true" />

        <div className="sp-logo">
          {/* ripples after the blast */}
          {[0, 1, 2].map((i) => (
            <span key={i} className="sp-ripple" style={{ animationDelay: `${2 + i * 0.25}s` }} />
          ))}

          {/* curved brand name */}
          <svg className="sp-arc" viewBox="0 0 300 300" aria-label="JeevaAI">
            <path id="sp-arc-path" d="M 24 150 A 126 126 0 0 1 276 150" fill="none" />
            <text className="sp-name" transform="translate(0 -36)">
              <textPath href="#sp-arc-path" startOffset="50%" textAnchor="middle">
                Jeeva<tspan className="sp-ai">AI</tspan>
              </textPath>
            </text>
          </svg>

          {/* progress ring */}
          <svg className="sp-ring" viewBox="0 0 300 300" aria-hidden="true">
            <circle className="sp-track" cx="150" cy="150" r="140" />
            <circle
              className="sp-bar"
              cx="150"
              cy="150"
              r="140"
              strokeDasharray={RING}
              strokeDashoffset={RING * (1 - progress / 100)}
            />
          </svg>

          {/* water drop swirls into the water tree */}
          <span className="sp-orb">
            <img src={LOGO_DROP} alt="" className="sp-art sp-art--drop" />
            <img src={LOGO_TREE} alt="" className="sp-art sp-art--tree" />
            <span className="sp-shine" />
          </span>
        </div>

        {/* voice wave */}
        <div className="sp-voice" aria-hidden="true">
          {Array.from({ length: 33 }, (_, i) => (
            <span
              key={i}
              style={{
                height: `${8 + 26 * Math.sin((Math.PI * (i + 1)) / 34)}px`,
                animationDelay: `${-((i * 7) % 11) / 10}s`,
              }}
            />
          ))}
        </div>

        <p className="sp-brand">Jeeva <span className="sp-ai-text">AI</span></p>
        <p className="sp-sub">Voice AI Platform</p>
        <p className="sp-status" role="status">
          {done ? "Ready" : "Initializing"} · {Math.round(progress)}%
        </p>
        <p className="sp-powered">POWERED BY JEEVA AI</p>
      </div>
    </div>
  );
}

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Elsie+Swash+Caps:wght@900&display=swap");

.sp{--bg:#0b1716;--text:#eafcff;--mut:#7f9a9d;--acc:#22d3ee;
  position:fixed;inset:0;z-index:9999;overflow:hidden;color:var(--text);
  background:radial-gradient(circle at 50% 42%,#12302f 0%,var(--bg) 55%,#050a0a 100%)}
.sp--light{--bg:#e6f4f7;--text:#0b2f38;--mut:#4d6e75;--acc:#0891b2;
  background:radial-gradient(circle at 50% 42%,#fff 0%,var(--bg) 55%,#cfe6ec 100%)}
.sp-stage{position:relative;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center}

.sp-theme{position:absolute;top:20px;right:20px;z-index:2;width:44px;height:44px;border-radius:50%;
  border:1px solid rgba(34,211,238,.35);background:transparent;color:var(--acc);font-size:20px;cursor:pointer}

.sp-light{position:absolute;width:55vmax;height:55vmax;border-radius:50%;filter:blur(70px);pointer-events:none;
  background:radial-gradient(circle,rgba(34,211,238,.16),transparent 65%);animation:sp-drift 6s ease-in-out infinite alternate}
.sp-light--a{top:-25vmax;left:-15vmax}
.sp-light--b{bottom:-28vmax;right:-15vmax;animation-delay:-3s}

.sp-logo{position:relative;width:min(300px,78vw,48vh);aspect-ratio:1}
.sp-logo>*{position:absolute}
.sp-arc,.sp-ring{inset:0;width:100%;height:100%;overflow:visible}
.sp-name{font:900 38px "Elsie Swash Caps",serif;letter-spacing:2px;fill:var(--text);
  filter:drop-shadow(0 0 8px rgba(34,211,238,.7));opacity:0;animation:sp-fade .5s 2.7s ease-out forwards}
.sp-ai{fill:var(--acc)}

.sp-ring{transform:rotate(-90deg);opacity:0;animation:sp-fade .4s 1.8s forwards}
.sp-sea{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.sp-track,.sp-bar{fill:none;stroke-width:2}
.sp-track{stroke:rgba(34,211,238,.14)}
.sp-bar{stroke:var(--acc);stroke-linecap:round;filter:drop-shadow(0 0 6px var(--acc))}

.sp-orb{inset:11%;border-radius:50%;overflow:hidden;background:#02070d;
  box-shadow:0 0 50px rgba(34,211,238,.45),inset 0 0 30px rgba(34,211,238,.3);
  opacity:0;animation:sp-born .55s 1.75s cubic-bezier(.34,1.56,.64,1) forwards}
.sp-art{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:50%}
.sp-art--drop{animation:sp-swirl-out .4s 2.5s ease-in forwards}
.sp-art--tree{opacity:0;animation:sp-swirl-in .5s 2.75s ease-out forwards}
.sp-shine{position:absolute;inset:0;transform:translateX(-120%);
  background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.35) 50%,transparent 65%);
  animation:sp-shine 1.6s 2.4s ease-in-out infinite}

.sp-ripple{inset:11%;border-radius:50%;border:1px solid var(--acc);opacity:0;
  animation:sp-ripple 1.4s ease-out forwards}

.sp-voice{display:flex;align-items:center;gap:4px;height:40px;margin-top:22px;opacity:0;animation:sp-fade .5s 2.8s forwards}
.sp-logo,.sp-voice,.sp-sub,.sp-status,.sp-powered{position:relative;z-index:1}
.sp-voice span{width:3px;border-radius:3px;background:var(--acc);box-shadow:0 0 8px rgba(34,211,238,.6);
  animation:sp-voice .9s ease-in-out infinite alternate}
.sp-brand{position:relative;z-index:1;margin:14px 0 0;font:900 38px/1.2 "Elsie Swash Caps",serif;
  text-shadow:0 0 14px rgba(34,211,238,.5);opacity:0;animation:sp-fade .5s 2.8s ease-out forwards}
.sp-ai-text{color:var(--acc)}
.sp-sub{margin:6px 0 0;font-size:13px;letter-spacing:6px;text-transform:uppercase;color:var(--mut);
  opacity:0;animation:sp-fade .5s 2.8s ease-out forwards}
.sp-status{margin:12px 0 0;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:var(--acc)}
.sp-stage .sp-powered{position:absolute;bottom:24px;margin:0;font-size:10px;letter-spacing:4px;color:var(--mut)}

.sp-flash{position:absolute;inset:0;pointer-events:none;opacity:0;
  background:radial-gradient(circle,#fff 0%,rgba(103,232,249,.75) 22%,transparent 62%);
  animation:sp-flash .55s 1.3s ease-out}
.sp-stage{animation:sp-shake .5s 1.3s linear}

@keyframes sp-flash{0%{opacity:1;transform:scale(.2)}100%{opacity:0;transform:scale(1.7)}}
@keyframes sp-shake{0%,100%{transform:none}12%{transform:translate(-12px,7px)}28%{transform:translate(11px,-8px)}
  44%{transform:translate(-8px,-4px)}62%{transform:translate(6px,4px)}80%{transform:translate(-3px,2px)}}
@keyframes sp-drift{to{transform:translate(8vmax,6vmax) scale(1.2)}}
@keyframes sp-fade{to{opacity:1}}
@keyframes sp-ripple{0%{transform:scale(.1);opacity:1}100%{transform:scale(2.6);opacity:0}}
@keyframes sp-born{0%{opacity:0;transform:scale(.1)}100%{opacity:1;transform:scale(1)}}
@keyframes sp-swirl-out{to{opacity:0;transform:rotate(360deg) scale(.1)}}
@keyframes sp-swirl-in{from{opacity:0;transform:rotate(-360deg) scale(.1)}to{opacity:1;transform:none}}
@keyframes sp-shine{60%,100%{transform:translateX(120%)}}
@keyframes sp-voice{from{transform:scaleY(.3);opacity:.5}to{transform:scaleY(1.1);opacity:1}}

@media (prefers-reduced-motion:reduce){
  .sp *{animation:none!important}
  .sp-name,.sp-orb,.sp-sub,.sp-brand,.sp-ring,.sp-voice{opacity:1}
  .sp-art--drop{opacity:1}
  .sp-shine{display:none}
}
`;