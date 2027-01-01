// import { useEffect, useRef, useState } from 'react';
// import { Mic, MicOff } from 'lucide-react';
// import Container from '../components/layout/Container';
// import Button from '../components/common/Button';
// import useDemoCall, { fetchDemoConfig, EXPIRY_MESSAGE } from '../demo/useDemoCall';
// import { SIGNUP_PATH } from '../data/navigationData';
// import './TryDemoSection.css';
// import './TryDemoOrb.css';

// /* Orb art (transparent PNGs) */
// import DROP_IMG from '../../assets/water-drop.png';
// import TREE_IMG from '../../assets/JeevaTree.png';

// /* Fallbacks – replaced by /demo/config response when it loads */
// const DEFAULT_VOICES = [
//   { id: 'vinayak', name: 'Sidharth', hint: 'male voice · experience Jeeva. no signup.' },
//   { id: 'anika', name: 'Kaira', hint: 'female voice · interrupt it. it listens while it talks.' },
// ];
// const DEFAULT_LANGUAGES = [
//   { value: 'english', label: 'English' },
//   { value: 'hindi', label: 'Hindi' },
//   { value: 'hinglish', label: 'Hinglish' },
//   { value: 'marathi', label: 'Marathi' },
// ];

// const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
// const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
// const lineOf = (m) => ({
//   who: /user|caller|human|you/i.test(m.role || '') ? 'you' : 'Jeeva',
//   text: m.text || '',
// });

// /* Accepts ["english", ...] or [{value|id|code, label|name}, ...] */
// const normLanguages = (arr) => {
//   if (!Array.isArray(arr) || !arr.length) return DEFAULT_LANGUAGES;
//   return arr.map((l) => (typeof l === 'string'
//     ? { value: l, label: cap(l) }
//     : { value: l.value || l.id || l.code, label: l.label || l.name || cap(l.value || l.id || '') }));
// };
// const normVoices = (arr) => {
//   if (!Array.isArray(arr) || !arr.length) return DEFAULT_VOICES;
//   return arr.map((v, i) => ({
//     id: v.voice_id || v.id,
//     name: v.display_name || v.name || (DEFAULT_VOICES[i] && DEFAULT_VOICES[i].name) || v.id,
//     hint: (DEFAULT_VOICES[i] && DEFAULT_VOICES[i].hint) || 'experience Jeeva. no signup.',
//   }));
// };

// /* ───────────── WebGL Quantum Background ───────────── */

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
//   vec3 color = vec3(0.01, 0.02, 0.04);
//   float noise = snoise(st * 3.0 + vec2(u_time * 0.1, u_time * 0.05));
//   float wave = sin(dist * 10.0 - u_time * 1.5 + noise * 2.0) * 0.5 + 0.5;
//   vec3 cyan = vec3(0.0, 0.9, 1.0);
//   vec3 violet = vec3(0.4, 0.1, 0.9);
//   vec3 accent = mix(cyan, violet, wave);
//   float aura = exp(-dist * 3.0) * 0.4;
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

//       for (let i = 0; i < N; i += 1) {
//         const target = loud * (0.2 + 0.8 * Math.abs(Math.sin(t / 140 + i * 1.1) * Math.cos(t / 250 + i * 0.6)));
//         vals[i] += (target - vals[i]) * 0.25;
//         const v = vals[i];
//         const angle = (i / N) * Math.PI * 2 - Math.PI / 2;
//         const barH = v * 24 + 2;
//         ctx.beginPath();
//         ctx.moveTo(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
//         ctx.lineTo(cx + Math.cos(angle) * (radius + barH), cy + Math.sin(angle) * (radius + barH));
//         ctx.strokeStyle = `rgba(0, 229, 255, ${0.2 + v * 0.6})`;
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

// function DemoCard({ card, language, locked, onBusy }) {
//   const d = useDemoCall({ voiceId: card.id, language });

//   const live = d.status === 'live';
//   const connecting = d.status === 'connecting';
//   const ending = d.status === 'ending';
//   const busy = connecting || ending;

//   useEffect(() => { onBusy(card.id, d.status !== 'idle'); }, [d.status, card.id, onBusy]);

//   /* drop → swirl → tree → swirl → drop */
//   const phase = live ? 'tree' : busy ? 'swirl' : 'drop';

//   const tapText = connecting
//     ? 'initializing...'
//     : ending
//     ? 'disconnecting...'
//     : live
//     ? d.muted ? 'muted' : d.speaking ? 'speaking...' : 'listening...'
//     : d.error ? 'tap to retry' : d.ended ? 'talk again' : 'tap to talk';

//   const tagline = d.error || (d.ended ? EXPIRY_MESSAGE : card.hint);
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
//             disabled={busy || (locked && !live)}
//             onClick={live ? undefined : d.start}
//             aria-label={live ? `${card.name} demo in progress` : `Start ${card.name} demo`}
//           >
//             <span className={`tdm-orb tdm-ph-${phase}${d.speaking ? ' is-speaking' : ''}`}>
//               <span className="tdm-orb-glow" />
//               <span className="tdm-core">
//                 <span className="tdm-swirl" />
//                 <span className="tdm-layer tdm-layer--drop">
//                   <img src={DROP_IMG} alt="" className="tdm-art tdm-art--drop" decoding="async" />
//                 </span>
//                 <span className="tdm-layer tdm-layer--tree">
//                   <img src={TREE_IMG} alt="" className="tdm-art tdm-art--tree" decoding="async" />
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
//   const [voices, setVoices] = useState(DEFAULT_VOICES);
//   const [languages, setLanguages] = useState(DEFAULT_LANGUAGES);
//   const [language, setLanguage] = useState('english');
//   const [busyId, setBusyId] = useState(null);

//   /* API 1 – load demo config on mount */
//   useEffect(() => {
//     let off = false;
//     fetchDemoConfig()
//       .then((cfg) => {
//         if (off || !cfg) return;
//         setVoices(normVoices(cfg.voices));
//         const langs = normLanguages(cfg.languages);
//         setLanguages(langs);
//         setLanguage((cur) => (langs.some((l) => l.value === cur) ? cur : langs[0].value));
//       })
//       .catch(() => { /* keep defaults */ });
//     return () => { off = true; };
//   }, []);

//   const onBusy = (id, isBusy) => {
//     setBusyId((prev) => (isBusy ? id : prev === id ? null : prev));
//   };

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
//   }, [voices]);

//   return (
//     <section id="try-demo" className="tdm" ref={root}>
//       <QuantumBackground />
//       <Container>
//         <p className="tdm-eyebrow tdm-reveal">experience it</p>
//         <h2 className="tdm-h tdm-reveal">don't read. <em>listen.</em></h2>
//         <p className="tdm-sub tdm-reveal">
//           we could write paragraphs about latency, orchestration, and cost curves. or you could just talk to it and know.
//         </p>

//         <div className="tdm-lang tdm-reveal">
//           <label htmlFor="tdm-lang-select">language</label>
//           <select
//             id="tdm-lang-select"
//             value={language}
//             disabled={!!busyId}
//             onChange={(e) => setLanguage(e.target.value)}
//           >
//             {languages.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
//           </select>
//         </div>

//         <div className="tdm-cards">
//           {voices.map((v) => (
//             <DemoCard
//               key={v.id}
//               card={v}
//               language={language}
//               locked={!!busyId && busyId !== v.id}
//               onBusy={onBusy}
//             />
//           ))}
//         </div>
//       </Container>
//     </section>
//   );
// }







// import { useEffect, useRef, useState } from 'react';
// import { Mic, MicOff } from 'lucide-react';
// import Container from '../components/layout/Container';
// import Button from '../components/common/Button';
// import useDemoCall, { fetchDemoConfig, EXPIRY_MESSAGE } from '../demo/useDemoCall';
// import { SIGNUP_PATH } from '../data/navigationData';
// import './TryDemoSection.css';
// import './TryDemoOrb.css';
// import './TryDemoFont.css'; 
// /* Orb art (transparent PNGs) */
// import DROP_IMG from '../../assets/water-drop.png';
// import TREE_IMG from '../../assets/JeevaTree.png';

// /* Fallbacks – replaced by /demo/config response when it loads */
// const DEFAULT_VOICES = [
//   { id: 'vinayak', name: 'Sidharth', hint: 'male voice · experience Jeeva. no signup.' },
//   { id: 'anika', name: 'Kaira', hint: 'female voice · interrupt it. it listens while it talks.' },
// ];
// const DEFAULT_LANGUAGES = [
//   { value: 'english', label: 'English' },
//   { value: 'hindi', label: 'Hindi' },
//   { value: 'hinglish', label: 'Hinglish' },
//   { value: 'marathi', label: 'Marathi' },
// ];

// const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
// const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
// const lineOf = (m) => ({
//   who: /user|caller|human|you/i.test(m.role || '') ? 'you' : 'Jeeva',
//   text: m.text || '',
// });

// /* Accepts ["english", ...] or [{value|id|code, label|name}, ...] */
// const normLanguages = (arr) => {
//   if (!Array.isArray(arr) || !arr.length) return DEFAULT_LANGUAGES;
//   return arr.map((l) => (typeof l === 'string'
//     ? { value: l, label: cap(l) }
//     : { value: l.value || l.id || l.code, label: l.label || l.name || cap(l.value || l.id || '') }));
// };
// const normVoices = (arr) => {
//   if (!Array.isArray(arr) || !arr.length) return DEFAULT_VOICES;
//   return arr.map((v, i) => ({
//     id: v.voice_id || v.id,
//     name: v.display_name || v.name || (DEFAULT_VOICES[i] && DEFAULT_VOICES[i].name) || v.id,
//     hint: (DEFAULT_VOICES[i] && DEFAULT_VOICES[i].hint) || 'experience Jeeva. no signup.',
//   }));
// };

// /* ───────────── WebGL Quantum Background ───────────── */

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
//   vec3 color = vec3(0.01, 0.02, 0.04);
//   float noise = snoise(st * 3.0 + vec2(u_time * 0.1, u_time * 0.05));
//   float wave = sin(dist * 10.0 - u_time * 1.5 + noise * 2.0) * 0.5 + 0.5;
//   vec3 cyan = vec3(0.0, 0.9, 1.0);
//   vec3 violet = vec3(0.4, 0.1, 0.9);
//   vec3 accent = mix(cyan, violet, wave);
//   float aura = exp(-dist * 3.0) * 0.4;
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

//       for (let i = 0; i < N; i += 1) {
//         const target = loud * (0.2 + 0.8 * Math.abs(Math.sin(t / 140 + i * 1.1) * Math.cos(t / 250 + i * 0.6)));
//         vals[i] += (target - vals[i]) * 0.25;
//         const v = vals[i];
//         const angle = (i / N) * Math.PI * 2 - Math.PI / 2;
//         const barH = v * 24 + 2;
//         ctx.beginPath();
//         ctx.moveTo(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
//         ctx.lineTo(cx + Math.cos(angle) * (radius + barH), cy + Math.sin(angle) * (radius + barH));
//         ctx.strokeStyle = `rgba(0, 229, 255, ${0.2 + v * 0.6})`;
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

// function DemoCard({ card, language, locked, onBusy }) {
//   const d = useDemoCall({ voiceId: card.id, language });

//   const live = d.status === 'live';
//   const connecting = d.status === 'connecting';
//   const ending = d.status === 'ending';
//   const busy = connecting || ending;

//   useEffect(() => { onBusy(card.id, d.status !== 'idle'); }, [d.status, card.id, onBusy]);

//   /* drop → swirl → tree → swirl → drop */
//   const phase = live ? 'tree' : busy ? 'swirl' : 'drop';

//   const tapText = connecting
//     ? 'initializing...'
//     : ending
//     ? 'disconnecting...'
//     : live
//     ? d.muted ? 'muted' : d.speaking ? 'speaking...' : 'listening...'
//     : d.error ? 'tap to retry' : d.ended ? 'talk again' : 'tap to talk';

//   const tagline = d.error || (d.ended ? EXPIRY_MESSAGE : card.hint);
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
//             disabled={busy || (locked && !live)}
//             onClick={live ? undefined : d.start}
//             aria-label={live ? `${card.name} demo in progress` : `Start ${card.name} demo`}
//           >
//             <span className={`tdm-orb tdm-ph-${phase}${d.speaking ? ' is-speaking' : ''}`}>
//               <span className="tdm-orb-glow" />
//               <span className="tdm-core">
//                 <span className="tdm-swirl" />
//                 <span className="tdm-layer tdm-layer--drop">
//                   <img src={DROP_IMG} alt="" className="tdm-art tdm-art--drop" decoding="async" />
//                 </span>
//                 <span className="tdm-layer tdm-layer--tree">
//                   <img src={TREE_IMG} alt="" className="tdm-art tdm-art--tree" decoding="async" />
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
//   const [voices, setVoices] = useState(DEFAULT_VOICES);
//   const [languages, setLanguages] = useState(DEFAULT_LANGUAGES);
//   const [language, setLanguage] = useState('english');
//   const [busyId, setBusyId] = useState(null);

//   /* API 1 – load demo config on mount */
//   useEffect(() => {
//     let off = false;
//     fetchDemoConfig()
//       .then((cfg) => {
//         if (off || !cfg) return;
//         setVoices(normVoices(cfg.voices));
//         const langs = normLanguages(cfg.languages);
//         setLanguages(langs);
//         setLanguage((cur) => (langs.some((l) => l.value === cur) ? cur : langs[0].value));
//       })
//       .catch(() => { /* keep defaults */ });
//     return () => { off = true; };
//   }, []);

//   const onBusy = (id, isBusy) => {
//     setBusyId((prev) => (isBusy ? id : prev === id ? null : prev));
//   };

//   useEffect(() => {
//     if (document.getElementById('tdm-font')) return;
//     const l = document.createElement('link');
//     l.id = 'tdm-font';
//     l.rel = 'stylesheet';
//     l.href =
//       'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500&family=JetBrains+Mono:wght@300;400&family=Dancing+Script:wght@600;700&display=swap';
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
//   }, [voices]);

//   return (
//     <section id="try-demo" className="tdm" ref={root}>
//       <QuantumBackground />
//       <Container>
//         <p className="tdm-eyebrow tdm-reveal">Experience It</p>
//         <h2 className="tdm-h tdm-reveal">don't read. <em>listen.</em></h2>
//         <p className="tdm-sub tdm-reveal">
//           we could write paragraphs about latency, orchestration, and cost curves. or you could just talk to it and know.
//         </p>

//         <div className="tdm-lang tdm-reveal">
//           <label htmlFor="tdm-lang-select">language</label>
//           <select
//             id="tdm-lang-select"
//             value={language}
//             disabled={!!busyId}
//             onChange={(e) => setLanguage(e.target.value)}
//           >
//             {languages.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
//           </select>
//         </div>

//         <div className="tdm-cards">
//           {voices.map((v) => (
//             <DemoCard
//               key={v.id}
//               card={v}
//               language={language}
//               locked={!!busyId && busyId !== v.id}
//               onBusy={onBusy}
//             />
//           ))}
//         </div>
//       </Container>
//     </section>
//   );
// }






import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { createPortal } from 'react-dom';
import Container from '../components/layout/Container';
import Button from '../components/common/Button';
import useDemoCall, { fetchDemoConfig, EXPIRY_MESSAGE } from '../demo/useDemoCall';
import { SIGNUP_PATH } from '../data/navigationData';
import './TryDemoSection.css';
import './TryDemoOrb.css';
import './TryDemoFont.css';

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

  return arr.map((l) => (
    typeof l === 'string'
      ? { value: l, label: cap(l) }
      : {
          value: l.value || l.id || l.code,
          label: l.label || l.name || cap(l.value || l.id || ''),
        }
  ));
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
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, 1, 1, 1, -1, -1, 1, -1]),
      gl.STATIC_DRAW
    );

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
        const target = loud * (
          0.2 + 0.8 * Math.abs(
            Math.sin(t / 140 + i * 1.1) * Math.cos(t / 250 + i * 0.6)
          )
        );

        vals[i] += (target - vals[i]) * 0.25;

        const v = vals[i];
        const angle = (i / N) * Math.PI * 2 - Math.PI / 2;
        const barH = v * 24 + 2;

        ctx.beginPath();
        ctx.moveTo(
          cx + Math.cos(angle) * radius,
          cy + Math.sin(angle) * radius
        );
        ctx.lineTo(
          cx + Math.cos(angle) * (radius + barH),
          cy + Math.sin(angle) * (radius + barH)
        );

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

  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [contactNumber, setContactNumber] = useState('');
  const [email, setEmail] = useState('');

  // Store the page position when opening the modal.
  const modalScrollY = useRef(0);

  const openLeadModal = () => {
    modalScrollY.current = window.scrollY;
    setLeadModalOpen(true);
  };

  const closeLeadModal = () => {
    setLeadModalOpen(false);

    // Restore the original page position after the modal closes.
    requestAnimationFrame(() => {
      window.scrollTo({
        top: modalScrollY.current,
        left: 0,
        behavior: 'auto',
      });
    });
  };

  const handleLeadSubmit = (event) => {
    event.preventDefault();

    d.start({
      contactNumber: contactNumber.trim(),
      email: email.trim(),
    });

    closeLeadModal();
  };

  // Prevent background scrolling while the modal is open.
  useEffect(() => {
    if (!leadModalOpen) return undefined;

    const scrollY = modalScrollY.current;
    const body = document.body;

    const previousStyles = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      overflow: body.style.overflow,
    };

    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.width = '100%';
    body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeLeadModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      body.style.position = previousStyles.position;
      body.style.top = previousStyles.top;
      body.style.width = previousStyles.width;
      body.style.overflow = previousStyles.overflow;

      window.removeEventListener('keydown', handleKeyDown);

      window.scrollTo({
        top: scrollY,
        left: 0,
        behavior: 'auto',
      });
    };
  }, [leadModalOpen]);

  const live = d.status === 'live';
  const connecting = d.status === 'connecting';
  const ending = d.status === 'ending';
  const busy = connecting || ending;

  useEffect(() => {
    onBusy(card.id, d.status !== 'idle');
  }, [d.status, card.id, onBusy]);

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
      info = (
        <button type="button" className="tdm-snd" onClick={d.enableAudio}>
          tap to enable sound
        </button>
      );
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
            onClick={live ? undefined : openLeadModal}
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

          <p className={`tdm-tagline${live ? ' hide' : ''}${d.error ? ' err' : ''}`}>
            {tagline}
          </p>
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

          <button
            type="button"
            className="tdm-end"
            onClick={d.stop}
            tabIndex={live ? 0 : -1}
          >
            End Call
          </button>
        </div>

        <div className={`tdm-live${live ? ' visible' : ''}`}>
          <span className="tdm-dot" />LIVE
        </div>

        {!live && !busy && d.ended && (
          <div className="tdm-cta">
            <Button to={SIGNUP_PATH} variant="primary">Get access</Button>
          </div>
        )}
      </article>

      {leadModalOpen && createPortal(
        <div
          className="tdm-lead-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeLeadModal();
          }}
        >
          <section
            className="tdm-lead-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`tdm-lead-title-${card.id}`}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="tdm-lead-close"
              onClick={closeLeadModal}
              aria-label="Close demo form"
            >
              ×
            </button>

            <span className="tdm-lead-eyebrow">JEEVAAI LIVE DEMO</span>

            <h2 id={`tdm-lead-title-${card.id}`}>
              Let’s get you connected.
            </h2>

            <p className="tdm-lead-copy">
              Enter your contact details to start the {card.name} voice experience.
            </p>

            <form className="tdm-lead-form" onSubmit={handleLeadSubmit}>
              <label htmlFor={`tdm-contact-${card.id}`}>Contact number</label>

              <input
                id={`tdm-contact-${card.id}`}
                name="contact_number"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                pattern="[0-9+() -]{7,20}"
                title="Enter a valid phone number, including country code if needed."
                value={contactNumber}
                onChange={(event) => setContactNumber(event.target.value)}
                required
                autoFocus
              />

              <label htmlFor={`tdm-email-${card.id}`}>Email address</label>

              <input
                id={`tdm-email-${card.id}`}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />

              <p className="tdm-lead-note">
                We’ll use these details for your demo request and related follow-up.
              </p>

              <div className="tdm-lead-actions">
                <button
                  type="button"
                  className="tdm-lead-cancel"
                  onClick={closeLeadModal}
                >
                  Cancel
                </button>

                <button type="submit" className="tdm-lead-submit">
                  Submit &amp; start demo <span aria-hidden="true">→</span>
                </button>
              </div>
            </form>
          </section>
        </div>,
        document.body
      )}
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

        setLanguage((cur) => (
          langs.some((l) => l.value === cur) ? cur : langs[0].value
        ));
      })
      .catch(() => {
        /* keep defaults */
      });

    return () => {
      off = true;
    };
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
      'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500&family=JetBrains+Mono:wght@300;400&family=Dancing+Script:wght@600;700&display=swap';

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
        <p className="tdm-eyebrow tdm-reveal">Experience It</p>

        <h2 className="tdm-h tdm-reveal">
          don't read. <em>listen.</em>
        </h2>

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
            {languages.map((l) => (
              <option key={l.value} value={l.value}>
                {l.label}
              </option>
            ))}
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
