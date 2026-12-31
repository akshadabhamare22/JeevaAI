
// import { useEffect, useRef, useState } from 'react';

// import darkRobotImg from '../../assets/hero-robot.webp';
// import lightRobotImg from '../../assets/hero-robot2.webp';

// const BARS = [-20, -10, 0, 10, 20];

// const LANGUAGES = {
//   en: {
//     label: 'English',
//     lang: 'en-IN',
//     rate: 1.08,
//     pitch: 1.12,
//     text: 'Hello! I am Jeeva AI, your virtual female assistant. I can answer your calls, understand your customers, qualify leads and follow up with them. I am here to help your business grow. How may I help you today?'
//   },

//   mr: {
//     label: 'मराठी',
//     lang: 'mr-IN',
//     rate: 1.05,
//     pitch: 1.12,
//     text: 'नमस्कार! मी जीवा ए आय, तुमची व्हर्च्युअल असिस्टंट आहे. मी तुमचे फोन कॉल्स हाताळते, ग्राहकांच्या गरजा समजून घेते आणि त्यांच्याशी पुन्हा संपर्क साधते. तुमचा व्यवसाय वाढवण्यासाठी मी नेहमी मदत करायला तयार आहे. सांगा, मी तुमची काय मदत करू?'
//   },

//   hi: {
//     label: 'हिंदी',
//     lang: 'hi-IN',
//     rate: 1.07,
//     pitch: 1.12,
//     text: 'नमस्ते! मैं जीवा ए आई, आपकी वर्चुअल असिस्टेंट हूँ। मैं आपके फोन कॉल्स संभालती हूँ, ग्राहकों की ज़रूरतों को समझती हूँ और उनसे दोबारा संपर्क करती हूँ। आपके बिज़नेस को आगे बढ़ाने में मैं आपकी मदद कर सकती हूँ। बताइए, मैं आपकी क्या मदद करूँ?'
//   }
// };

// // Select a voice matching the requested language.
// // Female-sounding voice names are preferred when identifiable.
// const getBestVoice = (lang, voices) => {
//   const languagePreferences = {
//     'en-IN': ['en-IN', 'en-US', 'en-GB'],
//     'mr-IN': ['mr-IN'],
//     'hi-IN': ['hi-IN']
//   };

//   const preferences = languagePreferences[lang] || [lang];

//   for (const preferredLang of preferences) {
//     const matchingVoices = voices.filter(
//       (voice) =>
//         voice.lang.toLowerCase() === preferredLang.toLowerCase()
//     );

//     if (matchingVoices.length > 0) {
//       const femaleVoice = matchingVoices.find((voice) =>
//         /female|woman|zira|samantha|heera|google.*female|neerja/i.test(
//           voice.name
//         )
//       );

//       return femaleVoice || matchingVoices[0];
//     }
//   }

//   // Never use Hindi voice for Marathi.
//   return null;
// };

// export default function RoboScene() {
//   const mouth = useRef(null);
//   const bars = useRef([]);
//   const glow = useRef(null);

//   const voice = useRef({
//     on: false,
//     speaking: false
//   });

//   const timeoutRef = useRef(null);
//   const voicesChangedRef = useRef(null);

//   const [voiceOn, setVoiceOn] = useState(false);
//   const [language, setLanguage] = useState('en');

//   const [narrow, setNarrow] = useState(() =>
//     window.matchMedia('(max-width: 1023px)').matches
//   );

//   // Responsive detection
//   useEffect(() => {
//     const mq = window.matchMedia('(max-width: 1023px)');

//     const onChange = (event) => setNarrow(event.matches);

//     mq.addEventListener('change', onChange);

//     return () => mq.removeEventListener('change', onChange);
//   }, []);

//   // Robot animation
//   useEffect(() => {
//     if (
//       window.matchMedia('(prefers-reduced-motion: reduce)').matches
//     ) {
//       return;
//     }

//     let frame;
//     let level = 0;
//     let target = 0;
//     let nextSyllable = 0;

//     const tick = (t) => {
//       const talking = voice.current.on
//         ? voice.current.speaking
//         : t % 4500 < 3200;

//       if (t > nextSyllable) {
//         target =
//           talking && Math.random() > 0.15
//             ? 0.3 + Math.random() * 0.7
//             : 0;

//         nextSyllable = t + 90 + Math.random() * 90;
//       }

//       level += (target - level) * 0.3;

//       if (mouth.current) {
//         mouth.current.setAttribute('ry', 2.5 + level * 11);
//         mouth.current.setAttribute('rx', 17 - level * 4);
//       }

//       bars.current.forEach((bar, i) => {
//         if (!bar) return;

//         const h =
//           6 +
//           level *
//             (38 - Math.abs(i - 2) * 9) *
//             (0.7 + 0.3 * Math.sin(t / 80 + i * 2));

//         bar.setAttribute('height', h);
//         bar.setAttribute('y', -h / 2);
//       });

//       if (glow.current) {
//         glow.current.style.opacity = level;
//       }

//       frame = requestAnimationFrame(tick);
//     };

//     frame = requestAnimationFrame(tick);

//     return () => cancelAnimationFrame(frame);
//   }, []);

//   // Stop speech and clear pending listeners/timeouts
//   const stopSpeech = () => {
//     const synth = window.speechSynthesis;

//     if (timeoutRef.current) {
//       clearTimeout(timeoutRef.current);
//       timeoutRef.current = null;
//     }

//     if (voicesChangedRef.current && synth) {
//       synth.removeEventListener(
//         'voiceschanged',
//         voicesChangedRef.current
//       );

//       voicesChangedRef.current = null;
//     }

//     synth?.cancel();

//     voice.current = {
//       on: false,
//       speaking: false
//     };

//     setVoiceOn(false);
//   };

//   // Cleanup
//   useEffect(() => {
//     return () => {
//       const synth = window.speechSynthesis;

//       if (timeoutRef.current) {
//         clearTimeout(timeoutRef.current);
//       }

//       if (voicesChangedRef.current && synth) {
//         synth.removeEventListener(
//           'voiceschanged',
//           voicesChangedRef.current
//         );
//       }

//       synth?.cancel();
//     };
//   }, []);

//   // Change language
//   const changeLanguage = (lang) => {
//     stopSpeech();
//     setLanguage(lang);
//   };

//   // Speak selected language
//   const toggleVoice = () => {
//     const synth = window.speechSynthesis;

//     if (!synth) {
//       alert('Speech synthesis is not supported in this browser.');
//       return;
//     }

//     if (voice.current.on) {
//       stopSpeech();
//       return;
//     }

//     stopSpeech();

//     const selected = LANGUAGES[language];
//     const state = {
//       on: true,
//       speaking: false
//     };

//     voice.current = state;
//     setVoiceOn(true);

//     const utterance = new SpeechSynthesisUtterance(selected.text);

//     utterance.lang = selected.lang;
//     utterance.rate = selected.rate;
//     utterance.pitch = selected.pitch;
//     utterance.volume = 1;

//     utterance.onstart = () => {
//       if (voice.current === state) {
//         state.speaking = true;
//       }
//     };

//     utterance.onend = () => {
//       if (voice.current === state) {
//         voice.current = {
//           on: false,
//           speaking: false
//         };

//         setVoiceOn(false);
//       }
//     };

//     utterance.onerror = (event) => {
//       console.error('Speech error:', event.error);

//       if (voice.current === state) {
//         voice.current = {
//           on: false,
//           speaking: false
//         };

//         setVoiceOn(false);
//       }
//     };

//     const speak = () => {
//       if (voice.current !== state) return;

//       const voices = synth.getVoices();

//       const selectedVoice = getBestVoice(
//         selected.lang,
//         voices
//       );

//       // Do not speak Marathi using Hindi or another language voice.
//       if (!selectedVoice) {
//         stopSpeech();

//         alert(
//           `${selected.label} voice is not available on your device. Please install or enable a ${selected.lang} speech voice in your system settings.`
//         );

//         return;
//       }

//       utterance.voice = selectedVoice;

//       synth.speak(utterance);
//     };

//     const availableVoices = synth.getVoices();

//     if (availableVoices.length > 0) {
//       speak();
//     } else {
//       const handleVoicesChanged = () => {
//         synth.removeEventListener(
//           'voiceschanged',
//           handleVoicesChanged
//         );

//         voicesChangedRef.current = null;

//         if (timeoutRef.current) {
//           clearTimeout(timeoutRef.current);
//           timeoutRef.current = null;
//         }

//         speak();
//       };

//       voicesChangedRef.current = handleVoicesChanged;

//       synth.addEventListener(
//         'voiceschanged',
//         handleVoicesChanged
//       );

//       timeoutRef.current = setTimeout(() => {
//         synth.removeEventListener(
//           'voiceschanged',
//           handleVoicesChanged
//         );

//         voicesChangedRef.current = null;
//         timeoutRef.current = null;

//         if (
//           voice.current === state &&
//           synth.getVoices().length > 0
//         ) {
//           speak();
//         } else if (voice.current === state) {
//           stopSpeech();

//           alert(
//             'No speech voices found. Please check your browser or device speech settings.'
//           );
//         }
//       }, 2000);
//     }
//   };

//   return (
//     <div className="scene">
//       <svg
//         viewBox={narrow ? '470 90 1202 851' : '300 0 1372 941'}
//         preserveAspectRatio={
//           narrow ? 'xMidYMid meet' : 'xMaxYMid meet'
//         }
//         role="img"
//         aria-label="JeevaAI robot talking on a live call"
//       >
//         {/* Light Mode Robot */}
//         <image
//           className="robot-image robot-image-light"
//           href={lightRobotImg}
//           width="1672"
//           height="941"
//         />

//         {/* Dark Mode Robot */}
//         <image
//           className="robot-image robot-image-dark"
//           href={darkRobotImg}
//           width="1672"
//           height="941"
//         />

//         {/* Speaking Glow */}
//         <g ref={glow} opacity="0" className="speech">
//           <ellipse
//             cx="1112"
//             cy="340"
//             rx="60"
//             ry="30"
//             fill="#22d3ee"
//             opacity=".18"
//           />

//           <path d="M1262 318 q22 30 4 66 M1286 306 q34 44 8 92" />

//           <path d="M954 280 q-22 30 -4 66 M930 266 q-34 44 -8 92" />
//         </g>

//         {/* Robot Mouth */}
//         <g transform="translate(1110 340) rotate(12)">
//           <ellipse
//             ref={mouth}
//             rx="17"
//             ry="3"
//             className="mouth"
//           />
//         </g>

//         {/* Voice Bars */}
//         <g transform="translate(1141 481) rotate(8)">
//           <ellipse rx="31" ry="30" fill="#0d1f26" />

//           {BARS.map((x, i) => (
//             <rect
//               key={x}
//               ref={(el) => (bars.current[i] = el)}
//               x={x - 3}
//               y="-5"
//               width="6"
//               height="10"
//               rx="3"
//               fill="#22d3ee"
//             />
//           ))}
//         </g>

//         {/* Live Pulse */}
//         <ellipse
//           cx="1076"
//           cy="762"
//           rx="190"
//           ry="42"
//           className="ring"
//         />

//         <ellipse
//           cx="1076"
//           cy="762"
//           rx="190"
//           ry="42"
//           className="ring late"
//         />

//         <circle
//           cx="860"
//           cy="185"
//           r="9"
//           className="live"
//         />
//       </svg>

//       {/* Language Selector */}
//       <div className="robot-language">
//         {Object.entries(LANGUAGES).map(([key, item]) => (
//           <button
//             key={key}
//             type="button"
//             className={language === key ? 'active' : ''}
//             onClick={() => changeLanguage(key)}
//             aria-pressed={language === key}
//           >
//             {item.label}
//           </button>
//         ))}
//       </div>

//       {/* Voice Button */}
//       <button
//         type="button"
//         className="voice-btn"
//         onClick={toggleVoice}
//         aria-pressed={voiceOn}
//       >
//         {voiceOn ? 'Stop voice' : 'Hear the robot speak'}
//       </button>
//     </div>
//   );
// }



// // import { useEffect, useRef, useState } from 'react';

// // import darkRobotImg from '../../assets/hero-robot.webp';
// // import lightRobotImg from '../../assets/hero-robot2.webp';

// // const BARS = [-20, -10, 0, 10, 20];

// // const LANGUAGES = {
// //   en: {
// //     label: 'English',
// //     text: 'Hello! I am Jeeva AI, your virtual female assistant. I can answer your calls, understand your customers, qualify leads and follow up with them. I am here to help your business grow. How may I help you today?'
// //   },

// //   mr: {
// //     label: 'मराठी',
// //     text: 'नमस्कार! मी जीवा ए आय, तुमची व्हर्च्युअल असिस्टंट आहे. मी तुमचे फोन कॉल्स हाताळते, ग्राहकांच्या गरजा समजून घेते आणि त्यांच्याशी पुन्हा संपर्क साधते. तुमचा व्यवसाय वाढवण्यासाठी मी नेहमी मदत करायला तयार आहे. सांगा, मी तुमची काय मदत करू?'
// //   },

// //   hi: {
// //     label: 'हिंदी',
// //     text: 'नमस्ते! मैं जीवा ए आई, आपकी वर्चुअल असिस्टेंट हूँ। मैं आपके फोन कॉल्स संभालती हूँ, ग्राहकों की ज़रूरतों को समझती हूँ और उनसे दोबारा संपर्क करती हूँ। आपके बिज़नेस को आगे बढ़ाने में मैं आपकी मदद कर सकती हूँ। बताइए, मैं आपकी क्या मदद करूँ?'
// //   }
// // };

// // const API_BASE_URL = (
// //   import.meta.env.VITE_API_BASE_URL || ''
// // ).replace(/\/$/, '');

// // export default function RoboScene() {
// //   const mouth = useRef(null);
// //   const bars = useRef([]);
// //   const glow = useRef(null);

// //   const audioRef = useRef(null);
// //   const audioUrlRef = useRef(null);
// //   const abortRef = useRef(null);

// //   const voice = useRef({
// //     on: false,
// //     speaking: false
// //   });

// //   const [voiceOn, setVoiceOn] = useState(false);
// //   const [voiceLoading, setVoiceLoading] = useState(false);
// //   const [language, setLanguage] = useState('en');

// //   const [narrow, setNarrow] = useState(() =>
// //     window.matchMedia('(max-width: 1023px)').matches
// //   );

// //   // Responsive detection
// //   useEffect(() => {
// //     const mq = window.matchMedia('(max-width: 1023px)');

// //     const onChange = (event) => {
// //       setNarrow(event.matches);
// //     };

// //     mq.addEventListener('change', onChange);

// //     return () => {
// //       mq.removeEventListener('change', onChange);
// //     };
// //   }, []);

// //   // Robot animation
// //   useEffect(() => {
// //     if (
// //       window.matchMedia('(prefers-reduced-motion: reduce)').matches
// //     ) {
// //       return;
// //     }

// //     let frame;
// //     let level = 0;
// //     let target = 0;
// //     let nextSyllable = 0;

// //     const tick = (t) => {
// //       const talking = voice.current.on
// //         ? voice.current.speaking
// //         : t % 4500 < 3200;

// //       if (t > nextSyllable) {
// //         target =
// //           talking && Math.random() > 0.15
// //             ? 0.3 + Math.random() * 0.7
// //             : 0;

// //         nextSyllable = t + 90 + Math.random() * 90;
// //       }

// //       level += (target - level) * 0.3;

// //       if (mouth.current) {
// //         mouth.current.setAttribute('ry', 2.5 + level * 11);
// //         mouth.current.setAttribute('rx', 17 - level * 4);
// //       }

// //       bars.current.forEach((bar, i) => {
// //         if (!bar) return;

// //         const h =
// //           6 +
// //           level *
// //             (38 - Math.abs(i - 2) * 9) *
// //             (0.7 + 0.3 * Math.sin(t / 80 + i * 2));

// //         bar.setAttribute('height', h);
// //         bar.setAttribute('y', -h / 2);
// //       });

// //       if (glow.current) {
// //         glow.current.style.opacity = level;
// //       }

// //       frame = requestAnimationFrame(tick);
// //     };

// //     frame = requestAnimationFrame(tick);

// //     return () => {
// //       cancelAnimationFrame(frame);
// //     };
// //   }, []);

// //   // Stop audio and cancel pending API request
// //   const stopVoice = () => {
// //     abortRef.current?.abort();
// //     abortRef.current = null;

// //     if (audioRef.current) {
// //       const audio = audioRef.current;

// //       audio.onplay = null;
// //       audio.onended = null;
// //       audio.onerror = null;

// //       audio.pause();
// //       audio.removeAttribute('src');
// //       audio.load();

// //       audioRef.current = null;
// //     }

// //     if (audioUrlRef.current) {
// //       URL.revokeObjectURL(audioUrlRef.current);
// //       audioUrlRef.current = null;
// //     }

// //     voice.current = {
// //       on: false,
// //       speaking: false
// //     };

// //     setVoiceOn(false);
// //     setVoiceLoading(false);
// //   };

// //   // Cleanup on component unmount
// //   useEffect(() => {
// //     return () => {
// //       abortRef.current?.abort();

// //       if (audioRef.current) {
// //         const audio = audioRef.current;

// //         audio.onplay = null;
// //         audio.onended = null;
// //         audio.onerror = null;

// //         audio.pause();
// //         audio.removeAttribute('src');
// //         audio.load();
// //       }

// //       if (audioUrlRef.current) {
// //         URL.revokeObjectURL(audioUrlRef.current);
// //       }

// //       audioRef.current = null;
// //       audioUrlRef.current = null;
// //       abortRef.current = null;
// //     };
// //   }, []);

// //   // Change language
// //   const changeLanguage = (lang) => {
// //     if (lang === language) return;

// //     stopVoice();
// //     setLanguage(lang);
// //   };

// //   // Generate and play voice through FastAPI
// //   const toggleVoice = async () => {
// //     // Stop currently playing or loading voice
// //     if (voice.current.on) {
// //       stopVoice();
// //       return;
// //     }

// //     const selected = LANGUAGES[language];

// //     if (!selected) return;

// //     const controller = new AbortController();
// //     abortRef.current = controller;

// //     const state = {
// //       on: true,
// //       speaking: false
// //     };

// //     voice.current = state;

// //     setVoiceOn(true);
// //     setVoiceLoading(true);

// //     try {
// //       const response = await fetch(`${API_BASE_URL}/api/tts`, {
// //         method: 'POST',
// //         headers: {
// //           'Content-Type': 'application/json'
// //         },
// //         body: JSON.stringify({
// //           language,
// //           text: selected.text
// //         }),
// //         signal: controller.signal
// //       });

// //       if (!response.ok) {
// //         let message = 'Unable to generate voice. Please try again.';

// //         try {
// //           const data = await response.json();
// //           message = data.detail || message;
// //         } catch {
// //           // Use default error message.
// //         }

// //         throw new Error(message);
// //       }

// //       const contentType = response.headers.get('content-type') || '';

// //       if (!contentType.toLowerCase().includes('audio/')) {
// //         throw new Error('The voice server returned an invalid audio response.');
// //       }

// //       const audioBlob = await response.blob();

// //       if (!audioBlob.size) {
// //         throw new Error('The generated audio is empty.');
// //       }

// //       if (
// //         controller.signal.aborted ||
// //         voice.current !== state
// //       ) {
// //         return;
// //       }

// //       const audioUrl = URL.createObjectURL(audioBlob);
// //       audioUrlRef.current = audioUrl;

// //       const audio = new Audio(audioUrl);
// //       audio.preload = 'auto';

// //       audioRef.current = audio;

// //       audio.onplay = () => {
// //         if (voice.current === state) {
// //           state.speaking = true;
// //           setVoiceLoading(false);
// //         }
// //       };

// //       audio.onended = () => {
// //         if (
// //           voice.current === state &&
// //           audioRef.current === audio
// //         ) {
// //           stopVoice();
// //         }
// //       };

// //       audio.onerror = () => {
// //         if (
// //           voice.current === state &&
// //           audioRef.current === audio
// //         ) {
// //           stopVoice();
// //           console.error('Jeeva AI audio playback failed.');
// //           alert('Unable to play the generated voice. Please try again.');
// //         }
// //       };

// //       await audio.play();

// //     } catch (error) {
// //       if (error.name === 'AbortError') return;

// //       console.error('Jeeva AI TTS error:', error);

// //       if (voice.current === state) {
// //         stopVoice();

// //         alert(
// //           error.message ||
// //           'Unable to connect to Jeeva AI voice service. Please try again.'
// //         );
// //       }
// //     }
// //   };

// //   return (
// //     <div className="scene">
// //       <svg
// //         viewBox={narrow ? '470 90 1202 851' : '300 0 1372 941'}
// //         preserveAspectRatio={
// //           narrow ? 'xMidYMid meet' : 'xMaxYMid meet'
// //         }
// //         role="img"
// //         aria-label="JeevaAI robot talking on a live call"
// //       >
// //         {/* Light Mode Robot */}
// //         <image
// //           className="robot-image robot-image-light"
// //           href={lightRobotImg}
// //           width="1672"
// //           height="941"
// //         />

// //         {/* Dark Mode Robot */}
// //         <image
// //           className="robot-image robot-image-dark"
// //           href={darkRobotImg}
// //           width="1672"
// //           height="941"
// //         />

// //         {/* Speaking Glow */}
// //         <g ref={glow} opacity="0" className="speech">
// //           <ellipse
// //             cx="1112"
// //             cy="340"
// //             rx="60"
// //             ry="30"
// //             fill="#22d3ee"
// //             opacity=".18"
// //           />

// //           <path d="M1262 318 q22 30 4 66 M1286 306 q34 44 8 92" />

// //           <path d="M954 280 q-22 30 -4 66 M930 266 q-34 44 -8 92" />
// //         </g>

// //         {/* Robot Mouth */}
// //         <g transform="translate(1110 340) rotate(12)">
// //           <ellipse
// //             ref={mouth}
// //             rx="17"
// //             ry="3"
// //             className="mouth"
// //           />
// //         </g>

// //         {/* Voice Bars */}
// //         <g transform="translate(1141 481) rotate(8)">
// //           <ellipse rx="31" ry="30" fill="#0d1f26" />

// //           {BARS.map((x, i) => (
// //             <rect
// //               key={x}
// //               ref={(el) => {
// //                 bars.current[i] = el;
// //               }}
// //               x={x - 3}
// //               y="-5"
// //               width="6"
// //               height="10"
// //               rx="3"
// //               fill="#22d3ee"
// //             />
// //           ))}
// //         </g>

// //         {/* Live Pulse */}
// //         <ellipse
// //           cx="1076"
// //           cy="762"
// //           rx="190"
// //           ry="42"
// //           className="ring"
// //         />

// //         <ellipse
// //           cx="1076"
// //           cy="762"
// //           rx="190"
// //           ry="42"
// //           className="ring late"
// //         />

// //         <circle
// //           cx="860"
// //           cy="185"
// //           r="9"
// //           className="live"
// //         />
// //       </svg>

// //       {/* Language Selector */}
// //       <div className="robot-language">
// //         {Object.entries(LANGUAGES).map(([key, item]) => (
// //           <button
// //             key={key}
// //             type="button"
// //             className={language === key ? 'active' : ''}
// //             onClick={() => changeLanguage(key)}
// //             aria-pressed={language === key}
// //             disabled={voiceLoading}
// //           >
// //             {item.label}
// //           </button>
// //         ))}
// //       </div>

// //       {/* Voice Button */}
// //       <button
// //         type="button"
// //         className="voice-btn"
// //         onClick={toggleVoice}
// //         aria-pressed={voiceOn}
// //       >
// //         {voiceLoading
// //           ? 'Generating voice...'
// //           : voiceOn
// //             ? 'Stop voice'
// //             : 'Hear the robot speak'}
// //       </button>
// //     </div>
// //   );
// // }


import { useEffect, useRef, useState } from 'react';

import darkRobotImg from '../../assets/hero-robot.webp';
import lightRobotImg from '../../assets/hero-robot2.webp';

const BARS = [-20, -10, 0, 10, 20];

const LANGUAGES = {
  en: {
    label: 'English',
    lang: 'en-IN',
    rate: 1.08,
    pitch: 1.12,
    text: 'Hello! I am Jeeva AI, your virtual female assistant. I can answer your calls, understand your customers, qualify leads and follow up with them. I am here to help your business grow. How may I help you today?'
  },

  mr: {
    label: 'मराठी',
    lang: 'mr-IN',
    rate: 1.05,
    pitch: 1.12,
    text: 'नमस्कार! मी जीवा ए आय, तुमची व्हर्च्युअल असिस्टंट आहे. मी तुमचे फोन कॉल्स हाताळते, ग्राहकांच्या गरजा समजून घेते आणि त्यांच्याशी पुन्हा संपर्क साधते. तुमचा व्यवसाय वाढवण्यासाठी मी नेहमी मदत करायला तयार आहे. सांगा, मी तुमची काय मदत करू?'
  },

  hi: {
    label: 'हिंदी',
    lang: 'hi-IN',
    rate: 1.07,
    pitch: 1.12,
    text: 'नमस्ते! मैं जीवा ए आई, आपकी वर्चुअल असिस्टेंट हूँ। मैं आपके फोन कॉल्स संभालती हूँ, ग्राहकों की ज़रूरतों को समझती हूँ और उनसे दोबारा संपर्क करती हूँ। आपके बिज़नेस को आगे बढ़ाने में मैं आपकी मदद कर सकती हूँ। बताइए, मैं आपकी क्या मदद करूँ?'
  }
};

// Select a voice matching the requested language.
const getBestVoice = (lang, voices) => {
  const languagePreferences = {
    'en-IN': ['en-IN', 'en-US', 'en-GB'],
    'mr-IN': ['mr-IN'],
    'hi-IN': ['hi-IN']
  };

  const preferences = languagePreferences[lang] || [lang];

  for (const preferredLang of preferences) {
    const matchingVoices = voices.filter(
      (voice) =>
        voice.lang.toLowerCase() === preferredLang.toLowerCase()
    );

    if (matchingVoices.length > 0) {
      const femaleVoice = matchingVoices.find((voice) =>
        /female|woman|zira|samantha|heera|google.*female|neerja/i.test(
          voice.name
        )
      );

      return femaleVoice || matchingVoices[0];
    }
  }

  // Never use Hindi voice for Marathi.
  return null;
};

export default function RoboScene() {
  const mouth = useRef(null);
  const bars = useRef([]);
  const glow = useRef(null);

  const voice = useRef({
    on: false,
    speaking: false
  });

  const timeoutRef = useRef(null);
  const voicesChangedRef = useRef(null);

  const [voiceOn, setVoiceOn] = useState(false);
  const [language, setLanguage] = useState('en');

  const [narrow, setNarrow] = useState(() =>
    window.matchMedia('(max-width: 1023px)').matches
  );

  // Responsive detection
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');

    const onChange = (event) => setNarrow(event.matches);

    mq.addEventListener('change', onChange);

    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Robot animation (ONLY when speaking)
  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let frame;
    let level = 0;
    let target = 0;
    let nextSyllable = 0;

    const tick = (t) => {
      // 🔴 महत्त्वाचा बदल:
      // आधी: voice.current.on ? voice.current.speaking : t % 4500 < 3200
      // आता: फक्त बोलत असतानाच animation चालू होईल
      const talking =
        voice.current.on && voice.current.speaking;

      if (t > nextSyllable) {
        target =
          talking && Math.random() > 0.15
            ? 0.3 + Math.random() * 0.7
            : 0;

        nextSyllable = t + 90 + Math.random() * 90;
      }

      level += (target - level) * 0.3;

      if (mouth.current) {
        mouth.current.setAttribute('ry', 2.5 + level * 11);
        mouth.current.setAttribute('rx', 17 - level * 4);
      }

      bars.current.forEach((bar, i) => {
        if (!bar) return;

        const h =
          6 +
          level *
            (38 - Math.abs(i - 2) * 9) *
            (0.7 + 0.3 * Math.sin(t / 80 + i * 2));

        bar.setAttribute('height', h);
        bar.setAttribute('y', -h / 2);
      });

      if (glow.current) {
        glow.current.style.opacity = level;
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, []);

  // Stop speech and clear pending listeners/timeouts
  const stopSpeech = () => {
    const synth = window.speechSynthesis;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    if (voicesChangedRef.current && synth) {
      synth.removeEventListener(
        'voiceschanged',
        voicesChangedRef.current
      );

      voicesChangedRef.current = null;
    }

    synth?.cancel();

    voice.current = {
      on: false,
      speaking: false
    };

    setVoiceOn(false);
  };

  // Cleanup
  useEffect(() => {
    return () => {
      const synth = window.speechSynthesis;

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      if (voicesChangedRef.current && synth) {
        synth.removeEventListener(
          'voiceschanged',
          voicesChangedRef.current
        );
      }

      synth?.cancel();
    };
  }, []);

  // Change language
  const changeLanguage = (lang) => {
    stopSpeech();
    setLanguage(lang);
  };

  // Speak selected language
  const toggleVoice = () => {
    const synth = window.speechSynthesis;

    if (!synth) {
      alert('Speech synthesis is not supported in this browser.');
      return;
    }

    if (voice.current.on) {
      stopSpeech();
      return;
    }

    stopSpeech();

    const selected = LANGUAGES[language];
    const state = {
      on: true,
      speaking: false
    };

    voice.current = state;
    setVoiceOn(true);

    const utterance = new SpeechSynthesisUtterance(selected.text);

    utterance.lang = selected.lang;
    utterance.rate = selected.rate;
    utterance.pitch = selected.pitch;
    utterance.volume = 1;

    utterance.onstart = () => {
      if (voice.current === state) {
        state.speaking = true;
      }
    };

    utterance.onend = () => {
      if (voice.current === state) {
        voice.current = {
          on: false,
          speaking: false
        };

        setVoiceOn(false);
      }
    };

    utterance.onerror = (event) => {
      console.error('Speech error:', event.error);

      if (voice.current === state) {
        voice.current = {
          on: false,
          speaking: false
        };

        setVoiceOn(false);
      }
    };

    const speak = () => {
      if (voice.current !== state) return;

      const voices = synth.getVoices();

      const selectedVoice = getBestVoice(
        selected.lang,
        voices
      );

      // Do not speak Marathi using Hindi or another language voice.
      if (!selectedVoice) {
        stopSpeech();

        alert(
          `${selected.label} voice is not available on your device. Please install or enable a ${selected.lang} speech voice in your system settings.`
        );

        return;
      }

      utterance.voice = selectedVoice;

      synth.speak(utterance);
    };

    const availableVoices = synth.getVoices();

    if (availableVoices.length > 0) {
      speak();
    } else {
      const handleVoicesChanged = () => {
        synth.removeEventListener(
          'voiceschanged',
          handleVoicesChanged
        );

        voicesChangedRef.current = null;

        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
        }

        speak();
      };

      voicesChangedRef.current = handleVoicesChanged;

      synth.addEventListener(
        'voiceschanged',
        handleVoicesChanged
      );

      timeoutRef.current = setTimeout(() => {
        synth.removeEventListener(
          'voiceschanged',
          handleVoicesChanged
        );

        voicesChangedRef.current = null;
        timeoutRef.current = null;

        if (
          voice.current === state &&
          synth.getVoices().length > 0
        ) {
          speak();
        } else if (voice.current === state) {
          stopSpeech();

          alert(
            'No speech voices found. Please check your browser or device speech settings.'
          );
        }
      }, 2000);
    }
  };

  return (
    <div className="scene">
      <svg
        viewBox={narrow ? '470 90 1202 851' : '300 0 1372 941'}
        preserveAspectRatio={
          narrow ? 'xMidYMid meet' : 'xMaxYMid meet'
        }
        role="img"
        aria-label="JeevaAI robot talking on a live call"
      >
        {/* Light Mode Robot */}
        <image
          className="robot-image robot-image-light"
          href={lightRobotImg}
          width="1672"
          height="941"
        />

        {/* Dark Mode Robot */}
        <image
          className="robot-image robot-image-dark"
          href={darkRobotImg}
          width="1672"
          height="941"
        />

        {/* Speaking Glow */}
        <g ref={glow} opacity="0" className="speech">
          <ellipse
            cx="1112"
            cy="340"
            rx="60"
            ry="30"
            fill="#22d3ee"
            opacity=".18"
          />

          <path d="M1262 318 q22 30 4 66 M1286 306 q34 44 8 92" />

          <path d="M954 280 q-22 30 -4 66 M930 266 q-34 44 -8 92" />
        </g>

        {/* Robot Mouth */}
        <g transform="translate(1110 340) rotate(12)">
          <ellipse
            ref={mouth}
            rx="17"
            ry="3"
            className="mouth"
          />
        </g>

        {/* Voice Bars */}
        <g transform="translate(1141 481) rotate(8)">
          <ellipse rx="31" ry="30" fill="#0d1f26" />

          {BARS.map((x, i) => (
            <rect
              key={x}
              ref={(el) => (bars.current[i] = el)}
              x={x - 3}
              y="-5"
              width="6"
              height="10"
              rx="3"
              fill="#22d3ee"
            />
          ))}
        </g>

        {/* Live Pulse */}
        <ellipse
          cx="1076"
          cy="762"
          rx="190"
          ry="42"
          className="ring"
        />

        <ellipse
          cx="1076"
          cy="762"
          rx="190"
          ry="42"
          className="ring late"
        />

        <circle
          cx="860"
          cy="185"
          r="9"
          className="live"
        />
      </svg>

      {/* Language Selector */}
      <div className="robot-language">
        {Object.entries(LANGUAGES).map(([key, item]) => (
          <button
            key={key}
            type="button"
            className={language === key ? 'active' : ''}
            onClick={() => changeLanguage(key)}
            aria-pressed={language === key}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Voice Button */}
      <button
        type="button"
        className="voice-btn"
        onClick={toggleVoice}
        aria-pressed={voiceOn}
      >
        {voiceOn ? 'Stop voice' : 'Hear the robot speak'}
      </button>
    </div>
  );
}