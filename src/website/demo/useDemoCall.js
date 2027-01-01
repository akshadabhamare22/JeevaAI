// import { useCallback, useEffect, useRef, useState } from "react";
// import axios from "axios";
// import { DEMO, agentIdFor, authHeaders, parseApiError } from "./demoConfig";

// let activeStop = null;

// const PREVIEW_LINES = [{
//         role: "agent",
//         text: "Namaste! Main Jeeva hoon. Aap kis baare mein baat karna chahenge?",
//     },
//     {
//         role: "user",
//         text: "Mujhe pricing ke baare mein jaanna hai.",
//     },
// ];

// export default function useDemoCall(mode, fxRef) {
//     const [status, setStatus] = useState("idle");
//     const [speaking, setSpeaking] = useState(false);
//     const [muted, setMuted] = useState(false);
//     const [elapsed, setElapsed] = useState(0);
//     const [transcript, setTranscript] = useState([]);
//     const [error, setError] = useState("");
//     const [ended, setEnded] = useState(false);
//     const [audioBlocked, setAudioBlocked] = useState(false);
//     const [agentAudio, setAgentAudio] = useState(false);

//     const agentId = agentIdFor(mode);
//     const preview = !agentId;

//     const s = useRef({
//         room: null,
//         mic: null,
//         id: null,
//         poll: null,
//         timer: null,
//         raf: 0,
//         audios: [],
//         busy: false,
//         lvl: { a: 0, m: 0 },
//         previewTick: null,
//         speakingPreview: false,
//     });

//     const stopRef = useRef(null);

//     const setFx = (a, m) => {
//         const el = fxRef && fxRef.current;

//         if (el) {
//             el.style.setProperty("--lvl", a.toFixed(3));
//             el.style.setProperty("--mic", m.toFixed(3));
//         }
//     };

//     const teardown = useCallback(async(options = {}) => {
//         const remote = options.remote !== false;
//         const reason = options.reason || "";
//         const c = s.current;

//         if (c.busy) return;

//         c.busy = true;
//         setStatus("ending");

//         if (c.poll) clearInterval(c.poll);
//         if (c.timer) clearInterval(c.timer);
//         if (c.previewTick) clearInterval(c.previewTick);

//         cancelAnimationFrame(c.raf);

//         try {
//             if (c.room) {
//                 c.room.removeAllListeners();
//                 await c.room.disconnect();
//             }
//         } catch (err) {
//             console.warn("Room disconnect error:", err);
//         }

//         try {
//             if (c.mic) {
//                 c.mic.stop();
//             }
//         } catch (err) {
//             console.warn("Microphone stop error:", err);
//         }

//         c.audios.forEach((audio) => audio.remove());

//         const id = c.id;

//         Object.assign(c, {
//             room: null,
//             mic: null,
//             id: null,
//             poll: null,
//             timer: null,
//             audios: [],
//             previewTick: null,
//             speakingPreview: false,
//         });

//         if (remote && id) {
//             axios.delete(
//                 DEMO.sessionsUrl + "/" + encodeURIComponent(id), { headers: authHeaders() }
//             ).catch((err) => {
//                 console.warn("Session delete error:", err);
//             });
//         }

//         c.lvl = { a: 0, m: 0 };

//         setFx(0, 0);
//         setSpeaking(false);
//         setMuted(false);
//         setAudioBlocked(false);
//         setAgentAudio(false);
//         setEnded(reason === "ended" || reason === "limit");
//         setStatus("idle");

//         if (activeStop === stopRef.current) {
//             activeStop = null;
//         }

//         c.busy = false;
//     }, []);

//     stopRef.current = () => {
//         return teardown({ reason: "manual" });
//     };

//     const runLoop = useCallback(() => {
//         const c = s.current;
//         const t0 = performance.now();

//         const loop = () => {
//             let a = 0;
//             let m = 0;

//             if (c.room) {
//                 c.room.remoteParticipants.forEach((p) => {
//                     a = Math.max(a, p.audioLevel || 0);
//                 });

//                 const participant = c.room.localParticipant;

//                 if (participant) {
//                     m = participant.audioLevel || 0;
//                 }
//             } else if (preview) {
//                 const t = (performance.now() - t0) / 1000;

//                 if (c.speakingPreview) {
//                     a = 0.4 + 0.3 * Math.sin(t * 9) * Math.sin(t * 3.1);
//                     m = 0;
//                 } else {
//                     a = 0;
//                     m = 0.12 + 0.1 * Math.sin(t * 7);
//                 }
//             }

//             c.lvl.a += (Math.min(1, a * 2.4) - c.lvl.a) * 0.25;
//             c.lvl.m += (Math.min(1, m * 2.4) - c.lvl.m) * 0.25;

//             setFx(c.lvl.a, c.lvl.m);

//             c.raf = requestAnimationFrame(loop);
//         };

//         loop();
//     }, [preview]);

//     const startTimer = useCallback(() => {
//         const c = s.current;

//         c.timer = setInterval(() => {
//             setElapsed((v) => {
//                 if (v + 1 >= DEMO.maxSeconds) {
//                     teardown({ reason: "limit" });
//                 }

//                 return v + 1;
//             });
//         }, 1000);
//     }, [teardown]);

//     const start = useCallback(async() => {
//         const c = s.current;

//         if (c.busy || status !== "idle") return;

//         if (activeStop) {
//             await activeStop();
//         }

//         setError("");
//         setEnded(false);
//         setTranscript([]);
//         setElapsed(0);
//         setStatus("connecting");

//         activeStop = stopRef.current;

//         if (preview) {
//             setTimeout(() => {
//                 setStatus("live");
//                 startTimer();
//                 runLoop();

//                 let n = 0;

//                 c.speakingPreview = true;
//                 setSpeaking(true);
//                 setTranscript(PREVIEW_LINES.slice(0, 1));

//                 c.previewTick = setInterval(() => {
//                     n += 1;
//                     c.speakingPreview = n % 2 === 0;

//                     setSpeaking(c.speakingPreview);

//                     const count = n >= 3 ? 2 : 1;
//                     setTranscript(PREVIEW_LINES.slice(0, count));
//                 }, 2600);
//             }, 900);

//             return;
//         }

//         try {
//             const livekit = await
//             import ("livekit-client");

//             const Room = livekit.Room;
//             const RoomEvent = livekit.RoomEvent;
//             const Track = livekit.Track;
//             const createLocalAudioTrack = livekit.createLocalAudioTrack;

//             if (!window.isSecureContext ||
//                 !navigator.mediaDevices ||
//                 !navigator.mediaDevices.getUserMedia
//             ) {
//                 throw new Error("Microphone requires HTTPS or localhost.");
//             }

//             const stream = await navigator.mediaDevices.getUserMedia({
//                 audio: true,
//             });

//             stream.getTracks().forEach((track) => track.stop());

//             const response = await axios.post(
//                 DEMO.sessionsUrl, {
//                     agent_id: agentId,
//                     caller_name: DEMO.callerName,
//                     caller_number: DEMO.callerNumber,
//                 }, {
//                     headers: authHeaders(),
//                 }
//             );

//             const data = response.data;

//             if (!data || !data.session_id) {
//                 throw new Error("Session ID missing from backend response.");
//             }

//             if (!data.livekit ||
//                 !data.livekit.url ||
//                 !data.livekit.token
//             ) {
//                 throw new Error("LiveKit credentials missing from backend response.");
//             }

//             c.id = data.session_id;

//             const room = new Room({
//                 adaptiveStream: true,
//                 dynacast: true,
//             });

//             c.room = room;

//             room.on(RoomEvent.TrackSubscribed, (track, pub) => {
//                 if (track.kind !== Track.Kind.Audio) return;

//                 const tracks = data.tracks || {};
//                 const expected = tracks.agent_audio || "voice-output";

//                 if (pub.trackName && pub.trackName !== expected) return;

//                 const audioElement = track.attach();

//                 audioElement.autoplay = true;
//                 audioElement.muted = false;
//                 audioElement.volume = 1;
//                 audioElement.style.display = "none";

//                 document.body.appendChild(audioElement);
//                 c.audios.push(audioElement);

//                 setAgentAudio(true);

//                 const playPromise = audioElement.play();

//                 if (playPromise && typeof playPromise.catch === "function") {
//                     playPromise.catch(() => {
//                         setAudioBlocked(true);
//                     });
//                 }

//                 console.info("[demo] agent audio attached", pub.trackName);
//             });

//             room.on(RoomEvent.AudioPlaybackStatusChanged, () => {
//                 setAudioBlocked(!room.canPlaybackAudio);
//             });

//             room.on(RoomEvent.TrackUnsubscribed, (track) => {
//                 track.detach().forEach((element) => element.remove());
//             });

//             room.on(RoomEvent.ActiveSpeakersChanged, (list) => {
//                 setSpeaking(list.some((person) => !person.isLocal));
//             });

//             room.on(RoomEvent.DataReceived, (payload, participant, kind, topic) => {
//                 if (topic !== DEMO.audioControlTopic) return;

//                 const message = new TextDecoder().decode(payload);

//                 if (message === "stop" || message === "resume") {
//                     c.audios.forEach((element) => {
//                         element.muted = message === "stop";
//                     });
//                 }
//             });

//             room.on(RoomEvent.Disconnected, () => {
//                 if (c.room && !c.busy) {
//                     teardown({ reason: "ended" });
//                 }
//             });

//             await room.connect(data.livekit.url, data.livekit.token);

//             c.mic = await createLocalAudioTrack({
//                 echoCancellation: true,
//                 noiseSuppression: false,
//                 autoGainControl: false,
//             });

//             const tracks = data.tracks || {};
//             const microphoneName = tracks.microphone || "microphone";

//             await room.localParticipant.publishTrack(c.mic, {
//                 name: microphoneName,
//                 source: Track.Source.Microphone,
//             });

//             try {
//                 await room.startAudio();
//             } catch (err) {
//                 setAudioBlocked(true);
//             }

//             console.info("[demo] connected to room", data.session_id);

//             setStatus("live");
//             startTimer();
//             runLoop();

//             const poll = async() => {
//                 if (!c.id) return;

//                 try {
//                     const result = await axios.get(
//                         DEMO.sessionsUrl + "/" + encodeURIComponent(c.id), { headers: authHeaders() }
//                     );

//                     const d = result.data;

//                     if (Array.isArray(d.transcript)) {
//                         setTranscript(d.transcript);
//                     }

//                     const callStatus = String(d.call_status || "").toLowerCase();

//                     const isOver =
//                         d.status === "ended" || ["completed", "ended", "failed"].includes(callStatus);

//                     if (isOver) {
//                         teardown({ remote: false, reason: "ended" });
//                     }
//                 } catch (err) {
//                     if (err.response && err.response.status === 404) {
//                         teardown({ remote: false, reason: "ended" });
//                     } else {
//                         console.warn("Transcript polling error:", err);
//                     }
//                 }
//             };

//             poll();
//             c.poll = setInterval(poll, DEMO.pollMs);
//         } catch (err) {
//             console.error("Demo start error:", err);

//             setError(
//                 parseApiError(err, "Could not start the demo. Please try again.")
//             );

//             await teardown({ reason: "error" });
//         }
//     }, [
//         agentId,
//         preview,
//         runLoop,
//         startTimer,
//         status,
//         teardown,
//     ]);

//     const enableAudio = useCallback(async() => {
//         try {
//             const room = s.current.room;

//             if (room) {
//                 await room.startAudio();
//             }

//             s.current.audios.forEach((element) => {
//                 const promise = element.play();

//                 if (promise && typeof promise.catch === "function") {
//                     promise.catch(() => {});
//                 }
//             });

//             setAudioBlocked(false);
//         } catch (err) {
//             console.warn("Audio playback error:", err);
//         }
//     }, []);

//     const toggleMute = useCallback(async() => {
//         const c = s.current;

//         if (!c.mic && !preview) return;

//         try {
//             if (c.mic) {
//                 if (muted) {
//                     await c.mic.unmute();
//                 } else {
//                     await c.mic.mute();
//                 }
//             }

//             setMuted(!muted);
//         } catch (err) {
//             console.warn("Microphone mute error:", err);
//         }
//     }, [muted, preview]);

//     useEffect(() => {
//         return () => {
//             teardown({ reason: "unmount" });
//         };
//     }, []);

//     return {
//         audioBlocked,
//         agentAudio,
//         enableAudio,
//         status,
//         speaking,
//         muted,
//         elapsed,
//         transcript,
//         error,
//         ended,
//         preview,
//         start,
//         stop: () => teardown({ reason: "manual" }),
//         toggleMute,
//     };
// }

// import { useCallback, useEffect, useRef, useState } from 'react';
// import { Room, RoomEvent, Track, createLocalAudioTrack } from 'livekit-client';
// import config from '../../config/Config'; // adjust path if your Config file is elsewhere

// /* Set VITE_DEMO_API_URL in .env for production, e.g. https://api.yourdomain.com/api/v1 */
// export const API_BASE = (
//     import.meta.env.VITE_DEMO_API_URL || config.BASE_URL).replace(/\/$/, '');

// export const DEFAULT_DURATION = 120;

// const ERRORS = {
//     401: 'Demo session is invalid. Please try again.',
//     404: 'Demo session not found. Please try again.',
//     422: 'This voice or language is not supported.',
//     429: 'Demo usage limit reached. Please try again later.',
//     503: 'Voice demo is unavailable right now. Please try again shortly.',
// };

// export const EXPIRY_MESSAGE = 'Your demo session has ended. Please log in to continue using Jeeva AI.';

// /* ───────────── API helpers ───────────── */

// async function api(path, { method = 'GET', body, token } = {}) {
//     let res;
//     try {
//         res = await fetch(`${API_BASE}${path}`, {
//             method,
//             headers: {
//                 ...(body ? { 'Content-Type': 'application/json' } : {}),
//                 ...(token ? { Authorization: `Bearer ${token}` } : {}),
//             },
//             body: body ? JSON.stringify(body) : undefined,
//         });
//     } catch (e) {
//         const err = new Error('Cannot reach the demo server. Please try again in a moment.');
//         err.status = 0;
//         throw err;
//     }
//     if (!res.ok) {
//         const err = new Error(ERRORS[res.status] || 'Something went wrong. Please try again.');
//         err.status = res.status;
//         throw err;
//     }
//     return res.status === 204 ? null : res.json();
// }

// /* API 1 – GET /demo/config (call on homepage load) */
// export const fetchDemoConfig = () => api('/demo/config');

// const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// /* ───────────── Hook ───────────── */

// export default function useDemoCall({ voiceId, language }) {
//     const [status, setStatus] = useState('idle'); // idle | connecting | live | ending
//     const [elapsed, setElapsed] = useState(0);
//     const [muted, setMuted] = useState(false);
//     const [speaking, setSpeaking] = useState(false);
//     const [agentAudio, setAgentAudio] = useState(false);
//     const [audioBlocked, setAudioBlocked] = useState(false);
//     const [transcript, setTranscript] = useState([]);
//     const [error, setError] = useState('');
//     const [ended, setEnded] = useState(false);

//     const run = useRef(0); // increments for every call so stale async work can bail out
//     const roomRef = useRef(null);
//     const micRef = useRef(null);
//     const sessionRef = useRef(null); // { id, token, duration }
//     const audioEls = useRef([]);
//     const timerRef = useRef(0);
//     const pollRef = useRef(0);
//     const segments = useRef(new Map());

//     const cleanup = useCallback(() => {
//         clearInterval(timerRef.current);
//         clearInterval(pollRef.current);
//         audioEls.current.forEach((el) => el.remove());
//         audioEls.current = [];
//         if (micRef.current) {
//             try { micRef.current.stop(); } catch (e) { /* noop */ }
//             micRef.current = null;
//         }
//         if (roomRef.current) {
//             try { roomRef.current.disconnect(); } catch (e) { /* noop */ }
//             roomRef.current = null;
//         }
//         segments.current = new Map();
//         setSpeaking(false);
//         setAgentAudio(false);
//         setAudioBlocked(false);
//         setMuted(false);
//     }, []);

//     /* API 4 – end the session (best effort) and tear everything down */
//     const finish = useCallback(async({ notifyServer = true, expired = true } = {}) => {
//         const s = sessionRef.current;
//         sessionRef.current = null;
//         run.current += 1;
//         cleanup();
//         if (notifyServer && s) {
//             api(`/demo/session/${s.id}/end`, { method: 'POST', token: s.token }).catch(() => {});
//         }
//         setElapsed(0);
//         setStatus('idle');
//         if (expired) setEnded(true);
//     }, [cleanup]);

//     const start = useCallback(async() => {
//         if (status !== 'idle') return;
//         const my = run.current + 1;
//         run.current = my;
//         const stale = () => run.current !== my;

//         const t0 = performance.now();
//         const mark = (label) => console.info(`[demo] ${label}: ${Math.round(performance.now() - t0)}ms`);

//         setError('');
//         setEnded(false);
//         setTranscript([]);
//         setElapsed(0);
//         setStatus('connecting');

//         let micPromise = null;

//         try {
//             /* start the mic (permission prompt) at the same time as the session request */
//             micPromise = createLocalAudioTrack({
//                 echoCancellation: true,
//                 noiseSuppression: true,
//                 autoGainControl: true,
//             });
//             micPromise.catch(() => {}); // real error is handled below

//             /* API 2 – create demo session */
//             const data = await api('/demo/session', {
//                 method: 'POST',
//                 body: { voice_id: voiceId, language },
//             });
//             mark('session created');
//             if (stale()) { micPromise.then((t) => t.stop()).catch(() => {}); return; }

//             const duration = data.duration_seconds || DEFAULT_DURATION;
//             sessionRef.current = { id: data.session_id, token: data.access_token, duration };

//             const { livekit, tracks } = data;
//             const room = new Room({ adaptiveStream: true, dynacast: true });
//             roomRef.current = room;

//             room.on(RoomEvent.TrackSubscribed, (track) => {
//                 if (track.kind !== Track.Kind.Audio) return;
//                 const el = track.attach();
//                 el.style.display = 'none';
//                 document.body.appendChild(el);
//                 audioEls.current.push(el);
//                 setAgentAudio(true);
//             });
//             room.on(RoomEvent.AudioPlaybackStatusChanged, () => setAudioBlocked(!room.canPlaybackAudio));
//             room.on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
//                 setSpeaking(speakers.some((p) => !p.isLocal));
//             });
//             room.on(RoomEvent.TranscriptionReceived, (segs, participant) => {
//                 const role = participant && participant.isLocal ? 'user' : 'agent';
//                 segs.forEach((sg) => segments.current.set(sg.id, { role, text: sg.text }));
//                 setTranscript(Array.from(segments.current.values()));
//             });
//             room.on(RoomEvent.Disconnected, () => {
//                 if (!stale() && sessionRef.current) finish({ notifyServer: false });
//             });

//             /* connect to LiveKit (livekit.token, NOT access_token) while the mic is getting ready */
//             const [, mic] = await Promise.all([room.connect(livekit.url, livekit.token), micPromise]);
//             mark('livekit connected + mic ready');
//             if (stale()) { mic.stop();
//                 room.disconnect(); return; }
//             micRef.current = mic;
//             setAudioBlocked(!room.canPlaybackAudio);

//             await room.localParticipant.publishTrack(mic, {
//                 name: (tracks && tracks.microphone) || 'microphone',
//                 source: Track.Source.Microphone,
//             });
//             mark('mic published');
//             if (stale()) return;

//             /* go live right away – the backend "ready" flag is followed in the background
//                (the card shows "connecting to the core…" until the AI audio arrives) */
//             setElapsed(0);
//             setStatus('live');

//             let left = duration;
//             timerRef.current = setInterval(() => {
//                 left -= 1;
//                 setElapsed(Math.min(duration, duration - Math.max(left, 0)));
//                 if (left <= 0) finish({ notifyServer: false });
//             }, 1000);

//             /* API 3 – status poll (syncs remaining time, detects expiry) */
//             let readyLogged = false;
//             const pollOnce = async() => {
//                 const s = sessionRef.current;
//                 if (!s) return;
//                 try {
//                     const st = await api(`/demo/session/${s.id}`, { token: s.token });
//                     if (typeof st.remaining_seconds === 'number') left = st.remaining_seconds;
//                     if (st.ready && !readyLogged) { readyLogged = true;
//                         mark('backend ready'); }
//                     if (st.status && st.status !== 'active') finish({ notifyServer: false });
//                 } catch (e) {
//                     if (e.status === 401 || e.status === 404) finish({ notifyServer: false });
//                 }
//             };
//             pollOnce();
//             pollRef.current = setInterval(pollOnce, 3000);
//         } catch (e) {
//             if (micPromise) micPromise.then((t) => { if (!micRef.current) t.stop(); }).catch(() => {});
//             if (stale()) return;
//             const s = sessionRef.current;
//             sessionRef.current = null;
//             run.current += 1;
//             cleanup();
//             if (s) api(`/demo/session/${s.id}/end`, { method: 'POST', token: s.token }).catch(() => {});
//             setStatus('idle');
//             if (e && (e.name === 'NotAllowedError' || e.name === 'NotFoundError')) {
//                 setError('Microphone access is needed to talk to Jeeva.');
//             } else if (e && e.message === EXPIRY_MESSAGE) {
//                 setEnded(true);
//             } else {
//                 setError((e && e.message) || 'Could not start the demo. Please try again.');
//             }
//         }
//     }, [status, voiceId, language, cleanup, finish]);

//     /* user pressed "End Call" */
//     const stop = useCallback(async() => {
//         if (status !== 'live' && status !== 'connecting') return;
//         setStatus('ending');
//         await sleep(600); // let the tree → drop animation start
//         finish({ notifyServer: true, expired: true });
//     }, [status, finish]);

//     const toggleMute = useCallback(() => {
//         const mic = micRef.current;
//         if (!mic) return;
//         if (mic.isMuted) { mic.unmute();
//             setMuted(false); } else { mic.mute();
//             setMuted(true); }
//     }, []);

//     const enableAudio = useCallback(async() => {
//         if (roomRef.current) {
//             await roomRef.current.startAudio();
//             setAudioBlocked(false);
//         }
//     }, []);

//     /* tell the navbar logo when a call is live (drop -> tree) */
//     useEffect(() => {
//         window.dispatchEvent(new CustomEvent('jeeva-call-state', { detail: { live: status === 'live' } }));
//     }, [status]);

//     /* leaving the page ends the call */
//     useEffect(() => () => {
//         const s = sessionRef.current;
//         run.current += 1;
//         cleanup();
//         if (s) api(`/demo/session/${s.id}/end`, { method: 'POST', token: s.token }).catch(() => {});
//     }, [cleanup]);

//     return {
//         status,
//         elapsed,
//         muted,
//         speaking,
//         agentAudio,
//         audioBlocked,
//         transcript,
//         error,
//         ended,
//         start,
//         stop,
//         toggleMute,
//         enableAudio,
//     };
// }








import { useCallback, useEffect, useRef, useState } from 'react';
import {
    Room,
    RoomEvent,
    Track,
    createLocalAudioTrack
} from 'livekit-client';

import config from '../../config/Config';

/* API configuration */
export const API_BASE = (
    import.meta.env.VITE_DEMO_API_URL || config.BASE_URL
).replace(/\/$/, '');

export const DEFAULT_DURATION = 120;

const ERRORS = {
    401: 'Demo session is invalid. Please try again.',
    404: 'Demo session not found. Please try again.',
    422: 'Please check your email address and mobile number.',
    429: 'Demo usage limit reached. Please try again later.',
    503: 'Voice demo is unavailable right now. Please try again shortly.',
};

export const EXPIRY_MESSAGE =
    'Your demo session has ended. Please log in to continue using Jeeva AI.';

/* ───────────── API helpers ───────────── */

async function api(path, {
    method = 'GET',
    body,
    token,
    expectedStatus
} = {}) {

    let res;

    try {
        res = await fetch(`${API_BASE}${path}`, {
            method,
            headers: {
                ...(body ? {
                    'Content-Type': 'application/json'
                } : {}),
                ...(token ? {
                    Authorization: `Bearer ${token}`
                } : {}),
            },
            body: body ? JSON.stringify(body) : undefined,
        });

    } catch (e) {
        const err = new Error(
            'Cannot reach the demo server. Please check your connection and try again.'
        );

        err.status = 0;
        throw err;
    }

    let responseData = null;

    if (res.status !== 204) {
        try {
            responseData = await res.json();
        } catch {
            responseData = null;
        }
    }

    if (!res.ok) {
        const fieldErrors = {};

        const fields =
            responseData?.error?.details?.fields ||
            responseData?.detail?.fields ||
            [];

        if (Array.isArray(fields)) {
            fields.forEach((field) => {
                const fieldName = Array.isArray(field.loc)
                    ? field.loc[field.loc.length - 1]
                    : null;

                if (fieldName && field.msg) {
                    fieldErrors[fieldName] = field.msg;
                }
            });
        }

        const validationMessage = Object.values(fieldErrors).join(' ');

        const serverMessage =
            responseData?.error?.message ||
            (typeof responseData?.detail === 'string'
                ? responseData.detail
                : null) ||
            responseData?.message;

        const err = new Error(
            res.status === 422
                ? validationMessage || serverMessage || ERRORS[422]
                : serverMessage || ERRORS[res.status] ||
                  'Something went wrong. Please try again.'
        );

        err.status = res.status;
        err.fieldErrors = fieldErrors;

        throw err;
    }

    if (expectedStatus && res.status !== expectedStatus) {
        const err = new Error(
            `Unexpected server response. Expected HTTP ${expectedStatus}, received HTTP ${res.status}.`
        );

        err.status = res.status;
        throw err;
    }

    return responseData;
}

/* API 1 – GET /demo/config */

export const fetchDemoConfig = () => api('/demo/config');

const sleep = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));

/* ───────────── Contact validation ───────────── */

function validateContactDetails(contactNumber, email) {

    const rawPhone = String(contactNumber || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();

    if (!rawPhone) {
        return {
            valid: false,
            message: 'Please enter your mobile number.',
        };
    }

    if (!/^\+?[\d\s()-]+$/.test(rawPhone)) {
        return {
            valid: false,
            message: 'Please enter a valid Indian mobile number.',
        };
    }

    let digits = rawPhone.replace(/\D/g, '');

    // Accept 91 and +91 prefixes.
    if (digits.length === 12 && digits.startsWith('91')) {
        digits = digits.slice(2);
    }

    // Indian mobile number: 10 digits starting with 6–9.
    if (!/^[6-9]\d{9}$/.test(digits)) {
        return {
            valid: false,
            message: 'Enter a valid 10-digit Indian mobile number.',
        };
    }

    if (!cleanEmail) {
        return {
            valid: false,
            message: 'Please enter your email address.',
        };
    }

    if (
        cleanEmail.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
    ) {
        return {
            valid: false,
            message: 'Please enter a valid email address.',
        };
    }

    return {
        valid: true,
        phoneNumber: digits,
        email: cleanEmail,
    };
}

/* ───────────── Hook ───────────── */

export default function useDemoCall({ voiceId, language }) {

    const [status, setStatus] = useState('idle');
    const [elapsed, setElapsed] = useState(0);
    const [muted, setMuted] = useState(false);
    const [speaking, setSpeaking] = useState(false);
    const [agentAudio, setAgentAudio] = useState(false);
    const [audioBlocked, setAudioBlocked] = useState(false);
    const [transcript, setTranscript] = useState([]);
    const [error, setError] = useState('');
    const [ended, setEnded] = useState(false);

    const run = useRef(0);
    const roomRef = useRef(null);
    const micRef = useRef(null);
    const sessionRef = useRef(null);

    const audioEls = useRef([]);
    const timerRef = useRef(0);
    const pollRef = useRef(0);
    const segments = useRef(new Map());

    /* ───────────── Cleanup ───────────── */

    const cleanup = useCallback(() => {

        clearInterval(timerRef.current);
        clearInterval(pollRef.current);

        audioEls.current.forEach((el) => el.remove());
        audioEls.current = [];

        if (micRef.current) {
            try {
                micRef.current.stop();
            } catch (e) {
                /* noop */
            }

            micRef.current = null;
        }

        if (roomRef.current) {
            try {
                roomRef.current.disconnect();
            } catch (e) {
                /* noop */
            }

            roomRef.current = null;
        }

        segments.current = new Map();

        setSpeaking(false);
        setAgentAudio(false);
        setAudioBlocked(false);
        setMuted(false);

    }, []);

    /* ───────────── End Session ───────────── */

    const finish = useCallback(async ({
        notifyServer = true,
        expired = true
    } = {}) => {

        const s = sessionRef.current;

        sessionRef.current = null;

        run.current += 1;

        cleanup();

        if (notifyServer && s) {
            api(`/demo/session/${encodeURIComponent(s.id)}/end`, {
                method: 'POST',
                token: s.token,
            }).catch(() => {});
        }

        setElapsed(0);
        setStatus('idle');

        if (expired) {
            setEnded(true);
        }

    }, [cleanup]);

    /* ───────────── Start Demo Call ───────────── */

    const start = useCallback(async ({
        contactNumber,
        phoneNumber,
        email
    } = {}) => {

        if (status !== 'idle') return;

        /*
         * Accept either contactNumber or phoneNumber
         * from the popup component.
         */

        const details = validateContactDetails(
            contactNumber ?? phoneNumber,
            email
        );

        if (!details.valid) {
            setError(details.message);
            return;
        }

        const cleanPhoneNumber = details.phoneNumber;
        const cleanEmail = details.email;

        const my = run.current + 1;

        run.current = my;

        const stale = () => run.current !== my;

        const t0 = performance.now();

        const mark = (label) => {
            console.info(
                `[demo] ${label}: ${Math.round(performance.now() - t0)}ms`
            );
        };

        setError('');
        setEnded(false);
        setTranscript([]);
        setElapsed(0);
        setStatus('connecting');

        let micPromise = null;

        try {

            /*
             * API 2 – Create Demo Session.
             *
             * Backend validates and stores the visitor
             * contact details before issuing a session.
             *
             * IMPORTANT:
             * Correct field name is phone_number.
             */

            const data = await api('/demo/session', {
                method: 'POST',

                expectedStatus: 201,

                body: {
                    email: cleanEmail,
                    phone_number: cleanPhoneNumber,
                    voice_id: voiceId,
                    language,
                },
            });

            mark('session created');

            if (!data || !data.session_id) {
                throw new Error(
                    'Session ID missing from backend response.'
                );
            }

            if (!data.livekit?.url || !data.livekit?.token) {
                throw new Error(
                    'LiveKit credentials missing from backend response.'
                );
            }

            /*
             * If the component was unmounted while the
             * session request was pending, end the session.
             */

            if (stale()) {
                api(
                    `/demo/session/${encodeURIComponent(data.session_id)}/end`,
                    {
                        method: 'POST',
                        token: data.access_token,
                    }
                ).catch(() => {});

                return;
            }

            const duration =
                data.duration_seconds || DEFAULT_DURATION;

            sessionRef.current = {
                id: data.session_id,
                token: data.access_token,
                duration,
            };

            /*
             * Start microphone only after successful
             * HTTP 201 session creation.
             */

            micPromise = createLocalAudioTrack({
                echoCancellation: true,
                noiseSuppression: true,
                autoGainControl: true,
            });

            micPromise.catch(() => {});

            const { livekit, tracks } = data;

            const room = new Room({
                adaptiveStream: true,
                dynacast: true,
            });

            roomRef.current = room;

            /* ───────────── LiveKit Events ───────────── */

            room.on(RoomEvent.TrackSubscribed, (track) => {

                if (track.kind !== Track.Kind.Audio) return;

                const el = track.attach();

                el.style.display = 'none';

                document.body.appendChild(el);

                audioEls.current.push(el);

                setAgentAudio(true);

            });

            room.on(
                RoomEvent.AudioPlaybackStatusChanged,
                () => {
                    setAudioBlocked(!room.canPlaybackAudio);
                }
            );

            room.on(
                RoomEvent.ActiveSpeakersChanged,
                (speakers) => {
                    setSpeaking(
                        speakers.some((p) => !p.isLocal)
                    );
                }
            );

            room.on(
                RoomEvent.TranscriptionReceived,
                (segs, participant) => {

                    const role =
                        participant && participant.isLocal
                            ? 'user'
                            : 'agent';

                    segs.forEach((sg) => {
                        segments.current.set(sg.id, {
                            role,
                            text: sg.text,
                        });
                    });

                    setTranscript(
                        Array.from(segments.current.values())
                    );
                }
            );

            room.on(RoomEvent.Disconnected, () => {

                if (!stale() && sessionRef.current) {
                    finish({
                        notifyServer: false,
                    });
                }

            });

            /* ───────────── Connect LiveKit ───────────── */

            const [, mic] = await Promise.all([
                room.connect(livekit.url, livekit.token),
                micPromise,
            ]);

            mark('livekit connected + mic ready');

            if (stale()) {
                mic.stop();
                room.disconnect();
                return;
            }

            micRef.current = mic;

            setAudioBlocked(!room.canPlaybackAudio);

            await room.localParticipant.publishTrack(mic, {
                name: (tracks && tracks.microphone) || 'microphone',
                source: Track.Source.Microphone,
            });

            mark('mic published');

            if (stale()) return;

            /* ───────────── Start Live Call ───────────── */

            setElapsed(0);
            setStatus('live');

            let left = duration;

            timerRef.current = setInterval(() => {

                left -= 1;

                setElapsed(
                    Math.min(
                        duration,
                        duration - Math.max(left, 0)
                    )
                );

                if (left <= 0) {
                    finish({
                        notifyServer: false,
                    });
                }

            }, 1000);

            /* ───────────── Status Polling ───────────── */

            let readyLogged = false;

            const pollOnce = async () => {

                const s = sessionRef.current;

                if (!s) return;

                try {

                    const st = await api(
                        `/demo/session/${encodeURIComponent(s.id)}`,
                        {
                            token: s.token,
                        }
                    );

                    if (typeof st.remaining_seconds === 'number') {
                        left = st.remaining_seconds;
                    }

                    if (st.ready && !readyLogged) {
                        readyLogged = true;
                        mark('backend ready');
                    }

                    if (st.status && st.status !== 'active') {
                        finish({
                            notifyServer: false,
                        });
                    }

                } catch (e) {

                    if (e.status === 401 || e.status === 404) {
                        finish({
                            notifyServer: false,
                        });
                    }

                }

            };

            pollOnce();

            pollRef.current = setInterval(
                pollOnce,
                3000
            );

        } catch (e) {

            if (micPromise) {
                micPromise
                    .then((t) => {
                        if (!micRef.current) {
                            t.stop();
                        }
                    })
                    .catch(() => {});
            }

            if (stale()) return;

            const s = sessionRef.current;

            sessionRef.current = null;

            run.current += 1;

            cleanup();

            if (s) {
                api(
                    `/demo/session/${encodeURIComponent(s.id)}/end`,
                    {
                        method: 'POST',
                        token: s.token,
                    }
                ).catch(() => {});
            }

            setStatus('idle');

            if (
                e &&
                (
                    e.name === 'NotAllowedError' ||
                    e.name === 'NotFoundError'
                )
            ) {

                setError(
                    'Microphone access is needed to talk to Jeeva.'
                );

            } else if (e?.status === 422) {

                setError(
                    e.message || ERRORS[422]
                );

            } else if (e?.status === 429 || e?.status === 503) {

                setError(e.message);

            } else if (e?.status === 0) {

                setError(
                    'Cannot reach the demo server. Please try again in a moment.'
                );

            } else if (e && e.message === EXPIRY_MESSAGE) {

                setEnded(true);

            } else {

                setError(
                    (e && e.message) ||
                    'Could not start the demo. Please try again.'
                );

            }

        }

    }, [
        status,
        voiceId,
        language,
        cleanup,
        finish
    ]);

    /* ───────────── End Call Button ───────────── */

    const stop = useCallback(async () => {

        if (
            status !== 'live' &&
            status !== 'connecting'
        ) {
            return;
        }

        setStatus('ending');

        await sleep(600);

        finish({
            notifyServer: true,
            expired: true,
        });

    }, [status, finish]);

    /* ───────────── Microphone Mute ───────────── */

    const toggleMute = useCallback(() => {

        const mic = micRef.current;

        if (!mic) return;

        if (mic.isMuted) {

            mic.unmute();

            setMuted(false);

        } else {

            mic.mute();

            setMuted(true);

        }

    }, []);

    /* ───────────── Enable Audio ───────────── */

    const enableAudio = useCallback(async () => {

        if (roomRef.current) {

            await roomRef.current.startAudio();

            setAudioBlocked(false);

        }

    }, []);

    /* ───────────── Navbar Call State ───────────── */

    useEffect(() => {

        window.dispatchEvent(
            new CustomEvent('jeeva-call-state', {
                detail: {
                    live: status === 'live',
                },
            })
        );

    }, [status]);

    /* ───────────── Leaving Page Ends Call ───────────── */

    useEffect(() => {

        return () => {

            const s = sessionRef.current;

            run.current += 1;

            cleanup();

            if (s) {
                api(
                    `/demo/session/${encodeURIComponent(s.id)}/end`,
                    {
                        method: 'POST',
                        token: s.token,
                    }
                ).catch(() => {});
            }

        };

    }, [cleanup]);

    /* ───────────── Return Values ───────────── */

    return {
        status,
        elapsed,
        muted,
        speaking,
        agentAudio,
        audioBlocked,
        transcript,
        error,
        ended,

        start,
        stop,
        toggleMute,
        enableAudio,
    };

}