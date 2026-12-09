// import { useEffect, useRef } from 'react';
// import { Mic, MicOff, PhoneOff, Loader2 } from 'lucide-react';
// import Container from '../components/layout/Container';
// import Button from '../components/common/Button';
// import DemoOrb from '../demo/DemoOrb';
// import useDemoCall from '../demo/useDemoCall';
// import { SIGNUP_PATH } from '../data/navigationData';

// const CARDS = [
//   { id: 'premium', name: 'Jeeva premium', hint: 'experience Jeeva. no signup.' },
//   { id: 'duplex', name: 'Jeeva duplex', hint: 'interrupt it. it listens while it talks.' },
// ];
// const HEADLINE = ["don't", 'read.', 'listen.'];
// const BARS = Array.from({ length: 26 }, (_, i) => 0.55 + ((i * 37) % 10) / 14);
// const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
// const lineOf = (m) => ({ who: /user|caller|human|you/i.test(m.role || m.speaker || m.type || m.who || '') ? 'you' : 'Jeeva', text: m.text || m.content || m.message || '' });

// function DemoCard({ card, delay }) {
//   const fx = useRef(null), el = useRef(null);
//   const d = useDemoCall(card.id, fx);
//   const live = d.status === 'live', busy = d.status === 'connecting' || d.status === 'ending';
//   const title = busy ? (d.status === 'ending' ? 'ending…' : 'connecting…') : live ? (d.speaking ? 'Jeeva is talking' : 'listening…') : d.error ? 'tap to retry' : d.ended ? 'talk again' : 'tap to talk';
//   const sub = live ? `${mmss(d.elapsed)} · ${card.id === 'duplex' ? 'try interrupting it' : 'say hello'}`
//     : busy ? 'allowing mic · opening the line' : d.error || (d.ended ? 'demo ended. get an account to keep going.' : card.hint);
//   const move = (e) => {
//     const r = el.current.getBoundingClientRect();
//     el.current.style.setProperty('--mx', `${e.clientX - r.left}px`); el.current.style.setProperty('--my', `${e.clientY - r.top}px`);
//   };
//   return (
//     <article ref={el} className={`tdm-card${live ? ' live' : ''}`} onPointerMove={move} style={{ '--delay': delay }}>
//       <span className="tdm-tag">{card.name}</span>
//       <button className="tdm-tap" disabled={busy} onClick={live ? d.stop : d.start} aria-label={`${live ? 'End' : 'Start'} ${card.name} demo`}>
//         <DemoOrb status={d.status} speaking={d.speaking} fxRef={fx} />
//       </button>
//       <h3 aria-live="polite">{title}</h3>
//       <p className={d.error ? 'err' : ''}>{sub}</p>
//       {live && (
//         <>
//           {d.preview && <small className="tdm-wait">preview only, no real call and no sound. Set VITE_DEMO_AGENT_ID_PREMIUM / _DUPLEX and VITE_DEMO_ACCESS_TOKEN in .env, then restart npm run dev.</small>}
//           {d.audioBlocked && <button className="btn p tdm-snd" onClick={d.enableAudio}>tap to enable sound</button>}
//           {!d.preview && !d.agentAudio && !d.audioBlocked && <small className="tdm-wait">waiting for the agent to join…</small>}
//           <div className="tdm-bars" aria-hidden="true">{BARS.map((k, i) => <i key={i} style={{ '--k': k }} />)}</div>
//           <div className="tdm-tx" aria-live="polite">
//             {d.transcript.slice(-2).map(lineOf).filter((l) => l.text).map((l, i) => (
//               <div key={`${i}-${l.text.slice(0, 12)}`} className={`tdm-line ${l.who}`}><b>{l.who}</b>{l.text}</div>
//             ))}
//           </div>
//           <div className="tdm-ctl">
//             <button className="btn" onClick={d.toggleMute} aria-pressed={d.muted}>{d.muted ? <MicOff size={15} /> : <Mic size={15} />}{d.muted ? 'unmute' : 'mute'}</button>
//             <button className="btn tdm-end" onClick={d.stop}><PhoneOff size={15} />end demo</button>
//           </div>
//         </>
//       )}
//       {busy && d.status === 'connecting' && <Loader2 className="tdm-load" size={18} />}
//       {!live && !busy && d.ended && <Button to={SIGNUP_PATH} variant="primary" className="tdm-cta">Get access</Button>}
//       {!live && !busy && !d.ended && <span className="tdm-note"><Mic size={12} />free · mic needed{d.preview ? ' · preview: add VITE_DEMO_AGENT_ID' : ''}</span>}
//     </article>
//   );
// }

// // Rising embers behind the section; pauses off-screen and stays still with reduced motion.
// function Embers() {
//   const ref = useRef(null);
//   useEffect(() => {
//     const cv = ref.current, ctx = cv.getContext('2d');
//     if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
//     let w = 0, h = 0, raf = 0, on = true;
//     const ps = Array.from({ length: 46 }, () => ({ x: Math.random(), y: Math.random(), r: 0.8 + Math.random() * 2, v: 0.0006 + Math.random() * 0.0016, s: Math.random() * 6, cyan: Math.random() < 0.18 }));
//     const fit = () => { const b = cv.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2); w = cv.width = b.width * k; h = cv.height = b.height * k; };
//     const draw = (t) => {
//       ctx.clearRect(0, 0, w, h);
//       const css = getComputedStyle(cv), warm = css.getPropertyValue('--e').trim() || '#ff6a2b', cool = css.getPropertyValue('--c').trim() || '#22d3ee';
//       ps.forEach((p) => {
//         p.y -= p.v * 16; if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
//         const x = (p.x + Math.sin(t / 1600 + p.s) * 0.012) * w, a = Math.max(0, Math.min(1, p.y * 1.4)) * (0.35 + 0.3 * Math.sin(t / 400 + p.s));
//         ctx.globalAlpha = Math.max(0, a); ctx.fillStyle = p.cyan ? cool : warm;
//         ctx.beginPath(); ctx.arc(x, p.y * h, p.r * (w / 900 + 0.6), 0, 6.283); ctx.fill();
//       });
//       if (on) raf = requestAnimationFrame(draw);
//     };
//     const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(draw); });
//     fit(); io.observe(cv); addEventListener('resize', fit);
//     return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', fit); };
//   }, []);
//   return <canvas ref={ref} className="tdm-embers" aria-hidden="true" />;
// }

// export default function TryDemoSection() {
//   useEffect(() => { // serif italic for the headline, loaded only on the landing page
//     if (document.getElementById('tdm-font')) return;
//     const l = document.createElement('link');
//     l.id = 'tdm-font'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital@1&display=swap';
//     document.head.appendChild(l);
//   }, []);
//   return (
//     <section id="try-demo" className="tdm">
//       <Embers /><i className="tdm-glow" aria-hidden="true" />
//       <Container>
//         <h2 className="tdm-h">{HEADLINE.map((w, i) => <span key={w} className="tdm-w" style={{ '--i': i }}>{w}</span>)}</h2>
//         <p className="tdm-sub">we could write paragraphs about latency, orchestration and cost curves. or you could just talk to it and know.</p>
//         <div className="tdm-cards">{CARDS.map((c, i) => <DemoCard key={c.id} card={c} delay={`${0.55 + i * 0.15}s`} />)}</div>
//         <p className="tdm-fine">try the free demo. no signup, no card. talk to it, then decide.</p>
//       </Container>
//     </section>
//   );
// }


// import { useEffect, useRef } from 'react';
// import { Mic, MicOff } from 'lucide-react';
// import Container from '../components/layout/Container';
// import Button from '../components/common/Button';
// import useDemoCall from '../demo/useDemoCall';
// import { SIGNUP_PATH } from '../data/navigationData';
// import './TryDemoSection.css';

// /* Same assets the live Jeeva site uses. For production, download both into /public and point these there. */
// const FIRE_IMG = 'https://storage.googleapis.com/msgsndr/LK2LrQP5tkIZ3ahmumnr/media/698928520708e4d8649f0642.png';
// const FIRE_VIDEO = 'https://storage.googleapis.com/msgsndr/LK2LrQP5tkIZ3ahmumnr/media/6989285267d749bf9ff413c4.mp4';

// const CARDS = [
//   { id: 'premium', name: 'Jeeva premium', hint: 'experience Jeeva. no signup.' },
//   { id: 'duplex', name: 'Jeeva duplex', hint: 'interrupt it. it listens while it talks.' },
// ];

// const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
// const lineOf = (m) => ({
//   who: /user|caller|human|you/i.test(m.role || m.speaker || m.type || m.who || '') ? 'you' : 'Jeeva',
//   text: m.text || m.content || m.message || '',
// });

// /* ───────────── WebGL flame background (shader copied from the live site) ───────────── */

// const VS = `
// attribute vec4 aVertexPosition;
// void main() { gl_Position = aVertexPosition; }
// `;

// const FS = `
// precision highp float;
// uniform vec2 u_resolution;
// uniform float u_time;
// vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
// float snoise(vec2 v){
//   const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
//   vec2 i  = floor(v + dot(v, C.yy) );
//   vec2 x0 = v -   i + dot(i, C.xx);
//   vec2 i1;
//   i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
//   vec4 x12 = x0.xyxy + C.xxzz;
//   x12.xy -= i1;
//   i = mod(i, 289.0);
//   vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
//   vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
//   m = m*m;
//   m = m*m;
//   vec3 x = 2.0 * fract(p * C.www) - 1.0;
//   vec3 h = abs(x) - 0.5;
//   vec3 ox = floor(x + 0.5);
//   vec3 a0 = x - ox;
//   m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
//   vec3 g;
//   g.x  = a0.x  * x0.x  + h.x  * x0.y;
//   g.yz = a0.yz * x12.xz + h.yz * x12.yw;
//   return 130.0 * dot(m, g);
// }
// float fbm(vec2 st) {
//   float value = 0.0;
//   float amplitude = 0.5;
//   for (int i = 0; i < 5; i++) {
//     value += amplitude * snoise(st);
//     st *= 2.0;
//     amplitude *= 0.5;
//   }
//   return value;
// }
// float warp(vec2 st, float time) {
//   vec2 q = vec2(fbm(st + vec2(0.0, 0.0)), fbm(st + vec2(5.2, 1.3)));
//   vec2 r = vec2(
//     fbm(st + 4.0*q + vec2(1.7, 9.2) + 0.15*time),
//     fbm(st + 4.0*q + vec2(8.3, 2.8) + 0.126*time)
//   );
//   return fbm(st + 4.0*r);
// }
// void main() {
//   vec2 st = gl_FragCoord.xy / u_resolution.xy;
//   st.x *= u_resolution.x / u_resolution.y;
//   st -= vec2(0.5 * (u_resolution.x / u_resolution.y), 0.4);
//   float r = length(st);
//   float time = u_time * 0.2;
//   float noiseVal = warp(st * 3.0 - vec2(0.0, time * 0.5), time);
//   float shape = 1.0 - smoothstep(0.0, 0.6 + noiseVal * 0.2, length(st * vec2(0.8, 1.2 + st.y * 0.5)));
//   float intensity = shape * (noiseVal * 1.5 + 0.2);
//   vec3 finalColor = vec3(
//     pow(intensity, 0.8) * 1.2,
//     pow(intensity, 2.0) * 0.8,
//     pow(intensity, 4.0) * 0.3
//   );
//   float glow = exp(-r * 2.0) * 0.2;
//   finalColor += vec3(0.8, 0.3, 0.1) * glow;
//   gl_FragColor = vec4(finalColor, shape * smoothstep(0.0, 0.2, intensity));
// }
// `;

// function FlameShader() {
//   const ref = useRef(null);

//   useEffect(() => {
//     const canvas = ref.current;
//     if (!canvas) return undefined;
//     const gl = canvas.getContext('webgl');
//     if (!gl) return undefined;

//     const compile = (type, src) => {
//       const s = gl.createShader(type);
//       gl.shaderSource(s, src);
//       gl.compileShader(s);
//       if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
//         console.error(gl.getShaderInfoLog(s));
//         gl.deleteShader(s);
//         return null;
//       }
//       return s;
//     };
//     const vs = compile(gl.VERTEX_SHADER, VS);
//     const fs = compile(gl.FRAGMENT_SHADER, FS);
//     if (!vs || !fs) return undefined;

//     const prog = gl.createProgram();
//     gl.attachShader(prog, vs);
//     gl.attachShader(prog, fs);
//     gl.linkProgram(prog);
//     if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return undefined;

//     const posLoc = gl.getAttribLocation(prog, 'aVertexPosition');
//     const resLoc = gl.getUniformLocation(prog, 'u_resolution');
//     const timeLoc = gl.getUniformLocation(prog, 'u_time');
//     const buf = gl.createBuffer();
//     gl.bindBuffer(gl.ARRAY_BUFFER, buf);
//     gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, 1, 1, 1, -1, -1, 1, -1]), gl.STATIC_DRAW);
//     gl.useProgram(prog);
//     gl.enableVertexAttribArray(posLoc);
//     gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

//     const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
//     const t0 = performance.now();
//     let raf = 0;
//     let on = true;

//     const frame = () => {
//       const dpr = window.innerWidth < 768 ? 0.5 : 1;
//       const w = Math.floor(canvas.clientWidth * dpr);
//       const h = Math.floor(canvas.clientHeight * dpr);
//       if (canvas.width !== w || canvas.height !== h) {
//         canvas.width = w;
//         canvas.height = h;
//         gl.viewport(0, 0, w, h);
//       }
//       gl.clearColor(0, 0, 0, 0);
//       gl.clear(gl.COLOR_BUFFER_BIT);
//       gl.uniform2f(resLoc, canvas.width, canvas.height);
//       gl.uniform1f(timeLoc, (performance.now() - t0) / 1000);
//       gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
//       if (on && !reduce) raf = requestAnimationFrame(frame);
//     };

//     const io = new IntersectionObserver(([e]) => {
//       on = e.isIntersecting;
//       cancelAnimationFrame(raf);
//       if (on) raf = requestAnimationFrame(frame);
//     });
//     io.observe(canvas);

//     return () => {
//       cancelAnimationFrame(raf);
//       io.disconnect();
//       gl.deleteBuffer(buf);
//       gl.deleteProgram(prog);
//       gl.deleteShader(vs);
//       gl.deleteShader(fs);
//     };
//   }, []);

//   return <canvas ref={ref} className="tdm-flame" aria-hidden="true" />;
// }

// /* ───────────── Radial audio ring around the orb ───────────── */

// function AudioRing({ active, speaking }) {
//   const ref = useRef(null);
//   const speakingRef = useRef(speaking);
//   speakingRef.current = speaking;

//   useEffect(() => {
//     const cv = ref.current;
//     if (!cv || !active) return undefined;
//     const ctx = cv.getContext('2d');
//     const size = 244;
//     const N = 64;
//     cv.width = size;
//     cv.height = size;
//     const vals = new Float32Array(N);
//     const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
//     let raf = 0;

//     const draw = (t) => {
//       ctx.clearRect(0, 0, size, size);
//       const loud = speakingRef.current ? 1 : 0.16;
//       const cx = size / 2;
//       const cy = size / 2;
//       const radius = size / 2 - 10;
//       for (let i = 0; i < N; i += 1) {
//         const target = loud * (0.2 + 0.8 * Math.abs(Math.sin(t / 150 + i * 1.3) * Math.cos(t / 270 + i * 0.55)));
//         vals[i] += (target - vals[i]) * 0.25;
//         const v = vals[i];
//         const angle = (i / N) * Math.PI * 2 - Math.PI / 2;
//         const barH = v * 18 + 2;
//         ctx.beginPath();
//         ctx.moveTo(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
//         ctx.lineTo(cx + Math.cos(angle) * (radius + barH), cy + Math.sin(angle) * (radius + barH));
//         ctx.strokeStyle = `rgba(232, 83, 30, ${0.3 + v * 0.3})`;
//         ctx.lineWidth = 2;
//         ctx.lineCap = 'round';
//         ctx.stroke();
//       }
//       if (!reduce) raf = requestAnimationFrame(draw);
//     };
//     raf = requestAnimationFrame(draw);
//     return () => cancelAnimationFrame(raf);
//   }, [active]);

//   return (
//     <span className={`tdm-audio-ring${active ? ' active' : ''}`}>
//       <canvas ref={ref} />
//     </span>
//   );
// }

// /* ───────────── Demo card ───────────── */

// function DemoCard({ card }) {
//   const fx = useRef(null);
//   const videoRef = useRef(null);
//   const d = useDemoCall(card.id, fx);

//   const live = d.status === 'live';
//   const connecting = d.status === 'connecting';
//   const ending = d.status === 'ending';
//   const busy = connecting || ending;

//   useEffect(() => {
//     const v = videoRef.current;
//     if (!v) return;
//     if (live) {
//       v.src = FIRE_VIDEO;
//       v.muted = true;
//       v.play().catch(() => {});
//     } else {
//       v.pause();
//       v.removeAttribute('src');
//       v.load();
//     }
//   }, [live]);

//   // play the intro once, then hold on the last half-second (same as the live site)
//   const holdTail = (e) => {
//     const v = e.currentTarget;
//     if (v.duration && v.currentTime > v.duration - 0.2) {
//       v.currentTime = Math.max(0, v.duration - 0.5);
//       v.play().catch(() => {});
//     }
//   };

//   const tapText = connecting
//     ? 'connecting...'
//     : ending
//     ? 'ending...'
//     : live
//     ? d.muted ? 'muted' : d.speaking ? 'speaking...' : 'listening...'
//     : d.error ? 'tap to retry' : d.ended ? 'talk again' : 'tap to talk';

//   const tagline = d.error || (d.ended ? 'demo ended. get an account to keep going.' : card.hint);

//   const lines = live ? d.transcript.slice(-2).map(lineOf).filter((l) => l.text) : [];

//   let info = null;
//   if (live) {
//     if (d.audioBlocked) {
//       info = <button type="button" className="tdm-snd" onClick={d.enableAudio}>tap to enable sound</button>;
//     } else if (lines.length) {
//       info = lines.map((l, i) => (
//         <div key={`${i}-${l.text.slice(0, 12)}`} className={`tdm-line ${l.who}`}>
//           <b>{l.who}</b>{l.text}
//         </div>
//       ));
//     } else if (d.preview) {
//       info = (
//         <small className="tdm-hint" title="Set VITE_DEMO_AGENT_ID_PREMIUM / _DUPLEX and VITE_DEMO_ACCESS_TOKEN in .env, then restart npm run dev.">
//           preview only · no real call · add VITE_DEMO_AGENT_ID in .env
//         </small>
//       );
//     } else if (!d.agentAudio) {
//       info = <small className="tdm-hint tdm-blink">waiting for the agent to join…</small>;
//     }
//   }

//   return (
//     <div className="tdm-slot tdm-reveal">
//       <article className={`tdm-card tdm-card--${card.id}${live ? ' connected' : ''}`}>
//         <span className="tdm-version">{card.name}</span>
//         <span className={`tdm-timer${live ? ' visible' : ''}`}>{mmss(d.elapsed)}</span>

//         <div className="tdm-stage">
//           <button
//             type="button"
//             className="tdm-tap"
//             disabled={busy}
//             onClick={live ? undefined : d.start}
//             aria-label={live ? `${card.name} demo in progress` : `Start ${card.name} demo`}
//           >
//             <span className="tdm-orb">
//               <span className="tdm-orb-glow" />
//               <span className="tdm-fire">
//                 <img src={FIRE_IMG} alt="" loading="lazy" decoding="async" />
//               </span>
//               <span className={`tdm-video${live ? ' active' : ''}`}>
//                 <video ref={videoRef} playsInline muted preload="none" onTimeUpdate={holdTail} />
//               </span>
//               <span className="tdm-shell" />
//               <span className={`tdm-loading${connecting ? ' active' : ''}`} />
//               <AudioRing active={live} speaking={d.speaking} />
//             </span>
//           </button>
//           <h3 className="tdm-tap-text" aria-live="polite">{tapText}</h3>
//           <p className={`tdm-tagline${live ? ' hide' : ''}${d.error ? ' err' : ''}`}>{tagline}</p>
//         </div>

//         <div className="tdm-info" aria-live="polite">{info}</div>

//         <div className={`tdm-controls${live ? ' visible' : ''}`} aria-hidden={!live}>
//           <button
//             type="button"
//             className={`tdm-mute${d.muted ? ' muted' : ''}`}
//             onClick={d.toggleMute}
//             aria-pressed={d.muted}
//             aria-label={d.muted ? 'Unmute microphone' : 'Mute microphone'}
//             tabIndex={live ? 0 : -1}
//           >
//             {d.muted ? <MicOff size={16} /> : <Mic size={16} />}
//           </button>
//           <button type="button" className="tdm-end" onClick={d.stop} tabIndex={live ? 0 : -1}>End Call</button>
//         </div>

//         <div className={`tdm-live${live ? ' visible' : ''}`}><span className="tdm-dot" />LIVE</div>

//         {!live && !busy && d.ended && (
//           <div className="tdm-cta"><Button to={SIGNUP_PATH} variant="primary">Get access</Button></div>
//         )}
//       </article>
//     </div>
//   );
// }

// /* ───────────── Section ───────────── */

// export default function TryDemoSection() {
//   const root = useRef(null);

//   useEffect(() => {
//     if (document.getElementById('tdm-font')) return;
//     const l = document.createElement('link');
//     l.id = 'tdm-font';
//     l.rel = 'stylesheet';
//     l.href =
//       'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500&family=JetBrains+Mono:wght@300;400&display=swap';
//     document.head.appendChild(l);
//   }, []);

//   useEffect(() => {
//     const els = root.current ? root.current.querySelectorAll('.tdm-reveal') : [];
//     const io = new IntersectionObserver(
//       (entries) => entries.forEach((e) => {
//         if (e.isIntersecting) {
//           e.target.classList.add('visible');
//           io.unobserve(e.target);
//         }
//       }),
//       { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
//     );
//     els.forEach((el) => io.observe(el));
//     return () => io.disconnect();
//   }, []);

//   return (
//     <section id="try-demo" className="tdm" ref={root}>
//       <FlameShader />
//       <Container>
//         <p className="tdm-eyebrow tdm-reveal">experience it</p>
//         <h2 className="tdm-h tdm-reveal">don't read. <em>listen.</em></h2>
//         <p className="tdm-sub tdm-reveal">
//           we could write paragraphs about latency, orchestration, and cost curves. or you could just talk to it and know.
//         </p>
//         <div className="tdm-cards">
//           {CARDS.map((c) => <DemoCard key={c.id} card={c} />)}
//         </div>
//       </Container>
//     </section>
//   );
// }


// import { useEffect, useRef } from 'react';
// import { Mic, MicOff } from 'lucide-react';
// import Container from '../components/layout/Container';
// import Button from '../components/common/Button';
// import useDemoCall from '../demo/useDemoCall';
// import { SIGNUP_PATH } from '../data/navigationData';
// import './TryDemoSection.css';

// /* Core Assets */
// const CORE_IMG = 'https://storage.googleapis.com/msgsndr/LK2LrQP5tkIZ3ahmumnr/media/698928520708e4d8649f0642.png'; 
// const CORE_VIDEO = 'https://storage.googleapis.com/msgsndr/LK2LrQP5tkIZ3ahmumnr/media/6989285267d749bf9ff413c4.mp4'; 

// const CARDS = [
//   { id: 'premium', name: 'Jeeva premium', hint: 'experience Jeeva. no signup.' },
//   { id: 'duplex', name: 'Jeeva duplex', hint: 'interrupt it. it listens while it talks.' },
// ];

// const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
// const lineOf = (m) => ({
//   who: /user|caller|human|you/i.test(m.role || m.speaker || m.type || m.who || '') ? 'you' : 'Jeeva',
//   text: m.text || m.content || m.message || '',
// });

// /* ───────────── WebGL Quantum Background ───────────── */

// const VS = `
// attribute vec4 aVertexPosition;
// void main() { gl_Position = aVertexPosition; }
// `;

// const FS = `
// precision highp float;
// uniform vec2 u_resolution;
// uniform float u_time;

// // Simplex 2D noise
// vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
// float snoise(vec2 v){
//   const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
//   vec2 i  = floor(v + dot(v, C.yy) );
//   vec2 x0 = v -   i + dot(i, C.xx);
//   vec2 i1;
//   i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
//   vec4 x12 = x0.xyxy + C.xxzz;
//   x12.xy -= i1;
//   i = mod(i, 289.0);
//   vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
//   vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
//   m = m*m; m = m*m;
//   vec3 x = 2.0 * fract(p * C.www) - 1.0;
//   vec3 h = abs(x) - 0.5;
//   vec3 ox = floor(x + 0.5);
//   vec3 a0 = x - ox;
//   m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
//   vec3 g;
//   g.x  = a0.x  * x0.x  + h.x  * x0.y;
//   g.yz = a0.yz * x12.xz + h.yz * x12.yw;
//   return 130.0 * dot(m, g);
// }

// void main() {
//   vec2 st = gl_FragCoord.xy / u_resolution.xy;
//   st.x *= u_resolution.x / u_resolution.y;
  
//   vec2 center = vec2(0.5 * (u_resolution.x / u_resolution.y), 0.5);
//   float dist = length(st - center);
  
//   // Deep space background
//   vec3 color = vec3(0.01, 0.02, 0.04);
  
//   // Swirling energy waves
//   float noise = snoise(st * 3.0 + vec2(u_time * 0.1, u_time * 0.05));
//   float wave = sin(dist * 10.0 - u_time * 1.5 + noise * 2.0) * 0.5 + 0.5;
  
//   // Accent colors: Cyan and Deep Violet
//   vec3 cyan = vec3(0.0, 0.9, 1.0);
//   vec3 violet = vec3(0.4, 0.1, 0.9);
  
//   // Blend colors based on wave
//   vec3 accent = mix(cyan, violet, wave);
  
//   // Create a glowing aura that fades out from the center
//   float aura = exp(-dist * 3.0) * 0.4;
  
//   // Add sweeping light rays
//   float rays = smoothstep(0.8, 1.0, sin(atan(st.y - center.y, st.x - center.x) * 8.0 + u_time)) * smoothstep(0.8, 0.0, dist);
  
//   color += accent * aura;
//   color += accent * rays * 0.05;
  
//   gl_FragColor = vec4(color, 1.0);
// }
// `;

// function QuantumBackground() {
//   const ref = useRef(null);

//   useEffect(() => {
//     const canvas = ref.current;
//     if (!canvas) return undefined;
//     const gl = canvas.getContext('webgl');
//     if (!gl) return undefined;

//     const compile = (type, src) => {
//       const s = gl.createShader(type);
//       gl.shaderSource(s, src);
//       gl.compileShader(s);
//       if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
//         console.error(gl.getShaderInfoLog(s));
//         gl.deleteShader(s);
//         return null;
//       }
//       return s;
//     };
//     const vs = compile(gl.VERTEX_SHADER, VS);
//     const fs = compile(gl.FRAGMENT_SHADER, FS);
//     if (!vs || !fs) return undefined;

//     const prog = gl.createProgram();
//     gl.attachShader(prog, vs);
//     gl.attachShader(prog, fs);
//     gl.linkProgram(prog);
//     if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return undefined;

//     const posLoc = gl.getAttribLocation(prog, 'aVertexPosition');
//     const resLoc = gl.getUniformLocation(prog, 'u_resolution');
//     const timeLoc = gl.getUniformLocation(prog, 'u_time');
//     const buf = gl.createBuffer();
//     gl.bindBuffer(gl.ARRAY_BUFFER, buf);
//     gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, 1, 1, 1, -1, -1, 1, -1]), gl.STATIC_DRAW);
//     gl.useProgram(prog);
//     gl.enableVertexAttribArray(posLoc);
//     gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

//     const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
//     const t0 = performance.now();
//     let raf = 0;
//     let on = true;

//     const frame = () => {
//       const dpr = window.innerWidth < 768 ? 0.5 : 1;
//       const w = Math.floor(canvas.clientWidth * dpr);
//       const h = Math.floor(canvas.clientHeight * dpr);
//       if (canvas.width !== w || canvas.height !== h) {
//         canvas.width = w;
//         canvas.height = h;
//         gl.viewport(0, 0, w, h);
//       }
//       gl.clearColor(0, 0, 0, 0);
//       gl.clear(gl.COLOR_BUFFER_BIT);
//       gl.uniform2f(resLoc, canvas.width, canvas.height);
//       gl.uniform1f(timeLoc, (performance.now() - t0) / 1000);
//       gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
//       if (on && !reduce) raf = requestAnimationFrame(frame);
//     };

//     const io = new IntersectionObserver(([e]) => {
//       on = e.isIntersecting;
//       cancelAnimationFrame(raf);
//       if (on) raf = requestAnimationFrame(frame);
//     });
//     io.observe(canvas);

//     return () => {
//       cancelAnimationFrame(raf);
//       io.disconnect();
//       gl.deleteBuffer(buf);
//       gl.deleteProgram(prog);
//       gl.deleteShader(vs);
//       gl.deleteShader(fs);
//     };
//   }, []);

//   return <canvas ref={ref} className="tdm-quantum-bg" aria-hidden="true" />;
// }

// /* ───────────── Audio Ring ───────────── */

// function AudioRing({ active, speaking }) {
//   const ref = useRef(null);
//   const speakingRef = useRef(speaking);
//   speakingRef.current = speaking;

//   useEffect(() => {
//     const cv = ref.current;
//     if (!cv || !active) return undefined;
//     const ctx = cv.getContext('2d');
//     const size = 260; // Slightly larger for the new orb size
//     const N = 72;
//     cv.width = size;
//     cv.height = size;
//     const vals = new Float32Array(N);
//     const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
//     let raf = 0;

//     const draw = (t) => {
//       ctx.clearRect(0, 0, size, size);
//       const loud = speakingRef.current ? 1 : 0.15;
//       const cx = size / 2;
//       const cy = size / 2;
//       const radius = size / 2 - 15;
      
//       // Cyan accent
//       const accentR = 0, accentG = 229, accentB = 255;

//       for (let i = 0; i < N; i += 1) {
//         const target = loud * (0.2 + 0.8 * Math.abs(Math.sin(t / 140 + i * 1.1) * Math.cos(t / 250 + i * 0.6)));
//         vals[i] += (target - vals[i]) * 0.25;
//         const v = vals[i];
//         const angle = (i / N) * Math.PI * 2 - Math.PI / 2;
//         const barH = v * 24 + 2;
//         ctx.beginPath();
//         ctx.moveTo(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
//         ctx.lineTo(cx + Math.cos(angle) * (radius + barH), cy + Math.sin(angle) * (radius + barH));
//         ctx.strokeStyle = `rgba(${accentR}, ${accentG}, ${accentB}, ${0.2 + v * 0.6})`;
//         ctx.lineWidth = 2;
//         ctx.lineCap = 'round';
//         ctx.stroke();
//       }
//       if (!reduce) raf = requestAnimationFrame(draw);
//     };
//     raf = requestAnimationFrame(draw);
//     return () => cancelAnimationFrame(raf);
//   }, [active]);

//   return (
//     <span className={`tdm-audio-ring${active ? ' active' : ''}`}>
//       <canvas ref={ref} />
//     </span>
//   );
// }

// /* ───────────── Demo card ───────────── */

// function DemoCard({ card }) {
//   const fx = useRef(null);
//   const videoRef = useRef(null);
//   const d = useDemoCall(card.id, fx);

//   const live = d.status === 'live';
//   const connecting = d.status === 'connecting';
//   const ending = d.status === 'ending';
//   const busy = connecting || ending;

//   useEffect(() => {
//     const v = videoRef.current;
//     if (!v) return;
//     if (live) {
//       v.src = CORE_VIDEO;
//       v.muted = true;
//       v.play().catch(() => {});
//     } else {
//       v.pause();
//       v.removeAttribute('src');
//       v.load();
//     }
//   }, [live]);

//   const holdTail = (e) => {
//     const v = e.currentTarget;
//     if (v.duration && v.currentTime > v.duration - 0.2) {
//       v.currentTime = Math.max(0, v.duration - 0.5);
//       v.play().catch(() => {});
//     }
//   };

//   const tapText = connecting
//     ? 'initializing...'
//     : ending
//     ? 'disconnecting...'
//     : live
//     ? d.muted ? 'muted' : d.speaking ? 'speaking...' : 'listening...'
//     : d.error ? 'tap to retry' : d.ended ? 'talk again' : 'tap to talk';

//   const tagline = d.error || (d.ended ? 'demo ended. get an account to keep going.' : card.hint);

//   const lines = live ? d.transcript.slice(-2).map(lineOf).filter((l) => l.text) : [];

//   let info = null;
//   if (live) {
//     if (d.audioBlocked) {
//       info = <button type="button" className="tdm-snd" onClick={d.enableAudio}>tap to enable sound</button>;
//     } else if (lines.length) {
//       info = lines.map((l, i) => (
//         <div key={`${i}-${l.text.slice(0, 12)}`} className={`tdm-line ${l.who}`}>
//           <b>{l.who}</b>{l.text}
//         </div>
//       ));
//     } else if (d.preview) {
//       info = (
//         <small className="tdm-hint" title="Set VITE_DEMO_AGENT_ID_PREMIUM / _DUPLEX and VITE_DEMO_ACCESS_TOKEN in .env, then restart npm run dev.">
//           preview only · no real call · add VITE_DEMO_AGENT_ID in .env
//         </small>
//       );
//     } else if (!d.agentAudio) {
//       info = <small className="tdm-hint tdm-blink">connecting to the core…</small>;
//     }
//   }

//   return (
//     <div className="tdm-slot tdm-reveal">
//       <article className={`tdm-card tdm-card--${card.id}${live ? ' connected' : ''}`}>
//         <span className="tdm-version">{card.name}</span>
//         <span className={`tdm-timer${live ? ' visible' : ''}`}>{mmss(d.elapsed)}</span>

//         <div className="tdm-stage">
//           <button
//             type="button"
//             className="tdm-tap"
//             disabled={busy}
//             onClick={live ? undefined : d.start}
//             aria-label={live ? `${card.name} demo in progress` : `Start ${card.name} demo`}
//           >
//             <span className="tdm-orb">
//               <span className="tdm-orb-glow" />
//               <span className="tdm-core">
//                 <img src={CORE_IMG} alt="" loading="lazy" decoding="async" className="tdm-core-img" />
//               </span>
//               <span className={`tdm-video${live ? ' active' : ''}`}>
//                 <video ref={videoRef} playsInline muted preload="none" onTimeUpdate={holdTail} />
//               </span>
//               <span className="tdm-shell" />
//               <span className={`tdm-loading${connecting ? ' active' : ''}`} />
//               <AudioRing active={live} speaking={d.speaking} />
//             </span>
//           </button>
//           <h3 className="tdm-tap-text" aria-live="polite">{tapText}</h3>
//           <p className={`tdm-tagline${live ? ' hide' : ''}${d.error ? ' err' : ''}`}>{tagline}</p>
//         </div>

//         <div className="tdm-info" aria-live="polite">{info}</div>

//         <div className={`tdm-controls${live ? ' visible' : ''}`} aria-hidden={!live}>
//           <button
//             type="button"
//             className={`tdm-mute${d.muted ? ' muted' : ''}`}
//             onClick={d.toggleMute}
//             aria-pressed={d.muted}
//             aria-label={d.muted ? 'Unmute microphone' : 'Mute microphone'}
//             tabIndex={live ? 0 : -1}
//           >
//             {d.muted ? <MicOff size={16} /> : <Mic size={16} />}
//           </button>
//           <button type="button" className="tdm-end" onClick={d.stop} tabIndex={live ? 0 : -1}>End Call</button>
//         </div>

//         <div className={`tdm-live${live ? ' visible' : ''}`}><span className="tdm-dot" />LIVE</div>

//         {!live && !busy && d.ended && (
//           <div className="tdm-cta"><Button to={SIGNUP_PATH} variant="primary">Get access</Button></div>
//         )}
//       </article>
//     </div>
//   );
// }

// /* ───────────── Section ───────────── */

// export default function TryDemoSection() {
//   const root = useRef(null);

//   useEffect(() => {
//     if (document.getElementById('tdm-font')) return;
//     const l = document.createElement('link');
//     l.id = 'tdm-font';
//     l.rel = 'stylesheet';
//     l.href =
//       'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500&family=JetBrains+Mono:wght@300;400&display=swap';
//     document.head.appendChild(l);
//   }, []);

//   useEffect(() => {
//     const els = root.current ? root.current.querySelectorAll('.tdm-reveal') : [];
//     const io = new IntersectionObserver(
//       (entries) => entries.forEach((e) => {
//         if (e.isIntersecting) {
//           e.target.classList.add('visible');
//           io.unobserve(e.target);
//         }
//       }),
//       { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
//     );
//     els.forEach((el) => io.observe(el));
//     return () => io.disconnect();
//   }, []);

//   return (
//     <section id="try-demo" className="tdm" ref={root}>
//       <QuantumBackground />
//       <Container>
//         <p className="tdm-eyebrow tdm-reveal">experience it</p>
//         <h2 className="tdm-h tdm-reveal">don't read. <em>listen.</em></h2>
//         <p className="tdm-sub tdm-reveal">
//           we could write paragraphs about latency, orchestration, and cost curves. or you could just talk to it and know.
//         </p>
//         <div className="tdm-cards">
//           {CARDS.map((c) => <DemoCard key={c.id} card={c} />)}
//         </div>
//       </Container>
//     </section>
//   );
// }


// import { useEffect, useRef, useState } from 'react';
// import { Mic, MicOff } from 'lucide-react';
// import Container from '../components/layout/Container';
// import Button from '../components/common/Button';
// import useDemoCall from '../demo/useDemoCall';
// import { SIGNUP_PATH } from '../data/navigationData';
// import './TryDemoSection.css';

// /* Core assets live in public/images/ */
// import CORE_IMG from '../../assets/water-drop.png';
// import CORE_VIDEO from '../../assets/JeevaAI2.mp4';

// const CARDS = [
//   { id: 'premium', name: 'JeevaAI', hint: 'experience Jeeva. no signup.' },
//   { id: 'duplex', name: 'JeevaAI', hint: 'interrupt it. it listens while it talks.' },
// ];

// const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
// const lineOf = (m) => ({
//   who: /user|caller|human|you/i.test(m.role || m.speaker || m.type || m.who || '') ? 'you' : 'Jeeva',
//   text: m.text || m.content || m.message || '',
// });

// /* ───────────── WebGL Quantum Background ───────────── */

// const VS = `
// attribute vec4 aVertexPosition;
// void main() { gl_Position = aVertexPosition; }
// `;

// const FS = `
// precision highp float;
// uniform vec2 u_resolution;
// uniform float u_time;

// // Simplex 2D noise
// vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
// float snoise(vec2 v){
//   const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
//   vec2 i  = floor(v + dot(v, C.yy) );
//   vec2 x0 = v -   i + dot(i, C.xx);
//   vec2 i1;
//   i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
//   vec4 x12 = x0.xyxy + C.xxzz;
//   x12.xy -= i1;
//   i = mod(i, 289.0);
//   vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
//   vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
//   m = m*m; m = m*m;
//   vec3 x = 2.0 * fract(p * C.www) - 1.0;
//   vec3 h = abs(x) - 0.5;
//   vec3 ox = floor(x + 0.5);
//   vec3 a0 = x - ox;
//   m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
//   vec3 g;
//   g.x  = a0.x  * x0.x  + h.x  * x0.y;
//   g.yz = a0.yz * x12.xz + h.yz * x12.yw;
//   return 130.0 * dot(m, g);
// }

// void main() {
//   vec2 st = gl_FragCoord.xy / u_resolution.xy;
//   st.x *= u_resolution.x / u_resolution.y;

//   vec2 center = vec2(0.5 * (u_resolution.x / u_resolution.y), 0.5);
//   float dist = length(st - center);

//   // Deep space background
//   vec3 color = vec3(0.01, 0.02, 0.04);

//   // Swirling energy waves
//   float noise = snoise(st * 3.0 + vec2(u_time * 0.1, u_time * 0.05));
//   float wave = sin(dist * 10.0 - u_time * 1.5 + noise * 2.0) * 0.5 + 0.5;

//   // Accent colors: Cyan and Deep Violet
//   vec3 cyan = vec3(0.0, 0.9, 1.0);
//   vec3 violet = vec3(0.4, 0.1, 0.9);

//   // Blend colors based on wave
//   vec3 accent = mix(cyan, violet, wave);

//   // Create a glowing aura that fades out from the center
//   float aura = exp(-dist * 3.0) * 0.4;

//   // Add sweeping light rays
//   float rays = smoothstep(0.8, 1.0, sin(atan(st.y - center.y, st.x - center.x) * 8.0 + u_time)) * smoothstep(0.8, 0.0, dist);

//   color += accent * aura;
//   color += accent * rays * 0.05;

//   gl_FragColor = vec4(color, 1.0);
// }
// `;

// function QuantumBackground() {
//   const ref = useRef(null);

//   useEffect(() => {
//     const canvas = ref.current;
//     if (!canvas) return undefined;
//     const gl = canvas.getContext('webgl');
//     if (!gl) return undefined;

//     const compile = (type, src) => {
//       const s = gl.createShader(type);
//       gl.shaderSource(s, src);
//       gl.compileShader(s);
//       if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
//         console.error(gl.getShaderInfoLog(s));
//         gl.deleteShader(s);
//         return null;
//       }
//       return s;
//     };
//     const vs = compile(gl.VERTEX_SHADER, VS);
//     const fs = compile(gl.FRAGMENT_SHADER, FS);
//     if (!vs || !fs) return undefined;

//     const prog = gl.createProgram();
//     gl.attachShader(prog, vs);
//     gl.attachShader(prog, fs);
//     gl.linkProgram(prog);
//     if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return undefined;

//     const posLoc = gl.getAttribLocation(prog, 'aVertexPosition');
//     const resLoc = gl.getUniformLocation(prog, 'u_resolution');
//     const timeLoc = gl.getUniformLocation(prog, 'u_time');
//     const buf = gl.createBuffer();
//     gl.bindBuffer(gl.ARRAY_BUFFER, buf);
//     gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, 1, 1, 1, -1, -1, 1, -1]), gl.STATIC_DRAW);
//     gl.useProgram(prog);
//     gl.enableVertexAttribArray(posLoc);
//     gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

//     const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
//     const t0 = performance.now();
//     let raf = 0;
//     let on = true;

//     const frame = () => {
//       const dpr = window.innerWidth < 768 ? 0.5 : 1;
//       const w = Math.floor(canvas.clientWidth * dpr);
//       const h = Math.floor(canvas.clientHeight * dpr);
//       if (canvas.width !== w || canvas.height !== h) {
//         canvas.width = w;
//         canvas.height = h;
//         gl.viewport(0, 0, w, h);
//       }
//       gl.clearColor(0, 0, 0, 0);
//       gl.clear(gl.COLOR_BUFFER_BIT);
//       gl.uniform2f(resLoc, canvas.width, canvas.height);
//       gl.uniform1f(timeLoc, (performance.now() - t0) / 1000);
//       gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
//       if (on && !reduce) raf = requestAnimationFrame(frame);
//     };

//     const io = new IntersectionObserver(([e]) => {
//       on = e.isIntersecting;
//       cancelAnimationFrame(raf);
//       if (on) raf = requestAnimationFrame(frame);
//     });
//     io.observe(canvas);

//     return () => {
//       cancelAnimationFrame(raf);
//       io.disconnect();
//       gl.deleteBuffer(buf);
//       gl.deleteProgram(prog);
//       gl.deleteShader(vs);
//       gl.deleteShader(fs);
//     };
//   }, []);

//   return <canvas ref={ref} className="tdm-quantum-bg" aria-hidden="true" />;
// }

// /* ───────────── Audio Ring ───────────── */

// function AudioRing({ active, speaking }) {
//   const ref = useRef(null);
//   const speakingRef = useRef(speaking);
//   speakingRef.current = speaking;

//   useEffect(() => {
//     const cv = ref.current;
//     if (!cv || !active) return undefined;
//     const ctx = cv.getContext('2d');
//     const size = 260;
//     const N = 72;
//     cv.width = size;
//     cv.height = size;
//     const vals = new Float32Array(N);
//     const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
//     let raf = 0;

//     const draw = (t) => {
//       ctx.clearRect(0, 0, size, size);
//       const loud = speakingRef.current ? 1 : 0.15;
//       const cx = size / 2;
//       const cy = size / 2;
//       const radius = size / 2 - 15;

//       // Cyan accent
//       const accentR = 0, accentG = 229, accentB = 255;

//       for (let i = 0; i < N; i += 1) {
//         const target = loud * (0.2 + 0.8 * Math.abs(Math.sin(t / 140 + i * 1.1) * Math.cos(t / 250 + i * 0.6)));
//         vals[i] += (target - vals[i]) * 0.25;
//         const v = vals[i];
//         const angle = (i / N) * Math.PI * 2 - Math.PI / 2;
//         const barH = v * 24 + 2;
//         ctx.beginPath();
//         ctx.moveTo(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
//         ctx.lineTo(cx + Math.cos(angle) * (radius + barH), cy + Math.sin(angle) * (radius + barH));
//         ctx.strokeStyle = `rgba(${accentR}, ${accentG}, ${accentB}, ${0.2 + v * 0.6})`;
//         ctx.lineWidth = 2;
//         ctx.lineCap = 'round';
//         ctx.stroke();
//       }
//       if (!reduce) raf = requestAnimationFrame(draw);
//     };
//     raf = requestAnimationFrame(draw);
//     return () => cancelAnimationFrame(raf);
//   }, [active]);

//   return (
//     <span className={`tdm-audio-ring${active ? ' active' : ''}`}>
//       <canvas ref={ref} />
//     </span>
//   );
// }

// /* ───────────── Demo card ───────────── */

// function DemoCard({ card }) {
//   const fx = useRef(null);
//   const videoRef = useRef(null);
//   const [vidOn, setVidOn] = useState(false);
//   const d = useDemoCall(card.id, fx);

//   const live = d.status === 'live';
//   const connecting = d.status === 'connecting';
//   const ending = d.status === 'ending';
//   const busy = connecting || ending;
//   const playing = live || connecting; /* start the video as soon as the orb is tapped */

//   useEffect(() => {
//     const v = videoRef.current;
//     if (!v) return;
//     if (playing) {
//       v.src = CORE_VIDEO;
//       v.muted = true;
//       v.play().catch(() => {});
//     } else {
//       v.pause();
//       v.removeAttribute('src');
//       v.load();
//       setVidOn(false);
//     }
//   }, [playing]);

//   const holdTail = (e) => {
//     const v = e.currentTarget;
//     if (v.duration && v.currentTime > v.duration - 0.2) {
//       v.currentTime = Math.max(0, v.duration - 0.5);
//       v.play().catch(() => {});
//     }
//   };

//   const tapText = connecting
//     ? 'initializing...'
//     : ending
//     ? 'disconnecting...'
//     : live
//     ? d.muted ? 'muted' : d.speaking ? 'speaking...' : 'listening...'
//     : d.error ? 'tap to retry' : d.ended ? 'talk again' : 'tap to talk';

//   const tagline = d.error || (d.ended ? 'demo ended. get an account to keep going.' : card.hint);

//   const lines = live ? d.transcript.slice(-2).map(lineOf).filter((l) => l.text) : [];

//   let info = null;
//   if (live) {
//     if (d.audioBlocked) {
//       info = <button type="button" className="tdm-snd" onClick={d.enableAudio}>tap to enable sound</button>;
//     } else if (lines.length) {
//       info = lines.map((l, i) => (
//         <div key={`${i}-${l.text.slice(0, 12)}`} className={`tdm-line ${l.who}`}>
//           <b>{l.who}</b>{l.text}
//         </div>
//       ));
//     } else if (d.preview) {
//       info = (
//         <small className="tdm-hint" title="Set VITE_DEMO_AGENT_ID_PREMIUM / _DUPLEX and VITE_DEMO_ACCESS_TOKEN in .env, then restart npm run dev.">
//           preview only · no real call · add VITE_DEMO_AGENT_ID in .env
//         </small>
//       );
//     } else if (!d.agentAudio) {
//       info = <small className="tdm-hint tdm-blink">connecting to the core…</small>;
//     }
//   }

//   return (
//     <div className="tdm-slot tdm-reveal">
//       <article className={`tdm-card tdm-card--${card.id}${live ? ' connected' : ''}${vidOn ? ' vid' : ''}`}>
//         <span className="tdm-version">{card.name}</span>
//         <span className={`tdm-timer${live ? ' visible' : ''}`}>{mmss(d.elapsed)}</span>

//         <div className="tdm-stage">
//           <button
//             type="button"
//             className="tdm-tap"
//             disabled={busy}
//             onClick={live ? undefined : d.start}
//             aria-label={live ? `${card.name} demo in progress` : `Start ${card.name} demo`}
//           >
//             <span className="tdm-orb">
//               <span className="tdm-orb-glow" />
//               <span className="tdm-core">
//                 <img src={CORE_IMG} alt="" loading="lazy" decoding="async" className="tdm-core-img" />
//                 <span className={`tdm-video${vidOn ? ' active' : ''}`}>
//                   <video
//                     ref={videoRef}
//                     playsInline
//                     muted
//                     preload="none"
//                     onPlaying={() => setVidOn(true)}
//                     onTimeUpdate={holdTail}
//                     onError={() => console.error('Orb video failed to load:', CORE_VIDEO)}
//                   />
//                 </span>
//               </span>
//               <span className="tdm-shell" />
//               <span className={`tdm-loading${connecting ? ' active' : ''}`} />
//               <AudioRing active={live} speaking={d.speaking} />
//             </span>
//           </button>
//           <h3 className="tdm-tap-text" aria-live="polite">{tapText}</h3>
//           <p className={`tdm-tagline${live ? ' hide' : ''}${d.error ? ' err' : ''}`}>{tagline}</p>
//         </div>

//         <div className="tdm-info" aria-live="polite">{info}</div>

//         <div className={`tdm-controls${live ? ' visible' : ''}`} aria-hidden={!live}>
//           <button
//             type="button"
//             className={`tdm-mute${d.muted ? ' muted' : ''}`}
//             onClick={d.toggleMute}
//             aria-pressed={d.muted}
//             aria-label={d.muted ? 'Unmute microphone' : 'Mute microphone'}
//             tabIndex={live ? 0 : -1}
//           >
//             {d.muted ? <MicOff size={16} /> : <Mic size={16} />}
//           </button>
//           <button type="button" className="tdm-end" onClick={d.stop} tabIndex={live ? 0 : -1}>End Call</button>
//         </div>

//         <div className={`tdm-live${live ? ' visible' : ''}`}><span className="tdm-dot" />LIVE</div>

//         {!live && !busy && d.ended && (
//           <div className="tdm-cta"><Button to={SIGNUP_PATH} variant="primary">Get access</Button></div>
//         )}
//       </article>
//     </div>
//   );
// }

// /* ───────────── Section ───────────── */

// export default function TryDemoSection() {
//   const root = useRef(null);

//   useEffect(() => {
//     if (document.getElementById('tdm-font')) return;
//     const l = document.createElement('link');
//     l.id = 'tdm-font';
//     l.rel = 'stylesheet';
//     l.href =
//       'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500&family=JetBrains+Mono:wght@300;400&display=swap';
//     document.head.appendChild(l);
//   }, []);

//   useEffect(() => {
//     const els = root.current ? root.current.querySelectorAll('.tdm-reveal') : [];
//     const io = new IntersectionObserver(
//       (entries) => entries.forEach((e) => {
//         if (e.isIntersecting) {
//           e.target.classList.add('visible');
//           io.unobserve(e.target);
//         }
//       }),
//       { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
//     );
//     els.forEach((el) => io.observe(el));
//     return () => io.disconnect();
//   }, []);

//   return (
//     <section id="try-demo" className="tdm" ref={root}>
//       <QuantumBackground />
//       <Container>
//         <p className="tdm-eyebrow tdm-reveal">experience it</p>
//         <h2 className="tdm-h tdm-reveal">don't read. <em>listen.</em></h2>
//         <p className="tdm-sub tdm-reveal">
//           we could write paragraphs about latency, orchestration, and cost curves. or you could just talk to it and know.
//         </p>
//         <div className="tdm-cards">
//           {CARDS.map((c) => <DemoCard key={c.id} card={c} />)}
//         </div>
//       </Container>
//     </section>
//   );
// }


import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff } from 'lucide-react';
import Container from '../components/layout/Container';
import Button from '../components/common/Button';
import useDemoCall, { fetchDemoConfig, EXPIRY_MESSAGE } from '../demo/useDemoCall';
import { SIGNUP_PATH } from '../data/navigationData';
import './TryDemoSection.css';
import './TryDemoOrb.css';

/* Orb art (transparent PNGs) */
import DROP_IMG from '../../assets/water-drop.png';
import TREE_IMG from '../../assets/JeevaTree.png';

/* Fallbacks – replaced by /demo/config response when it loads */
const DEFAULT_VOICES = [
  { id: 'vinayak', name: 'Sidharth', hint: 'male voice · experience Jeeva. no signup.' },
  { id: 'anika', name: 'Kaira', hint: 'female voice · interrupt it. it listens while it talks.' },
];
const DEFAULT_LANGUAGES = [
  { value: 'english', label: 'English' },
  { value: 'hindi', label: 'Hindi' },
  { value: 'hinglish', label: 'Hinglish' },
  { value: 'marathi', label: 'Marathi' },
];

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
const lineOf = (m) => ({
  who: /user|caller|human|you/i.test(m.role || '') ? 'you' : 'Jeeva',
  text: m.text || '',
});

/* Accepts ["english", ...] or [{value|id|code, label|name}, ...] */
const normLanguages = (arr) => {
  if (!Array.isArray(arr) || !arr.length) return DEFAULT_LANGUAGES;
  return arr.map((l) => (typeof l === 'string'
    ? { value: l, label: cap(l) }
    : { value: l.value || l.id || l.code, label: l.label || l.name || cap(l.value || l.id || '') }));
};
const normVoices = (arr) => {
  if (!Array.isArray(arr) || !arr.length) return DEFAULT_VOICES;
  return arr.map((v, i) => ({
    id: v.voice_id || v.id,
    name: v.display_name || v.name || (DEFAULT_VOICES[i] && DEFAULT_VOICES[i].name) || v.id,
    hint: (DEFAULT_VOICES[i] && DEFAULT_VOICES[i].hint) || 'experience Jeeva. no signup.',
  }));
};

/* ───────────── WebGL Quantum Background ───────────── */

const VS = `
attribute vec4 aVertexPosition;
void main() { gl_Position = aVertexPosition; }
`;

const FS = `
precision highp float;
uniform vec2 u_resolution;
uniform float u_time;

vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m; m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  st.x *= u_resolution.x / u_resolution.y;
  vec2 center = vec2(0.5 * (u_resolution.x / u_resolution.y), 0.5);
  float dist = length(st - center);
  vec3 color = vec3(0.01, 0.02, 0.04);
  float noise = snoise(st * 3.0 + vec2(u_time * 0.1, u_time * 0.05));
  float wave = sin(dist * 10.0 - u_time * 1.5 + noise * 2.0) * 0.5 + 0.5;
  vec3 cyan = vec3(0.0, 0.9, 1.0);
  vec3 violet = vec3(0.4, 0.1, 0.9);
  vec3 accent = mix(cyan, violet, wave);
  float aura = exp(-dist * 3.0) * 0.4;
  float rays = smoothstep(0.8, 1.0, sin(atan(st.y - center.y, st.x - center.x) * 8.0 + u_time)) * smoothstep(0.8, 0.0, dist);
  color += accent * aura;
  color += accent * rays * 0.05;
  gl_FragColor = vec4(color, 1.0);
}
`;

function QuantumBackground() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const gl = canvas.getContext('webgl');
    if (!gl) return undefined;

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(s));
        gl.deleteShader(s);
        return null;
      }
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, VS);
    const fs = compile(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) return undefined;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return undefined;

    const posLoc = gl.getAttribLocation(prog, 'aVertexPosition');
    const resLoc = gl.getUniformLocation(prog, 'u_resolution');
    const timeLoc = gl.getUniformLocation(prog, 'u_time');
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, 1, 1, 1, -1, -1, 1, -1]), gl.STATIC_DRAW);
    gl.useProgram(prog);
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t0 = performance.now();
    let raf = 0;
    let on = true;

    const frame = () => {
      const dpr = window.innerWidth < 768 ? 0.5 : 1;
      const w = Math.floor(canvas.clientWidth * dpr);
      const h = Math.floor(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, (performance.now() - t0) / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (on && !reduce) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (on) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return <canvas ref={ref} className="tdm-quantum-bg" aria-hidden="true" />;
}

/* ───────────── Audio Ring ───────────── */

function AudioRing({ active, speaking }) {
  const ref = useRef(null);
  const speakingRef = useRef(speaking);
  speakingRef.current = speaking;

  useEffect(() => {
    const cv = ref.current;
    if (!cv || !active) return undefined;
    const ctx = cv.getContext('2d');
    const size = 260;
    const N = 72;
    cv.width = size;
    cv.height = size;
    const vals = new Float32Array(N);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;

    const draw = (t) => {
      ctx.clearRect(0, 0, size, size);
      const loud = speakingRef.current ? 1 : 0.15;
      const cx = size / 2;
      const cy = size / 2;
      const radius = size / 2 - 15;

      for (let i = 0; i < N; i += 1) {
        const target = loud * (0.2 + 0.8 * Math.abs(Math.sin(t / 140 + i * 1.1) * Math.cos(t / 250 + i * 0.6)));
        vals[i] += (target - vals[i]) * 0.25;
        const v = vals[i];
        const angle = (i / N) * Math.PI * 2 - Math.PI / 2;
        const barH = v * 24 + 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
        ctx.lineTo(cx + Math.cos(angle) * (radius + barH), cy + Math.sin(angle) * (radius + barH));
        ctx.strokeStyle = `rgba(0, 229, 255, ${0.2 + v * 0.6})`;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  return (
    <span className={`tdm-audio-ring${active ? ' active' : ''}`}>
      <canvas ref={ref} />
    </span>
  );
}

/* ───────────── Demo card ───────────── */

function DemoCard({ card, language, locked, onBusy }) {
  const d = useDemoCall({ voiceId: card.id, language });

  const live = d.status === 'live';
  const connecting = d.status === 'connecting';
  const ending = d.status === 'ending';
  const busy = connecting || ending;

  useEffect(() => { onBusy(card.id, d.status !== 'idle'); }, [d.status, card.id, onBusy]);

  /* drop → swirl → tree → swirl → drop */
  const phase = live ? 'tree' : busy ? 'swirl' : 'drop';

  const tapText = connecting
    ? 'initializing...'
    : ending
    ? 'disconnecting...'
    : live
    ? d.muted ? 'muted' : d.speaking ? 'speaking...' : 'listening...'
    : d.error ? 'tap to retry' : d.ended ? 'talk again' : 'tap to talk';

  const tagline = d.error || (d.ended ? EXPIRY_MESSAGE : card.hint);
  const lines = live ? d.transcript.slice(-2).map(lineOf).filter((l) => l.text) : [];

  let info = null;
  if (live) {
    if (d.audioBlocked) {
      info = <button type="button" className="tdm-snd" onClick={d.enableAudio}>tap to enable sound</button>;
    } else if (lines.length) {
      info = lines.map((l, i) => (
        <div key={`${i}-${l.text.slice(0, 12)}`} className={`tdm-line ${l.who}`}>
          <b>{l.who}</b>{l.text}
        </div>
      ));
    } else if (!d.agentAudio) {
      info = <small className="tdm-hint tdm-blink">connecting to the core…</small>;
    }
  }

  return (
    <div className="tdm-slot tdm-reveal">
      <article className={`tdm-card tdm-card--${card.id}${live ? ' connected' : ''}`}>
        <span className="tdm-version">{card.name}</span>
        <span className={`tdm-timer${live ? ' visible' : ''}`}>{mmss(d.elapsed)}</span>

        <div className="tdm-stage">
          <button
            type="button"
            className="tdm-tap"
            disabled={busy || (locked && !live)}
            onClick={live ? undefined : d.start}
            aria-label={live ? `${card.name} demo in progress` : `Start ${card.name} demo`}
          >
            <span className={`tdm-orb tdm-ph-${phase}${d.speaking ? ' is-speaking' : ''}`}>
              <span className="tdm-orb-glow" />
              <span className="tdm-core">
                <span className="tdm-swirl" />
                <span className="tdm-layer tdm-layer--drop">
                  <img src={DROP_IMG} alt="" className="tdm-art tdm-art--drop" decoding="async" />
                </span>
                <span className="tdm-layer tdm-layer--tree">
                  <img src={TREE_IMG} alt="" className="tdm-art tdm-art--tree" decoding="async" />
                </span>
              </span>
              <span className="tdm-shell" />
              <span className={`tdm-loading${connecting ? ' active' : ''}`} />
              <AudioRing active={live} speaking={d.speaking} />
            </span>
          </button>
          <h3 className="tdm-tap-text" aria-live="polite">{tapText}</h3>
          <p className={`tdm-tagline${live ? ' hide' : ''}${d.error ? ' err' : ''}`}>{tagline}</p>
        </div>

        <div className="tdm-info" aria-live="polite">{info}</div>

        <div className={`tdm-controls${live ? ' visible' : ''}`} aria-hidden={!live}>
          <button
            type="button"
            className={`tdm-mute${d.muted ? ' muted' : ''}`}
            onClick={d.toggleMute}
            aria-pressed={d.muted}
            aria-label={d.muted ? 'Unmute microphone' : 'Mute microphone'}
            tabIndex={live ? 0 : -1}
          >
            {d.muted ? <MicOff size={16} /> : <Mic size={16} />}
          </button>
          <button type="button" className="tdm-end" onClick={d.stop} tabIndex={live ? 0 : -1}>End Call</button>
        </div>

        <div className={`tdm-live${live ? ' visible' : ''}`}><span className="tdm-dot" />LIVE</div>

        {!live && !busy && d.ended && (
          <div className="tdm-cta"><Button to={SIGNUP_PATH} variant="primary">Get access</Button></div>
        )}
      </article>
    </div>
  );
}

/* ───────────── Section ───────────── */

export default function TryDemoSection() {
  const root = useRef(null);
  const [voices, setVoices] = useState(DEFAULT_VOICES);
  const [languages, setLanguages] = useState(DEFAULT_LANGUAGES);
  const [language, setLanguage] = useState('english');
  const [busyId, setBusyId] = useState(null);

  /* API 1 – load demo config on mount */
  useEffect(() => {
    let off = false;
    fetchDemoConfig()
      .then((cfg) => {
        if (off || !cfg) return;
        setVoices(normVoices(cfg.voices));
        const langs = normLanguages(cfg.languages);
        setLanguages(langs);
        setLanguage((cur) => (langs.some((l) => l.value === cur) ? cur : langs[0].value));
      })
      .catch(() => { /* keep defaults */ });
    return () => { off = true; };
  }, []);

  const onBusy = (id, isBusy) => {
    setBusyId((prev) => (isBusy ? id : prev === id ? null : prev));
  };

  useEffect(() => {
    if (document.getElementById('tdm-font')) return;
    const l = document.createElement('link');
    l.id = 'tdm-font';
    l.rel = 'stylesheet';
    l.href =
      'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500&family=JetBrains+Mono:wght@300;400&display=swap';
    document.head.appendChild(l);
  }, []);

  useEffect(() => {
    const els = root.current ? root.current.querySelectorAll('.tdm-reveal') : [];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [voices]);

  return (
    <section id="try-demo" className="tdm" ref={root}>
      <QuantumBackground />
      <Container>
        <p className="tdm-eyebrow tdm-reveal">experience it</p>
        <h2 className="tdm-h tdm-reveal">don't read. <em>listen.</em></h2>
        <p className="tdm-sub tdm-reveal">
          we could write paragraphs about latency, orchestration, and cost curves. or you could just talk to it and know.
        </p>

        <div className="tdm-lang tdm-reveal">
          <label htmlFor="tdm-lang-select">language</label>
          <select
            id="tdm-lang-select"
            value={language}
            disabled={!!busyId}
            onChange={(e) => setLanguage(e.target.value)}
          >
            {languages.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
          </select>
        </div>

        <div className="tdm-cards">
          {voices.map((v) => (
            <DemoCard
              key={v.id}
              card={v}
              language={language}
              locked={!!busyId && busyId !== v.id}
              onBusy={onBusy}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}