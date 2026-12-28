
// import React, { useState, useRef, useEffect } from "react";
// import axios from "axios";
// import { useNavigate, useSearchParams } from "react-router-dom";
// import {
//   ArrowLeft, HelpCircle, Pencil, Copy, ChevronDown, ChevronUp,
//   Clock, Mic, Mic2, Braces, Calendar, RefreshCw,
//   BookOpen, Phone, BarChart3, Webhook, Plus, Search, Globe,
//   ExternalLink, Check, Play, MessageSquare, SlidersHorizontal,
//   PhoneForwarded, KeyRound, Trash2, X,
//   ClipboardCopy, ClipboardPaste, Equal, List, Hash, CircleDot,
//   MicOff, PhoneOff, Variable, Compass, Info, Wrench,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { toast } from "react-toastify";
// import { Room, RoomEvent, Track, createLocalAudioTrack } from "livekit-client";

// import ThemeToggle from "../../../components/ThemeToggle";
// import config from "../../../config/Config";
// import EndCallFeedback from "../self-learning/EndCallFeedback";

// // ============================================================
// // STATIC DATA
// // ============================================================
// const TIMEZONES = [
//   "UTC", "Asia/Kolkata", "Asia/Dubai", "Asia/Singapore",
//   "America/New_York", "Europe/London", "Australia/Sydney",
// ];

// const FUNCTION_OPTIONS = [
//   { id: "end_call", title: "End Call", description: "Terminate the call at a specific point", icon: Phone },
//   { id: "transfer_call", title: "Transfer Call", description: "Transfer the call to a phone number", icon: PhoneForwarded },
//   { id: "press_digit", title: "IVR / Press Digit", description: "Navigate an IVR menu by pressing a digit", icon: KeyRound },
//   { id: "custom_function", title: "Custom Function", description: "Webhook / HTTP API call", icon: Globe },
// ];

// const BACKEND_FUNCTION_TYPE = {
//   end_call: "end_call",
//   transfer_call: "transfer_call",
//   press_digit: "ivr_press_digit",
//   custom_function: "custom_function",
// };

// const EXTRACTION_FIELD_TYPES = [
//   { id: "text", label: "Text", icon: Equal },
//   { id: "selector", label: "Selector", icon: List },
//   { id: "yes_no", label: "Yes/No", icon: CircleDot },
//   { id: "number", label: "Number", icon: Hash },
// ];

// const EXTRACTION_MODELS = ["gpt-4o-mini", "gpt-4o", "gpt-4-turbo"];

// const COUNTRIES = [
//   { name: "India", code: "+91", iso: "IN" },
//   { name: "United States", code: "+1", iso: "US" },
//   { name: "United Kingdom", code: "+44", iso: "GB" },
//   { name: "Australia", code: "+61", iso: "AU" },
// ];

// const BACKGROUND_SOUNDS = ["none", "office", "restaurant", "cafe", "street"];

// // ============================================================
// // TEST SESSION (WEB CALL) CONSTANTS
// // ============================================================
// const TEST_CALLER_NAME = "test";
// const TEST_CALLER_NUMBER = "+919876243210";
// const SESSION_POLL_INTERVAL_MS = 2000;
// const AUDIO_CONTROL_TOPIC = "agni/audio-control";
// // Live transcript streamed by the backend over the LiveKit data channel
// const TRANSCRIPT_TOPIC = "agni/transcript";
// const TRANSCRIPT_REQUEST_TOPIC = "agni/transcript-request";

// // Create or replace transcript lines by id. Lines keep the order of first appearance.
// const upsertTranscriptLines = (prev, items) => {
//   const next = [...prev];
//   (Array.isArray(items) ? items : []).forEach((it) => {
//     if (!it || it.id == null) return;
//     const id = String(it.id);
//     const idx = next.findIndex((l) => l.id === id);
//     const old = idx === -1 ? null : next[idx];
//     const line = {
//       id,
//       role: (it.role ?? old?.role) === "user" ? "user" : "agent",
//       text: typeof it.text === "string" ? it.text : old?.text || "",
//       final: it.final !== false,
//       interrupted: Boolean(it.interrupted ?? old?.interrupted),
//     };
//     if (idx === -1) next.push(line);
//     else next[idx] = line;
//   });
//   return next;
// };

// // Apply one data-channel event ({ type: "transcript" | "discard" | "interrupted" | "snapshot", ... })
// const applyTranscriptEvent = (prev, ev) => {
//   if (!ev || typeof ev !== "object") return prev;
//   switch (ev.type) {
//     case "transcript":
//       return upsertTranscriptLines(prev, [ev]);
//     case "discard":
//       return prev.filter((l) => l.id !== String(ev.id));
//     case "interrupted":
//       return prev.map((l) => (l.id === String(ev.id) ? { ...l, interrupted: true } : l));
//     case "snapshot":
//       return upsertTranscriptLines(prev, ev.entries);
//     default:
//       return prev;
//   }
// };

// // Display-only (mobile system prompt header)
// const MAX_PROMPT_WORDS = 535;

// // Auto Detect language (backend language id: "auto")
// const AUTO_LANGUAGE_ID = "auto";
// const AUTO_LANGUAGE_LABEL = "Auto Detect";

// // ============================================================
// // SHARED STYLES
// // ============================================================
// const inputCls =
//   "h-10 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500";
// const textareaCls =
//   "w-full resize-none rounded-lg border border-black/[0.08] bg-white px-3 py-2.5 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500";
// const cardCls =
//   "rounded-lg border border-black/[0.06] bg-white p-3.5 dark:border-white/[0.08] dark:bg-white/[0.02]";
// const btnPrimary =
//   "flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-cyan-400 dark:bg-cyan-400 dark:text-slate-950";
// const btnGhost =
//   "flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-2 text-[12px] font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]";
// // Mobile: full-width stacked row. Desktop (lg): compact pill. Chevrons carry their own `ml-auto lg:ml-0`.
// const pillBtn =
//   "flex h-10 w-full items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-3 text-xs font-medium text-zinc-700 lg:h-8 lg:w-auto lg:gap-1.5 lg:px-2 dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300";

// // ============================================================
// // HELPERS
// // ============================================================
// const getToken = () => {
//   let auth = {};
//   try { auth = JSON.parse(localStorage.getItem("ravanai_auth") || "{}") || {}; } catch { /* Ignore invalid stored JSON. */ }
//   return localStorage.getItem("access_token") || localStorage.getItem("accessToken") || auth.token || auth.access_token || "";
// };

// const getAuthHeaders = () => {
//   const token = getToken();
//   return {
//     "Content-Type": "application/json",
//     Accept: "application/json",
//     ...(token ? { Authorization: `Bearer ${token}` } : {}),
//   };
// };

// const parseApiError = (error, fallback) => {
//   const responseData = error?.response?.data;
//   const detail = responseData?.detail;
//   if (Array.isArray(detail)) {
//     return detail
//       .map((item) => {
//         const field = Array.isArray(item?.loc) ? item.loc.filter((p) => p !== "body").join(".") : "Field";
//         return `${field || "Field"}: ${item?.msg || "Invalid value"}`;
//       })
//       .join("; ");
//   }
//   if (typeof detail === "string") return detail;
//   // Backend error envelope: { error: { code, message, details } }
//   if (typeof responseData?.error?.message === "string") return responseData.error.message;
//   if (typeof responseData?.message === "string") return responseData.message;
//   if (typeof error?.message === "string") return error.message;
//   return fallback;
// };

// const langCode = (id) => (id === "english" ? "en-IN" : id);
// const gradient = (pct) =>
//   `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${pct}%, rgb(228 228 231) ${pct}%, rgb(228 228 231) 100%)`;

// function useClickOutside(ref, handler) {
//   useEffect(() => {
//     const listener = (e) => {
//       if (ref.current && !ref.current.contains(e.target)) handler();
//     };
//     document.addEventListener("mousedown", listener);
//     return () => document.removeEventListener("mousedown", listener);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);
// }

// // ============================================================
// // EDIT MODE helpers
// // ============================================================
// const asObj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
// const fromLangCode = (code) => (code === "en-IN" ? "english" : code);
// const FRONTEND_FUNCTION_TYPE = Object.fromEntries(
//   Object.entries(BACKEND_FUNCTION_TYPE).map(([ui, backend]) => [backend, ui])
// );

// // ============================================================
// // FUNCTIONS API  (/api/v1/functions ...)
// // config.BASE_URL already points at /api/v1 (same as /agents, /models, ...)
// // ============================================================
// const functionsApi = {
//   types: () => axios.get(`${config.BASE_URL}/functions/types`, { headers: getAuthHeaders() }),
//   list: (params) => axios.get(`${config.BASE_URL}/functions`, { headers: getAuthHeaders(), params }),
//   create: (body) => axios.post(`${config.BASE_URL}/functions`, body, { headers: getAuthHeaders() }),
//   get: (id) => axios.get(`${config.BASE_URL}/functions/${encodeURIComponent(id)}`, { headers: getAuthHeaders() }),
//   update: (id, body) => axios.patch(`${config.BASE_URL}/functions/${encodeURIComponent(id)}`, body, { headers: getAuthHeaders() }),
//   remove: (id) => axios.delete(`${config.BASE_URL}/functions/${encodeURIComponent(id)}`, { headers: getAuthHeaders() }),
// };

// const extractFunctionId = (data) => {
//   const d = data?.data && typeof data.data === "object" ? data.data : data;
//   return d?.id || d?.function_id || "";
// };

// const buildFunctionBody = (fn, agentId) => ({
//   type: BACKEND_FUNCTION_TYPE[fn.type] || fn.type,
//   name: fn.name,
//   description: fn.description || "",
//   enabled: fn.enabled !== false,
//   configuration: fn.configuration || {},
//   ...(agentId ? { agent_id: agentId } : {}),
// });

// const functionTypeLabel = (type) => String(BACKEND_FUNCTION_TYPE[type] || type || "").toUpperCase();

// // Animated call indicator. It only reads existing LiveKit audio levels.
// function CallVoiceOrb({ roomRef, speaking, muted, status, theme }) {
//   const canvasRef = useRef(null);
//   const stateRef = useRef({ speaking, muted, theme });

//   useEffect(() => {
//     stateRef.current = { speaking, muted, theme };
//   }, [speaking, muted, theme]);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas?.getContext("2d");
//     if (!ctx) return;

//     const size = 280;
//     const dpr = Math.min(window.devicePixelRatio || 1, 2);
//     canvas.width = size * dpr;
//     canvas.height = size * dpr;

//     const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
//     let frame = 0;
//     let last = -Infinity;
//     let energy = 0;
//     let phase = 0;
//     let userEnergy = 0;
//     let rotation = 0;
//     const tau = Math.PI * 2;

//     const draw = (now) => {
//       const { speaking, muted, theme } = stateRef.current;
//       const room = roomRef.current;
//       const local = room?.localParticipant;
//       const localLevel = !muted ? Number(local?.audioLevel) || 0 : 0;
//       const userTarget = status === "live" && !muted
//         ? Math.min(1, Math.max(Math.sqrt(Math.max(0, localLevel - 0.015)) * 2.8, local?.isSpeaking ? 0.65 : 0))
//         : 0;
//       // Fast expansion on speech, smooth contraction during pauses.
//       userEnergy += (userTarget - userEnergy) * (userTarget > userEnergy ? 0.38 : 0.13);
//       let level = localLevel;
//       if (room?.remoteParticipants) {
//         for (const participant of room.remoteParticipants.values()) {
//           level = Math.max(level, Number(participant.audioLevel) || 0);
//         }
//       }
//       const target = Math.min(1, Math.max(level, speaking ? 0.25 : 0));
//       energy += (target - energy) * 0.18;
//       if (!reducedMotion.matches && status !== "ending") {
//         const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
//         phase += dt * (0.8 + energy * 2.2 + userEnergy * 1.8);
//         rotation = (rotation + dt * (0.12 + userEnergy * 4.0)) % tau;
//       }
//       last = now;

//       ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//       ctx.clearRect(0, 0, size, size);
//       ctx.save();
//       ctx.translate(size / 2, size / 2);
//       ctx.scale(2.05, 2.05);
//       if (!reducedMotion.matches) {
//         const scale = 1 + userEnergy * 0.45;
//         ctx.rotate(rotation);
//         ctx.scale(scale, scale);
//       }

//       const light = theme === "light";
//       const layers = 7;
//       for (let i = 0; i < layers; i++) {
//         const offset = i * 0.56;
//         const angle = phase * 0.3 + offset;
//         const gradient = ctx.createLinearGradient(
//           Math.cos(angle) * -40, Math.sin(angle) * -40,
//           Math.cos(angle) * 40, Math.sin(angle) * 40
//         );
//         gradient.addColorStop(0, light ? "rgba(0,112,144,0.12)" : "rgba(0,137,167,0.12)");
//         gradient.addColorStop(0.38, "rgba(0,192,218,0.32)");
//         gradient.addColorStop(0.72, light ? "rgba(0,160,197,0.72)" : "rgba(75,236,255,0.82)");
//         gradient.addColorStop(1, "rgba(0,216,240,0.16)");

//         const radius = (a, inner) => {
//           const ripple = Math.sin(a * 3 + phase + offset) * (3.7 + energy * 3)
//             + Math.cos(a * 5 - phase * 0.7 + offset * 2) * 1.8
//             + Math.sin(a * 2 - phase * 0.6 + offset) * 2.5;
//           return (inner ? 25.5 : 33.5) + ripple * (inner ? 0.53 : 1);
//         };

//         ctx.beginPath();
//         for (let j = 0; j <= 96; j++) {
//           const a = tau * j / 96;
//           const r = radius(a, false);
//           const x = Math.cos(a) * r;
//           const y = Math.sin(a) * r;
//           if (j === 0) ctx.moveTo(x, y);
//           else ctx.lineTo(x, y);
//         }
//         ctx.closePath();
//         for (let j = 96; j >= 0; j--) {
//           const a = tau * j / 96;
//           const r = radius(a, true);
//           const x = Math.cos(a) * r;
//           const y = Math.sin(a) * r;
//           if (j === 96) ctx.moveTo(x, y);
//           else ctx.lineTo(x, y);
//         }
//         ctx.closePath();
//         ctx.fillStyle = gradient;
//         ctx.shadowColor = "rgba(0,210,240,0.23)";
//         ctx.shadowBlur = 3 + energy * 3;
//         ctx.fill("evenodd");
//         ctx.shadowBlur = 0;
//         ctx.strokeStyle = light ? "rgba(0,138,175,0.09)" : "rgba(116,245,255,0.13)";
//         ctx.lineWidth = 0.55;
//         ctx.stroke();
//       }
//       ctx.restore();
//     };

//     const animate = (now) => {
//       if (now - last >= 1000 / 30) draw(now);
//       if (status !== "ending") frame = window.requestAnimationFrame(animate);
//     };

//     draw(performance.now());
//     if (status !== "ending") frame = window.requestAnimationFrame(animate);
//     return () => window.cancelAnimationFrame(frame);
//   }, [roomRef, status]);

//   return (
//     <div className="relative flex items-center justify-center" style={{ width: "clamp(84px, 48cqh, 264px)", height: "clamp(84px, 48cqh, 264px)", maxWidth: "100%", flexShrink: 0 }} aria-hidden="true">
//       <canvas ref={canvasRef} className="pointer-events-none absolute block" style={{ width: "100%", height: "100%", objectFit: "contain", left: "50%", top: "50%", transform: "translate(-50%, -50%)" }} />
//       {muted && <MicOff size={18} className="absolute text-red-500" />}
//     </div>
//   );
// }

// export default function CreateAgent() {
//   const navigate = useNavigate();

//   const [searchParams] = useSearchParams();
//   const editId = searchParams.get("edit") || "";
//   const isEditMode = Boolean(editId);

//   const [theme, setTheme] = useState(() => {
//     const saved = localStorage.getItem("ravanai-theme");
//     return saved === "light" ? "light" : "dark";
//   });

//   const handleThemeToggle = () => {
//     const next = theme === "dark" ? "light" : "dark";
//     setTheme(next);
//     localStorage.setItem("ravanai-theme", next);
//     document.documentElement.classList.toggle("dark", next === "dark");
//     document.documentElement.style.colorScheme = next;
//   };

//   const CLIENT_ID = import.meta.env.VITE_CLIENT_ID || null;

//   // BASIC
//   const [agentName, setAgentName] = useState("Unnamed Agent");
//   const [isEditingName, setIsEditingName] = useState(false);
//   const [welcomeMessage, setWelcomeMessage] = useState("Hello! Welcome to our customer support. How can I help you today?");
//   // Collapsed by default on mobile (matches the mobile design), open on desktop.
//   const [welcomeOpen, setWelcomeOpen] = useState(() =>
//     typeof window === "undefined" ? true : window.innerWidth >= 1024
//   );
//   const [welcomeMode, setWelcomeMode] = useState("User speaks first");
//   const [welcomeError, setWelcomeError] = useState("");
//   const [systemPrompt, setSystemPrompt] = useState("");
//   const [timezone, setTimezone] = useState("UTC");
//   const [showTimezonePicker, setShowTimezonePicker] = useState(false);

//   // MODEL
//   const [models, setModels] = useState([]);
//   const [model, setModel] = useState("");
//   const [showModelPicker, setShowModelPicker] = useState(false);
//   const [showProviderSettings, setShowProviderSettings] = useState(false);
//   const [temperature, setTemperature] = useState(0.7);

//   // VOICE / CATALOG
//   const [voice, setVoice] = useState("");
//   const [showVoicePicker, setShowVoicePicker] = useState(false);
//   const [catalog, setCatalog] = useState({ languages: [], accents: [], voices: [] });
//   const [catalogLoading, setCatalogLoading] = useState(false);
//   const [catalogError, setCatalogError] = useState("");
//   // New agents default to Auto Detect ("auto"); edit mode loads the saved language.
//   const [selectedLanguage, setSelectedLanguage] = useState(AUTO_LANGUAGE_ID);
//   const [accent, setAccent] = useState("indian");
//   const [showAccentPanel, setShowAccentPanel] = useState(false);

//   const [memoryEnabled, setMemoryEnabled] = useState(false);
//   const [showMemoryMenu, setShowMemoryMenu] = useState(false);
//   const [emotionEnabled, setEmotionEnabled] = useState(false);
//   const [showEmotionMenu, setShowEmotionMenu] = useState(false);

//   // KNOWLEDGE BASE
//   const [knowledgeBases, setKnowledgeBases] = useState([]);
//   const [knowledgeBasesLoading, setKnowledgeBasesLoading] = useState(false);
//   const [selectedKnowledgeBaseIds, setSelectedKnowledgeBaseIds] = useState([]);

//   // CALENDAR
//   const [calendarTimezone, setCalendarTimezone] = useState("UTC");
//   const [selectedCalendar, setSelectedCalendar] = useState("");

//   // CRM
//   const [salesforce, setSalesforce] = useState(false);
//   const [gohighlevel, setGohighlevel] = useState(false);

//   // SPEECH SETTINGS
//   const [transcriptionLanguage, setTranscriptionLanguage] = useState("auto");
//   const [backgroundSound, setBackgroundSound] = useState("none");
//   const [interruptionSensitivity, setInterruptionSensitivity] = useState(0.9);
//   const [speechSpeed, setSpeechSpeed] = useState(1.0);
//   const [reminderSeconds, setReminderSeconds] = useState(10);
//   const [reminderTimes, setReminderTimes] = useState(1);
//   const [reminderMessage, setReminderMessage] = useState("");

//   // CALL SETTINGS
//   const [voicemailDetection, setVoicemailDetection] = useState(false);
//   const [endOnSilence, setEndOnSilence] = useState(false);
//   const [silenceTimeout, setSilenceTimeout] = useState(10);
//   const [durationLimit, setDurationLimit] = useState(30);
//   const [emergencyFallback, setEmergencyFallback] = useState(false);
//   const [emergencyNumber, setEmergencyNumber] = useState("");
//   const [advancedOpen, setAdvancedOpen] = useState(true);
//   const [ringDuration, setRingDuration] = useState(30);

//   // POST-CALL EXTRACTION
//   const [extractionFields, setExtractionFields] = useState([]);
//   const [showAddFieldDropdown, setShowAddFieldDropdown] = useState(false);
//   const [extractionModel, setExtractionModel] = useState("gpt-4o-mini");
//   const [showExtractionModelDropdown, setShowExtractionModelDropdown] = useState(false);
//   const [extractionModal, setExtractionModal] = useState(null); // { type, field } - field is set when editing
//   const addFieldRef = useRef(null);
//   const extractionModelRef = useRef(null);
//   useClickOutside(addFieldRef, () => setShowAddFieldDropdown(false));
//   useClickOutside(extractionModelRef, () => setShowExtractionModelDropdown(false));

//   // WEBHOOKS
//   const [webhookUrl, setWebhookUrl] = useState("");
//   const [webhookHeaderName, setWebhookHeaderName] = useState("");
//   const [webhookHeaderValue, setWebhookHeaderValue] = useState("");
//   const [webhookRetries, setWebhookRetries] = useState(0);
//   const [webhooks, setWebhooks] = useState([]);

//   // PROMPT VARIABLES
//   const [promptVars, setPromptVars] = useState([]);

//   // FUNCTIONS
//   const [functions, setFunctions] = useState([]);
//   const [functionSearch, setFunctionSearch] = useState("");
//   const [showFunctionDropdown, setShowFunctionDropdown] = useState(false);
//   const [activeModal, setActiveModal] = useState(null);
//   const [editingFn, setEditingFn] = useState(null);
//   const [fnSaving, setFnSaving] = useState(false);
//   const [fnBusyId, setFnBusyId] = useState(null);
//   const [fnError, setFnError] = useState("");
//   const [deleteTarget, setDeleteTarget] = useState(null);
//   const [functionTypes, setFunctionTypes] = useState([]);
//   const functionDropdownRef = useRef(null);
//   useClickOutside(functionDropdownRef, () => setShowFunctionDropdown(false));

//   // Add Function menu is positioned with fixed coordinates so the Functions
//   // section / scroll area can never clip it; it flips upward when there is no room below.
//   const functionButtonRef = useRef(null);
//   const [functionMenuPos, setFunctionMenuPos] = useState(null);

//   const computeFunctionMenuPos = () => {
//     const rect = functionButtonRef.current?.getBoundingClientRect();
//     if (!rect) return null;
//     const MENU_W = 320;
//     const MENU_H = 280;
//     const GAP = 8;
//     const left = Math.max(8, Math.min(rect.left, window.innerWidth - MENU_W - 8));
//     const spaceBelow = window.innerHeight - rect.bottom;
//     const openUp = spaceBelow < MENU_H + GAP && rect.top > spaceBelow;
//     return openUp
//       ? { left, bottom: window.innerHeight - rect.top + GAP, maxHeight: Math.max(160, rect.top - 16) }
//       : { left, top: rect.bottom + GAP, maxHeight: Math.max(160, spaceBelow - GAP - 8) };
//   };

//   const toggleFunctionDropdown = () => {
//     if (showFunctionDropdown) {
//       setShowFunctionDropdown(false);
//       return;
//     }
//     setFunctionMenuPos(computeFunctionMenuPos());
//     setShowFunctionDropdown(true);
//   };

//   // keep the menu attached to the button while the page scrolls / resizes
//   useEffect(() => {
//     if (!showFunctionDropdown) return undefined;
//     const update = () => setFunctionMenuPos(computeFunctionMenuPos());
//     window.addEventListener("resize", update);
//     window.addEventListener("scroll", update, true);
//     return () => {
//       window.removeEventListener("resize", update);
//       window.removeEventListener("scroll", update, true);
//     };
//   }, [showFunctionDropdown]);

//   // MOBILE TABS (Configuration / Tools / Test Agent) - only used below the lg breakpoint
//   const [mobileTab, setMobileTab] = useState("config");

//   // SECTIONS
//   const [openSections, setOpenSections] = useState({
//     functions: false, calendars: false, crm: false, knowledge: false,
//     speech: false, call: false, postcall: false, webhook: false, vars: false,
//   });
//   const toggleSection = (key) => setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

//   // SAVE
//   const [isSaving, setIsSaving] = useState(false);
//   const [saveMessage, setSaveMessage] = useState("");
//   const [saveError, setSaveError] = useState("");
//   const [createdAgent, setCreatedAgent] = useState(null);

//   // EDIT MODE
//   const [loadedAgent, setLoadedAgent] = useState(null);
//   const [agentLoading, setAgentLoading] = useState(Boolean(editId));
//   const [catalogLoaded, setCatalogLoaded] = useState(false);
//   const [modelsLoaded, setModelsLoaded] = useState(false);
//   const appliedRef = useRef(false);

//   // ------------------------------------------------------------
//   // Webhook handlers
//   // ------------------------------------------------------------
//   const handleAddWebhook = () => {
//     if (!webhookUrl.trim()) return toast.error("Please enter a webhook URL");
//     const hasHeader = webhookHeaderName.trim() && webhookHeaderValue.trim();
//     setWebhooks((prev) => [
//       ...prev,
//       {
//         id: `wh-${Date.now()}`,
//         url: webhookUrl.trim(),
//         headers: hasHeader ? { [webhookHeaderName.trim()]: webhookHeaderValue.trim() } : {},
//         retries: webhookRetries,
//       },
//     ]);
//     setWebhookUrl("");
//     setWebhookHeaderName("");
//     setWebhookHeaderValue("");
//     setWebhookRetries(0);
//     toast.success("Webhook added successfully!");
//   };
//   const handleRemoveWebhook = (id) => setWebhooks((prev) => prev.filter((w) => w.id !== id));

//   // ------------------------------------------------------------
//   // Extraction handlers
//   // ------------------------------------------------------------
//   // "Add" dropdown (and the pencil on a field) opens a popup form for that field type
//   const openExtractionModal = (type, field = null) => {
//     setShowAddFieldDropdown(false);
//     setExtractionModal({ type, field });
//   };
//   const closeExtractionModal = () => setExtractionModal(null);
//   const handleSaveExtractionField = (data) => {
//     const editing = extractionModal?.field;
//     if (editing) {
//       setExtractionFields((prev) => prev.map((f) => (f.id === editing.id ? { ...f, ...data } : f)));
//     } else {
//       setExtractionFields((prev) => [...prev, { id: `field-${Date.now()}`, ...data }]);
//     }
//     setExtractionModal(null);
//   };
//   const handleRemoveExtractionField = (id) =>
//     setExtractionFields((prev) => prev.filter((f) => f.id !== id));

//   const buildExtractionPayload = () =>
//     extractionFields.map((f) => {
//       const base = { name: f.name.trim(), description: (f.description || "").trim(), type: f.type };
//       const clean = (list) => (Array.isArray(list) ? list : []).map((x) => String(x).trim()).filter(Boolean);
//       if (f.type === "text") return { ...base, format_examples: clean(f.examples) };
//       if (f.type === "selector") return { ...base, choices: clean(f.choices) };
//       return base;
//     });

//   const handleCopyExtraction = () => {
//     navigator.clipboard.writeText(JSON.stringify(buildExtractionPayload(), null, 2));
//     toast.success("Copied to clipboard");
//   };

//   const handlePasteExtraction = async () => {
//     try {
//       const text = await navigator.clipboard.readText();
//       const parsed = JSON.parse(text);
//       if (!Array.isArray(parsed)) return toast.error("Invalid format");
//       const valid = EXTRACTION_FIELD_TYPES.map((t) => t.id);
//       setExtractionFields(
//         parsed
//           .filter((f) => f && valid.includes(f.type))
//           .map((f, i) => ({
//             id: `field-${Date.now()}-${i}`,
//             type: f.type,
//             name: f.name || `field_${i + 1}`,
//             description: f.description || "",
//             choices: Array.isArray(f.choices) ? f.choices.map(String) : [],
//             examples: Array.isArray(f.format_examples) ? f.format_examples.map(String) : [],
//           }))
//       );
//       toast.success("Pasted successfully");
//     } catch {
//       toast.error("Nothing to paste");
//     }
//   };

//   // ------------------------------------------------------------
//   // Function handlers  (Functions API integration)
//   // ------------------------------------------------------------
//   // The functions API is used once the agent exists (edit mode, or after the
//   // agent was just created). Before that, functions stay local and are sent
//   // together with the agent payload on Save, exactly as before.
//   const functionAgentId = createdAgent?.id || createdAgent?.agent_id || editId || "";

//   // GET /functions/types  → refines the Add Function menu text (falls back to the static list)
//   useEffect(() => {
//     let cancelled = false;
//     const loadTypes = async () => {
//       try {
//         const response = await functionsApi.types();
//         const raw = response.data;
//         const list = Array.isArray(raw)
//           ? raw
//           : Array.isArray(raw?.types) ? raw.types
//           : Array.isArray(raw?.items) ? raw.items
//           : Array.isArray(raw?.data) ? raw.data
//           : [];
//         if (!cancelled) setFunctionTypes(list);
//       } catch (error) {
//         console.error("Failed to load function types:", error?.response?.data || error);
//       }
//     };
//     loadTypes();
//     return () => { cancelled = true; };
//   }, []);

//   const functionOptions = FUNCTION_OPTIONS.map((option) => {
//     const backendType = BACKEND_FUNCTION_TYPE[option.id];
//     const meta = functionTypes.find((t) => {
//       const key = typeof t === "string" ? t : t?.type || t?.id || t?.name;
//       return key === backendType || key === option.id;
//     });
//     if (!meta || typeof meta === "string") return option;
//     return {
//       ...option,
//       title: meta.title || meta.label || option.title,
//       description: meta.description || option.description,
//     };
//   });

//   const closeFunctionModal = () => {
//     setActiveModal(null);
//     setEditingFn(null);
//     setFnError("");
//   };

//   // Case-insensitive duplicate check against the functions already in the list
//   const isDuplicateFunctionName = (name, ignoreId = null) => {
//     const n = String(name || "").trim().toLowerCase();
//     if (!n) return false;
//     return functions.some(
//       (f) => f.id !== ignoreId && String(f.name || "").trim().toLowerCase() === n
//     );
//   };

//   // Loads the functions that already exist in the DB for this agent and merges them
//   // into the list (so an "already exists" function is always visible).
//   const syncFunctionsFromServer = async (agentId = functionAgentId) => {
//     if (!agentId) return;
//     try {
//       const response = await functionsApi.list({ agent_id: agentId });
//       const raw = response.data;
//       const list = Array.isArray(raw)
//         ? raw
//         : Array.isArray(raw?.items) ? raw.items
//         : Array.isArray(raw?.functions) ? raw.functions
//         : Array.isArray(raw?.data) ? raw.data
//         : Array.isArray(raw?.data?.items) ? raw.data.items
//         : [];
//       const serverList = list
//         .filter((f) => f && (!f.agent_id || f.agent_id === agentId))
//         .map((fn, i) => ({
//           id: `fn-${Date.now()}-${i}`,
//           serverId: fn.id || fn.function_id || "",
//           name: fn.name,
//           type: FRONTEND_FUNCTION_TYPE[fn.type] || fn.type,
//           description: fn.description || "",
//           enabled: fn.enabled !== false,
//           configuration: fn.configuration || {},
//         }));
//       setFunctions((prev) => {
//         const merged = serverList.map((sf) => {
//           const existing = prev.find((p) => p.serverId && p.serverId === sf.serverId);
//           return existing ? { ...sf, id: existing.id } : sf;
//         });
//         const localOnly = prev.filter(
//           (p) =>
//             !p.serverId &&
//             !merged.some((m) => String(m.name || "").toLowerCase() === String(p.name || "").toLowerCase())
//         );
//         return [...merged, ...localOnly];
//       });
//     } catch (error) {
//       console.error("Failed to load functions:", error?.response?.data || error);
//     }
//   };

//   // When the backend says the name already exists, show the existing function(s) in the list
//   const revealExistingFunctions = (msg) => {
//     if (!/already exists/i.test(String(msg || ""))) return;
//     setOpenSections((prev) => ({ ...prev, functions: true }));
//     syncFunctionsFromServer();
//   };

//   const handleSelectFunctionType = (type) => {
//     setShowFunctionDropdown(false);
//     setEditingFn(null);
//     setFnError("");
//     setActiveModal(type);
//   };

//   const handleEditFunction = (fn) => {
//     setEditingFn(fn);
//     setFnError("");
//     setActiveModal(fn.type);
//   };

//   const handleAddFunction = async (fn) => {
//     if (fnSaving) return;
//     setFnError("");

//     if (isDuplicateFunctionName(fn.name)) {
//       const msg = `A function named "${fn.name}" already exists. Please use a different name.`;
//       setFnError(msg);
//       toast.error(msg);
//       return; // not added to the list
//     }

//     let serverId = "";
//     if (functionAgentId) {
//       setFnSaving(true);
//       try {
//         const response = await functionsApi.create(buildFunctionBody(fn, functionAgentId));
//         serverId = extractFunctionId(response.data);
//       } catch (error) {
//         console.error("Create function failed:", error?.response?.data || error);
//         const msg = parseApiError(error, "Unable to add the function.");
//         setFnError(msg);
//         toast.error(msg);
//         revealExistingFunctions(msg);
//         setFnSaving(false);
//         return; // not added to the list
//       }
//       setFnSaving(false);
//     }
//     setFunctions((prev) => [...prev, { ...fn, serverId }]);
//     closeFunctionModal();
//     toast.success(`${fn.name} added successfully!`);
//   };

//   const handleUpdateFunction = async (updated) => {
//     if (fnSaving || !editingFn) return;
//     setFnError("");
//     const current = editingFn;

//     if (isDuplicateFunctionName(updated.name, current.id)) {
//       const msg = `A function named "${updated.name}" already exists. Please use a different name.`;
//       setFnError(msg);
//       toast.error(msg);
//       return;
//     }

//     const next = { ...current, ...updated, id: current.id, serverId: current.serverId, enabled: current.enabled !== false };
//     if (current.serverId) {
//       setFnSaving(true);
//       try {
//         await functionsApi.update(current.serverId, buildFunctionBody(next));
//       } catch (error) {
//         console.error("Update function failed:", error?.response?.data || error);
//         const msg = parseApiError(error, "Unable to update the function.");
//         setFnError(msg);
//         toast.error(msg);
//         revealExistingFunctions(msg);
//         setFnSaving(false);
//         return;
//       }
//       setFnSaving(false);
//     }
//     setFunctions((prev) => prev.map((f) => (f.id === current.id ? next : f)));
//     closeFunctionModal();
//     toast.success(`${next.name} updated successfully!`);
//   };

//   const handleToggleFunction = async (fn) => {
//     if (fnBusyId) return;
//     const nextEnabled = fn.enabled === false;
//     setFunctions((prev) => prev.map((f) => (f.id === fn.id ? { ...f, enabled: nextEnabled } : f)));
//     if (!fn.serverId) return;
//     setFnBusyId(fn.id);
//     try {
//       await functionsApi.update(fn.serverId, { enabled: nextEnabled });
//     } catch (error) {
//       console.error("Toggle function failed:", error?.response?.data || error);
//       setFunctions((prev) => prev.map((f) => (f.id === fn.id ? { ...f, enabled: !nextEnabled } : f)));
//       toast.error(parseApiError(error, "Unable to update the function."));
//     } finally {
//       setFnBusyId(null);
//     }
//   };

//   const handleRemoveFunction = async (fn) => {
//     if (fnBusyId) return false;
//     if (fn.serverId) {
//       setFnBusyId(fn.id);
//       try {
//         await functionsApi.remove(fn.serverId);
//       } catch (error) {
//         if (error?.response?.status !== 404) {
//           console.error("Delete function failed:", error?.response?.data || error);
//           toast.error(parseApiError(error, "Unable to delete the function."));
//           setFnBusyId(null);
//           return false;
//         }
//       }
//       setFnBusyId(null);
//     }
//     setFunctions((prev) => prev.filter((f) => f.id !== fn.id));
//     toast.success("Function deleted");
//     return true;
//   };

//   // Delete button on a card only opens the confirmation popup; the popup's Delete button does the real delete.
//   const handleConfirmDelete = async () => {
//     if (!deleteTarget) return;
//     const ok = await handleRemoveFunction(deleteTarget);
//     if (ok) setDeleteTarget(null);
//   };

//   const filteredFunctions = functions.filter((fn) => {
//     const q = functionSearch.trim().toLowerCase();
//     if (!q) return true;
//     return (
//       fn.name?.toLowerCase().includes(q) ||
//       fn.type?.toLowerCase().includes(q) ||
//       fn.description?.toLowerCase().includes(q)
//     );
//   });

//   // ============================================================
//   // TEST AGENT — SESSION API + LIVEKIT
//   // ============================================================
//   const [testStatus, setTestStatus] = useState("idle");
//   const [testSession, setTestSession] = useState(null);
//   const [testReady, setTestReady] = useState(false);
//   const [testMuted, setTestMuted] = useState(false);
//   const [testError, setTestError] = useState("");
//   const [testTranscript, setTestTranscript] = useState([]);
//   const [agentSpeaking, setAgentSpeaking] = useState(false);
//   const [testElapsed, setTestElapsed] = useState(0);
//   const [feedbackTarget, setFeedbackTarget] = useState(null);

//   const callLiveRef = useRef(false);
//   const callIdRef = useRef("");
//   const callStartedAtRef = useRef(0);
//   const callAgentIdRef = useRef("");

//   const roomRef = useRef(null);
//   const sessionIdRef = useRef(null);
//   const pollRef = useRef(null);
//   const timerRef = useRef(null);
//   const audioContainerRef = useRef(null);
//   const transcriptEndRef = useRef(null);
//   const tearingDownRef = useRef(false);
//   const teardownPromiseRef = useRef(null);
//   const callTokenRef = useRef(null); // identifies the current test call; cleared on teardown
//   const pollRequestRef = useRef(null);

//   const stopPolling = () => {
//     if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
//     if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
//     pollRequestRef.current?.abort();
//     pollRequestRef.current = null;
//   };

//   // Idempotent teardown: if one is already in flight, wait for it.
//   const teardownTest = async ({ deleteSession = true } = {}) => {
//     if (teardownPromiseRef.current) return teardownPromiseRef.current;

//     tearingDownRef.current = true;

//     const p = (async () => {
//       setTestStatus("ending");
//       stopPolling();
//       callTokenRef.current = null;

//       const room = roomRef.current;
//       roomRef.current = null;
//       if (room) {
//         try { await room.disconnect(); }
//         catch (e) { console.error("LiveKit disconnect failed:", e); }
//       }
//       if (audioContainerRef.current) audioContainerRef.current.innerHTML = "";

//       const sessionId = sessionIdRef.current;
//       sessionIdRef.current = null;

//       // Remember the call so the feedback form can open after it ends.
//       const feedbackInfo =
//         callLiveRef.current && sessionId
//           ? {
//               sessionId,
//               callId: callIdRef.current,
//               agentId: callAgentIdRef.current,
//               startedAt: callStartedAtRef.current,
//             }
//           : null;

//       if (deleteSession && sessionId) {
//         try {
//           const deleted = await axios.delete(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() });
//           const endedCallId = deleted?.data?.call_id || deleted?.data?.call?.id;
//           if (endedCallId && feedbackInfo) feedbackInfo.callId = endedCallId;
//         } catch (error) {
//           console.error("Delete session failed:", error?.response?.data || error);
//         }
//       }

//       callLiveRef.current = false;
//       callIdRef.current = "";

//       setTestSession(null);
//       setTestReady(false);
//       setTestMuted(false);
//       setAgentSpeaking(false);
//       setTestElapsed(0);
//       setTestStatus("idle");

//       // Ask for feedback on the call that just ended.
//       if (feedbackInfo) setFeedbackTarget(feedbackInfo);
//     })();

//     teardownPromiseRef.current = p;
//     try {
//       await p;
//     } finally {
//       teardownPromiseRef.current = null;
//       tearingDownRef.current = false;
//     }
//   };

//   // Polling only drives "ready" and call-ended detection.
//   // The Live Transcript box is fed ONLY by the LiveKit data channel (agni/transcript).
//   const pollSession = async () => {
//     const sessionId = sessionIdRef.current;
//     const token = callTokenRef.current;
//     if (!sessionId || !token || pollRequestRef.current || tearingDownRef.current) return;
//     const controller = new AbortController();
//     pollRequestRef.current = controller;
//     const isCurrent = () => !controller.signal.aborted &&
//       sessionIdRef.current === sessionId && callTokenRef.current === token && !tearingDownRef.current;
//     try {
//       const response = await axios.get(`${config.BASE_URL}/sessions/${sessionId}`, {
//         headers: getAuthHeaders(), signal: controller.signal, timeout: 10000,
//       });
//       if (!isCurrent()) return;
//       const data = response.data || {};
//       setTestReady(Boolean(data.ready));
//       if (data.call_id || data.call?.id) callIdRef.current = data.call_id || data.call.id;

//       const ended =
//         data.status === "ended" ||
//         ["completed", "ended", "failed"].includes(String(data.call_status || "").toLowerCase());
//       if (ended) {
//         toast.info("Test call ended.");
//         await teardownTest({ deleteSession: false });
//       }
//     } catch (error) {
//       if (!isCurrent()) return;
//       if (error?.response?.status === 404) {
//         toast.info("Test call ended.");
//         await teardownTest({ deleteSession: false });
//         return;
//       }
//       console.error("Poll session failed:", error?.response?.data || error);
//     } finally {
//       if (pollRequestRef.current === controller) pollRequestRef.current = null;
//     }
//   };

//   const handleStartTest = async () => {
//     if (testStatus !== "idle" || showVoicePicker || callTokenRef.current || tearingDownRef.current) return;

//     const agentId = createdAgent?.id || createdAgent?.agent_id || editId || import.meta.env.VITE_TEST_AGENT_ID;
//     if (!agentId) {
//       toast.error("Please save the agent first, then start the test.");
//       return;
//     }

//     if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
//       const message =
//         "Microphone is blocked because this page is not secure. Open the app at http://localhost:5173 (or over HTTPS) instead of the IP address, then try again.";
//       setTestError(message);
//       toast.error(message);
//       return;
//     }

//     setTestError("");
//     const token = {};
//     callTokenRef.current = token;
//     const isCurrent = () => callTokenRef.current === token && !tearingDownRef.current;
//     setTestTranscript([]);
//     setTestStatus("connecting");

//     let micTrack = null;

//     try {
//       // 1) Acquire the mic FIRST — fail fast if the device is unavailable
//       //    instead of spawning a backend session that will never hear audio.
//       micTrack = await createLocalAudioTrack({
//         echoCancellation: true,
//         noiseSuppression: true,
//         autoGainControl: true,
//       });

//       if (!isCurrent()) { micTrack.stop(); return; }
//       const micSettings = micTrack.mediaStreamTrack.getSettings();
//       if (!micSettings.deviceId) {
//         throw new Error(
//           "No microphone device detected. Check your browser input settings."
//         );
//       }
//       console.log("[TEST] mic settings:", micSettings);

//       // 2) Now create the backend session.
//       const response = await axios.post(
//         `${config.BASE_URL}/sessions`,
//         {
//           agent_id: agentId,
//           caller_name: TEST_CALLER_NAME,
//           caller_number: TEST_CALLER_NUMBER,
//           language: langCode(selectedLanguage), // "auto" when Auto Detect is selected
//         },
//         { headers: getAuthHeaders() }
//       );
//       const data = response.data;
//       if (!isCurrent()) {
//         micTrack.stop();
//         if (data?.session_id) {
//           axios.delete(`${config.BASE_URL}/sessions/${data.session_id}`, { headers: getAuthHeaders() }).catch(() => {});
//         }
//         return;
//       }
//       sessionIdRef.current = data.session_id;
//       callIdRef.current = data.call_id || data.call?.id || "";
//       callStartedAtRef.current = Date.now();
//       callAgentIdRef.current = agentId;
//       setTestSession(data);

//       // 3) Join the LiveKit room.
//       const room = new Room({ adaptiveStream: true, dynacast: true });
//       roomRef.current = room;

//       room.on(RoomEvent.TrackSubscribed, (track, publication) => {
//         if (track.kind !== Track.Kind.Audio) return;
//         const expected = data.tracks?.agent_audio || "voice-output";
//         if (publication?.trackName && publication.trackName !== expected) return;
//         const el = track.attach();
//         if (audioContainerRef.current) audioContainerRef.current.appendChild(el);
//       });
//       room.on(RoomEvent.TrackUnsubscribed, (track) => {
//         track.detach().forEach((el) => el.remove());
//       });
//       room.on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
//         setAgentSpeaking(speakers.some((s) => !s.isLocal));
//       });
//       room.on(RoomEvent.DataReceived, (payload, _participant, _kind, topic) => {
//         if (!isCurrent() || roomRef.current !== room) return;

//         // Live transcript stream (agni/transcript)
//         if (topic === TRANSCRIPT_TOPIC) {
//           let ev;
//           try {
//             ev = JSON.parse(new TextDecoder().decode(payload));
//           } catch (e) {
//             console.warn("Bad transcript payload:", e);
//             return;
//           }
//           setTestTranscript((prev) => applyTranscriptEvent(prev, ev));
//           return;
//         }

//         // Existing audio stop/resume handling
//         if (topic !== AUDIO_CONTROL_TOPIC) return;
//         const msg = new TextDecoder().decode(payload);
//         if (msg !== "stop" && msg !== "resume") return;
//         audioContainerRef.current?.querySelectorAll("audio").forEach((el) => {
//           el.muted = msg === "stop";
//         });
//       });
//       room.on(RoomEvent.Disconnected, () => {
//         if (isCurrent() && roomRef.current === room) teardownTest();
//       });

//       await room.connect(data.livekit.url, data.livekit.token);
//       if (!isCurrent() || roomRef.current !== room) {
//         micTrack?.stop();
//         return;
//       }

//       // Ask the backend to replay the transcript so far (page refresh / late join).
//       try {
//         await room.localParticipant.publishData(new Uint8Array([1]), {
//           reliable: true,
//           topic: TRANSCRIPT_REQUEST_TOPIC,
//         });
//       } catch (e) {
//         console.warn("Transcript history request failed:", e);
//       }

//       // Publish the pre-acquired mic under the track name the worker expects.
//       await room.localParticipant.publishTrack(micTrack, {
//         name: data.tracks?.microphone || "microphone",
//         source: Track.Source.Microphone,
//       });
//       micTrack = null; // ownership transferred to the room

//       try { await room.startAudio(); } catch { /* autoplay may already be allowed */ }

//       if (!isCurrent() || roomRef.current !== room) return;
//       callLiveRef.current = true;
//       setTestStatus("live");

//       pollSession();
//       pollRef.current = setInterval(pollSession, SESSION_POLL_INTERVAL_MS);
//       timerRef.current = setInterval(() => setTestElapsed((s) => s + 1), 1000);
//     } catch (error) {
//       if (!isCurrent()) {
//         if (micTrack) {
//           try { micTrack.stop(); } catch { /* already stopped */ }
//         }
//         return;
//       }
//       console.error("Start test failed:", error?.response?.data || error);
//       const message = parseApiError(
//         error,
//         error?.message || "Unable to start the test call."
//       );
//       setTestError(message);
//       toast.error(message);
//       if (micTrack) {
//         try { micTrack.stop(); } catch { /* already stopped */ }
//       }
//       await teardownTest();
//     }
//   };

//   const handleEndTest = () => teardownTest();

//   const handleToggleMute = async () => {
//     const room = roomRef.current;
//     if (!room) return;
//     const nextMuted = !testMuted;
//     try {
//       await room.localParticipant.setMicrophoneEnabled(!nextMuted);
//       setTestMuted(nextMuted);
//     } catch (error) {
//       console.error("Toggle mic failed:", error);
//       toast.error("Unable to change microphone state.");
//     }
//   };

//   useEffect(() => {
//     const transcript = transcriptEndRef.current?.parentElement;
//     if (transcript) transcript.scrollTop = transcript.scrollHeight;
//   }, [testTranscript]);

//   useEffect(() => {
//     return () => {
//       stopPolling();
//       callTokenRef.current = null;
//       const room = roomRef.current;
//       roomRef.current = null;
//       if (room) room.disconnect();
//       const sessionId = sessionIdRef.current;
//       sessionIdRef.current = null;
//       if (sessionId) {
//         axios.delete(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() }).catch(() => {});
//       }
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const formatElapsed = (total) => {
//     const m = String(Math.floor(total / 60)).padStart(2, "0");
//     const s = String(total % 60).padStart(2, "0");
//     return `${m}:${s}`;
//   };

//   // ------------------------------------------------------------
//   // Load catalog
//   // ------------------------------------------------------------
//   useEffect(() => {
//     let cancelled = false;
//     const loadCatalog = async () => {
//       setCatalogLoading(true);
//       setCatalogError("");
//       try {
//         const response = await axios.get(`${config.BASE_URL}/catalog`, { headers: getAuthHeaders() });
//         const data = response.data || {};
//         const next = {
//           languages: Array.isArray(data.languages) ? data.languages : [],
//           accents: Array.isArray(data.accents) ? data.accents : [],
//           voices: Array.isArray(data.voices) ? data.voices : [],
//         };
//         if (cancelled) return;
//         setCatalog(next);
//         // Keep "auto" (Auto Detect) even if the catalog does not list it
//         if (next.languages.length)
//           setSelectedLanguage((cur) =>
//             cur === AUTO_LANGUAGE_ID || next.languages.some((i) => i.id === cur) ? cur : next.languages[0].id
//           );
//         if (next.accents.length)
//           setAccent((cur) => (next.accents.some((i) => i.id === cur) ? cur : next.accents[0].id));
//         if (next.voices.length)
//           setVoice((cur) => (next.voices.some((i) => i.id === cur) ? cur : next.voices[0].id));
//       } catch (error) {
//         console.error("Failed to load catalog:", error?.response?.data || error);
//         if (!cancelled) setCatalogError(parseApiError(error, "Unable to load languages, accents and voices."));
//       } finally {
//         if (!cancelled) { setCatalogLoading(false); setCatalogLoaded(true); }
//       }
//     };
//     loadCatalog();
//     return () => { cancelled = true; };
//   }, []);

//   // ------------------------------------------------------------
//   // Load LLM models
//   // ------------------------------------------------------------
//   useEffect(() => {
//     let cancelled = false;
//     const loadModels = async () => {
//       try {
//         const response = await axios.get(`${config.BASE_URL}/models`, { headers: getAuthHeaders() });
//         const list = Array.isArray(response.data?.models) ? response.data.models : [];
//         if (cancelled) return;
//         setModels(list);
//         if (list.length) setModel((cur) => (list.some((m) => m.id === cur) ? cur : list[0].id));
//       } catch (error) {
//         console.error("Failed to load models:", error?.response?.data || error);
//         if (!cancelled) toast.error("Unable to load models.");
//       } finally {
//         if (!cancelled) setModelsLoaded(true);
//       }
//     };
//     loadModels();
//     return () => { cancelled = true; };
//   }, []);

//   // ------------------------------------------------------------
//   // Load knowledge bases
//   // ------------------------------------------------------------
//   useEffect(() => {
//     let cancelled = false;
//     const loadKnowledgeBases = async () => {
//       setKnowledgeBasesLoading(true);
//       try {
//         const response = await axios.get(`${config.BASE_URL}/knowledge-bases`, { headers: getAuthHeaders() });
//         const items = Array.isArray(response.data?.items) ? response.data.items : [];
//         if (!cancelled) setKnowledgeBases(items);
//       } catch (error) {
//         console.error("Failed to load knowledge bases:", error);
//         if (!cancelled) setKnowledgeBases([]);
//       } finally {
//         if (!cancelled) setKnowledgeBasesLoading(false);
//       }
//     };
//     loadKnowledgeBases();
//     return () => { cancelled = true; };
//   }, []);

//   // Filter canonical catalog voices without treating auto as a spoken language.
//   const modelVoices = models.find((item) => item.id === model)?.voices;
//   const availableVoices = catalog.voices.filter((item) =>
//     (selectedLanguage === AUTO_LANGUAGE_ID || item.languages?.includes(selectedLanguage)) &&
//     (!accent || String(item.accent || "").toLowerCase() === accent.toLowerCase()) &&
//     (!Array.isArray(modelVoices) || modelVoices.some((v) => v.id === item.id))
//   );
//   const availableVoiceIds = availableVoices.map((item) => item.id).join(",");
//   useEffect(() => {
//     const ids = availableVoiceIds ? availableVoiceIds.split(",") : [];
//     setVoice((current) => ids.includes(current) ? current : (ids[0] || ""));
//   }, [availableVoiceIds]);

//   // ------------------------------------------------------------
//   // EDIT MODE: fetch the saved agent
//   // ------------------------------------------------------------
//   useEffect(() => {
//     if (!editId) return undefined;
//     let cancelled = false;
//     const loadAgent = async () => {
//       setAgentLoading(true);
//       try {
//         const response = await axios.get(
//           `${config.BASE_URL}/agents/${encodeURIComponent(editId)}`,
//           { headers: getAuthHeaders() }
//         );
//         let data = response.data;
//         if (data?.data && typeof data.data === "object") data = data.data;
//         if (data?.agent && typeof data.agent === "object") data = data.agent;
//         if (!cancelled) setLoadedAgent(data || {});
//       } catch (error) {
//         console.error("Failed to load agent:", error?.response?.data || error);
//         if (!cancelled) {
//           const msg = parseApiError(error, "Unable to load this agent.");
//           setSaveError(msg);
//           toast.error(msg);
//         }
//       } finally {
//         if (!cancelled) setAgentLoading(false);
//       }
//     };
//     loadAgent();
//     return () => { cancelled = true; };
//   }, [editId]);

//   // ------------------------------------------------------------
//   // EDIT MODE: fill the form once the agent AND catalog/models are ready
//   // ------------------------------------------------------------
//   useEffect(() => {
//     if (!isEditMode || !loadedAgent || appliedRef.current || !catalogLoaded || !modelsLoaded) return;
//     appliedRef.current = true;

//     const a = loadedAgent;

//     if (a.name) setAgentName(a.name);
//     if (a.timezone) setTimezone(a.timezone);

//     const welcome = a.welcome_message;
//     if (typeof welcome === "string") {
//       setWelcomeMessage(welcome);
//     } else {
//       const w = asObj(welcome);
//       if (w.enabled === false) setWelcomeMode("Silent");
//       if (w.message) setWelcomeMessage(w.message);
//     }

//     const sp = a.system_prompt;
//     setSystemPrompt(typeof sp === "string" ? sp : asObj(sp).content || "");

//     const savedTemp = asObj(a.metadata).temperature;
//     if (typeof savedTemp === "number") setTemperature(savedTemp);

//     setMemoryEnabled(Boolean(typeof a.memory === "object" ? asObj(a.memory).enabled : a.memory_enabled));
//     setEmotionEnabled(
//       typeof a.emotion === "string"
//         ? ["enabled", "true", "on"].includes(a.emotion.toLowerCase())
//         : Boolean(asObj(a.emotion).enabled)
//     );

//     const savedModelId = typeof a.model === "string" ? a.model : asObj(a.model).id || a.llm_model || "";
//     if (savedModelId) setModel(savedModelId);

//     const voiceKeys = [
//       typeof a.voice === "string" ? a.voice : asObj(a.voice).id,
//       asObj(a.voice).voice_id,
//       a.voice_id,
//       asObj(a.voice).name,
//     ]
//       .filter(Boolean)
//       .map((k) => String(k).toLowerCase());
//     const voiceMeta = catalog.voices.find(
//       (v) => voiceKeys.includes(String(v.id).toLowerCase()) || voiceKeys.includes(String(v.name || "").toLowerCase())
//     );
//     const savedVoiceId = voiceMeta?.id || "";

//     const savedAccentObj = asObj(a.accent);
//     const savedAccentKey = String(
//       typeof a.accent === "string" ? a.accent : savedAccentObj.country || savedAccentObj.id || ""
//     ).toLowerCase();
//     const accentMatch =
//       (voiceMeta?.accent &&
//         catalog.accents.find((x) => String(x.id).toLowerCase() === String(voiceMeta.accent).toLowerCase())) ||
//       catalog.accents.find(
//         (x) => String(x.id).toLowerCase() === savedAccentKey || String(x.label || "").toLowerCase() === savedAccentKey
//       );
//     if (accentMatch) setAccent(accentMatch.id);

//     // Saved "auto" stays Auto Detect. Older agents keep their saved language.
//     // Agents saved without any language keep the old behaviour (voice's first language).
//     let lang = fromLangCode(savedAccentObj.language || asObj(a.speech_settings).language || "");
//     if (lang !== AUTO_LANGUAGE_ID) {
//       if (!lang) {
//         lang =
//           voiceMeta?.languages?.[0] ||
//           catalog.languages.find((l) => l.id !== AUTO_LANGUAGE_ID)?.id ||
//           "english";
//       } else if (voiceMeta?.languages?.length && !voiceMeta.languages.includes(lang)) {
//         lang = voiceMeta.languages[0];
//       }
//     }
//     setSelectedLanguage(lang);

//     if (savedVoiceId) setVoice(savedVoiceId);

//     const kbSource = [
//       a.knowledge_base,
//       a.knowledge_bases,
//       asObj(a.knowledge_base).knowledge_base_ids,
//       asObj(a.knowledge_base).knowledge_bases,
//       a.knowledge_base_ids,
//       a.knowledge_base_id,
//     ].find((v) => (Array.isArray(v) && v.length) || (typeof v === "string" && v));
//     const kbList = Array.isArray(kbSource) ? kbSource : kbSource ? [kbSource] : [];
//     setSelectedKnowledgeBaseIds(
//       kbList
//         .map((item) =>
//           typeof item === "string" ? item : item?.id || item?.knowledge_base_id || item?.kb_id || ""
//         )
//         .filter(Boolean)
//     );

//     const cal = asObj(a.calendar);
//     setSelectedCalendar(
//       (Array.isArray(cal.calendar_ids) && cal.calendar_ids[0]) || cal.calendar_id || ""
//     );

//     const crmProvider = asObj(a.crm_sync).provider;
//     setSalesforce(crmProvider === "salesforce");
//     setGohighlevel(crmProvider === "gohighlevel");

//     const ss = asObj(a.speech_settings);
//     setTranscriptionLanguage(ss.transcription_language ? fromLangCode(ss.transcription_language) : "auto");
//     setBackgroundSound(ss.background_sound || "none");
//     if (ss.interruption_sensitivity != null) setInterruptionSensitivity(Number(ss.interruption_sensitivity));
//     const savedSpeed = ss.speed ?? ss.speech_speed;
//     if (savedSpeed != null) setSpeechSpeed(Number(savedSpeed));
//     const rem = asObj(ss.reminder_message);
//     setReminderMessage(rem.message || "");
//     if (rem.max_reminders != null) setReminderTimes(rem.max_reminders);
//     if (rem.interval_seconds != null) setReminderSeconds(rem.interval_seconds);

//     const cs = asObj(a.call_settings);
//     setVoicemailDetection(Boolean(cs.voicemail_detection));
//     const dur = asObj(cs.max_duration);
//     if (dur.duration_minutes != null) setDurationLimit(dur.duration_minutes);
//     const silence = asObj(cs.end_call_on_silence);
//     setEndOnSilence(Boolean(silence.enabled));
//     if (silence.timeout_seconds != null) setSilenceTimeout(silence.timeout_seconds);
//     const emergency = asObj(cs.emergency_fallback);
//     setEmergencyFallback(Boolean(emergency.enabled));
//     setEmergencyNumber(emergency.phone_number || "");
//     const ring = asObj(cs.advanced).ring_duration_seconds;
//     if (ring != null) setRingDuration(ring);

//     const pc = asObj(a.post_call_data_extraction);
//     if (pc.model) setExtractionModel(pc.model);
//     setExtractionFields(
//       (Array.isArray(pc.fields) ? pc.fields : []).map((f, i) => ({
//         id: `field-${Date.now()}-${i}`,
//         type: f.type,
//         name: f.name || `field_${i + 1}`,
//         description: f.description || "",
//         choices: Array.isArray(f.choices) ? f.choices.map(String) : [],
//         examples: Array.isArray(f.format_examples) ? f.format_examples.map(String) : [],
//       }))
//     );

//     const wh = asObj(a.webhook_settings);
//     setWebhooks(
//       (Array.isArray(wh.webhooks) ? wh.webhooks : []).map((w, i) => ({
//         id: `wh-${Date.now()}-${i}`,
//         url: w.url,
//         headers: w.headers || {},
//         retries: w.retries || 0,
//       }))
//     );

//     setPromptVars(
//       Object.entries(asObj(a.prompt_variables)).map(([key, value]) => ({ key, value: value ?? "" }))
//     );

//     setFunctions(
//       (Array.isArray(a.functions) ? a.functions : []).map((fn, i) => ({
//         id: `fn-${Date.now()}-${i}`,
//         serverId: fn.id || fn.function_id || "",
//         name: fn.name,
//         type: FRONTEND_FUNCTION_TYPE[fn.type] || fn.type,
//         description: fn.description || "",
//         enabled: fn.enabled !== false,
//         configuration: fn.configuration || {},
//       }))
//     );
//     // also load the functions stored in the DB for this agent
//     syncFunctionsFromServer(editId);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [isEditMode, loadedAgent, catalogLoaded, modelsLoaded]);

//   // ============================================================
//   // SAVE
//   // ============================================================
//   const handleSaveAgent = async () => {
//     if (createdAgent) {
//       if (testStatus !== "idle") await teardownTest();
//       navigate("/agents");
//       return;
//     }

//     if (agentLoading || (isEditMode && !appliedRef.current)) {
//       setSaveError("Agent details are still loading. Please wait a moment.");
//       return;
//     }

//     setSaveMessage("");
//     setSaveError("");

//     const trimmedName = agentName.trim();
//     if (!trimmedName || trimmedName === "Unnamed Agent") {
//       setSaveError("Please enter an agent name before saving.");
//       return;
//     }
//     setWelcomeError("");
//     if (welcomeMode !== "Silent" && !welcomeMessage.trim()) {
//       setWelcomeError("Welcome message is required.");
//       setWelcomeOpen(true);
//       setSaveError("Please enter a welcome message before saving.");
//       return;
//     }
//     if (!systemPrompt.trim()) {
//       setSaveError("Please write a system prompt before saving.");
//       return;
//     }
//     if (!getToken()) {
//       setSaveError("Authentication token not found. Please login again.");
//       navigate("/login", { replace: true });
//       return;
//     }
//     if (catalogLoading || catalogError || !availableVoices.some((item) => item.id === voice)) {
//       setSaveError("Please load the voice catalog and select an available voice before saving.");
//       return;
//     }
//     if (webhookUrl.trim()) {
//       setSaveError("You typed a webhook URL but did not click Add. Add it or clear the field.");
//       return;
//     }
//     if (extractionFields.some((f) => !f.name.trim())) {
//       setSaveError("Every post-call extraction field needs a name.");
//       return;
//     }
//     if (emergencyFallback && !emergencyNumber.trim()) {
//       setSaveError("Enter a phone number for the emergency fallback or turn it off.");
//       return;
//     }

//     try {
//       setIsSaving(true);

//       const voiceMeta = catalog.voices.find((item) => item.id === voice);
//       const selectedAccent = catalog.accents.find((item) => item.id === accent);
//       const modelMeta = models.find((m) => m.id === model);

//       const calendarIds = selectedCalendar ? [selectedCalendar] : [];
//       const crmProvider = salesforce ? "salesforce" : gohighlevel ? "gohighlevel" : null;

//       const webhookList = webhooks.map(({ id, ...w }) => ({
//         url: w.url,
//         method: "POST",
//         headers: w.headers || {},
//         retries: Math.max(0, Number(w.retries) || 0),
//         timeout_seconds: 10,
//       }));

//       const promptVariables = {};
//       promptVars.forEach(({ key, value }) => {
//         if (key.trim()) promptVariables[key.trim()] = value ?? "";
//       });

//       const payload = {
//         name: trimmedName,
//         ...(isEditMode ? {} : { status: "active", ...(CLIENT_ID ? { client_id: CLIENT_ID } : {}) }),
//         timezone,

//         model: model ? { id: model, name: modelMeta?.id || model } : null,
//         voice: {
//           id: voiceMeta?.id || voice,
//           name: voiceMeta?.name || voice,
//           gender: (voiceMeta?.gender || "unknown").toLowerCase(),
//         },
//         memory: { enabled: memoryEnabled },
//         emotion: { enabled: emotionEnabled },
//         accent: {
//           country: selectedAccent?.label || accent,
//           language: langCode(selectedLanguage),
//           languages: selectedAccent?.languages?.length
//             ? selectedAccent.languages
//             : [selectedLanguage],
//         },
//         welcome_message: {
//           enabled: welcomeMode !== "Silent",
//           message: welcomeMode === "Silent" ? null : welcomeMessage,
//         },

//         system_prompt: { content: systemPrompt },

//         functions: functions.map((fn) => ({
//           type: BACKEND_FUNCTION_TYPE[fn.type] || fn.type,
//           name: fn.name,
//           description: fn.description || "",
//           enabled: fn.enabled !== false,
//           configuration: fn.configuration || {},
//         })),

//         calendar: {
//           enabled: calendarIds.length > 0,
//           calendar_id: calendarIds[0] || null,
//           calendar_ids: calendarIds,
//         },
//         crm_sync: {
//           enabled: Boolean(crmProvider),
//           provider: crmProvider,
//           connection_id: null,
//           sync_leads: Boolean(crmProvider),
//           configuration: {},
//         },
//         knowledge_base: {
//           enabled: selectedKnowledgeBaseIds.length > 0,
//           knowledge_base_ids: selectedKnowledgeBaseIds,
//         },

//         speech_settings: {
//           language: langCode(selectedLanguage),
//           speed: speechSpeed,
//           speech_speed: speechSpeed,
//           pitch: 0,
//           silence: {
//             enabled: endOnSilence,
//             timeout_seconds: endOnSilence ? silenceTimeout : null,
//           },
//           transcription_language: transcriptionLanguage === "auto" ? null : langCode(transcriptionLanguage),
//           background_sound: backgroundSound === "none" ? null : backgroundSound,
//           interruption_sensitivity: interruptionSensitivity,
//           reminder_message: {
//             enabled: Boolean(reminderMessage.trim()),
//             message: reminderMessage.trim() || null,
//             max_reminders: Math.max(0, Number(reminderTimes) || 0),
//             interval_seconds: Math.max(1, Number(reminderSeconds) || 1),
//           },
//         },

//         call_settings: {
//           recording_enabled: true,
//           transcription_enabled: true,
//           voicemail_detection: voicemailDetection,
//           max_duration: { enabled: true, duration_minutes: durationLimit },
//           end_call_on_silence: {
//             enabled: endOnSilence,
//             timeout_seconds: endOnSilence ? silenceTimeout : null,
//           },
//           emergency_fallback: {
//             enabled: emergencyFallback,
//             phone_number: emergencyFallback ? emergencyNumber.trim() : null,
//           },
//           fallback: {
//             enabled: true,
//             message: "Sorry, I am unable to help with that right now. Please try again later.",
//           },
//           advanced: { ring_duration_seconds: ringDuration },
//         },

//         post_call_data_extraction: {
//           model: extractionModel,
//           fields: buildExtractionPayload(),
//         },

//         webhook_settings: {
//           enabled: webhookList.length > 0,
//           webhooks: webhookList,
//           events: ["call_started", "call_ended"],
//           configuration: webhookList[0] || {
//             url: null, method: "POST", headers: {}, retries: 0, timeout_seconds: 10,
//           },
//         },

//         prompt_variables: promptVariables,
//         metadata: { temperature },
//       };

//       if (isEditMode) {
//         const patchPayload = {
//           ...payload,
//           system_prompt: systemPrompt,
//           welcome_message: welcomeMode === "Silent" ? "" : welcomeMessage,
//           voice: voiceMeta?.id || voice,
//           emotion: emotionEnabled ? "enabled" : "disabled",
//           accent: accent,
//           knowledge_base: selectedKnowledgeBaseIds.map((kbId) => {
//             const kb = knowledgeBases.find((item) => item.id === kbId);
//             return { id: kbId, knowledge_base_id: kbId, name: kb?.name || kb?.title || "" };
//           }),
//         };
//         await axios.patch(
//           `${config.BASE_URL}/agents/${encodeURIComponent(editId)}`,
//           patchPayload,
//           { headers: getAuthHeaders() }
//         );
//         setSaveMessage("Agent updated. You can run Start Test, or go back to Agents.");
//         toast.success("Agent updated successfully!", { position: "top-right", autoClose: 1800 });
//         return;
//       }

//       const response = await axios.post(`${config.BASE_URL}/agents`, payload, { headers: getAuthHeaders() });

//       setCreatedAgent(response.data);
//       setSaveMessage("Agent created. You can now run Start Test, then click Done.");
//       localStorage.setItem("ravanai_last_created_agent", JSON.stringify(response.data));

//       toast.success("Agent created successfully!", { position: "top-right", autoClose: 1800 });
//     } catch (error) {
//       console.error("Create Agent API failed:", {
//         status: error?.response?.status,
//         response: error?.response?.data,
//       });
//       const apiError = parseApiError(error, isEditMode ? "Unable to update the agent. Please try again." : "Unable to create the agent. Please try again.");
//       setSaveError(apiError);
//       toast.error(apiError);
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   // Accent changed (used by the Accent panel AND by the voice picker dropdown)
//   const handleAccentSelect = (accentId) => {
//     setAccent(accentId);
//     const chosen = catalog.accents.find((item) => item.id === accentId);
//     if (selectedLanguage !== AUTO_LANGUAGE_ID && chosen?.languages?.length && !chosen.languages.includes(selectedLanguage)) {
//       setSelectedLanguage(chosen.languages[0]);
//     }
//   };

//   const currentVoice = catalog.voices.find((item) => item.id === voice);
//   const voiceLabel = currentVoice?.name || "Select voice";
//   const accentLabel = catalog.accents.find((item) => item.id === accent)?.label || accent;

//   // Shared props for the function modals (add vs edit)
//   const modalSaveHandler = editingFn ? handleUpdateFunction : handleAddFunction;

//   // Mobile header helpers
//   const headerAgentId = createdAgent?.id || editId || "";
//   const handleCopyAgentId = () => {
//     if (!headerAgentId) {
//       toast.info("Save the agent first to copy its ID.");
//       return;
//     }
//     navigator.clipboard.writeText(headerAgentId);
//     toast.success("Agent ID copied");
//   };

//   // System prompt stats (mobile header chips)
//   const promptWords = systemPrompt.trim() ? systemPrompt.trim().split(/\s+/).length : 0;
//   const promptTokens = Math.floor(systemPrompt.length / 4);

//   // ============================================================
//   // RENDER
//   // ============================================================
//   return (
//     <div className="flex h-screen max-h-screen flex-col overflow-hidden bg-white text-zinc-900 transition-colors duration-300 lg:bg-zinc-100 dark:bg-[#09090B] dark:text-zinc-100">
//       <style>{`
//         .thin-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
//         .thin-scroll::-webkit-scrollbar-track { background: transparent; }
//         .thin-scroll::-webkit-scrollbar-thumb { background: rgba(120,120,130,0.35); border-radius: 9999px; }
//         .thin-scroll { scrollbar-width: thin; }
//       `}</style>

//       {/* TOP BAR */}
//       <div className="z-20 shrink-0 border-b border-black/[0.06] bg-white/95 backdrop-blur-xl lg:bg-zinc-100/95 dark:border-white/[0.06] dark:bg-[#09090B]/95">
//         <div className="hidden items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:flex lg:px-8">
//           <div className="flex min-w-0 items-center gap-3">
//             <button
//               onClick={() => navigate("/agents")}
//               className="flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
//             >
//               <ArrowLeft size={14} /> Back
//             </button>

//             <div className="min-w-0">
//               <div className="flex items-center gap-2">
//                 <span className="text-sm font-semibold text-zinc-500">Agent name :</span>
//                 {isEditingName && !createdAgent ? (
//                   <input
//                     autoFocus
//                     value={agentName}
//                     onChange={(e) => setAgentName(e.target.value)}
//                     onBlur={() => setIsEditingName(false)}
//                     onKeyDown={(e) => e.key === "Enter" && setIsEditingName(false)}
//                     className="bg-transparent text-sm font-semibold outline-none"
//                   />
//                 ) : (
//                   <span className="text-sm font-semibold">{agentName}</span>
//                 )}
//                 <HelpCircle size={13} className="text-zinc-400" />
//                 {!createdAgent && (
//                   <button onClick={() => setIsEditingName(true)} className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200">
//                     <Pencil size={13} />
//                   </button>
//                 )}
//               </div>
//               <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-zinc-500">
//                 <span>{createdAgent?.id ? `${createdAgent.id.slice(0, 8)}…` : isEditMode ? (agentLoading ? "Loading agent…" : `${editId.slice(0, 8)}…`) : "Not saved yet"}</span>
//                 {(createdAgent?.id || isEditMode) && (
//                   <button onClick={() => { navigator.clipboard.writeText(createdAgent?.id || editId); toast.success("Agent ID copied"); }}>
//                     <Copy size={11} />
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>

//           <div className="flex shrink-0 flex-col items-end gap-1">
//             <div className="flex items-center gap-2">
//               <ThemeToggle theme={theme} onToggle={handleThemeToggle} />
//               <button
//                 onClick={handleSaveAgent}
//                 disabled={isSaving || agentLoading}
//                 className="flex h-9 items-center rounded-lg bg-cyan-500 px-4 text-xs font-semibold text-white transition hover:bg-cyan-400 disabled:opacity-60 dark:bg-cyan-400 dark:text-slate-950"
//               >
//                 {isSaving ? "Saving..." : createdAgent ? "Done" : isEditMode ? "Save Changes" : "Save"}
//               </button>
//             </div>
//             <div className="max-w-[420px] text-right text-[10px]">
//               {saveError ? (
//                 <span className="whitespace-pre-wrap text-red-500">{saveError}</span>
//               ) : saveMessage ? (
//                 <span className="text-emerald-500">{saveMessage}</span>
//               ) : null}
//             </div>
//           </div>
//         </div>

//         {/* MOBILE HEADER (below lg) */}
//         <div className="px-4 py-3 lg:hidden">
//           <div className="flex items-center gap-2.5">
//             <button
//               onClick={() => navigate("/agents")}
//               aria-label="Back"
//               className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-black/[0.08] bg-white text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
//             >
//               <ArrowLeft size={14} />
//             </button>
//             {isEditingName && !createdAgent ? (
//               <input
//                 autoFocus
//                 value={agentName}
//                 onChange={(e) => setAgentName(e.target.value)}
//                 onBlur={() => setIsEditingName(false)}
//                 onKeyDown={(e) => e.key === "Enter" && setIsEditingName(false)}
//                 className="min-w-0 flex-1 bg-transparent text-sm font-semibold outline-none"
//               />
//             ) : (
//               <span className="min-w-0 truncate text-sm font-semibold">{agentName}</span>
//             )}
//             <HelpCircle size={13} className="shrink-0 text-zinc-400" />
//             {!createdAgent && (
//               <button onClick={() => setIsEditingName(true)} aria-label="Edit agent name" className="shrink-0 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200">
//                 <Pencil size={13} />
//               </button>
//             )}
//           </div>

//           <div className="mt-2.5 flex items-center justify-between gap-2">
//             <div className="flex min-w-0 items-center gap-1.5 text-[11px] text-zinc-500">
//               <span className="truncate">{createdAgent?.id ? `${createdAgent.id.slice(0, 8)}…` : isEditMode ? (agentLoading ? "Loading agent…" : `${editId.slice(0, 8)}…`) : "Not saved yet"}</span>
//               {(createdAgent?.id || isEditMode) && (
//                 <button onClick={handleCopyAgentId}>
//                   <Copy size={11} />
//                 </button>
//               )}
//             </div>
//             <div className="flex shrink-0 items-center gap-1.5">
//               <span
//                 aria-hidden="true"
//                 className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-black/[0.08] bg-white text-cyan-600 dark:border-white/[0.08] dark:bg-[#101012] dark:text-cyan-400"
//               >
//                 <Compass size={14} />
//                 <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-cyan-500" />
//               </span>
//               <ThemeToggle theme={theme} onToggle={handleThemeToggle} />
//               <button
//                 type="button"
//                 onClick={handleCopyAgentId}
//                 aria-label="Copy agent ID"
//                 className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/[0.08] bg-white text-zinc-600 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
//               >
//                 <Copy size={14} />
//               </button>
//               <button
//                 onClick={handleSaveAgent}
//                 disabled={isSaving || agentLoading}
//                 className="flex h-8 items-center rounded-lg bg-cyan-500 px-4 text-xs font-semibold text-white transition hover:bg-cyan-400 disabled:opacity-60 dark:bg-cyan-400 dark:text-slate-950"
//               >
//                 {isSaving ? "Saving..." : createdAgent ? "Done" : isEditMode ? "Save Changes" : "Save"}
//               </button>
//             </div>
//           </div>

//           {(saveError || saveMessage) && (
//             <div className="mt-1.5 text-right text-[10px]">
//               {saveError ? (
//                 <span className="whitespace-pre-wrap text-red-500">{saveError}</span>
//               ) : (
//                 <span className="text-emerald-500">{saveMessage}</span>
//               )}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* MOBILE TABS (below lg) */}
//       <div className="shrink-0 px-4 pt-3 lg:hidden">
//         <div role="tablist" className="grid grid-cols-3 gap-1 rounded-lg border border-black/[0.08] bg-white p-1 dark:border-white/[0.08] dark:bg-[#101012]">
//           {[["config", "Configuration"], ["tools", "Tools"], ["test", "Test Agent"]].map(([key, label]) => (
//             <button
//               key={key}
//               type="button"
//               role="tab"
//               aria-selected={mobileTab === key}
//               onClick={() => setMobileTab(key)}
//               className={`h-8 rounded-md text-[11px] font-medium transition ${
//                 mobileTab === key
//                   ? "bg-zinc-100 text-zinc-900 dark:bg-white/[0.08] dark:text-zinc-100"
//                   : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
//               }`}
//             >
//               {label}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* 3-COLUMN (desktop) / ONE TAB AT A TIME (mobile) */}
//       <div className={`grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-hidden p-3 sm:p-5 ${mobileTab === "test" ? "bg-zinc-100 dark:bg-transparent" : ""} lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)_minmax(300px,0.8fr)] lg:bg-transparent lg:p-4`}>
//         {/* LEFT */}
//         <div className={`thin-scroll ${mobileTab === "config" ? "flex" : "hidden"} h-full min-h-0 flex-col gap-3 overflow-y-auto pb-4 lg:flex lg:pr-2`}>
//           <div className="relative flex flex-col gap-2 lg:flex-row lg:flex-nowrap lg:items-center lg:gap-1.5">
//             {/* Model */}
//             <div className="relative flex w-full items-center gap-2 lg:w-auto lg:min-w-0 lg:shrink lg:gap-1">
//               <button onClick={() => setShowModelPicker((v) => !v)} className={`${pillBtn} min-w-0 flex-1 lg:flex-initial`}>
//                 <span className="min-w-0 max-w-[160px] truncate">{model || "Select model"}</span>
//                 <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
//                 <HelpCircle size={13} className="text-zinc-400 lg:hidden" />
//               </button>
//               <button
//                 onClick={() => setShowProviderSettings((v) => !v)}
//                 className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition lg:h-8 lg:w-8 ${
//                   showProviderSettings
//                     ? "border-cyan-500/50 bg-cyan-500/[0.08] text-cyan-600 dark:text-cyan-400"
//                     : "border-black/[0.08] bg-white text-zinc-500 dark:border-white/[0.08] dark:bg-[#101012]"
//                 }`}
//               >
//                 <SlidersHorizontal size={12} />
//               </button>
//               {showModelPicker && (
//                 <ModelDropdown
//                   models={models}
//                   current={model}
//                   onSelect={(id) => {
//                     setModel(id);
//                     setShowModelPicker(false);
//                   }}
//                   onClose={() => setShowModelPicker(false)}
//                 />
//               )}
//               {showProviderSettings && (
//                 <AIProviderSettings
//                   temperature={temperature}
//                   onTemperatureChange={setTemperature}
//                   onClose={() => setShowProviderSettings(false)}
//                 />
//               )}
//             </div>

//             {/* Voice */}
//             <div className="relative flex w-full items-center gap-1 lg:w-auto lg:min-w-0 lg:shrink">
//               <button onClick={() => setShowVoicePicker(true)} disabled={testStatus !== "idle"} className={`${pillBtn} lg:min-w-0 disabled:opacity-50`}>
//                 <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400 text-[9px] font-bold text-slate-900 lg:h-4 lg:w-4 lg:text-[8px]">
//                   {String(voiceLabel)[0]?.toUpperCase()}
//                 </span>
//                 <span className="min-w-0 truncate">{voiceLabel}</span>
//                 <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
//                 <HelpCircle size={13} className="text-zinc-400 lg:hidden" />
//               </button>
//             </div>

//             {/* Memory */}
//             <div className="relative w-full lg:w-auto lg:shrink-0">
//               <button onClick={() => setShowMemoryMenu((v) => !v)} className={pillBtn}>
//                 <span>Memory</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//                 <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
//               </button>
//               {showMemoryMenu && (
//                 <ToggleMenu
//                   onSelect={(v) => { setMemoryEnabled(v === "Enable"); setShowMemoryMenu(false); }}
//                   onClose={() => setShowMemoryMenu(false)}
//                   selected={memoryEnabled ? "Enable" : "Disable"}
//                 />
//               )}
//             </div>

//             {/* Emotion */}
//             <div className="relative w-full lg:w-auto lg:shrink-0">
//               <button onClick={() => setShowEmotionMenu((v) => !v)} className={pillBtn}>
//                 <span>Emotion</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//                 <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
//               </button>
//               {showEmotionMenu && (
//                 <ToggleMenu
//                   onSelect={(v) => { setEmotionEnabled(v === "Enable"); setShowEmotionMenu(false); }}
//                   onClose={() => setShowEmotionMenu(false)}
//                   selected={emotionEnabled ? "Enable" : "Disable"}
//                 />
//               )}
//             </div>

//             {/* Accent (desktop: the dropdown is anchored to the whole row so it lines up with the column's right edge) */}
//             <div className="relative w-full lg:static lg:w-auto lg:shrink-0">
//               <button onClick={() => setShowAccentPanel((v) => !v)} className={pillBtn}>
//                 <span>Accent</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//                 <span className="text-zinc-500">
//                   <span className="lg:hidden">{accentLabel || "None"}</span>
//                   <span className="hidden lg:inline">{String(accentLabel)[0]}.</span>
//                 </span>
//                 <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
//               </button>
//               {showAccentPanel && (
//                 <AccentPanel
//                   accents={catalog.accents}
//                   languages={catalog.languages}
//                   current={accent}
//                   selectedLanguage={selectedLanguage}
//                   onSelect={handleAccentSelect}
//                   onLanguageSelect={setSelectedLanguage}
//                   loading={catalogLoading}
//                   onClose={() => setShowAccentPanel(false)}
//                 />
//               )}
//             </div>
//           </div>

//           {/* Welcome Message */}
//           <div className="rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
//             <button onClick={() => setWelcomeOpen((v) => !v)} className="flex w-full items-center justify-between px-4 py-3">
//               <div className="flex items-center gap-2">
//                 <MessageSquare size={12} className="text-zinc-500" />
//                 <span className="text-xs font-medium">Welcome Message</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//               </div>
//               {welcomeOpen ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
//             </button>
//             {welcomeOpen && (
//               <div className="border-t border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
//                 <select value={welcomeMode} onChange={(e) => { setWelcomeMode(e.target.value); setWelcomeError(""); }}
//                   className="h-9 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[12px] dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
//                 >
//                   <option>User speaks first</option>
//                   <option>Agent speaks first</option>
//                   <option>Silent</option>
//                 </select>
//                 <textarea
//                   value={welcomeMessage}
//                   onChange={(e) => { setWelcomeMessage(e.target.value); if (welcomeError) setWelcomeError(""); }}
//                   rows={3}
//                   disabled={welcomeMode === "Silent"}
//                   required={welcomeMode !== "Silent"}
//                   aria-invalid={Boolean(welcomeError)}
//                   placeholder="Enter the welcome message..."
//                   className={`mt-3 w-full resize-y rounded-lg border bg-white px-3 py-2.5 text-[12px] text-zinc-800 outline-none placeholder:text-zinc-400 disabled:opacity-50 dark:bg-[#0e0f12] dark:text-zinc-100 ${
//                     welcomeError
//                       ? "border-red-500 focus:border-red-500 dark:border-red-500"
//                       : "border-black/[0.08] dark:border-white/[0.08]"
//                   }`}
//                 />
//                 {welcomeError && <p className="mt-1.5 text-[11px] text-red-500">{welcomeError}</p>}
//               </div>
//             )}
//           </div>

//           {/* System Prompt */}
//           <div className="flex min-h-[260px] flex-1 flex-col overflow-hidden rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
//             <div className="flex flex-col items-start gap-2 border-b border-black/[0.06] px-4 py-2.5 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between dark:border-white/[0.06]">
//               <div className="flex items-center gap-2">
//                 <div className="flex items-center gap-1">
//                   <span className="h-2 w-2 rounded-full bg-red-400" />
//                   <span className="h-2 w-2 rounded-full bg-amber-400" />
//                   <span className="h-2 w-2 rounded-full bg-emerald-400" />
//                 </div>
//                 <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">System Prompt</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//               </div>
//               <div className="flex flex-wrap items-center gap-1.5">
//                 <div className="relative">
//                   <button
//                     onClick={() => setShowTimezonePicker((v) => !v)}
//                     className="flex items-center gap-1 rounded-md border border-black/[0.08] px-2 py-1 text-[10px] font-medium text-cyan-600 dark:border-white/[0.08] dark:text-cyan-400"
//                   >
//                     <Clock size={10} /> {timezone} <ChevronDown size={10} />
//                   </button>
//                   {showTimezonePicker && (
//                     <TimezonePicker current={timezone} onSelect={setTimezone} onClose={() => setShowTimezonePicker(false)} />
//                   )}
//                 </div>
//                 <span className="flex items-center gap-1 rounded-md border border-black/[0.08] px-2 py-1 text-[10px] text-zinc-600 dark:border-white/[0.08] dark:text-zinc-400">
//                   <span className="text-cyan-500">✱</span>
//                   <span className="lg:hidden">~{promptTokens} tokens</span>
//                   <span className="hidden lg:inline">≈{Math.ceil(systemPrompt.length / 4)} tokens</span>
//                 </span>
//                 <span className="hidden rounded-md border border-black/[0.08] px-2 py-1 text-[10px] text-zinc-600 lg:inline dark:border-white/[0.08] dark:text-zinc-400">
//                   {"{var}"} for variables
//                 </span>
//                 <span className="text-[10px] text-zinc-500 lg:hidden">{promptWords} / {MAX_PROMPT_WORDS} words</span>
//               </div>
//             </div>
//             <textarea
//               value={systemPrompt}
//               onChange={(e) => setSystemPrompt(e.target.value)}
//               placeholder="Type in a universal prompt for your agent, such as its role, conversational style, objective, etc."
//               className="min-h-0 flex-1 resize-none bg-transparent px-4 py-3 text-[13px] leading-relaxed outline-none placeholder:text-zinc-500 dark:text-zinc-200"
//             />
//           </div>
//         </div>

//         {/* MIDDLE */}
//         <div className={`thin-scroll ${mobileTab === "tools" ? "block" : "hidden"} h-full min-h-0 space-y-0 overflow-y-auto pb-4 lg:block lg:space-y-2.5 lg:pr-2`}>
//           {/* FUNCTIONS */}
//           <Section
//             icon={Braces}
//             title="Functions"
//             badge={String(functions.length)}
//             badgeTone="neutral"
//             extras={
//               <>
//                 <Compass size={14} className="text-cyan-600 dark:text-cyan-400" />
//                 <Info size={14} className="text-zinc-500 dark:text-zinc-400" />
//               </>
//             }
//             open={openSections.functions}
//             onToggle={() => toggleSection("functions")}
//           >
//             <div className="relative mb-3" ref={functionDropdownRef}>
//               <button ref={functionButtonRef} type="button" onClick={toggleFunctionDropdown} className={btnPrimary}>
//                 <Plus size={12} />
//                 Add Function
//                 <ChevronDown size={12} className={`transition-transform ${showFunctionDropdown ? "rotate-180" : ""}`} />
//               </button>

//               <AnimatePresence>
//                 {showFunctionDropdown && functionMenuPos && (
//                   <motion.div
//                     initial={{ opacity: 0, y: -6, scale: 0.98 }}
//                     animate={{ opacity: 1, y: 0, scale: 1 }}
//                     exit={{ opacity: 0, y: -4, scale: 0.98 }}
//                     transition={{ type: "spring", stiffness: 400, damping: 28 }}
//                     style={{ position: "fixed", width: 320, ...functionMenuPos }}
//                     className="z-[70] overflow-y-auto rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]"
//                   >
//                     {functionOptions.map((option, index) => {
//                       const Icon = option.icon;
//                       return (
//                         <button
//                           key={option.id}
//                           type="button"
//                           onClick={() => handleSelectFunctionType(option.id)}
//                           className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04] ${
//                             index !== functionOptions.length - 1 ? "border-b border-black/[0.05] dark:border-white/[0.05]" : ""
//                           }`}
//                         >
//                           <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/[0.08] bg-black/[0.02] dark:border-white/[0.08] dark:bg-white/[0.03]">
//                             <Icon size={15} className="text-zinc-600 dark:text-zinc-300" />
//                           </div>
//                           <div className="min-w-0 flex-1">
//                             <p className="text-[13.5px] font-semibold text-zinc-900 dark:text-zinc-100">{option.title}</p>
//                             <p className="mt-0.5 text-[12px] leading-snug text-zinc-500">{option.description}</p>
//                           </div>
//                         </button>
//                       );
//                     })}
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </div>

//             <div className="mb-3 flex h-9 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-3 dark:border-white/[0.08] dark:bg-[#0e0f12]">
//               <Search size={13} className="shrink-0 text-zinc-500" />
//               <input
//                 type="text"
//                 value={functionSearch}
//                 onChange={(e) => setFunctionSearch(e.target.value)}
//                 placeholder="Search functions..."
//                 className="min-w-0 flex-1 bg-transparent text-[12px] text-zinc-800 outline-none placeholder:text-zinc-500 dark:text-zinc-200"
//               />
//               {functionSearch && (
//                 <button type="button" onClick={() => setFunctionSearch("")} className="shrink-0 rounded-full p-0.5 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-600 dark:hover:bg-white/[0.08] dark:hover:text-zinc-300">
//                   <X size={12} />
//                 </button>
//               )}
//             </div>

//             {functions.length === 0 ? (
//               <EmptyBox>No functions available yet.</EmptyBox>
//             ) : filteredFunctions.length === 0 ? (
//               <EmptyBox>
//                 No functions match "<span className="font-semibold text-zinc-700 dark:text-zinc-300">{functionSearch}</span>"
//               </EmptyBox>
//             ) : (
//               <div className="space-y-2">
//                 {filteredFunctions.map((fn) => {
//                   const isEnabled = fn.enabled !== false;
//                   const busy = fnBusyId === fn.id;
//                   return (
//                     <div
//                       key={fn.id}
//                       className={`rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 transition dark:border-white/[0.06] dark:bg-white/[0.02] ${busy ? "opacity-60" : ""}`}
//                     >
//                       <div className="flex items-start justify-between gap-2">
//                         <div className="min-w-0 flex-1">
//                           <div className="flex items-center gap-1.5">
//                             <Wrench size={13} className="shrink-0 text-zinc-500" />
//                             <p className="truncate text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{fn.name}</p>
//                             <Info size={12} className="shrink-0 text-zinc-400" />
//                           </div>
//                           {fn.description && (
//                             <p className="mt-1 truncate text-[11px] text-zinc-400 dark:text-zinc-500" title={fn.description}>
//                               {fn.description}
//                             </p>
//                           )}
//                         </div>
//                         <div className="flex shrink-0 items-center gap-2.5">
//                           <button
//                             type="button"
//                             onClick={() => handleEditFunction(fn)}
//                             disabled={busy}
//                             aria-label="Edit function"
//                             className="rounded-md p-1 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-700 disabled:opacity-50 dark:hover:bg-white/[0.06] dark:hover:text-zinc-200"
//                           >
//                             <Pencil size={13} />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDeleteTarget(fn)}
//                             disabled={busy}
//                             aria-label="Delete function"
//                             className="rounded-md p-1 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500 disabled:opacity-50"
//                           >
//                             <Trash2 size={13} />
//                           </button>
//                           <Switch value={isEnabled} onChange={() => handleToggleFunction(fn)} size="sm" />
//                         </div>
//                       </div>
//                       <div className="mt-2 flex flex-wrap items-center gap-1.5">
//                         <span className="rounded-md border border-black/[0.08] bg-white px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-wide text-zinc-500 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-400">
//                           {functionTypeLabel(fn.type)}
//                         </span>
//                         <span className="rounded-md bg-cyan-500/10 px-1.5 py-0.5 text-[9.5px] font-semibold text-cyan-600 dark:text-cyan-400">
//                           Agent
//                         </span>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             )}
//           </Section>

//           {/* CALENDARS */}
//           <Section icon={Calendar} title="Calendars" open={openSections.calendars} onToggle={() => toggleSection("calendars")}>
//             <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
//               <Globe size={12} className="text-zinc-500" />
//               Calendar Time Zone
//               <HelpCircle size={11} className="text-zinc-400" />
//             </p>
//             <select value={calendarTimezone} onChange={(e) => setCalendarTimezone(e.target.value)} className={`${inputCls} mb-3`}>
//               {TIMEZONES.map((tz) => (<option key={tz} value={tz}>{tz}</option>))}
//             </select>

//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Select a calendar integration. Only one can be active at a time.
//             </p>

//             <div className="space-y-2">
//               <RadioOption label="GoHighLevel (GHL)" sub="GoHighLevel / Lead Connector calendar" name="calendar" value="ghl" selected={selectedCalendar} onSelect={setSelectedCalendar} />
//               <RadioOption label="Cal.com" sub="Cal.com appointment scheduling" name="calendar" value="calcom" selected={selectedCalendar} onSelect={setSelectedCalendar} />
//             </div>
//             {selectedCalendar && (
//               <button type="button" onClick={() => setSelectedCalendar("")} className="mt-2 text-[11px] text-zinc-500 underline">
//                 Clear selection
//               </button>
//             )}
//           </Section>

//           {/* CRM SYNC */}
//           <Section icon={RefreshCw} title="CRM Sync" badge="Connect a CRM to sync leads" open={openSections.crm} onToggle={() => toggleSection("crm")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Pick the CRM that should receive leads from this agent. Only one provider can be selected.
//             </p>
//             <div className="space-y-2">
//               <ToggleRow label="Salesforce" sub="Sync leads to Salesforce" badge="NOT CONNECTED" value={salesforce} onChange={(v) => { setSalesforce(v); if (v) setGohighlevel(false); }} />
//               <ToggleRow label="GoHighLevel" sub="Sync leads to GoHighLevel / Lead Connector" badge="NOT CONNECTED" value={gohighlevel} onChange={(v) => { setGohighlevel(v); if (v) setSalesforce(false); }} />
//             </div>
//           </Section>

//           {/* KNOWLEDGE BASE */}
//           <Section icon={BookOpen} title="Knowledge Base" open={openSections.knowledge} onToggle={() => toggleSection("knowledge")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">Select a knowledge base for this agent</p>
//             <div className="space-y-3 rounded-lg border border-black/[0.08] bg-white p-3 dark:border-white/[0.10] dark:bg-white/[0.02]">
//               <label className="block text-[12px] font-medium text-zinc-700 dark:text-zinc-300">Select Knowledge Base</label>
//               {knowledgeBasesLoading ? (
//                 <p className="text-[12px] text-zinc-500">Loading knowledge bases...</p>
//               ) : knowledgeBases.length === 0 ? (
//                 <p className="text-[12px] text-zinc-500">No knowledge bases found. Create one first.</p>
//               ) : (
//                 <div className="max-h-48 space-y-2 overflow-y-auto">
//                   {knowledgeBases.map((kb) => (
//                     <label key={kb.id} className="flex cursor-pointer items-start gap-2 rounded-lg border border-black/[0.06] p-2.5 text-[12px] dark:border-white/[0.08]">
//                       <input
//                         type="checkbox"
//                         checked={selectedKnowledgeBaseIds.includes(kb.id)}
//                         onChange={(e) =>
//                           setSelectedKnowledgeBaseIds((cur) => (e.target.checked ? [...cur, kb.id] : cur.filter((id) => id !== kb.id)))
//                         }
//                         className="mt-0.5 accent-cyan-500"
//                       />
//                       <span className="min-w-0 flex-1">
//                         <span className="block font-medium text-zinc-800 dark:text-zinc-200">{kb.name}</span>
//                         <span className="block truncate text-zinc-500">{kb.description || "No description"}</span>
//                       </span>
//                     </label>
//                   ))}
//                 </div>
//               )}
//               <button type="button" onClick={() => navigate("/knowledge-base")} className={btnGhost}>
//                 <ExternalLink size={13} /> Manage Knowledge Bases
//               </button>
//             </div>
//           </Section>

//           {/* SPEECH SETTINGS */}
//           <Section icon={Mic2} title="Speech Settings" open={openSections.speech} onToggle={() => toggleSection("speech")}>
//             <Label>Transcription Language</Label>
//             <select value={transcriptionLanguage} onChange={(e) => setTranscriptionLanguage(e.target.value)} className={`${inputCls} mb-4`}>
//               <option value="auto">Auto-detect (default)</option>
//               {catalog.languages.filter((language) => language.id !== "auto").map((language) => (
//                 <option key={language.id} value={language.id}>{language.label}</option>
//               ))}
//             </select>

//             <Label>Background Sound</Label>
//             <select value={backgroundSound} onChange={(e) => setBackgroundSound(e.target.value)} className={`${inputCls} mb-4 capitalize`}>
//               {BACKGROUND_SOUNDS.map((s) => (<option key={s} value={s}>{s}</option>))}
//             </select>

//             <SliderRow label="Interruption Sensitivity" value={interruptionSensitivity} min={0} max={1} step={0.1} display={interruptionSensitivity.toFixed(1)} onChange={setInterruptionSensitivity} />
//             <SliderRow label="Speech Speed" value={speechSpeed} min={0.5} max={2} step={0.1} display={speechSpeed.toFixed(1)} onChange={setSpeechSpeed} />

//             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Reminder Message Frequency</p>
//               <p className="mt-0.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">Control how often AI sends a reminder message.</p>

//               <div className="mt-4 flex items-center gap-3">
//                 <input type="number" min="1" value={reminderSeconds} onChange={(e) => setReminderSeconds(Number(e.target.value))} className={`${inputCls} !w-[80px]`} />
//                 <span className="text-[12px] text-zinc-500 dark:text-zinc-400">seconds</span>
//                 <input type="number" min="0" value={reminderTimes} onChange={(e) => setReminderTimes(Number(e.target.value))} className={`${inputCls} !w-[70px]`} />
//                 <span className="text-[12px] text-zinc-500 dark:text-zinc-400">times</span>
//               </div>

//               <p className="mb-2 mt-4 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">Reminder Message</p>
//               <textarea value={reminderMessage} onChange={(e) => setReminderMessage(e.target.value)} placeholder="Enter reminder message..." rows={4} className={textareaCls} />
//             </div>
//           </Section>

//           {/* CALL SETTINGS */}
//           <Section icon={Phone} title="Call Settings" open={openSections.call} onToggle={() => toggleSection("call")}>
//             <SwitchCard title="Voicemail detection" sub="Detect and handle voicemail automatically." value={voicemailDetection} onChange={setVoicemailDetection} />

//             <SwitchCard title="End call on silence" sub="End call when prolonged silence is detected." value={endOnSilence} onChange={setEndOnSilence}>
//               {endOnSilence && (
//                 <SliderRow label="Silence timeout" value={silenceTimeout} min={5} max={30} step={1} display={`${silenceTimeout} s`} onChange={setSilenceTimeout} integer />
//               )}
//             </SwitchCard>

//             <div className={`mb-2 ${cardCls}`}>
//               <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Max duration</p>
//               <p className="mb-3 mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">Set a maximum call duration.</p>
//               <SliderRow label="Duration limit" value={durationLimit} min={5} max={60} step={1} display={`${durationLimit} min`} onChange={setDurationLimit} integer />
//             </div>

//             <SwitchCard title="Emergency fallback" sub="Transfer the call to a backup number on failure." value={emergencyFallback} onChange={setEmergencyFallback}>
//               {emergencyFallback && (
//                 <input value={emergencyNumber} onChange={(e) => setEmergencyNumber(e.target.value)} placeholder="+919876543210" className={inputCls} />
//               )}
//             </SwitchCard>

//             <div className="rounded-lg border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <button type="button" onClick={() => setAdvancedOpen((v) => !v)} className="flex w-full items-center justify-between gap-2 px-3.5 py-3">
//                 <span className="flex items-center gap-1.5 text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
//                   Advanced <HelpCircle size={11} className="text-zinc-400" />
//                 </span>
//                 {advancedOpen ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
//               </button>
//               {advancedOpen && (
//                 <div className="border-t border-black/[0.06] px-3.5 pb-3.5 pt-3 dark:border-white/[0.06]">
//                   <SliderRow label="Ring duration" value={ringDuration} min={5} max={60} step={1} display={`${ringDuration} s`} onChange={setRingDuration} integer />
//                 </div>
//               )}
//             </div>
//           </Section>

//           {/* POST-CALL DATA EXTRACTION */}
//           <Section icon={BarChart3} title="Post-Call Data Extraction" open={openSections.postcall} onToggle={() => toggleSection("postcall")}>
//             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <div className="flex items-start justify-between gap-3">
//                 <div className="min-w-0 flex-1">
//                   <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Post Call Data Retrieval</p>
//                   <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">Define the information you need to extract from the call.</p>
//                 </div>
//                 <div className="flex shrink-0 items-center gap-2">
//                   <button type="button" onClick={handleCopyExtraction} className={btnGhost}><ClipboardCopy size={12} />Copy</button>
//                   <button type="button" onClick={handlePasteExtraction} className={btnGhost}><ClipboardPaste size={12} />Paste</button>
//                 </div>
//               </div>

//               {extractionFields.length === 0 ? (
//                 <p className="mt-4 text-[12px] text-zinc-500 dark:text-zinc-400">No fields yet. Add one below.</p>
//               ) : (
//                 <div className="mt-4 space-y-2">
//                   {extractionFields.map((field) => {
//                     const typeMeta = EXTRACTION_FIELD_TYPES.find((t) => t.id === field.type);
//                     const TypeIcon = typeMeta?.icon || Equal;
//                     return (
//                       <div key={field.id} className="flex items-center gap-3 rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
//                         <TypeIcon size={14} className="shrink-0 text-zinc-500" />
//                         <div className="min-w-0 flex-1">
//                           <p className="truncate font-mono text-[12.5px] font-medium text-zinc-800 dark:text-zinc-200" title={field.name}>{field.name}</p>
//                           {field.description && (
//                             <p className="mt-0.5 truncate text-[11px] text-indigo-500 dark:text-indigo-400" title={field.description}>{field.description}</p>
//                           )}
//                         </div>
//                         <div className="flex shrink-0 items-center gap-1">
//                           <button
//                             type="button"
//                             onClick={() => openExtractionModal(field.type, field)}
//                             aria-label="Edit field"
//                             className="rounded-md p-1.5 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-700 dark:hover:bg-white/[0.06] dark:hover:text-zinc-200"
//                           >
//                             <Pencil size={13} />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleRemoveExtractionField(field.id)}
//                             aria-label="Delete field"
//                             className="rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500"
//                           >
//                             <Trash2 size={13} />
//                           </button>
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               )}

//               <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">
//                 <div className="relative" ref={addFieldRef}>
//                   <button type="button" onClick={() => setShowAddFieldDropdown((v) => !v)} className={btnGhost}>
//                     <Plus size={12} />Add
//                   </button>
//                   <AnimatePresence>
//                     {showAddFieldDropdown && (
//                       <motion.div
//                         initial={{ opacity: 0, y: 6, scale: 0.98 }}
//                         animate={{ opacity: 1, y: 0, scale: 1 }}
//                         exit={{ opacity: 0, y: 4, scale: 0.98 }}
//                         transition={{ type: "spring", stiffness: 400, damping: 28 }}
//                         className="absolute bottom-full left-0 z-50 mb-2 w-[220px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:border-white/[0.08] dark:bg-[#161618] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
//                       >
//                         {EXTRACTION_FIELD_TYPES.map((type) => {
//                           const Icon = type.icon;
//                           return (
//                             <button key={type.id} type="button" onClick={() => openExtractionModal(type.id)} className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13px] text-zinc-700 transition hover:bg-black/[0.03] dark:text-zinc-300 dark:hover:bg-white/[0.04]">
//                               <Icon size={14} className="text-zinc-500" />
//                               {type.label}
//                             </button>
//                           );
//                         })}
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>

//                 <div className="relative" ref={extractionModelRef}>
//                   <button type="button" onClick={() => setShowExtractionModelDropdown((v) => !v)} className={btnGhost}>
//                     <SlidersHorizontal size={12} className="text-zinc-500" />
//                     {extractionModel}
//                     <ChevronDown size={12} className="text-zinc-400" />
//                   </button>
//                   <AnimatePresence>
//                     {showExtractionModelDropdown && (
//                       <motion.div
//                         initial={{ opacity: 0, y: 6, scale: 0.98 }}
//                         animate={{ opacity: 1, y: 0, scale: 1 }}
//                         exit={{ opacity: 0, y: 4, scale: 0.98 }}
//                         transition={{ type: "spring", stiffness: 400, damping: 28 }}
//                         className="absolute bottom-full right-0 z-50 mb-2 w-[200px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:border-white/[0.08] dark:bg-[#161618] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
//                       >
//                         {EXTRACTION_MODELS.map((m) => (
//                           <button
//                             key={m}
//                             type="button"
//                             onClick={() => { setExtractionModel(m); setShowExtractionModelDropdown(false); }}
//                             className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04] ${
//                               extractionModel === m ? "font-semibold text-cyan-600 dark:text-cyan-400" : "text-zinc-700 dark:text-zinc-300"
//                             }`}
//                           >
//                             {m}
//                             {extractionModel === m && <Check size={13} className="text-cyan-500" />}
//                           </button>
//                         ))}
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               </div>
//             </div>
//           </Section>

//           {/* WEBHOOK SETTINGS */}
//           <Section icon={Webhook} title="Webhook Settings" open={openSections.webhook} onToggle={() => toggleSection("webhook")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Add webhook URLs to receive event notifications when calls are completed.
//             </p>

//             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <input type="text" value={webhookUrl} onChange={(e) => setWebhookUrl(e.target.value)} placeholder="Enter webhook URL" className={inputCls} />
//               <div className="mt-3 grid grid-cols-2 gap-3">
//                 <input type="text" value={webhookHeaderName} onChange={(e) => setWebhookHeaderName(e.target.value)} placeholder="Header name" className={inputCls} />
//                 <input type="text" value={webhookHeaderValue} onChange={(e) => setWebhookHeaderValue(e.target.value)} placeholder="Header value" className={inputCls} />
//               </div>
//               <div className="mt-3 flex items-center justify-between gap-3">
//                 <div className="flex items-center gap-2">
//                   <span className="text-[12px] text-zinc-600 dark:text-zinc-400">Retries</span>
//                   <input type="number" min="0" value={webhookRetries} onChange={(e) => setWebhookRetries(Number(e.target.value))} className={`${inputCls} !w-[80px]`} />
//                 </div>
//                 <button type="button" onClick={handleAddWebhook} className={`${btnPrimary} !px-4 !py-2.5 !text-[13px]`}>
//                   <Plus size={13} />Add
//                 </button>
//               </div>
//             </div>

//             {webhooks.length === 0 ? (
//               <div className="mt-3"><EmptyBox>No webhooks added yet. Add a URL above to get started.</EmptyBox></div>
//             ) : (
//               <div className="mt-3 space-y-2">
//                 {webhooks.map((wh) => (
//                   <div key={wh.id} className="flex items-center justify-between gap-3 rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
//                     <div className="min-w-0 flex-1">
//                       <p className="truncate text-[12px] font-semibold text-zinc-800 dark:text-zinc-200">{wh.url}</p>
//                       <p className="mt-0.5 text-[10px] text-zinc-500">
//                         {Object.keys(wh.headers).length > 0 && `${Object.keys(wh.headers).length} header(s) · `}
//                         Retries: {wh.retries}
//                       </p>
//                     </div>
//                     <button type="button" onClick={() => handleRemoveWebhook(wh.id)} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
//                       <Trash2 size={13} />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </Section>

//           {/* PROMPT VARIABLES */}
//           <div>
//             <Section icon={Variable} title="Prompt Variables" badge={String(promptVars.length)} open={openSections.vars} onToggle={() => toggleSection("vars")}>
//               <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//                 Use these in the system prompt as {"{key}"}, e.g. {"{hospital_name}"}.
//               </p>
//               <div className="space-y-2">
//                 {promptVars.map((v, i) => (
//                   <div key={i} className="flex items-center gap-2">
//                     <input
//                       value={v.key}
//                       onChange={(e) => setPromptVars((prev) => prev.map((x, idx) => (idx === i ? { ...x, key: e.target.value } : x)))}
//                       placeholder="key"
//                       className={`${inputCls} !w-[40%]`}
//                     />
//                     <input
//                       value={v.value}
//                       onChange={(e) => setPromptVars((prev) => prev.map((x, idx) => (idx === i ? { ...x, value: e.target.value } : x)))}
//                       placeholder="value"
//                       className={inputCls}
//                     />
//                     <button type="button" onClick={() => setPromptVars((prev) => prev.filter((_, idx) => idx !== i))} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
//                       <Trash2 size={13} />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//               <button type="button" onClick={() => setPromptVars((prev) => [...prev, { key: "", value: "" }])} className={`${btnGhost} mt-3`}>
//                 <Plus size={12} />Add variable
//               </button>
//             </Section>
//           </div>
//         </div>

//         {/* RIGHT — TEST AGENT */}
//         <div className={`thin-scroll ${mobileTab === "test" ? "flex" : "hidden"} h-full min-h-0 flex-col ${testStatus === "idle" ? "overflow-y-auto pb-4" : "overflow-hidden"} rounded-xl border border-black/[0.06] bg-white lg:flex dark:border-white/[0.08] dark:bg-[#101012]`}>
//           <div className="flex shrink-0 items-center justify-between border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
//             <div className="flex items-center gap-2">
//               <Mic size={13} className="text-cyan-500" />
//               <span className="text-xs font-semibold">Test Agent</span>
//               <HelpCircle size={12} className="text-cyan-500" />
//             </div>
//             <div className="flex items-center gap-2">
//               {testStatus === "live" && (
//                 <div className="flex items-center gap-2 text-[11px] font-medium text-zinc-500">
//                   <span className="relative flex h-2 w-2">
//                     <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
//                     <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
//                   </span>
//                   {formatElapsed(testElapsed)}
//                 </div>
//               )}
//             </div>
//           </div>

//           <div ref={audioContainerRef} className="hidden" />

//           {testStatus === "idle" ? (
//             <>
//               {/* Idle panel (same on mobile and desktop) */}
//               <div className="flex flex-col items-center px-5 py-10 text-center">
//                 <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-cyan-500/20 bg-cyan-500/[0.03]">
//                   <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/[0.08]">
//                     <Mic size={22} className="text-cyan-500" />
//                   </div>
//                 </div>
//                 <h4 className="mt-5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">Test your agent</h4>
//                 <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">Run a live call to test your agent's voice, prompt, and functions.</p>

//                 {!createdAgent && !isEditMode && (
//                   <p className="mt-3 text-[11px] text-amber-500">Save the agent first to enable testing.</p>
//                 )}

//                 <div className="mt-5 flex w-full items-start gap-2 rounded-lg border border-cyan-500/20 bg-cyan-500/[0.04] px-3 py-2.5 text-left">
//                   <HelpCircle size={12} className="mt-0.5 shrink-0 text-cyan-500 dark:text-cyan-400" />
//                   <p className="text-[11px] leading-relaxed text-cyan-700 dark:text-cyan-300">Please note memory is not supported in Webcall.</p>
//                 </div>

//                 {testError && (
//                   <p className="mt-3 w-full whitespace-pre-wrap rounded-lg border border-red-500/20 bg-red-500/[0.05] px-3 py-2 text-left text-[11px] text-red-500">
//                     {testError}
//                   </p>
//                 )}

//                 <button type="button" onClick={handleStartTest} className={`${btnPrimary} mt-5 !px-6 !py-2.5`}>
//                   <Mic size={13} /> Start Test
//                 </button>
//               </div>
//             </>
//           ) : (
//             <div className="flex min-h-0 flex-1 flex-col px-5 py-4" style={{ containerType: "size" }}>
//               <div className="flex shrink-0 flex-col items-center text-center">
//                 <CallVoiceOrb
//                   roomRef={roomRef}
//                   speaking={agentSpeaking}
//                   muted={testMuted}
//                   status={testStatus}
//                   theme={theme}
//                 />
//                 <h4 className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
//                   {testStatus === "connecting"
//                     ? "Connecting..."
//                     : testStatus === "ending"
//                       ? "Ending call..."
//                       : !testReady
//                         ? "Waiting for agent..."
//                         : agentSpeaking
//                           ? "Agent is speaking"
//                           : testMuted
//                             ? "Microphone muted"
//                             : "Listening..."}
//                 </h4>
//                 {testSession?.session_id && (
//                   <p className="mt-1 text-[10px] text-zinc-500">Session {testSession.session_id.slice(0, 8)}…</p>
//                 )}
//               </div>

//               <div className="mt-3 flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-black/[0.08] dark:border-white/[0.08]">
//                 <div className="border-b border-black/[0.06] px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-white/[0.06]">
//                   Live Transcript
//                 </div>
//                 <div className="thin-scroll min-h-0 flex-1 space-y-2 overflow-y-auto p-3">
//                   {testTranscript.length === 0 ? (
//                     <p className="text-[12px] text-zinc-500">Transcript will appear here as you talk.</p>
//                   ) : (
//                     testTranscript.map((line) => {
//                       const isAgent = line.role !== "user";
//                       return (
//                         <div key={line.id} className={`flex ${isAgent ? "justify-start" : "justify-end"}`}>
//                           <div
//                             className={`max-w-[85%] rounded-lg px-3 py-2 text-[12px] leading-snug transition-opacity ${
//                               isAgent
//                                 ? "bg-black/[0.05] text-zinc-800 dark:bg-white/[0.06] dark:text-zinc-200"
//                                 : "bg-cyan-500/[0.12] text-cyan-800 dark:text-cyan-200"
//                             } ${line.final ? "" : "italic opacity-60"}`}
//                           >
//                             {line.text}
//                             {line.interrupted && (
//                               <span className="ml-1.5 text-[10px] not-italic text-zinc-400">(interrupted)</span>
//                             )}
//                           </div>
//                         </div>
//                       );
//                     })
//                   )}
//                   <div ref={transcriptEndRef} />
//                 </div>
//               </div>

//               <div className="mt-3 flex shrink-0 items-center justify-center gap-3">
//                 <button
//                   type="button"
//                   onClick={handleToggleMute}
//                   disabled={testStatus !== "live"}
//                   className={`flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition disabled:opacity-50 ${
//                     testMuted
//                       ? "border-red-500/40 bg-red-500/[0.08] text-red-500"
//                       : "border-black/[0.08] bg-white text-zinc-700 hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]"
//                   }`}
//                 >
//                   {testMuted ? <MicOff size={13} /> : <Mic size={13} />}
//                   {testMuted ? "Unmute" : "Mute"}
//                 </button>
//                 <button
//                   type="button"
//                   onClick={handleEndTest}
//                   disabled={testStatus === "ending"}
//                   className="flex items-center gap-2 rounded-lg bg-red-500 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-red-400 disabled:opacity-60"
//                 >
//                   <PhoneOff size={13} /> End Call
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* END-OF-CALL FEEDBACK FORM */}
//       {feedbackTarget && (
//         <EndCallFeedback
//           target={feedbackTarget}
//           onClose={() => setFeedbackTarget(null)}
//         />
//       )}

//       {/* MODALS (add + edit share the same modals; `initial` pre-fills them in edit mode) */}
//       {activeModal === "end_call" && (
//         <EndCallModal key={editingFn?.id || "new"} initial={editingFn} saving={fnSaving} error={fnError} onClose={closeFunctionModal} onAddFunction={modalSaveHandler} />
//       )}
//       {activeModal === "transfer_call" && (
//         <TransferCallModal key={editingFn?.id || "new"} initial={editingFn} saving={fnSaving} error={fnError} onClose={closeFunctionModal} onAddFunction={modalSaveHandler} />
//       )}
//       {activeModal === "press_digit" && (
//         <IVRModal key={editingFn?.id || "new"} initial={editingFn} saving={fnSaving} error={fnError} onClose={closeFunctionModal} onAddFunction={modalSaveHandler} />
//       )}
//       {activeModal === "custom_function" && (
//         <CustomFunctionModal key={editingFn?.id || "new"} initial={editingFn} saving={fnSaving} error={fnError} onClose={closeFunctionModal} onAddFunction={modalSaveHandler} />
//       )}

//       {deleteTarget && (
//         <DeleteFunctionModal
//           name={deleteTarget.name}
//           deleting={fnBusyId === deleteTarget.id}
//           onCancel={() => setDeleteTarget(null)}
//           onConfirm={handleConfirmDelete}
//         />
//       )}

//       {extractionModal && (
//         <ExtractionFieldModal
//           key={extractionModal.field?.id || `new-${extractionModal.type}`}
//           type={extractionModal.type}
//           initial={extractionModal.field}
//           existingNames={extractionFields
//             .filter((f) => f.id !== extractionModal.field?.id)
//             .map((f) => String(f.name || "").trim().toLowerCase())}
//           onClose={closeExtractionModal}
//           onSave={handleSaveExtractionField}
//         />
//       )}

//       {showVoicePicker && (
//         <VoicePickerModal
//           current={voice}
//           voices={availableVoices}
//           loading={catalogLoading}
//           error={catalogError}
//           accents={catalog.accents}
//           accent={accent}
//           language={selectedLanguage}
//           languages={catalog.languages}
//           onAccentChange={handleAccentSelect}
//           onClose={() => setShowVoicePicker(false)}
//           onSelect={(v) => { setVoice(v); setShowVoicePicker(false); }}
//         />
//       )}
//     </div>
//   );
// }

// // ============================================================
// // FUNCTION MODALS
// // ============================================================

// const modalInput =
//   "h-10 w-full rounded-lg border border-black/[0.10] bg-white px-3 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.10] dark:bg-[#0f0f11] dark:text-zinc-200 dark:placeholder:text-zinc-600 dark:focus:border-cyan-500/50";
// const modalTextarea =
//   "w-full resize-none rounded-lg border border-black/[0.10] bg-white px-3 py-2.5 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.10] dark:bg-[#0f0f11] dark:text-zinc-200 dark:placeholder:text-zinc-600 dark:focus:border-cyan-500/50";

// function ModalShell({ title, subtitle, onClose, onSave, saveLabel = "Add Function", maxWidth = "max-w-[560px]", isEdit = false, saving = false, error = "", children }) {
//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
//       <div className={`flex max-h-[90vh] w-full ${maxWidth} flex-col overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-2xl dark:border-white/[0.08] dark:bg-[#18181b]`}>
//         <div className="flex items-start justify-between border-b border-black/[0.08] px-5 py-4 dark:border-white/[0.08]">
//           <div>
//             <h2 className="flex items-center gap-2 text-[18px] font-semibold text-zinc-900 dark:text-zinc-100">
//               {title}
//               {isEdit && <HelpCircle size={14} className="text-zinc-400" />}
//             </h2>
//             {subtitle && <p className="mt-1 text-[12px] text-zinc-500 dark:text-zinc-400">{subtitle}</p>}
//           </div>
//           <button onClick={onClose} className="text-xl text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200">×</button>
//         </div>
//         {error && (
//           <div role="alert" className="mx-5 mt-4 flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/[0.08] px-3 py-2.5 text-[12px] text-red-600 dark:text-red-400">
//             <Info size={14} className="mt-px shrink-0" />
//             <span className="min-w-0 flex-1 break-words">{error}</span>
//           </div>
//         )}
//         <div className="thin-scroll flex-1 space-y-4 overflow-y-auto p-5">{children}</div>
//         <div className="flex justify-end gap-2 border-t border-black/[0.08] px-5 py-3.5 dark:border-white/[0.08]">
//           <button onClick={onClose} className="rounded-lg border border-black/[0.08] px-4 py-2 text-[13px] text-zinc-600 hover:bg-black/[0.04] dark:border-white/[0.08] dark:text-zinc-400 dark:hover:bg-white/[0.05]">Cancel</button>
//           <button onClick={onSave} disabled={saving} className="rounded-lg bg-cyan-500 px-5 py-2 text-[13px] font-semibold text-white hover:bg-cyan-400 disabled:opacity-60 dark:text-slate-950">
//             {saving ? "Saving..." : saveLabel}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function MField({ label, required, children }) {
//   return (
//     <div>
//       <label className="mb-2 block text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">
//         {label} {required && <span className="text-red-400">*</span>}
//       </label>
//       {children}
//     </div>
//   );
// }

// function EndCallModal({ initial, saving, error, onClose, onAddFunction }) {
//   const isEdit = Boolean(initial);
//   const [formError, setFormError] = useState("");
//   const initCfg = asObj(initial?.configuration);
//   const [name, setName] = useState(initial?.name || "end_call");
//   const [description, setDescription] = useState(initial?.description || "");
//   const [executionMessage, setExecutionMessage] = useState(initCfg.execution_message || "");
//   const [onHold, setOnHold] = useState(Boolean(initCfg.on_hold));

//   const handleSave = () => {
//     setFormError("");
//     if (!name.trim()) return setFormError("Function name is required.");
//     if (!description.trim()) return setFormError("Description is required.");
//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "end_call",
//       description: description.trim(),
//       enabled: true,
//       configuration: {
//         ...(executionMessage.trim() ? { execution_message: executionMessage.trim() } : {}),
//         on_hold: onHold,
//       },
//     });
//   };

//   return (
//     <ModalShell
//       title={isEdit ? "Edit End Call" : "End Call"}
//       subtitle={isEdit ? "Update when the agent should end the call." : "Define when the agent should end the call."}
//       onClose={onClose}
//       onSave={handleSave}
//       saveLabel={isEdit ? "Save" : "Add Function"}
//       isEdit={isEdit}
//       saving={saving}
//       error={formError || error}
//     >
//       <MField label="Name" required>
//         <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
//       </MField>
//       <MField label="Description" required>
//         <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} placeholder="Describe when the assistant should call this function." className={`${modalTextarea} min-h-[106px]`} />
//       </MField>
//       <MField label="Execution Message">
//         <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while this function executes" className={modalInput} />
//       </MField>
//       <SwitchCard
//         title={<span className="flex items-center gap-1.5">On hold <HelpCircle size={11} className="text-zinc-400" /></span>}
//         sub="End the call when the participant puts it on hold."
//         value={onHold}
//         onChange={setOnHold}
//       />
//     </ModalShell>
//   );
// }

// function TransferCallModal({ initial, saving, error, onClose, onAddFunction }) {
//   const isEdit = Boolean(initial);
//   const [formError, setFormError] = useState("");
//   const initCfg = asObj(initial?.configuration);
//   const DYN_MARKER = "\n\nDynamic transfer instruction: ";
//   const [initDescription, initDynamicPrompt] = String(initial?.description || "Transfer the call to a human agent").split(DYN_MARKER);

//   const [name, setName] = useState(initial?.name || "transfer_call");
//   const [description, setDescription] = useState(initDescription);
//   const [executionMessage, setExecutionMessage] = useState(initCfg.execution_message || "");
//   const [transferMode, setTransferMode] = useState(initCfg.transfer_mode || "cold_transfer");
//   const [transferTo, setTransferTo] = useState(initCfg.transfer_to || "static");
//   const [phoneNumber, setPhoneNumber] = useState(initCfg.phone_number || "");
//   const [selectedCountry, setSelectedCountry] = useState(
//     COUNTRIES.find((c) => c.code === initCfg.country_code) || COUNTRIES[0]
//   );
//   const [prompt, setPrompt] = useState(initDynamicPrompt || "");
//   const [onHoldMusic, setOnHoldMusic] = useState(initCfg.on_hold_music !== false);

//   const handleSave = () => {
//     setFormError("");
//     if (!name.trim()) return setFormError("Function name is required.");
//     if (transferTo === "static") {
//       if (!phoneNumber.trim()) return setFormError("Please enter a phone number.");
//       if (!/^\d{6,15}$/.test(phoneNumber)) return setFormError("Enter a valid phone number (digits only).");
//     }
//     if (transferTo === "dynamic" && !prompt.trim()) return setFormError("Please enter a prompt.");

//     const finalDescription =
//       transferTo === "dynamic"
//         ? `${description.trim()}\n\nDynamic transfer instruction: ${prompt.trim()}`.slice(0, 1000)
//         : description.trim();

//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "transfer_call",
//       description: finalDescription,
//       enabled: true,
//       configuration: {
//         on_hold_music: onHoldMusic,
//         execution_message: executionMessage.trim() || null,
//         transfer_mode: transferMode,
//         transfer_to: transferTo,
//         country_code: selectedCountry.code,
//         ...(transferTo === "static" ? { phone_number: phoneNumber } : {}),
//       },
//     });
//   };

// const segBtn = (active) =>
//   `rounded-md px-4 py-2 text-[12px] font-semibold ${active ? "bg-white text-zinc-900 shadow-sm dark:bg-[#252529] dark:text-zinc-100 dark:shadow-none" : "text-zinc-500"}`;

//   return (
//     <ModalShell title={isEdit ? "Edit Transfer Call" : "Transfer Call"} onClose={onClose} onSave={handleSave} saveLabel="Save" maxWidth="max-w-[720px]" isEdit={isEdit} saving={saving} error={formError || error}>
//       <div className="grid grid-cols-[1fr_auto] items-end gap-4">
//         <MField label="Name" required>
//           <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
//         </MField>
//         <label className="mb-2 flex items-center gap-2 text-[13px] text-zinc-700 dark:text-zinc-300">
//           <input type="checkbox" checked={onHoldMusic} onChange={(e) => setOnHoldMusic(e.target.checked)} className="h-4 w-4 accent-cyan-500" />
//           On Hold Music
//         </label>
//       </div>

//       <MField label="Description">
//         <textarea value={description} maxLength={900} onChange={(e) => setDescription(e.target.value)} rows={2} className={modalTextarea} />
//       </MField>

//       <MField label="Execution Message">
//         <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while transferring" className={modalInput} />
//       </MField>

//       <MField label="Transfer Mode">
//         <div className="inline-flex rounded-lg border border-black/[0.08] bg-zinc-100 p-0.5 dark:border-white/[0.08] dark:bg-[#0b0b0d]">
//           <button type="button" onClick={() => setTransferMode("cold_transfer")} className={segBtn(transferMode === "cold_transfer")}>Cold Transfer</button>
//           <button type="button" onClick={() => setTransferMode("warm_transfer")} className={segBtn(transferMode === "warm_transfer")}>Warm Transfer</button>
//         </div>
//       </MField>

//       <MField label="Transfer To">
//         <div className="mb-3 inline-flex rounded-lg border border-black/[0.08] bg-zinc-100 p-0.5 dark:border-white/[0.08] dark:bg-[#0b0b0d]">
//           {["static", "dynamic"].map((t) => (
//             <button key={t} type="button" onClick={() => setTransferTo(t)} className={`${segBtn(transferTo === t)} capitalize`}>{t}</button>
//           ))}
//         </div>

//         {transferTo === "static" ? (
//           <div className="flex h-10 overflow-hidden rounded-lg border border-black/[0.10] bg-white dark:border-white/[0.10] dark:bg-[#0b0b0d]">
//             <select
//               value={selectedCountry.iso}
//               onChange={(e) => setSelectedCountry(COUNTRIES.find((c) => c.iso === e.target.value))}
//               className="w-[125px] shrink-0 border-r border-black/[0.08] bg-white px-3 text-[12px] text-zinc-700 outline-none dark:border-white/[0.08] dark:bg-[#0b0b0d] dark:text-zinc-300"
//             >
//               {COUNTRIES.map((c) => (<option key={c.iso} value={c.iso}>{c.iso} {c.code}</option>))}
//             </select>
//             <input
//               type="tel"
//               value={phoneNumber}
//               maxLength={15}
//               onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 15))}
//               placeholder="Enter destination number"
//               className="min-w-0 flex-1 bg-transparent px-3 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 dark:text-zinc-200 dark:placeholder:text-zinc-600"
//             />
//           </div>
//         ) : (
//           <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Ask the user which number to transfer to" rows={4} className={modalTextarea} />
//         )}
//       </MField>
//     </ModalShell>
//   );
// }

// function IVRModal({ initial, saving, error, onClose, onAddFunction }) {
//   const isEdit = Boolean(initial);
//   const [formError, setFormError] = useState("");
//   const initCfg = asObj(initial?.configuration);
//   const [name, setName] = useState(initial?.name || "press_digit");
//   const [description, setDescription] = useState(initial ? initial.description || "" : "Press a digit to navigate the IVR menu");
//   const [digit, setDigit] = useState(initCfg.digit || "1");
//   const [pauseDetectionDelay, setPauseDetectionDelay] = useState(initCfg.pause_detection_delay_ms ?? 1000);

//   const handleSave = () => {
//     setFormError("");
//     if (!name.trim()) return setFormError("Function name is required.");
//     if (!/^[0-9*#]$/.test(digit)) return setFormError("Digit must be a single character: 0-9, * or #.");
//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "press_digit",
//       description: description.trim(),
//       enabled: true,
//       configuration: {
//         digit,
//         pause_detection_delay_ms: Math.min(60000, Math.max(0, Number(pauseDetectionDelay) || 0)),
//       },
//     });
//   };

//   return (
//     <ModalShell
//       title={isEdit ? "Edit IVR / Press Digit" : "IVR / Press Digit"}
//       subtitle="Configure the digit-press IVR navigation function."
//       onClose={onClose}
//       onSave={handleSave}
//       saveLabel={isEdit ? "Save" : "Add Function"}
//       isEdit={isEdit}
//       saving={saving}
//       error={formError || error}
//     >
//       <MField label="Name" required>
//         <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
//       </MField>
//       <MField label="Description">
//         <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} rows={2} className={modalTextarea} />
//       </MField>
//       <div className="rounded-lg border border-black/[0.08] bg-zinc-50 p-4 dark:border-white/[0.08] dark:bg-[#1b1b1e]">
//         <p className="mb-4 text-[12px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Press Digit Config</p>
//         <MField label="Digit" required>
//           <input value={digit} maxLength={1} onChange={(e) => setDigit(e.target.value.slice(0, 1))} className={`${modalInput} !w-[80px] text-center`} />
//         </MField>
//         <div className="mt-4">
//           <MField label="Pause Detection Delay (ms)">
//             <input type="number" min="0" max="60000" value={pauseDetectionDelay} onChange={(e) => setPauseDetectionDelay(e.target.value)} className={modalInput} />
//           </MField>
//         </div>
//         <p className="mt-2 text-[11px] text-zinc-500">How long the agent waits after speaking before pressing a digit. Default: 1000ms.</p>
//       </div>
//     </ModalShell>
//   );
// }

// function CustomFunctionModal({ initial, saving, error, onClose, onAddFunction }) {
//   const isEdit = Boolean(initial);
//   const [formError, setFormError] = useState("");
//   const initCfg = asObj(initial?.configuration);
//   const [functionType, setFunctionType] = useState(initCfg.function_type || "custom");
//   const [method, setMethod] = useState(initCfg.method || "POST");
//   const [name, setName] = useState(initial?.name || "");
//   const [description, setDescription] = useState(initial?.description || "");
//   const [url, setUrl] = useState(initCfg.url || "");
//   const [executionMessage, setExecutionMessage] = useState(initCfg.execution_message || "");

//   const handleSave = () => {
//     setFormError("");
//     if (!name.trim()) return setFormError("Function name is required.");
//     if (!description.trim()) return setFormError("Description is required.");
//     if (functionType === "custom" && !url.trim()) return setFormError("Please enter the API URL.");

//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "custom_function",
//       description: description.trim(),
//       enabled: true,
//       configuration: {
//         function_type: functionType,
//         ...(functionType === "custom" ? { method, url: url.trim() } : {}),
//         ...(executionMessage.trim() ? { execution_message: executionMessage.trim() } : {}),
//       },
//     });
//   };

//   const typeBtn = (active) =>
//   `rounded-lg border px-4 py-2 text-[12px] font-semibold ${active ? "border-cyan-400 bg-cyan-400 text-slate-950" : "border-black/[0.10] text-zinc-600 dark:border-white/[0.10] dark:text-zinc-400"}`;

//   return (
//     <ModalShell
//       title={`${isEdit ? "Edit " : ""}${functionType === "custom" ? "Custom Function" : "Client Function"}`}
//       subtitle="Configure endpoint details and execution options."
//       onClose={onClose}
//       onSave={handleSave}
//       saveLabel="Save"
//       maxWidth="max-w-[720px]"
//       isEdit={isEdit}
//       saving={saving}
//       error={formError || error}
//     >
//       <div className="flex gap-2">
//         <button type="button" onClick={() => setFunctionType("custom")} className={typeBtn(functionType === "custom")}>Custom</button>
//         <button type="button" onClick={() => setFunctionType("client")} className={typeBtn(functionType === "client")}>Client Function</button>
//       </div>

//       <MField label="Name" required>
//         <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} placeholder="Enter function name" className={modalInput} />
//       </MField>
//       <MField label="Description" required>
//         <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Describe what this function does" className={modalTextarea} />
//       </MField>

//       {functionType === "custom" && (
//         <MField label="API Endpoint">
//           <div className="flex gap-2">
//             <select value={method} onChange={(e) => setMethod(e.target.value)} className="h-10 w-[150px] rounded-lg border border-black/[0.10] bg-white px-3 text-[12px] text-zinc-700 outline-none dark:border-white/[0.10] dark:bg-[#0b0b0d] dark:text-zinc-300">
//               {["GET", "POST", "PUT", "PATCH", "DELETE"].map((m) => (<option key={m}>{m}</option>))}
//             </select>
//             <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://api.example.com/endpoint" className={`${modalInput} flex-1`} />
//           </div>
//         </MField>
//       )}

//       <MField label="Execution Message">
//         <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while this function executes" className={modalInput} />
//       </MField>
//     </ModalShell>
//   );
// }

// // ============================================================
// // POST-CALL DATA EXTRACTION POPUP (Text / Selector / Yes-No / Number)
// // ============================================================
// const EXTRACTION_MODAL_PLACEHOLDERS = {
//   text: { name: "customer_name", description: "What is the customer's name?" },
//   selector: { name: "customer_type", description: "What type of customer is the user?" },
//   yes_no: { name: "appointment_booked", description: "Did the user book an appointment? This should be a yes/no question." },
//   number: { name: "user_age", description: "What is the user's age? This should be a numeric value." },
// };

// // Rows of inputs with a remove (x) button and a "+ Add" button (used for Choices and Format Examples)
// function ExtractionListEditor({ items, onChange, placeholder }) {
//   return (
//     <div className="space-y-2">
//       {items.map((value, i) => (
//         <div key={i} className="flex items-center gap-2">
//           <input
//             value={value}
//             onChange={(e) => onChange(items.map((x, idx) => (idx === i ? e.target.value : x)))}
//             placeholder={`${placeholder} ${i + 1}`}
//             className={`${modalInput} flex-1`}
//           />
//           <button
//             type="button"
//             aria-label="Remove"
//             onClick={() => onChange(items.filter((_, idx) => idx !== i))}
//             className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-700 dark:hover:bg-white/[0.06] dark:hover:text-zinc-200"
//           >
//             <X size={15} />
//           </button>
//         </div>
//       ))}
//       <button type="button" onClick={() => onChange([...items, ""])} className={btnGhost}>
//         <Plus size={12} /> Add
//       </button>
//     </div>
//   );
// }

// function ExtractionFieldModal({ type, initial, existingNames = [], onClose, onSave }) {
//   const meta = EXTRACTION_FIELD_TYPES.find((t) => t.id === type);
//   const TypeIcon = meta?.icon || Equal;
//   const ph = EXTRACTION_MODAL_PLACEHOLDERS[type] || EXTRACTION_MODAL_PLACEHOLDERS.text;

//   const [name, setName] = useState(initial?.name || "");
//   const [description, setDescription] = useState(initial?.description || "");
//   const [choices, setChoices] = useState(() => (initial?.choices?.length ? [...initial.choices] : [""]));
//   const [examples, setExamples] = useState(() => (Array.isArray(initial?.examples) ? [...initial.examples] : []));
//   const [error, setError] = useState("");

//   const clean = (list) => list.map((x) => String(x).trim()).filter(Boolean);

//   const handleSave = () => {
//     setError("");
//     const trimmed = name.trim();
//     if (!trimmed) return setError("Name is required.");
//     if (existingNames.includes(trimmed.toLowerCase())) return setError(`A field named "${trimmed}" already exists.`);
//     const cleanChoices = clean(choices);
//     if (type === "selector" && cleanChoices.length === 0) return setError("Add at least one choice.");
//     onSave({
//       type,
//       name: trimmed,
//       description: description.trim(),
//       choices: type === "selector" ? cleanChoices : [],
//       examples: type === "text" ? clean(examples) : [],
//     });
//   };

//   return (
//     <ModalShell
//       title={
//         <span className="flex items-center gap-2">
//           <TypeIcon size={16} className="text-zinc-500" />
//           {meta?.label || "Field"}
//         </span>
//       }
//       onClose={onClose}
//       onSave={handleSave}
//       saveLabel="Save"
//       maxWidth="max-w-[480px]"
//       error={error}
//     >
//       <MField label="Name">
//         <input
//           value={name}
//           maxLength={100}
//           onChange={(e) => setName(e.target.value)}
//           placeholder={ph.name}
//           className={`${modalInput} font-mono`}
//         />
//       </MField>

//       <MField label="Description">
//         <textarea
//           value={description}
//           maxLength={500}
//           onChange={(e) => setDescription(e.target.value)}
//           placeholder={ph.description}
//           rows={3}
//           className={`${modalTextarea} min-h-[96px]`}
//         />
//       </MField>

//       {type === "selector" && (
//         <MField label="Choices">
//           <ExtractionListEditor items={choices} onChange={setChoices} placeholder="Choice" />
//         </MField>
//       )}

//       {type === "text" && (
//         <MField label="Format Examples (Optional)">
//           <ExtractionListEditor items={examples} onChange={setExamples} placeholder="Example" />
//         </MField>
//       )}
//     </ModalShell>
//   );
// }

// // ============================================================
// // SMALL UI COMPONENTS
// // ============================================================

// function EmptyBox({ children }) {
//   return (
//     <div className="rounded-lg border border-dashed border-black/[0.12] px-4 py-5 text-center text-[12px] leading-relaxed text-zinc-500 dark:border-white/[0.10] dark:text-zinc-400">
//       {children}
//     </div>
//   );
// }

// function Label({ children }) {
//   return (
//     <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
//       {children}
//       <HelpCircle size={11} className="text-zinc-400" />
//     </p>
//   );
// }

// function DeleteFunctionModal({ name, deleting, onCancel, onConfirm }) {
//   return (
//     <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-4" onClick={deleting ? undefined : onCancel}>
//       <div
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="delete-function-title"
//         onClick={(e) => e.stopPropagation()}
//         className="w-full max-w-[440px] rounded-xl border border-black/[0.08] bg-white p-6 shadow-2xl dark:border-white/[0.08] dark:bg-[#18181b]"
//       >
//         <div className="flex items-start justify-between gap-4">
//           <h2 id="delete-function-title" className="text-[18px] font-semibold text-zinc-900 dark:text-zinc-100">Delete Function</h2>
//           <button
//             type="button"
//             aria-label="Close"
//             onClick={onCancel}
//             disabled={deleting}
//             className="rounded-md p-1 text-zinc-500 transition hover:bg-black/[0.05] hover:text-zinc-900 disabled:opacity-50 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
//           >
//             <X size={17} />
//           </button>
//         </div>
//         <p className="mt-4 text-[13px] text-zinc-600 dark:text-zinc-400">
//           Delete "{name}"? This action cannot be undone.
//         </p>
//         <div className="mt-6 flex justify-end gap-2.5">
//           <button
//             type="button"
//             onClick={onCancel}
//             disabled={deleting}
//             className="rounded-lg border border-black/[0.10] bg-white px-4 py-2 text-[13px] font-medium text-zinc-700 transition hover:bg-black/[0.03] disabled:opacity-50 dark:border-white/[0.10] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.05]"
//           >
//             Cancel
//           </button>
//           <button
//             type="button"
//             onClick={onConfirm}
//             disabled={deleting}
//             className="flex items-center gap-2 rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-[13px] font-medium text-red-600 transition hover:bg-red-100 disabled:opacity-60 dark:border-red-500/30 dark:bg-red-500/[0.10] dark:text-red-400 dark:hover:bg-red-500/[0.18]"
//           >
//             <Trash2 size={14} />
//             {deleting ? "Deleting..." : "Delete"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Toggle: the knob is pinned with left-0 so it always stays INSIDE the track
// // (previously it had no left offset, so the browser centered it and it overflowed when ON).
// function Switch({ value, onChange, size = "md" }) {
//   const small = size === "sm";
//   return (
//     <button
//       type="button"
//       role="switch"
//       aria-checked={Boolean(value)}
//       onClick={() => onChange(!value)}
//       className={`relative inline-flex shrink-0 items-center rounded-full transition-colors ${small ? "h-[22px] w-10" : "h-6 w-11"} ${value ? "bg-cyan-500" : "bg-zinc-300 dark:bg-zinc-600"}`}
//     >
//       <span
//         className={`pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-white shadow-sm transition-transform ${small ? "h-[18px] w-[18px]" : "h-5 w-5"} ${
//           value ? (small ? "translate-x-[20px]" : "translate-x-[22px]") : "translate-x-[2px]"
//         }`}
//       />
//     </button>
//   );
// }

// function SwitchCard({ title, sub, value, onChange, children }) {
//   return (
//     <div className={`mb-2 ${cardCls}`}>
//       <div className="flex items-center justify-between gap-3">
//         <div className="min-w-0 flex-1">
//           <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{title}</p>
//           <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">{sub}</p>
//         </div>
//         <Switch value={value} onChange={onChange} />
//       </div>
//       {children && <div className="mt-3 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">{children}</div>}
//     </div>
//   );
// }

// function SliderRow({ label, value, min, max, step, display, onChange, integer }) {
//   const pct = ((value - min) / (max - min)) * 100;
//   return (
//     <div className="mb-4">
//       <div className="mb-2 flex items-center justify-between">
//         <span className="text-[12px] font-medium text-zinc-700 dark:text-zinc-300">{label}</span>
//         <span className="text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">{display}</span>
//       </div>
//       <input
//         type="range" min={min} max={max} step={step} value={value}
//         onChange={(e) => onChange(integer ? parseInt(e.target.value, 10) : parseFloat(e.target.value))}
//         className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-cyan-500 dark:bg-zinc-800"
//         style={{ background: gradient(pct) }}
//       />
//     </div>
//   );
// }

// function AIProviderSettings({ temperature, onTemperatureChange, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[360px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       <div className="border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
//         <h3 className="text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">AI Provider Settings</h3>
//         <p className="mt-0.5 text-[11px] text-zinc-500">Configure response behavior.</p>
//       </div>
//       <div className="p-4">
//         <SliderRow label="Temperature" value={temperature} min={0} max={1} step={0.1} display={temperature.toFixed(1)} onChange={onTemperatureChange} />
//       </div>
//     </div>
//   );
// }

// function ToggleMenu({ selected, onSelect, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[180px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       {["Enable", "Disable"].map((option) => (
//         <button key={option} onClick={() => onSelect(option)} className={`flex w-full items-center gap-2 px-4 py-2.5 text-left text-[13px] ${selected === option ? "bg-cyan-500/[0.08] font-semibold text-cyan-600 dark:text-cyan-400" : "font-medium text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
//           <Check size={13} className={selected === option ? "text-cyan-500 dark:text-cyan-400" : "text-transparent"} />
//           {option}
//         </button>
//       ))}
//     </div>
//   );
// }

// function TimezonePicker({ current, onSelect, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 max-h-[280px] w-[240px] overflow-y-auto rounded-xl border border-black/[0.08] bg-white shadow-xl lg:left-auto lg:right-0 dark:border-white/[0.08] dark:bg-[#15161a]">
//       {TIMEZONES.map((tz) => (
//         <button key={tz} onClick={() => { onSelect(tz); onClose(); }} className={`flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] ${current === tz ? "bg-cyan-500/[0.08] font-semibold text-cyan-600 dark:text-cyan-400" : "font-medium text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
//           {current === tz && <Check size={11} className="text-cyan-500" />}
//           {tz}
//         </button>
//       ))}
//     </div>
//   );
// }

// function AccentPanel({ accents, languages, current, selectedLanguage, onSelect, onLanguageSelect, loading, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   const selectedAccent = accents.find((item) => item.id === current);
//   const allowedLanguages = selectedAccent?.languages || languages.map((item) => item.id);
//   // "Auto Detect" is always the first option; selecting any option deselects the others
//   const languageOptions = [
//     { id: AUTO_LANGUAGE_ID, label: AUTO_LANGUAGE_LABEL },
//     ...languages.filter((item) => item.id !== AUTO_LANGUAGE_ID && allowedLanguages.includes(item.id)),
//   ];
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 max-h-[400px] w-[290px] max-w-[calc(100vw-2rem)] overflow-y-auto lg:left-auto lg:right-0 rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       <div className="border-b border-black/[0.06] p-3 dark:border-white/[0.06]">
//         <p className="mb-2 text-[11px] font-semibold text-zinc-500">ACCENT</p>
//         {loading ? (
//           <p className="text-xs text-zinc-500">Loading catalog...</p>
//         ) : accents.length ? (
//           <div className="flex flex-wrap gap-1.5">
//             {accents.map((item) => (
//               <button type="button" key={item.id} onClick={() => onSelect(item.id)} className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium ${current === item.id ? "bg-cyan-500 text-white" : "bg-black/[0.04] text-zinc-600 dark:bg-white/[0.05] dark:text-zinc-400"}`}>
//                 {item.label}
//               </button>
//             ))}
//           </div>
//         ) : (
//           <p className="text-xs text-amber-600">No accents returned by /catalog.</p>
//         )}
//       </div>
//       <div className="p-3">
//         <p className="mb-2 text-[11px] font-semibold text-zinc-500">LANGUAGE</p>
//         {languageOptions.map((item) => (
//           <button type="button" key={item.id} onClick={() => onLanguageSelect(item.id)} className={`mb-1 flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[12px] ${selectedLanguage === item.id ? "border-cyan-500/40 bg-cyan-500/[0.05] text-cyan-600 dark:text-cyan-400" : "border-black/[0.06] text-zinc-700 dark:border-white/[0.08] dark:text-zinc-300"}`}>
//             <span className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border ${selectedLanguage === item.id ? "border-cyan-500 bg-cyan-500" : "border-zinc-300 dark:border-zinc-600"}`}>
//               {selectedLanguage === item.id && <Check size={9} className="text-white" strokeWidth={3} />}
//             </span>
//             {item.label}
//           </button>
//         ))}
//         {!loading && !languages.length && <p className="text-xs text-zinc-500">No languages available.</p>}
//       </div>
//     </div>
//   );
// }

// function ModelDropdown({ models, current, onSelect, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[280px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       <div className="max-h-[320px] overflow-y-auto py-1">
//         {models.length === 0 && <p className="px-4 py-3 text-[12px] text-zinc-500">No models available.</p>}
//         {models.map((m) => (
//           <button key={m.id} onClick={() => onSelect(m.id)} className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] ${current === m.id ? "bg-cyan-500/[0.08] text-cyan-600 dark:text-cyan-400" : "text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
//             <span className="flex items-center gap-2">
//               {current === m.id && <Check size={13} className="text-cyan-500" />}
//               <span className={current === m.id ? "font-semibold" : "font-medium"}>{m.id}</span>
//             </span>
//             {m.provider && <span className="text-[11px] text-zinc-400">{m.provider}</span>}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

// // ============================================================
// // SECTION / RADIO / TOGGLE ROW / VOICE PICKER
// // ============================================================

// // Mobile: flat row with a bottom divider (matches the mobile Tools list).
// // Desktop (lg): the original rounded card.
// // `extras` (optional) renders small icons next to the chevron (used by Functions).
// // When omitted, mobile shows a default compass + info icon pair.
// // `badgeTone="neutral"` renders the count badge in grey instead of cyan.
// function Section({ icon: Icon, title, badge, badgeTone, extras, open, onToggle, children }) {
//   const badgeCls =
//     badgeTone === "neutral"
//       ? "bg-black/[0.06] text-zinc-600 dark:bg-white/[0.08] dark:text-zinc-300"
//       : "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400";
//   return (
//     <div className="overflow-hidden border-b border-black/[0.06] dark:border-white/[0.08] lg:rounded-xl lg:border lg:bg-white lg:dark:bg-[#101012]">
//       <button onClick={onToggle} className="flex w-full items-center justify-between gap-2 px-1 py-3.5 lg:px-4 lg:py-3">
//         <div className="flex min-w-0 items-center gap-2.5 lg:gap-2">
//           <Icon size={14} className="shrink-0 text-zinc-500" />
//           <span className="text-[13px] font-medium lg:text-xs lg:font-semibold">{title}</span>
//           {badge && <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${badgeCls}`}>{badge}</span>}
//         </div>
//         <div className="flex shrink-0 items-center gap-2.5">
//           {extras ?? (
//             <span className="flex items-center gap-2.5 lg:hidden">
//               <Compass size={14} className="text-cyan-500" />
//               <Info size={14} className="text-zinc-400" />
//             </span>
//           )}
//           {open ? <ChevronUp size={14} className="shrink-0 text-zinc-400" /> : <ChevronDown size={14} className="shrink-0 text-zinc-400" />}
//         </div>
//       </button>
//       {open && <div className="border-t border-black/[0.06] px-1 py-3 lg:px-4 dark:border-white/[0.06]">{children}</div>}
//     </div>
//   );
// }

// function RadioOption({ label, sub, name, value, selected, onSelect }) {
//   return (
//     <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-black/[0.06] p-3 text-[12px] dark:border-white/[0.08]">
//       <input type="radio" name={name} checked={selected === value} onChange={() => onSelect(value)} className="mt-0.5 accent-cyan-500" />
//       <span className="min-w-0 flex-1">
//         <span className="block font-medium text-zinc-800 dark:text-zinc-200">{label}</span>
//         <span className="block text-zinc-500">{sub}</span>
//       </span>
//     </label>
//   );
// }

// function ToggleRow({ label, sub, badge, value, onChange }) {
//   return (
//     <div className="flex items-center justify-between gap-3 rounded-lg border border-black/[0.06] p-3 dark:border-white/[0.08]">
//       <div className="min-w-0 flex-1">
//         <div className="flex items-center gap-2">
//           <p className="text-[12px] font-medium text-zinc-800 dark:text-zinc-200">{label}</p>
//           {badge && <span className="rounded-full bg-black/[0.05] px-1.5 py-0.5 text-[9px] font-semibold text-zinc-500 dark:bg-white/[0.05]">{badge}</span>}
//         </div>
//         <p className="mt-0.5 text-[11px] text-zinc-500">{sub}</p>
//       </div>
//       <Switch value={value} onChange={onChange} />
//     </div>
//   );
// }

// // Preview languages supported by GET /catalog/voices/{id}/preview?language=...
// const PREVIEW_LANGUAGES = ["english", "hindi", "hinglish", "marathi"];


// function VoicePickerModal({ current, voices = [], loading, error, accents = [], accent, language, languages = [], onAccentChange, onClose, onSelect }) {
//   const [query, setQuery] = useState("");
//   const [filter, setFilter] = useState("All");

//   // Accent / preview-language dropdown
//   const [showAccentPanel, setShowAccentPanel] = useState(false);
//   const [previewLanguage, setPreviewLanguage] = useState(
//     language && language !== AUTO_LANGUAGE_ID ? language : "english"
//   );
//   const accentPanelRef = useRef(null);
//   useClickOutside(accentPanelRef, () => setShowAccentPanel(false));

//   // Language options come from the `languages` array of the voices
//   const voiceLanguageIds = [];
//   voices.forEach((item) => {
//     (item.languages || []).forEach((id) => {
//       if (id && id !== AUTO_LANGUAGE_ID && !voiceLanguageIds.includes(id)) voiceLanguageIds.push(id);
//     });
//   });
//   const languageIds = voiceLanguageIds.length ? voiceLanguageIds : PREVIEW_LANGUAGES;
//   const activeLanguage = languageIds.includes(previewLanguage) ? previewLanguage : languageIds[0];
//   const languageLabel = (id) =>
//     languages.find((item) => item.id === id)?.label || id.charAt(0).toUpperCase() + id.slice(1);
//   const accentLabel = accents.find((item) => item.id === accent)?.label || accent || "Accent";

//   const filtered = voices.filter((v) => {
//     const searchText = [v.name, v.id, v.gender, v.accent_label, v.accent, ...(v.languages || [])]
//       .filter(Boolean).join(" ").toLowerCase();
//     const matchesQuery = searchText.includes(query.trim().toLowerCase());
//     const gender = String(v.gender || "").toLowerCase();
//     const matchesGender = filter === "All" || gender === filter.toLowerCase();
//     return matchesQuery && matchesGender;
//   });

//   const [previewLoading, setPreviewLoading] = useState(null);
//   const [playingVoice, setPlayingVoice] = useState(null);
//   const audioRef = useRef(null);
//   const audioUrlRef = useRef(null);
//   const previewRequestRef = useRef(null);

//   const releaseAudio = () => {
//     const audio = audioRef.current;
//     audioRef.current = null;
//     if (audio) {
//       audio.onended = null;
//       audio.onerror = null;
//       audio.pause();
//       audio.removeAttribute("src");
//     }
//     if (audioUrlRef.current) {
//       URL.revokeObjectURL(audioUrlRef.current);
//       audioUrlRef.current = null;
//     }
//   };

//   const stopPreview = () => {
//     releaseAudio();
//     setPlayingVoice(null);
//   };

//   useEffect(() => {
//     return () => {
//       previewRequestRef.current?.abort();
//       previewRequestRef.current = null;
//       releaseAudio();
//     };
//   }, []);

//   // Changing the accent or language stops any preview that is still playing / loading
//   useEffect(() => {
//     previewRequestRef.current?.abort();
//     stopPreview();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [accent, previewLanguage]);

//   const handlePreview = async (v) => {
//     if (previewRequestRef.current) return;
//     if (playingVoice === v.id) {
//       stopPreview();
//       return;
//     }
//     stopPreview();

//     const token = getToken();
//     if (!token) {
//       toast.error("Please login again.");
//       return;
//     }

//     // GET /catalog/voices/{voice_id}/preview?language=marathi  (english is the backend default)
//     const voiceLanguages = Array.isArray(v.languages) ? v.languages : [];
//     const previewParams = {
//       language:
//         voiceLanguages.length && !voiceLanguages.includes(activeLanguage)
//           ? voiceLanguages[0]
//           : activeLanguage,
//     };

//     const controller = new AbortController();
//     previewRequestRef.current = controller;
//     setPreviewLoading(v.id);

//     try {
//       const response = await axios.get(
//         `${config.BASE_URL}/catalog/voices/${encodeURIComponent(v.id)}/preview`,
//         {
//           headers: { Authorization: `Bearer ${token}`, Accept: "audio/wav" },
//           params: previewParams,
//           responseType: "blob",
//           signal: controller.signal,
//           timeout: 45000,
//         }
//       );
//       if (controller.signal.aborted) return;

//       const blob = response.data;
//       if (!(blob instanceof Blob) || !blob.size || !blob.type.startsWith("audio/")) {
//         throw new Error("Invalid preview audio received.");
//       }
//       const url = URL.createObjectURL(blob);
//       audioUrlRef.current = url;
//       const audio = new Audio(url);
//       audioRef.current = audio;
//       audio.onended = () => {
//         if (audioRef.current === audio) stopPreview();
//       };
//       audio.onerror = () => {
//         if (audioRef.current === audio) {
//           stopPreview();
//           toast.error("Unable to play preview audio.");
//         }
//       };
//       setPlayingVoice(v.id);
//       await audio.play();
//     } catch (err) {
//       if (controller.signal.aborted) return;
//       stopPreview();
//       let message = "Unable to play voice preview.";
//       if (err.response?.data instanceof Blob) {
//         try {
//           const data = JSON.parse(await err.response.data.text());
//           if (typeof data.detail === "string") message = data.detail;
//           else if (typeof data.error?.message === "string") message = data.error.message;
//         } catch { /* Keep fallback message. */ }
//       } else if (err.message) {
//         message = err.message;
//       }
//       if (!controller.signal.aborted) toast.error(message);
//     } finally {
//       if (previewRequestRef.current === controller) {
//         previewRequestRef.current = null;
//         setPreviewLoading(null);
//       }
//     }
//   };

//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5">
//       <button type="button" aria-label="Close voice picker" className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-[2px]" onClick={onClose} />

//       <section role="dialog" aria-modal="true" aria-labelledby="voice-picker-title" className="relative flex max-h-[86vh] w-full max-w-[724px] flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl dark:border-white/[0.08] dark:bg-[#18181b] dark:text-zinc-100">
//         <header className="flex shrink-0 items-start justify-between px-5 pb-4 pt-5 sm:px-[22px]">
//           <div>
//             <h3 id="voice-picker-title" className="text-[15px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Choose a Voice</h3>
//             <p className="mt-1 text-[12px] text-zinc-500 dark:text-zinc-400">
//               {loading ? "Loading voices..." : `${voices.length} ${voices.length === 1 ? "voice" : "voices"} available`}
//             </p>
//           </div>
//           <button type="button" aria-label="Close" onClick={onClose} className="-mr-1 -mt-1 rounded-md p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100">
//             <X size={17} />
//           </button>
//         </header>

//         <div className="flex shrink-0 flex-col gap-2.5 border-b border-zinc-200 px-5 pb-4 sm:flex-row sm:items-center sm:px-[22px] dark:border-white/[0.08]">
//           <div className="flex h-[36px] min-w-0 flex-1 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 focus-within:border-zinc-400 focus-within:ring-2 focus-within:ring-zinc-100 dark:border-white/[0.10] dark:bg-[#0e0f12] dark:focus-within:border-cyan-500/50 dark:focus-within:ring-0">
//             <Search size={15} className="shrink-0 text-zinc-400 dark:text-zinc-500" />
//             <input type="text" placeholder="Search voices..." value={query} onChange={(e) => setQuery(e.target.value)} className="min-w-0 flex-1 bg-transparent text-[12px] text-zinc-800 outline-none placeholder:text-zinc-400 dark:text-zinc-100 dark:placeholder:text-zinc-500" />
//             {query && (
//               <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200">
//                 <X size={13} />
//               </button>
//             )}
//           </div>
//           <div ref={accentPanelRef} className="relative shrink-0">
//             <button
//               type="button"
//               onClick={() => setShowAccentPanel((v) => !v)}
//               disabled={loading}
//               aria-haspopup="listbox"
//               aria-expanded={showAccentPanel}
//               title="Accent and preview language"
//               className="flex h-[36px] w-full items-center justify-between gap-2 rounded-lg border border-zinc-300 bg-white px-3 text-[12px] text-zinc-800 outline-none transition hover:bg-zinc-50 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 disabled:cursor-not-allowed disabled:opacity-60 sm:w-[175px] dark:border-white/[0.10] dark:bg-[#0e0f12] dark:text-zinc-100 dark:hover:bg-white/[0.04] dark:focus:ring-0"
//             >
//               <span className="truncate">{accentLabel} · {languageLabel(activeLanguage)}</span>
//               <ChevronDown size={13} className={`shrink-0 text-zinc-500 transition-transform dark:text-zinc-400 ${showAccentPanel ? "rotate-180" : ""}`} />
//             </button>

//             {showAccentPanel && (
//               <div className="absolute left-0 top-full z-50 mt-1 max-h-[320px] w-[290px] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-xl border border-zinc-200 bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//                 <div className="border-b border-zinc-200 p-3 dark:border-white/[0.08]">
//                   <p className="mb-2 text-[11px] font-semibold text-zinc-500">ACCENT</p>
//                   {accents.length ? (
//                     <div className="flex flex-wrap gap-1.5">
//                       {accents.map((item) => (
//                         <button
//                           type="button"
//                           key={item.id}
//                           onClick={() => { onAccentChange?.(item.id); setShowAccentPanel(false); }}
//                           className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium ${accent === item.id ? "bg-cyan-500 text-white" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-white/[0.05] dark:text-zinc-400 dark:hover:bg-white/[0.08]"}`}
//                         >
//                           {item.label || item.id}
//                         </button>
//                       ))}
//                     </div>
//                   ) : (
//                     <p className="text-xs text-zinc-500">No accents available.</p>
//                   )}
//                 </div>

//                 <div className="p-3">
//                   <p className="mb-2 text-[11px] font-semibold text-zinc-500">LANGUAGE</p>
//                   {languageIds.map((id) => (
//                     <button
//                       type="button"
//                       key={id}
//                       onClick={() => { setPreviewLanguage(id); setShowAccentPanel(false); }}
//                       className={`mb-1 flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[12px] ${
//                         activeLanguage === id
//                           ? "border-cyan-500/40 bg-cyan-500/[0.05] text-cyan-600 dark:text-cyan-400"
//                           : "border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-white/[0.08] dark:text-zinc-300 dark:hover:bg-white/[0.04]"
//                       }`}
//                     >
//                       <span className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border ${activeLanguage === id ? "border-cyan-500 bg-cyan-500" : "border-zinc-300 dark:border-zinc-600"}`}>
//                         {activeLanguage === id && <Check size={9} className="text-white" strokeWidth={3} />}
//                       </span>
//                       {languageLabel(id)}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//           <div className="flex h-[36px] shrink-0 items-center rounded-lg border border-zinc-200 p-1 dark:border-white/[0.10]">
//             {["All", "Female", "Male"].map((item) => (
//               <button type="button" key={item} onClick={() => setFilter(item)} className={`h-[26px] rounded-md px-3 text-[11px] font-medium transition ${filter === item ? "bg-zinc-100 text-zinc-900 dark:bg-white/[0.10] dark:text-zinc-100" : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-zinc-100"}`}>
//                 {item}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="min-h-[180px] flex-1 overflow-y-auto px-[18px] py-4">
//           {error && <p className="mb-3 rounded-lg border border-red-200 bg-red-50 p-3 text-[12px] text-red-600 dark:border-red-500/20 dark:bg-red-500/[0.08] dark:text-red-400">{error}</p>}
//           {loading ? (
//             <div className="flex min-h-[180px] items-center justify-center gap-2 text-[13px] text-zinc-500 dark:text-zinc-400">
//               <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-700 dark:border-zinc-600 dark:border-t-zinc-200" />
//               Loading voices...
//             </div>
//           ) : filtered.length === 0 ? (
//             <div className="flex min-h-[180px] flex-col items-center justify-center text-center">
//               <Mic2 size={24} className="mb-2 text-zinc-300 dark:text-zinc-600" />
//               <p className="text-[13px] font-medium text-zinc-700 dark:text-zinc-200">No voices found</p>
//               <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">Try another search or gender filter.</p>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
//               {filtered.map((item) => {
//                 const isSelected = current === item.id;
//                 const isFemale = String(item.gender || "").toLowerCase() === "female";
//                 const initials = String(item.name || item.id || "V").slice(0, 1).toUpperCase();
//                 return (
//                   <article
//                     key={item.id}
//                     onClick={() => onSelect(item.id)}
//                     onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(item.id); } }}
//                     role="button"
//                     tabIndex={0}
//                     aria-pressed={isSelected}
//                     className={`group flex min-h-[119px] cursor-pointer flex-col justify-between rounded-[14px] border p-[14px] text-left transition ${
//                       isSelected
//                         ? "border-cyan-400 bg-cyan-50/40 ring-1 ring-cyan-100 dark:border-cyan-400/60 dark:bg-cyan-500/[0.08] dark:ring-cyan-500/20"
//                         : "border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-sm dark:border-white/[0.08] dark:bg-white/[0.02] dark:hover:border-white/[0.16]"
//                     }`}
//                   >
//                     <div className="flex min-w-0 items-center gap-3">
//                       <div className="relative flex h-[44px] w-[44px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-zinc-200 bg-gradient-to-br from-zinc-100 to-zinc-200 text-[13px] font-semibold text-zinc-600 dark:border-white/[0.10] dark:from-zinc-700 dark:to-zinc-800 dark:text-zinc-200">
//                         {item.avatar_url || item.image_url ? (
//                           <img src={item.avatar_url || item.image_url} alt="" className="h-full w-full object-cover" />
//                         ) : initials}
//                         <span className={`absolute bottom-0 right-0 h-[10px] w-[10px] rounded-full border-2 border-white dark:border-[#18181b] ${isFemale ? "bg-rose-500" : "bg-cyan-600"}`} />
//                       </div>
//                       <div className="min-w-0 flex-1">
//                         <div className="flex items-center gap-1.5">
//                           <p className="truncate text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">{item.name || item.id}</p>
//                           {isSelected && <Check size={13} className="shrink-0 text-cyan-600 dark:text-cyan-400" />}
//                         </div>
//                         <p className="mt-0.5 text-[11px] capitalize text-zinc-500 dark:text-zinc-400">{item.gender || "Gender not specified"}</p>
//                       </div>
//                     </div>
//                     <button
//                       type="button"
//                       disabled={previewLoading !== null}
//                       onClick={(e) => { e.stopPropagation(); handlePreview(item); }}
//                       onKeyDown={(e) => e.stopPropagation()}
//                       className="mt-3 flex h-[33px] w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900 disabled:opacity-50 dark:border-white/[0.10] dark:bg-transparent dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
//                     >
//                       {previewLoading === item.id ? (
//                         <><RefreshCw size={12} className="animate-spin" /> Loading...</>
//                       ) : playingVoice === item.id ? (
//                         <><span aria-hidden="true">■</span> Stop Preview</>
//                       ) : (
//                         <><Play size={12} /> Preview</>
//                       )}
//                     </button>
//                   </article>
//                 );
//               })}
//             </div>
//           )}
//         </div>

//         <footer className="flex h-[59px] shrink-0 items-center justify-between border-t border-zinc-200 bg-white px-5 sm:px-[22px] dark:border-white/[0.08] dark:bg-[#18181b]">
//           <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
//             {loading ? "Loading results..." : `${filtered.length} ${filtered.length === 1 ? "result" : "results"}`}
//           </span>
//           <button type="button" onClick={onClose} className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900 dark:border-white/[0.10] dark:bg-transparent dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100">
//             Close
//           </button>
//         </footer>
//       </section>
//     </div>
//   );
// }



// import React, { useState, useRef, useEffect } from "react";
// import axios from "axios";
// import { useNavigate, useSearchParams } from "react-router-dom";
// import {
//   ArrowLeft, HelpCircle, Pencil, Copy, ChevronDown, ChevronUp,
//   Clock, Mic, Mic2, Braces, Calendar, RefreshCw,
//   BookOpen, Phone, BarChart3, Webhook, Plus, Search, Globe,
//   ExternalLink, Check, Play, MessageSquare, SlidersHorizontal,
//   PhoneForwarded, KeyRound, Trash2, X,
//   ClipboardCopy, ClipboardPaste, Equal, List, Hash, CircleDot,
//   MicOff, PhoneOff, Variable, Compass, Info, Wrench,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { toast } from "react-toastify";
// import { Room, RoomEvent, Track, createLocalAudioTrack } from "livekit-client";

// import ThemeToggle from "../../../components/ThemeToggle";
// import config from "../../../config/Config";
// import EndCallFeedback from "../self-learning/EndCallFeedback";

// // ============================================================
// // STATIC DATA
// // ============================================================
// const TIMEZONES = [
//   "UTC", "Asia/Kolkata", "Asia/Dubai", "Asia/Singapore",
//   "America/New_York", "Europe/London", "Australia/Sydney",
// ];

// const FUNCTION_OPTIONS = [
//   { id: "end_call", title: "End Call", description: "Terminate the call at a specific point", icon: Phone },
//   { id: "transfer_call", title: "Transfer Call", description: "Transfer the call to a phone number", icon: PhoneForwarded },
//   { id: "press_digit", title: "IVR / Press Digit", description: "Navigate an IVR menu by pressing a digit", icon: KeyRound },
//   { id: "custom_function", title: "Custom Function", description: "Webhook / HTTP API call", icon: Globe },
// ];

// const BACKEND_FUNCTION_TYPE = {
//   end_call: "end_call",
//   transfer_call: "transfer_call",
//   press_digit: "ivr_press_digit",
//   custom_function: "custom_function",
// };

// const EXTRACTION_FIELD_TYPES = [
//   { id: "text", label: "Text", icon: Equal },
//   { id: "selector", label: "Selector", icon: List },
//   { id: "yes_no", label: "Yes/No", icon: CircleDot },
//   { id: "number", label: "Number", icon: Hash },
// ];

// const EXTRACTION_MODELS = ["gpt-4o-mini", "gpt-4o", "gpt-4-turbo"];

// const COUNTRIES = [
//   { name: "India", code: "+91", iso: "IN" },
//   { name: "United States", code: "+1", iso: "US" },
//   { name: "United Kingdom", code: "+44", iso: "GB" },
//   { name: "Australia", code: "+61", iso: "AU" },
// ];

// const BACKGROUND_SOUNDS = ["none", "office", "restaurant", "cafe", "street"];

// // ============================================================
// // TEST SESSION (WEB CALL) CONSTANTS
// // ============================================================
// const TEST_CALLER_NAME = "test";
// const TEST_CALLER_NUMBER = "+919876243210";
// const SESSION_POLL_INTERVAL_MS = 2000;
// const AUDIO_CONTROL_TOPIC = "agni/audio-control";
// // Live transcript streamed by the backend over the LiveKit data channel
// const TRANSCRIPT_TOPIC = "agni/transcript";
// const TRANSCRIPT_REQUEST_TOPIC = "agni/transcript-request";

// // Create or replace transcript lines by id. Lines keep the order of first appearance.
// const upsertTranscriptLines = (prev, items) => {
//   const next = [...prev];
//   (Array.isArray(items) ? items : []).forEach((it) => {
//     if (!it || it.id == null) return;
//     const id = String(it.id);
//     const idx = next.findIndex((l) => l.id === id);
//     const old = idx === -1 ? null : next[idx];
//     const line = {
//       id,
//       role: (it.role ?? old?.role) === "user" ? "user" : "agent",
//       text: typeof it.text === "string" ? it.text : old?.text || "",
//       final: it.final !== false,
//       interrupted: Boolean(it.interrupted ?? old?.interrupted),
//     };
//     if (idx === -1) next.push(line);
//     else next[idx] = line;
//   });
//   return next;
// };

// // Apply one data-channel event ({ type: "transcript" | "discard" | "interrupted" | "snapshot", ... })
// const applyTranscriptEvent = (prev, ev) => {
//   if (!ev || typeof ev !== "object") return prev;
//   switch (ev.type) {
//     case "transcript":
//       return upsertTranscriptLines(prev, [ev]);
//     case "discard":
//       return prev.filter((l) => l.id !== String(ev.id));
//     case "interrupted":
//       return prev.map((l) => (l.id === String(ev.id) ? { ...l, interrupted: true } : l));
//     case "snapshot":
//       return upsertTranscriptLines(prev, ev.entries);
//     default:
//       return prev;
//   }
// };

// // Display-only (mobile system prompt header)
// const MAX_PROMPT_WORDS = 535;

// // Auto Detect language (backend language id: "auto")
// const AUTO_LANGUAGE_ID = "auto";
// const AUTO_LANGUAGE_LABEL = "Auto Detect";

// // ============================================================
// // SHARED STYLES
// // ============================================================
// const inputCls =
//   "h-10 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500";
// const textareaCls =
//   "w-full resize-none rounded-lg border border-black/[0.08] bg-white px-3 py-2.5 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500";
// const cardCls =
//   "rounded-lg border border-black/[0.06] bg-white p-3.5 dark:border-white/[0.08] dark:bg-white/[0.02]";
// const btnPrimary =
//   "flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-cyan-400 dark:bg-cyan-400 dark:text-slate-950";
// const btnGhost =
//   "flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-2 text-[12px] font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]";
// // Mobile: full-width stacked row. Desktop (lg): compact pill. Chevrons carry their own `ml-auto lg:ml-0`.
// const pillBtn =
//   "flex h-10 w-full items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-3 text-xs font-medium text-zinc-700 lg:h-8 lg:w-auto lg:gap-1.5 lg:px-2 dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300";

// // ============================================================
// // HELPERS
// // ============================================================
// const getToken = () => {
//   let auth = {};
//   try { auth = JSON.parse(localStorage.getItem("ravanai_auth") || "{}") || {}; } catch { /* Ignore invalid stored JSON. */ }
//   return localStorage.getItem("access_token") || localStorage.getItem("accessToken") || auth.token || auth.access_token || "";
// };

// const getAuthHeaders = () => {
//   const token = getToken();
//   return {
//     "Content-Type": "application/json",
//     Accept: "application/json",
//     ...(token ? { Authorization: `Bearer ${token}` } : {}),
//   };
// };

// const parseApiError = (error, fallback) => {
//   const responseData = error?.response?.data;
//   const detail = responseData?.detail;
//   if (Array.isArray(detail)) {
//     return detail
//       .map((item) => {
//         const field = Array.isArray(item?.loc) ? item.loc.filter((p) => p !== "body").join(".") : "Field";
//         return `${field || "Field"}: ${item?.msg || "Invalid value"}`;
//       })
//       .join("; ");
//   }
//   if (typeof detail === "string") return detail;
//   // Backend error envelope: { error: { code, message, details } }
//   if (typeof responseData?.error?.message === "string") return responseData.error.message;
//   if (typeof responseData?.message === "string") return responseData.message;
//   if (typeof error?.message === "string") return error.message;
//   return fallback;
// };

// const langCode = (id) => (id === "english" ? "en-IN" : id);
// const gradient = (pct) =>
//   `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${pct}%, rgb(228 228 231) ${pct}%, rgb(228 228 231) 100%)`;

// function useClickOutside(ref, handler) {
//   useEffect(() => {
//     const listener = (e) => {
//       if (ref.current && !ref.current.contains(e.target)) handler();
//     };
//     document.addEventListener("mousedown", listener);
//     return () => document.removeEventListener("mousedown", listener);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);
// }

// // ============================================================
// // EDIT MODE helpers
// // ============================================================
// const asObj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
// const fromLangCode = (code) => (code === "en-IN" ? "english" : code);
// const FRONTEND_FUNCTION_TYPE = {
//   ...Object.fromEntries(Object.entries(BACKEND_FUNCTION_TYPE).map(([ui, backend]) => [backend, ui])),
//   webhook: "custom_function",
//   press_digit: "press_digit",
// };
// const FUNCTION_API_TYPE = { end_call: "end_call", transfer_call: "transfer_call", press_digit: "press_digit", custom_function: "webhook" };

// // ============================================================
// // FUNCTIONS API  (/api/v1/functions ...)
// // config.BASE_URL already points at /api/v1 (same as /agents, /models, ...)
// // ============================================================
// const functionsApi = {
//   types: () => axios.get(`${config.BASE_URL}/functions/types`, { headers: getAuthHeaders() }),
//   list: (params) => axios.get(`${config.BASE_URL}/functions`, { headers: getAuthHeaders(), params }),
//   create: (body) => axios.post(`${config.BASE_URL}/functions`, body, { headers: getAuthHeaders() }),
//   get: (id) => axios.get(`${config.BASE_URL}/functions/${encodeURIComponent(id)}`, { headers: getAuthHeaders() }),
//   update: (id, body) => axios.patch(`${config.BASE_URL}/functions/${encodeURIComponent(id)}`, body, { headers: getAuthHeaders() }),
//   remove: (id) => axios.delete(`${config.BASE_URL}/functions/${encodeURIComponent(id)}`, { headers: getAuthHeaders() }),
// };

// const unwrapFunction = (raw) => {
//   const data = raw?.data && typeof raw.data === "object" ? raw.data : raw;
//   return data?.function || data;
// };

// const normalizeFunction = (raw) => {
//   const fn = unwrapFunction(raw);
//   const serverId = fn?.id || fn?.function_id || "";
//   return {
//     id: serverId,
//     serverId,
//     name: fn?.name || "",
//     type: FRONTEND_FUNCTION_TYPE[fn?.type] || fn?.type,
//     description: fn?.description || "",
//     enabled: fn?.enabled !== false,
//     configuration: asObj(fn?.configuration ?? fn?.config),
//   };
// };

// const buildFunctionBody = (fn) => ({
//   type: FUNCTION_API_TYPE[fn.type] || fn.type,
//   name: fn.name,
//   description: fn.description || "",
//   enabled: fn.enabled !== false,
//   config: fn.configuration || {},
// });

// // Existing records are referenced by their real backend ID. The agent schema
// // also requires type and name; omit other fields so a stale agent cannot
// // overwrite the shared description, enabled flag, config or masked secrets.
// const buildAgentFunctionReferences = async (attached) => {
//   if (attached.some((fn) => !fn.serverId)) {
//     throw new Error("A function is missing its backend ID. Reload or reattach it before saving.");
//   }
//   const ids = [...new Set(attached.map((fn) => fn.serverId))];
//   return Promise.all(ids.map(async (id) => {
//     const response = await functionsApi.get(id);
//     const current = normalizeFunction(response.data);
//     if (current.serverId !== id || !current.name || !current.type) {
//       throw new Error("Unable to resolve a shared function. Refresh and try again.");
//     }
//     return { id, type: BACKEND_FUNCTION_TYPE[current.type] || current.type, name: current.name };
//   }));
// };

// const functionTypeLabel = (type) => String(BACKEND_FUNCTION_TYPE[type] || type || "").toUpperCase();

// // Animated call indicator. It only reads existing LiveKit audio levels.
// function CallVoiceOrb({ roomRef, speaking, muted, status, theme }) {
//   const canvasRef = useRef(null);
//   const stateRef = useRef({ speaking, muted, theme });

//   useEffect(() => {
//     stateRef.current = { speaking, muted, theme };
//   }, [speaking, muted, theme]);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas?.getContext("2d");
//     if (!ctx) return;

//     const size = 280;
//     const dpr = Math.min(window.devicePixelRatio || 1, 2);
//     canvas.width = size * dpr;
//     canvas.height = size * dpr;

//     const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
//     let frame = 0;
//     let last = -Infinity;
//     let energy = 0;
//     let phase = 0;
//     let userEnergy = 0;
//     let rotation = 0;
//     const tau = Math.PI * 2;

//     const draw = (now) => {
//       const { speaking, muted, theme } = stateRef.current;
//       const room = roomRef.current;
//       const local = room?.localParticipant;
//       const localLevel = !muted ? Number(local?.audioLevel) || 0 : 0;
//       const userTarget = status === "live" && !muted
//         ? Math.min(1, Math.max(Math.sqrt(Math.max(0, localLevel - 0.015)) * 2.8, local?.isSpeaking ? 0.65 : 0))
//         : 0;
//       // Fast expansion on speech, smooth contraction during pauses.
//       userEnergy += (userTarget - userEnergy) * (userTarget > userEnergy ? 0.38 : 0.13);
//       let level = localLevel;
//       if (room?.remoteParticipants) {
//         for (const participant of room.remoteParticipants.values()) {
//           level = Math.max(level, Number(participant.audioLevel) || 0);
//         }
//       }
//       const target = Math.min(1, Math.max(level, speaking ? 0.25 : 0));
//       energy += (target - energy) * 0.18;
//       if (!reducedMotion.matches && status !== "ending") {
//         const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
//         phase += dt * (0.8 + energy * 2.2 + userEnergy * 1.8);
//         rotation = (rotation + dt * (0.12 + userEnergy * 4.0)) % tau;
//       }
//       last = now;

//       ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//       ctx.clearRect(0, 0, size, size);
//       ctx.save();
//       ctx.translate(size / 2, size / 2);
//       ctx.scale(2.05, 2.05);
//       if (!reducedMotion.matches) {
//         const scale = 1 + userEnergy * 0.45;
//         ctx.rotate(rotation);
//         ctx.scale(scale, scale);
//       }

//       const light = theme === "light";
//       const layers = 7;
//       for (let i = 0; i < layers; i++) {
//         const offset = i * 0.56;
//         const angle = phase * 0.3 + offset;
//         const gradient = ctx.createLinearGradient(
//           Math.cos(angle) * -40, Math.sin(angle) * -40,
//           Math.cos(angle) * 40, Math.sin(angle) * 40
//         );
//         gradient.addColorStop(0, light ? "rgba(0,112,144,0.12)" : "rgba(0,137,167,0.12)");
//         gradient.addColorStop(0.38, "rgba(0,192,218,0.32)");
//         gradient.addColorStop(0.72, light ? "rgba(0,160,197,0.72)" : "rgba(75,236,255,0.82)");
//         gradient.addColorStop(1, "rgba(0,216,240,0.16)");

//         const radius = (a, inner) => {
//           const ripple = Math.sin(a * 3 + phase + offset) * (3.7 + energy * 3)
//             + Math.cos(a * 5 - phase * 0.7 + offset * 2) * 1.8
//             + Math.sin(a * 2 - phase * 0.6 + offset) * 2.5;
//           return (inner ? 25.5 : 33.5) + ripple * (inner ? 0.53 : 1);
//         };

//         ctx.beginPath();
//         for (let j = 0; j <= 96; j++) {
//           const a = tau * j / 96;
//           const r = radius(a, false);
//           const x = Math.cos(a) * r;
//           const y = Math.sin(a) * r;
//           if (j === 0) ctx.moveTo(x, y);
//           else ctx.lineTo(x, y);
//         }
//         ctx.closePath();
//         for (let j = 96; j >= 0; j--) {
//           const a = tau * j / 96;
//           const r = radius(a, true);
//           const x = Math.cos(a) * r;
//           const y = Math.sin(a) * r;
//           if (j === 96) ctx.moveTo(x, y);
//           else ctx.lineTo(x, y);
//         }
//         ctx.closePath();
//         ctx.fillStyle = gradient;
//         ctx.shadowColor = "rgba(0,210,240,0.23)";
//         ctx.shadowBlur = 3 + energy * 3;
//         ctx.fill("evenodd");
//         ctx.shadowBlur = 0;
//         ctx.strokeStyle = light ? "rgba(0,138,175,0.09)" : "rgba(116,245,255,0.13)";
//         ctx.lineWidth = 0.55;
//         ctx.stroke();
//       }
//       ctx.restore();
//     };

//     const animate = (now) => {
//       if (now - last >= 1000 / 30) draw(now);
//       if (status !== "ending") frame = window.requestAnimationFrame(animate);
//     };

//     draw(performance.now());
//     if (status !== "ending") frame = window.requestAnimationFrame(animate);
//     return () => window.cancelAnimationFrame(frame);
//   }, [roomRef, status]);

//   return (
//     <div className="relative flex items-center justify-center" style={{ width: "clamp(84px, 48cqh, 264px)", height: "clamp(84px, 48cqh, 264px)", maxWidth: "100%", flexShrink: 0 }} aria-hidden="true">
//       <canvas ref={canvasRef} className="pointer-events-none absolute block" style={{ width: "100%", height: "100%", objectFit: "contain", left: "50%", top: "50%", transform: "translate(-50%, -50%)" }} />
//       {muted && <MicOff size={18} className="absolute text-red-500" />}
//     </div>
//   );
// }

// export default function CreateAgent() {
//   const navigate = useNavigate();

//   const [searchParams] = useSearchParams();
//   const editId = searchParams.get("edit") || "";
//   const isEditMode = Boolean(editId);

//   const [theme, setTheme] = useState(() => {
//     const saved = localStorage.getItem("ravanai-theme");
//     return saved === "light" ? "light" : "dark";
//   });

//   const handleThemeToggle = () => {
//     const next = theme === "dark" ? "light" : "dark";
//     setTheme(next);
//     localStorage.setItem("ravanai-theme", next);
//     document.documentElement.classList.toggle("dark", next === "dark");
//     document.documentElement.style.colorScheme = next;
//   };

//   const CLIENT_ID = import.meta.env.VITE_CLIENT_ID || null;

//   // BASIC
//   const [agentName, setAgentName] = useState("Unnamed Agent");
//   const [isEditingName, setIsEditingName] = useState(false);
//   const [welcomeMessage, setWelcomeMessage] = useState("Hello! Welcome to our customer support. How can I help you today?");
//   // Collapsed by default on mobile (matches the mobile design), open on desktop.
//   const [welcomeOpen, setWelcomeOpen] = useState(() =>
//     typeof window === "undefined" ? true : window.innerWidth >= 1024
//   );
//   const [welcomeMode, setWelcomeMode] = useState("user_first");
//   const [welcomeError, setWelcomeError] = useState("");
//   const [systemPrompt, setSystemPrompt] = useState("");
//   const [timezone, setTimezone] = useState("UTC");
//   const [showTimezonePicker, setShowTimezonePicker] = useState(false);

//   // MODEL
//   const [models, setModels] = useState([]);
//   const [model, setModel] = useState("");
//   const [showModelPicker, setShowModelPicker] = useState(false);
//   const [showProviderSettings, setShowProviderSettings] = useState(false);
//   const [temperature, setTemperature] = useState(0.7);

//   // VOICE / CATALOG
//   const [voice, setVoice] = useState("");
//   const [showVoicePicker, setShowVoicePicker] = useState(false);
//   const [catalog, setCatalog] = useState({ languages: [], accents: [], voices: [] });
//   const [catalogLoading, setCatalogLoading] = useState(false);
//   const [catalogError, setCatalogError] = useState("");
//   // New agents default to Auto Detect ("auto"); edit mode loads the saved language.
//   const [selectedLanguage, setSelectedLanguage] = useState(AUTO_LANGUAGE_ID);
//   const [accent, setAccent] = useState("indian");
//   const [showAccentPanel, setShowAccentPanel] = useState(false);

//   const [memoryEnabled, setMemoryEnabled] = useState(false);
//   const [showMemoryMenu, setShowMemoryMenu] = useState(false);
//   const [emotionEnabled, setEmotionEnabled] = useState(false);
//   const [showEmotionMenu, setShowEmotionMenu] = useState(false);

//   // KNOWLEDGE BASE
//   const [knowledgeBases, setKnowledgeBases] = useState([]);
//   const [knowledgeBasesLoading, setKnowledgeBasesLoading] = useState(false);
//   const [selectedKnowledgeBaseIds, setSelectedKnowledgeBaseIds] = useState([]);

//   // CALENDAR
//   const [calendarTimezone, setCalendarTimezone] = useState("UTC");
//   const [selectedCalendar, setSelectedCalendar] = useState("");

//   // CRM
//   const [salesforce, setSalesforce] = useState(false);
//   const [gohighlevel, setGohighlevel] = useState(false);

//   // SPEECH SETTINGS
//   const [transcriptionLanguage, setTranscriptionLanguage] = useState("auto");
//   const [backgroundSound, setBackgroundSound] = useState("none");
//   const [interruptionSensitivity, setInterruptionSensitivity] = useState(0.9);
//   const [speechSpeed, setSpeechSpeed] = useState(1.0);
//   const [reminderSeconds, setReminderSeconds] = useState(10);
//   const [reminderTimes, setReminderTimes] = useState(1);
//   const [reminderMessage, setReminderMessage] = useState("");

//   // CALL SETTINGS
//   const [voicemailDetection, setVoicemailDetection] = useState(false);
//   const [endOnSilence, setEndOnSilence] = useState(false);
//   const [silenceTimeout, setSilenceTimeout] = useState(10);
//   const [durationLimit, setDurationLimit] = useState(30);
//   const [emergencyFallback, setEmergencyFallback] = useState(false);
//   const [emergencyNumber, setEmergencyNumber] = useState("");
//   const [advancedOpen, setAdvancedOpen] = useState(true);
//   const [ringDuration, setRingDuration] = useState(30);

//   // POST-CALL EXTRACTION
//   const [extractionFields, setExtractionFields] = useState([]);
//   const [showAddFieldDropdown, setShowAddFieldDropdown] = useState(false);
//   const [extractionModel, setExtractionModel] = useState("gpt-4o-mini");
//   const [showExtractionModelDropdown, setShowExtractionModelDropdown] = useState(false);
//   const [extractionModal, setExtractionModal] = useState(null); // { type, field } - field is set when editing
//   const addFieldRef = useRef(null);
//   const extractionModelRef = useRef(null);
//   useClickOutside(addFieldRef, () => setShowAddFieldDropdown(false));
//   useClickOutside(extractionModelRef, () => setShowExtractionModelDropdown(false));

//   // WEBHOOKS
//   const [webhookUrl, setWebhookUrl] = useState("");
//   const [webhookHeaderName, setWebhookHeaderName] = useState("");
//   const [webhookHeaderValue, setWebhookHeaderValue] = useState("");
//   const [webhookRetries, setWebhookRetries] = useState(0);
//   const [webhooks, setWebhooks] = useState([]);

//   // PROMPT VARIABLES
//   const [promptVars, setPromptVars] = useState([]);

//   // FUNCTIONS
//   const [functions, setFunctions] = useState([]);
//   const [sharedFunctions, setSharedFunctions] = useState([]);
//   const [showSharedFunctions, setShowSharedFunctions] = useState(false);
//   const [sharedLoading, setSharedLoading] = useState(false);
//   const [sharedError, setSharedError] = useState("");
//   const [sharedSearch, setSharedSearch] = useState("");
//   const [functionReferencesDirty, setFunctionReferencesDirty] = useState(false);
//   const [functionSearch, setFunctionSearch] = useState("");
//   const [showFunctionDropdown, setShowFunctionDropdown] = useState(false);
//   const [activeModal, setActiveModal] = useState(null);
//   const [editingFn, setEditingFn] = useState(null);
//   const [fnSaving, setFnSaving] = useState(false);
//   const [fnBusyId, setFnBusyId] = useState(null);
//   const [fnError, setFnError] = useState("");
//   const [deleteTarget, setDeleteTarget] = useState(null);
//   const [functionTypes, setFunctionTypes] = useState([]);
//   const functionDropdownRef = useRef(null);
//   useClickOutside(functionDropdownRef, () => setShowFunctionDropdown(false));

//   // Add Function menu is positioned with fixed coordinates so the Functions
//   // section / scroll area can never clip it; it flips upward when there is no room below.
//   const functionButtonRef = useRef(null);
//   const [functionMenuPos, setFunctionMenuPos] = useState(null);

//   const computeFunctionMenuPos = () => {
//     const rect = functionButtonRef.current?.getBoundingClientRect();
//     if (!rect) return null;
//     const MENU_W = 320;
//     const MENU_H = 280;
//     const GAP = 8;
//     const left = Math.max(8, Math.min(rect.left, window.innerWidth - MENU_W - 8));
//     const spaceBelow = window.innerHeight - rect.bottom;
//     const openUp = spaceBelow < MENU_H + GAP && rect.top > spaceBelow;
//     return openUp
//       ? { left, bottom: window.innerHeight - rect.top + GAP, maxHeight: Math.max(160, rect.top - 16) }
//       : { left, top: rect.bottom + GAP, maxHeight: Math.max(160, spaceBelow - GAP - 8) };
//   };

//   const toggleFunctionDropdown = () => {
//     if (showFunctionDropdown) {
//       setShowFunctionDropdown(false);
//       return;
//     }
//     setFunctionMenuPos(computeFunctionMenuPos());
//     setShowFunctionDropdown(true);
//   };

//   // keep the menu attached to the button while the page scrolls / resizes
//   useEffect(() => {
//     if (!showFunctionDropdown) return undefined;
//     const update = () => setFunctionMenuPos(computeFunctionMenuPos());
//     window.addEventListener("resize", update);
//     window.addEventListener("scroll", update, true);
//     return () => {
//       window.removeEventListener("resize", update);
//       window.removeEventListener("scroll", update, true);
//     };
//   }, [showFunctionDropdown]);

//   // MOBILE TABS (Configuration / Tools / Test Agent) - only used below the lg breakpoint
//   const [mobileTab, setMobileTab] = useState("config");

//   // SECTIONS
//   const [openSections, setOpenSections] = useState({
//     functions: false, calendars: false, crm: false, knowledge: false,
//     speech: false, call: false, postcall: false, webhook: false, vars: false,
//   });
//   const toggleSection = (key) => setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

//   // SAVE
//   const [isSaving, setIsSaving] = useState(false);
//   const [saveMessage, setSaveMessage] = useState("");
//   const [saveError, setSaveError] = useState("");
//   const [createdAgent, setCreatedAgent] = useState(null);

//   // EDIT MODE
//   const [loadedAgent, setLoadedAgent] = useState(null);
//   const [agentLoading, setAgentLoading] = useState(Boolean(editId));
//   const [catalogLoaded, setCatalogLoaded] = useState(false);
//   const [modelsLoaded, setModelsLoaded] = useState(false);
//   const appliedRef = useRef(false);

//   // ------------------------------------------------------------
//   // Webhook handlers
//   // ------------------------------------------------------------
//   const handleAddWebhook = () => {
//     if (!webhookUrl.trim()) return toast.error("Please enter a webhook URL");
//     const hasHeader = webhookHeaderName.trim() && webhookHeaderValue.trim();
//     setWebhooks((prev) => [
//       ...prev,
//       {
//         id: `wh-${Date.now()}`,
//         url: webhookUrl.trim(),
//         headers: hasHeader ? { [webhookHeaderName.trim()]: webhookHeaderValue.trim() } : {},
//         retries: webhookRetries,
//       },
//     ]);
//     setWebhookUrl("");
//     setWebhookHeaderName("");
//     setWebhookHeaderValue("");
//     setWebhookRetries(0);
//     toast.success("Webhook added successfully!");
//   };
//   const handleRemoveWebhook = (id) => setWebhooks((prev) => prev.filter((w) => w.id !== id));

//   // ------------------------------------------------------------
//   // Extraction handlers
//   // ------------------------------------------------------------
//   // "Add" dropdown (and the pencil on a field) opens a popup form for that field type
//   const openExtractionModal = (type, field = null) => {
//     setShowAddFieldDropdown(false);
//     setExtractionModal({ type, field });
//   };
//   const closeExtractionModal = () => setExtractionModal(null);
//   const handleSaveExtractionField = (data) => {
//     const editing = extractionModal?.field;
//     if (editing) {
//       setExtractionFields((prev) => prev.map((f) => (f.id === editing.id ? { ...f, ...data } : f)));
//     } else {
//       setExtractionFields((prev) => [...prev, { id: `field-${Date.now()}`, ...data }]);
//     }
//     setExtractionModal(null);
//   };
//   const handleRemoveExtractionField = (id) =>
//     setExtractionFields((prev) => prev.filter((f) => f.id !== id));

//   const buildExtractionPayload = () =>
//     extractionFields.map((f) => {
//       const base = { name: f.name.trim(), description: (f.description || "").trim(), type: f.type };
//       const clean = (list) => (Array.isArray(list) ? list : []).map((x) => String(x).trim()).filter(Boolean);
//       if (f.type === "text") return { ...base, format_examples: clean(f.examples) };
//       if (f.type === "selector") return { ...base, choices: clean(f.choices) };
//       return base;
//     });

//   const handleCopyExtraction = () => {
//     navigator.clipboard.writeText(JSON.stringify(buildExtractionPayload(), null, 2));
//     toast.success("Copied to clipboard");
//   };

//   const handlePasteExtraction = async () => {
//     try {
//       const text = await navigator.clipboard.readText();
//       const parsed = JSON.parse(text);
//       if (!Array.isArray(parsed)) return toast.error("Invalid format");
//       const valid = EXTRACTION_FIELD_TYPES.map((t) => t.id);
//       setExtractionFields(
//         parsed
//           .filter((f) => f && valid.includes(f.type))
//           .map((f, i) => ({
//             id: `field-${Date.now()}-${i}`,
//             type: f.type,
//             name: f.name || `field_${i + 1}`,
//             description: f.description || "",
//             choices: Array.isArray(f.choices) ? f.choices.map(String) : [],
//             examples: Array.isArray(f.format_examples) ? f.format_examples.map(String) : [],
//           }))
//       );
//       toast.success("Pasted successfully");
//     } catch {
//       toast.error("Nothing to paste");
//     }
//   };

//   // ------------------------------------------------------------
//   // Function handlers  (Functions API integration)
//   // ------------------------------------------------------------
//   // Shared function CRUD is independent of the agent. Only the agent save
//   // attaches/detaches references.
//   const functionClientId = loadedAgent?.client_id || createdAgent?.client_id || CLIENT_ID || null;

//   // GET /functions/types  → refines the Add Function menu text (falls back to the static list)
//   useEffect(() => {
//     let cancelled = false;
//     const loadTypes = async () => {
//       try {
//         const response = await functionsApi.types();
//         const raw = response.data;
//         const list = Array.isArray(raw)
//           ? raw
//           : Array.isArray(raw?.types) ? raw.types
//           : Array.isArray(raw?.items) ? raw.items
//           : Array.isArray(raw?.data) ? raw.data
//           : [];
//         if (!cancelled) setFunctionTypes(list);
//       } catch (error) {
//         console.error("Failed to load function types:", error?.response?.data || error);
//       }
//     };
//     loadTypes();
//     return () => { cancelled = true; };
//   }, []);

//   const functionOptions = FUNCTION_OPTIONS.map((option) => {
//     const backendType = FUNCTION_API_TYPE[option.id];
//     const meta = functionTypes.find((t) => {
//       const key = typeof t === "string" ? t : t?.type || t?.id || t?.name;
//       return key === backendType || key === option.id;
//     });
//     if (!meta || typeof meta === "string") return option;
//     return {
//       ...option,
//       title: meta.title || meta.label || option.title,
//       description: meta.description || option.description,
//     };
//   });

//   const closeFunctionModal = () => {
//     setActiveModal(null);
//     setEditingFn(null);
//     setFnError("");
//   };

//   const isDuplicateFunctionName = (name, ignoreId = null) => {
//     const n = String(name || "").trim().toLowerCase();
//     if (!n) return false;
//     return [...functions, ...sharedFunctions].some(
//       (f) => f.serverId !== ignoreId && String(f.name || "").trim().toLowerCase() === n
//     );
//   };

//   // Do not merge organization-wide functions into the attached agent list.
//   const syncFunctionsFromServer = async () => {
//     setSharedLoading(true);
//     setSharedError("");
//     try {
//       const records = new Map();
//       let offset = 0;
//       const limit = 100;
//       while (true) {
//         const response = await functionsApi.list({
//           limit, offset, ...(functionClientId ? { client_id: functionClientId } : {}),
//         });
//         const raw = response.data;
//         const data = raw?.data || raw;
//         const list = Array.isArray(data) ? data : data?.items || data?.functions;
//         if (!Array.isArray(list)) throw new Error("Invalid function list response.");
//         let added = 0;
//         for (const item of list) {
//           const fn = normalizeFunction(item);
//           if (fn.serverId && !records.has(fn.serverId)) {
//             records.set(fn.serverId, fn);
//             added += 1;
//           }
//         }
//         offset += list.length;
//         if (!added || list.length < limit || (Number.isFinite(data?.total) && offset >= data.total)) break;
//       }
//       setSharedFunctions([...records.values()]);
//     } catch (error) {
//       setSharedError(parseApiError(error, "Unable to load shared functions."));
//     } finally {
//       setSharedLoading(false);
//     }
//   };

//   const openSharedFunctions = () => {
//     setShowSharedFunctions(true);
//     setShowFunctionDropdown(false);
//     syncFunctionsFromServer();
//   };

//   const revealExistingFunctions = (msg) => {
//     if (!/already exists|already taken|duplicate/i.test(String(msg || ""))) return;
//     setOpenSections((prev) => ({ ...prev, functions: true }));
//     openSharedFunctions();
//   };

//   const handleSelectFunctionType = (type) => {
//     setShowFunctionDropdown(false);
//     setEditingFn(null);
//     setFnError("");
//     setActiveModal(type);
//   };

//   const handleAttachFunction = (fn) => {
//     if (isSaving || fnSaving || fnBusyId || !fn.serverId) return;
//     setFunctions((prev) => prev.some((item) => item.serverId === fn.serverId) ? prev : [...prev, fn]);
//     setFunctionReferencesDirty(true);
//     toast.success("Function selected. Save the agent to attach it.");
//   };

//   const handleEditFunction = async (fn) => {
//     if (isSaving || fnSaving || fnBusyId || !fn.serverId) return;
//     setFnBusyId(fn.id);
//     try {
//       const response = await functionsApi.get(fn.serverId);
//       const latest = normalizeFunction(response.data);
//       if (latest.serverId !== fn.serverId) throw new Error("Function ID does not match.");
//       setEditingFn(latest);
//       setFnError("");
//       setActiveModal(latest.type);
//     } catch (error) {
//       toast.error(parseApiError(error, "Unable to load the function."));
//     } finally {
//       setFnBusyId(null);
//     }
//   };

//   const handleAddFunction = async (fn) => {
//     if (fnSaving || isSaving) return;
//     setFnError("");
//     if (isDuplicateFunctionName(fn.name)) {
//       const msg = `A function named "${fn.name}" already exists. Attach the shared function instead.`;
//       setFnError(msg);
//       toast.error(msg);
//       openSharedFunctions();
//       return;
//     }
//     setFnSaving(true);
//     try {
//       const response = await functionsApi.create({
//         ...buildFunctionBody(fn),
//         ...(functionClientId ? { client_id: functionClientId } : {}),
//       });
//       const created = normalizeFunction(response.data);
//       if (!created.serverId) throw new Error("Function was created but its ID was not returned. Refresh the shared list before retrying.");
//       setFunctions((prev) => prev.some((item) => item.serverId === created.serverId) ? prev : [...prev, created]);
//       setSharedFunctions((prev) => [...prev.filter((item) => item.serverId !== created.serverId), created]);
//       setFunctionReferencesDirty(true);
//       closeFunctionModal();
//       toast.success(`${created.name} created. Save the agent to attach it.`);
//     } catch (error) {
//       const msg = parseApiError(error, "Unable to add the function.");
//       setFnError(msg);
//       toast.error(msg);
//       revealExistingFunctions(msg);
//     } finally {
//       setFnSaving(false);
//     }
//   };

//   const handleUpdateFunction = async (updated) => {
//     if (fnSaving || isSaving || !editingFn?.serverId) return;
//     setFnError("");
//     const current = editingFn;
//     if (isDuplicateFunctionName(updated.name, current.serverId)) {
//       const msg = `A function named "${updated.name}" already exists. Please use a different name.`;
//       setFnError(msg);
//       toast.error(msg);
//       return;
//     }
//     const next = { ...current, ...updated, id: current.id, serverId: current.serverId, enabled: current.enabled !== false };
//     // Retain masked headers and other fields not editable in the custom-function modal.
//     if (current.type === "custom_function") {
//       next.configuration = {
//         ...asObj(current.configuration),
//         ...asObj(updated.configuration),
//         ...(updated.configuration?.function_type === "client" ? { url: null } : {}),
//         execution_message: updated.configuration?.execution_message || null,
//       };
//     }
//     setFnSaving(true);
//     try {
//       const { type, ...body } = buildFunctionBody(next);
//       const response = await functionsApi.update(current.serverId, body);
//       const saved = normalizeFunction(response.data);
//       if (saved.serverId !== current.serverId) throw new Error("Updated function ID does not match.");
//       setFunctions((prev) => prev.map((f) => f.serverId === saved.serverId ? saved : f));
//       setSharedFunctions((prev) => prev.map((f) => f.serverId === saved.serverId ? saved : f));
//       closeFunctionModal();
//       toast.success(`${saved.name} updated for all assigned agents.`);
//     } catch (error) {
//       const msg = parseApiError(error, "Unable to update the function.");
//       setFnError(msg);
//       toast.error(msg);
//     } finally {
//       setFnSaving(false);
//     }
//   };

//   const handleToggleFunction = async (fn) => {
//     if (fnBusyId || fnSaving || isSaving || !fn.serverId) return;
//     const nextEnabled = fn.enabled === false;
//     setFnBusyId(fn.id);
//     try {
//       const response = await functionsApi.update(fn.serverId, { enabled: nextEnabled });
//       const saved = normalizeFunction(response.data);
//       if (saved.serverId !== fn.serverId) throw new Error("Updated function ID does not match.");
//       setFunctions((prev) => prev.map((f) => f.serverId === saved.serverId ? saved : f));
//       setSharedFunctions((prev) => prev.map((f) => f.serverId === saved.serverId ? saved : f));
//       toast.success("Shared function status updated for all assigned agents.");
//     } catch (error) {
//       toast.error(parseApiError(error, "Unable to update the function."));
//     } finally {
//       setFnBusyId(null);
//     }
//   };

//   // Detach from this agent only. Persist the changed reference list on Save.
//   const handleRemoveFunction = (fn) => {
//     if (fnBusyId || fnSaving || isSaving) return;
//     setFunctions((prev) => prev.filter((f) => f.id !== fn.id));
//     setFunctionReferencesDirty(true);
//     toast.success("Function detached locally. Save the agent to apply.");
//   };

//   // Global deletion is only available from the shared-function library's
//   // explicit confirmation dialog. 409 leaves both lists intact.
//   const handleConfirmDelete = async () => {
//     if (!deleteTarget?.serverId || fnBusyId || fnSaving || isSaving) return;
//     setFnBusyId(deleteTarget.id);
//     try {
//       await functionsApi.remove(deleteTarget.serverId);
//       setSharedFunctions((prev) => prev.filter((f) => f.serverId !== deleteTarget.serverId));
//       setDeleteTarget(null);
//       toast.success("Shared function permanently deleted.");
//     } catch (error) {
//       if (error?.response?.status === 409) {
//         toast.error("This function is still assigned to agents. Detach it from every agent and save before deleting.");
//       } else {
//         toast.error(parseApiError(error, "Unable to delete the shared function."));
//       }
//     } finally {
//       setFnBusyId(null);
//     }
//   };

//   const filteredFunctions = functions.filter((fn) => {
//     const q = functionSearch.trim().toLowerCase();
//     if (!q) return true;
//     return (
//       fn.name?.toLowerCase().includes(q) ||
//       fn.type?.toLowerCase().includes(q) ||
//       fn.description?.toLowerCase().includes(q)
//     );
//   });

//   // ============================================================
//   // TEST AGENT — SESSION API + LIVEKIT
//   // ============================================================
//   const [testStatus, setTestStatus] = useState("idle");
//   const [testSession, setTestSession] = useState(null);
//   const [testReady, setTestReady] = useState(false);
//   const [testMuted, setTestMuted] = useState(false);
//   const [testError, setTestError] = useState("");
//   const [testTranscript, setTestTranscript] = useState([]);
//   const [agentSpeaking, setAgentSpeaking] = useState(false);
//   const [testElapsed, setTestElapsed] = useState(0);
//   const [feedbackTarget, setFeedbackTarget] = useState(null);

//   const callLiveRef = useRef(false);
//   const callIdRef = useRef("");
//   const callStartedAtRef = useRef(0);
//   const callAgentIdRef = useRef("");

//   const roomRef = useRef(null);
//   const sessionIdRef = useRef(null);
//   const pollRef = useRef(null);
//   const timerRef = useRef(null);
//   const audioContainerRef = useRef(null);
//   const transcriptEndRef = useRef(null);
//   const tearingDownRef = useRef(false);
//   const teardownPromiseRef = useRef(null);
//   const callTokenRef = useRef(null); // identifies the current test call; cleared on teardown
//   const pollRequestRef = useRef(null);

//   const stopPolling = () => {
//     if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
//     if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
//     pollRequestRef.current?.abort();
//     pollRequestRef.current = null;
//   };

//   // Idempotent teardown: if one is already in flight, wait for it.
//   const teardownTest = async ({ deleteSession = true } = {}) => {
//     if (teardownPromiseRef.current) return teardownPromiseRef.current;

//     tearingDownRef.current = true;

//     const p = (async () => {
//       setTestStatus("ending");
//       stopPolling();
//       callTokenRef.current = null;

//       const room = roomRef.current;
//       roomRef.current = null;
//       if (room) {
//         try { await room.disconnect(); }
//         catch (e) { console.error("LiveKit disconnect failed:", e); }
//       }
//       if (audioContainerRef.current) audioContainerRef.current.innerHTML = "";

//       const sessionId = sessionIdRef.current;
//       sessionIdRef.current = null;

//       // Remember the call so the feedback form can open after it ends.
//       const feedbackInfo =
//         callLiveRef.current && sessionId
//           ? {
//               sessionId,
//               callId: callIdRef.current,
//               agentId: callAgentIdRef.current,
//               startedAt: callStartedAtRef.current,
//             }
//           : null;

//       if (deleteSession && sessionId) {
//         try {
//           const deleted = await axios.delete(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() });
//           const endedCallId = deleted?.data?.call_id || deleted?.data?.call?.id;
//           if (endedCallId && feedbackInfo) feedbackInfo.callId = endedCallId;
//         } catch (error) {
//           console.error("Delete session failed:", error?.response?.data || error);
//         }
//       }

//       callLiveRef.current = false;
//       callIdRef.current = "";

//       setTestSession(null);
//       setTestReady(false);
//       setTestMuted(false);
//       setAgentSpeaking(false);
//       setTestElapsed(0);
//       setTestStatus("idle");

//       // Ask for feedback on the call that just ended.
//       if (feedbackInfo) setFeedbackTarget(feedbackInfo);
//     })();

//     teardownPromiseRef.current = p;
//     try {
//       await p;
//     } finally {
//       teardownPromiseRef.current = null;
//       tearingDownRef.current = false;
//     }
//   };

//   // Polling only drives "ready" and call-ended detection.
//   // The Live Transcript box is fed ONLY by the LiveKit data channel (agni/transcript).
//   const pollSession = async () => {
//     const sessionId = sessionIdRef.current;
//     const token = callTokenRef.current;
//     if (!sessionId || !token || pollRequestRef.current || tearingDownRef.current) return;
//     const controller = new AbortController();
//     pollRequestRef.current = controller;
//     const isCurrent = () => !controller.signal.aborted &&
//       sessionIdRef.current === sessionId && callTokenRef.current === token && !tearingDownRef.current;
//     try {
//       const response = await axios.get(`${config.BASE_URL}/sessions/${sessionId}`, {
//         headers: getAuthHeaders(), signal: controller.signal, timeout: 10000,
//       });
//       if (!isCurrent()) return;
//       const data = response.data || {};
//       setTestReady(Boolean(data.ready));
//       if (data.call_id || data.call?.id) callIdRef.current = data.call_id || data.call.id;

//       const ended =
//         data.status === "ended" ||
//         ["completed", "ended", "failed"].includes(String(data.call_status || "").toLowerCase());
//       if (ended) {
//         toast.info("Test call ended.");
//         await teardownTest({ deleteSession: false });
//       }
//     } catch (error) {
//       if (!isCurrent()) return;
//       if (error?.response?.status === 404) {
//         toast.info("Test call ended.");
//         await teardownTest({ deleteSession: false });
//         return;
//       }
//       console.error("Poll session failed:", error?.response?.data || error);
//     } finally {
//       if (pollRequestRef.current === controller) pollRequestRef.current = null;
//     }
//   };

//   const handleStartTest = async () => {
//     if (testStatus !== "idle" || showVoicePicker || callTokenRef.current || tearingDownRef.current) return;

//     const agentId = createdAgent?.id || createdAgent?.agent_id || editId || import.meta.env.VITE_TEST_AGENT_ID;
//     if (!agentId) {
//       toast.error("Please save the agent first, then start the test.");
//       return;
//     }

//     if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
//       const message =
//         "Microphone is blocked because this page is not secure. Open the app at http://localhost:5173 (or over HTTPS) instead of the IP address, then try again.";
//       setTestError(message);
//       toast.error(message);
//       return;
//     }

//     setTestError("");
//     const token = {};
//     callTokenRef.current = token;
//     const isCurrent = () => callTokenRef.current === token && !tearingDownRef.current;
//     setTestTranscript([]);
//     setTestStatus("connecting");

//     let micTrack = null;

//     try {
//       // 1) Acquire the mic FIRST — fail fast if the device is unavailable
//       //    instead of spawning a backend session that will never hear audio.
//       micTrack = await createLocalAudioTrack({
//         echoCancellation: true,
//         noiseSuppression: true,
//         autoGainControl: true,
//       });

//       if (!isCurrent()) { micTrack.stop(); return; }
//       const micSettings = micTrack.mediaStreamTrack.getSettings();
//       if (!micSettings.deviceId) {
//         throw new Error(
//           "No microphone device detected. Check your browser input settings."
//         );
//       }
//       console.log("[TEST] mic settings:", micSettings);

//       // 2) Now create the backend session.
//       const response = await axios.post(
//         `${config.BASE_URL}/sessions`,
//         {
//           agent_id: agentId,
//           caller_name: TEST_CALLER_NAME,
//           caller_number: TEST_CALLER_NUMBER,
//           language: langCode(selectedLanguage), // "auto" when Auto Detect is selected
//         },
//         { headers: getAuthHeaders() }
//       );
//       const data = response.data;
//       if (!isCurrent()) {
//         micTrack.stop();
//         if (data?.session_id) {
//           axios.delete(`${config.BASE_URL}/sessions/${data.session_id}`, { headers: getAuthHeaders() }).catch(() => {});
//         }
//         return;
//       }
//       sessionIdRef.current = data.session_id;
//       callIdRef.current = data.call_id || data.call?.id || "";
//       callStartedAtRef.current = Date.now();
//       callAgentIdRef.current = agentId;
//       setTestSession(data);

//       // 3) Join the LiveKit room.
//       const room = new Room({ adaptiveStream: true, dynacast: true });
//       roomRef.current = room;

//       room.on(RoomEvent.TrackSubscribed, (track, publication) => {
//         if (track.kind !== Track.Kind.Audio) return;
//         const expected = data.tracks?.agent_audio || "voice-output";
//         if (publication?.trackName && publication.trackName !== expected) return;
//         const el = track.attach();
//         if (audioContainerRef.current) audioContainerRef.current.appendChild(el);
//       });
//       room.on(RoomEvent.TrackUnsubscribed, (track) => {
//         track.detach().forEach((el) => el.remove());
//       });
//       room.on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
//         setAgentSpeaking(speakers.some((s) => !s.isLocal));
//       });
//       room.on(RoomEvent.DataReceived, (payload, _participant, _kind, topic) => {
//         if (!isCurrent() || roomRef.current !== room) return;

//         // Live transcript stream (agni/transcript)
//         if (topic === TRANSCRIPT_TOPIC) {
//           let ev;
//           try {
//             ev = JSON.parse(new TextDecoder().decode(payload));
//           } catch (e) {
//             console.warn("Bad transcript payload:", e);
//             return;
//           }
//           setTestTranscript((prev) => applyTranscriptEvent(prev, ev));
//           return;
//         }

//         // Existing audio stop/resume handling
//         if (topic !== AUDIO_CONTROL_TOPIC) return;
//         const msg = new TextDecoder().decode(payload);
//         if (msg !== "stop" && msg !== "resume") return;
//         audioContainerRef.current?.querySelectorAll("audio").forEach((el) => {
//           el.muted = msg === "stop";
//         });
//       });
//       room.on(RoomEvent.Disconnected, () => {
//         if (isCurrent() && roomRef.current === room) teardownTest();
//       });

//       await room.connect(data.livekit.url, data.livekit.token);
//       if (!isCurrent() || roomRef.current !== room) {
//         micTrack?.stop();
//         return;
//       }

//       // Ask the backend to replay the transcript so far (page refresh / late join).
//       try {
//         await room.localParticipant.publishData(new Uint8Array([1]), {
//           reliable: true,
//           topic: TRANSCRIPT_REQUEST_TOPIC,
//         });
//       } catch (e) {
//         console.warn("Transcript history request failed:", e);
//       }

//       // Publish the pre-acquired mic under the track name the worker expects.
//       await room.localParticipant.publishTrack(micTrack, {
//         name: data.tracks?.microphone || "microphone",
//         source: Track.Source.Microphone,
//       });
//       micTrack = null; // ownership transferred to the room

//       try { await room.startAudio(); } catch { /* autoplay may already be allowed */ }

//       if (!isCurrent() || roomRef.current !== room) return;
//       callLiveRef.current = true;
//       setTestStatus("live");

//       pollSession();
//       pollRef.current = setInterval(pollSession, SESSION_POLL_INTERVAL_MS);
//       timerRef.current = setInterval(() => setTestElapsed((s) => s + 1), 1000);
//     } catch (error) {
//       if (!isCurrent()) {
//         if (micTrack) {
//           try { micTrack.stop(); } catch { /* already stopped */ }
//         }
//         return;
//       }
//       console.error("Start test failed:", error?.response?.data || error);
//       const message = parseApiError(
//         error,
//         error?.message || "Unable to start the test call."
//       );
//       setTestError(message);
//       toast.error(message);
//       if (micTrack) {
//         try { micTrack.stop(); } catch { /* already stopped */ }
//       }
//       await teardownTest();
//     }
//   };

//   const handleEndTest = () => teardownTest();

//   const handleToggleMute = async () => {
//     const room = roomRef.current;
//     if (!room) return;
//     const nextMuted = !testMuted;
//     try {
//       await room.localParticipant.setMicrophoneEnabled(!nextMuted);
//       setTestMuted(nextMuted);
//     } catch (error) {
//       console.error("Toggle mic failed:", error);
//       toast.error("Unable to change microphone state.");
//     }
//   };

//   useEffect(() => {
//     const transcript = transcriptEndRef.current?.parentElement;
//     if (transcript) transcript.scrollTop = transcript.scrollHeight;
//   }, [testTranscript]);

//   useEffect(() => {
//     return () => {
//       stopPolling();
//       callTokenRef.current = null;
//       const room = roomRef.current;
//       roomRef.current = null;
//       if (room) room.disconnect();
//       const sessionId = sessionIdRef.current;
//       sessionIdRef.current = null;
//       if (sessionId) {
//         axios.delete(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() }).catch(() => {});
//       }
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const formatElapsed = (total) => {
//     const m = String(Math.floor(total / 60)).padStart(2, "0");
//     const s = String(total % 60).padStart(2, "0");
//     return `${m}:${s}`;
//   };

//   // ------------------------------------------------------------
//   // Load catalog
//   // ------------------------------------------------------------
//   useEffect(() => {
//     let cancelled = false;
//     const loadCatalog = async () => {
//       setCatalogLoading(true);
//       setCatalogError("");
//       try {
//         const response = await axios.get(`${config.BASE_URL}/catalog`, { headers: getAuthHeaders() });
//         const data = response.data || {};
//         const next = {
//           languages: Array.isArray(data.languages) ? data.languages : [],
//           accents: Array.isArray(data.accents) ? data.accents : [],
//           voices: Array.isArray(data.voices) ? data.voices : [],
//         };
//         if (cancelled) return;
//         setCatalog(next);
//         // Keep "auto" (Auto Detect) even if the catalog does not list it
//         if (next.languages.length)
//           setSelectedLanguage((cur) =>
//             cur === AUTO_LANGUAGE_ID || next.languages.some((i) => i.id === cur) ? cur : next.languages[0].id
//           );
//         if (next.accents.length)
//           setAccent((cur) => (next.accents.some((i) => i.id === cur) ? cur : next.accents[0].id));
//         if (next.voices.length)
//           setVoice((cur) => (next.voices.some((i) => i.id === cur) ? cur : next.voices[0].id));
//       } catch (error) {
//         console.error("Failed to load catalog:", error?.response?.data || error);
//         if (!cancelled) setCatalogError(parseApiError(error, "Unable to load languages, accents and voices."));
//       } finally {
//         if (!cancelled) { setCatalogLoading(false); setCatalogLoaded(true); }
//       }
//     };
//     loadCatalog();
//     return () => { cancelled = true; };
//   }, []);

//   // ------------------------------------------------------------
//   // Load LLM models
//   // ------------------------------------------------------------
//   useEffect(() => {
//     let cancelled = false;
//     const loadModels = async () => {
//       try {
//         const response = await axios.get(`${config.BASE_URL}/models`, { headers: getAuthHeaders() });
//         const list = Array.isArray(response.data?.models) ? response.data.models : [];
//         if (cancelled) return;
//         setModels(list);
//         if (list.length) setModel((cur) => (list.some((m) => m.id === cur) ? cur : list[0].id));
//       } catch (error) {
//         console.error("Failed to load models:", error?.response?.data || error);
//         if (!cancelled) toast.error("Unable to load models.");
//       } finally {
//         if (!cancelled) setModelsLoaded(true);
//       }
//     };
//     loadModels();
//     return () => { cancelled = true; };
//   }, []);

//   // ------------------------------------------------------------
//   // Load knowledge bases
//   // ------------------------------------------------------------
//   useEffect(() => {
//     let cancelled = false;
//     const loadKnowledgeBases = async () => {
//       setKnowledgeBasesLoading(true);
//       try {
//         const response = await axios.get(`${config.BASE_URL}/knowledge-bases`, { headers: getAuthHeaders() });
//         const items = Array.isArray(response.data?.items) ? response.data.items : [];
//         if (!cancelled) setKnowledgeBases(items);
//       } catch (error) {
//         console.error("Failed to load knowledge bases:", error);
//         if (!cancelled) setKnowledgeBases([]);
//       } finally {
//         if (!cancelled) setKnowledgeBasesLoading(false);
//       }
//     };
//     loadKnowledgeBases();
//     return () => { cancelled = true; };
//   }, []);

//   // Filter canonical catalog voices without treating auto as a spoken language.
//   const modelVoices = models.find((item) => item.id === model)?.voices;
//   const availableVoices = catalog.voices.filter((item) =>
//     (selectedLanguage === AUTO_LANGUAGE_ID || item.languages?.includes(selectedLanguage)) &&
//     (!accent || String(item.accent || "").toLowerCase() === accent.toLowerCase()) &&
//     (!Array.isArray(modelVoices) || modelVoices.some((v) => v.id === item.id))
//   );
//   const availableVoiceIds = availableVoices.map((item) => item.id).join(",");
//   useEffect(() => {
//     const ids = availableVoiceIds ? availableVoiceIds.split(",") : [];
//     setVoice((current) => ids.includes(current) ? current : (ids[0] || ""));
//   }, [availableVoiceIds]);

//   // ------------------------------------------------------------
//   // EDIT MODE: fetch the saved agent
//   // ------------------------------------------------------------
//   useEffect(() => {
//     if (!editId) return undefined;
//     let cancelled = false;
//     const loadAgent = async () => {
//       setAgentLoading(true);
//       try {
//         const response = await axios.get(
//           `${config.BASE_URL}/agents/${encodeURIComponent(editId)}`,
//           { headers: getAuthHeaders() }
//         );
//         let data = response.data;
//         if (data?.data && typeof data.data === "object") data = data.data;
//         if (data?.agent && typeof data.agent === "object") data = data.agent;
//         if (!cancelled) setLoadedAgent(data || {});
//       } catch (error) {
//         console.error("Failed to load agent:", error?.response?.data || error);
//         if (!cancelled) {
//           const msg = parseApiError(error, "Unable to load this agent.");
//           setSaveError(msg);
//           toast.error(msg);
//         }
//       } finally {
//         if (!cancelled) setAgentLoading(false);
//       }
//     };
//     loadAgent();
//     return () => { cancelled = true; };
//   }, [editId]);

//   // ------------------------------------------------------------
//   // EDIT MODE: fill the form once the agent AND catalog/models are ready
//   // ------------------------------------------------------------
//   useEffect(() => {
//     if (!isEditMode || !loadedAgent || appliedRef.current || !catalogLoaded || !modelsLoaded) return;
//     appliedRef.current = true;

//     const a = loadedAgent;

//     if (a.name) setAgentName(a.name);
//     if (a.timezone) setTimezone(a.timezone);

//     const welcome = a.welcome_message;
//     const savedStartMode = a.conversation_start_mode;
//     if (["user_first", "agent_first", "silent"].includes(savedStartMode)) {
//       setWelcomeMode(savedStartMode);
//     } else {
//       setWelcomeMode(asObj(welcome).enabled === false ? "silent" : "agent_first");
//     }
//     if (typeof welcome === "string") {
//       setWelcomeMessage(welcome);
//     } else {
//       const w = asObj(welcome);
//       if (w.message) setWelcomeMessage(w.message);
//     }

//     const sp = a.system_prompt;
//     setSystemPrompt(typeof sp === "string" ? sp : asObj(sp).content || "");

//     const savedTemp = asObj(a.metadata).temperature;
//     if (typeof savedTemp === "number") setTemperature(savedTemp);

//     setMemoryEnabled(Boolean(typeof a.memory === "object" ? asObj(a.memory).enabled : a.memory_enabled));
//     setEmotionEnabled(
//       typeof a.emotion === "string"
//         ? ["enabled", "true", "on"].includes(a.emotion.toLowerCase())
//         : Boolean(asObj(a.emotion).enabled)
//     );

//     const savedModelId = typeof a.model === "string" ? a.model : asObj(a.model).id || a.llm_model || "";
//     if (savedModelId) setModel(savedModelId);

//     const voiceKeys = [
//       typeof a.voice === "string" ? a.voice : asObj(a.voice).id,
//       asObj(a.voice).voice_id,
//       a.voice_id,
//       asObj(a.voice).name,
//     ]
//       .filter(Boolean)
//       .map((k) => String(k).toLowerCase());
//     const voiceMeta = catalog.voices.find(
//       (v) => voiceKeys.includes(String(v.id).toLowerCase()) || voiceKeys.includes(String(v.name || "").toLowerCase())
//     );
//     const savedVoiceId = voiceMeta?.id || "";

//     const savedAccentObj = asObj(a.accent);
//     const savedAccentKey = String(
//       typeof a.accent === "string" ? a.accent : savedAccentObj.country || savedAccentObj.id || ""
//     ).toLowerCase();
//     const accentMatch =
//       (voiceMeta?.accent &&
//         catalog.accents.find((x) => String(x.id).toLowerCase() === String(voiceMeta.accent).toLowerCase())) ||
//       catalog.accents.find(
//         (x) => String(x.id).toLowerCase() === savedAccentKey || String(x.label || "").toLowerCase() === savedAccentKey
//       );
//     if (accentMatch) setAccent(accentMatch.id);

//     // Saved "auto" stays Auto Detect. Older agents keep their saved language.
//     // Agents saved without any language keep the old behaviour (voice's first language).
//     let lang = fromLangCode(savedAccentObj.language || asObj(a.speech_settings).language || "");
//     if (lang !== AUTO_LANGUAGE_ID) {
//       if (!lang) {
//         lang =
//           voiceMeta?.languages?.[0] ||
//           catalog.languages.find((l) => l.id !== AUTO_LANGUAGE_ID)?.id ||
//           "english";
//       } else if (voiceMeta?.languages?.length && !voiceMeta.languages.includes(lang)) {
//         lang = voiceMeta.languages[0];
//       }
//     }
//     setSelectedLanguage(lang);

//     if (savedVoiceId) setVoice(savedVoiceId);

//     const kbSource = [
//       a.knowledge_base,
//       a.knowledge_bases,
//       asObj(a.knowledge_base).knowledge_base_ids,
//       asObj(a.knowledge_base).knowledge_bases,
//       a.knowledge_base_ids,
//       a.knowledge_base_id,
//     ].find((v) => (Array.isArray(v) && v.length) || (typeof v === "string" && v));
//     const kbList = Array.isArray(kbSource) ? kbSource : kbSource ? [kbSource] : [];
//     setSelectedKnowledgeBaseIds(
//       kbList
//         .map((item) =>
//           typeof item === "string" ? item : item?.id || item?.knowledge_base_id || item?.kb_id || ""
//         )
//         .filter(Boolean)
//     );

//     const cal = asObj(a.calendar);
//     setSelectedCalendar(
//       (Array.isArray(cal.calendar_ids) && cal.calendar_ids[0]) || cal.calendar_id || ""
//     );

//     const crmProvider = asObj(a.crm_sync).provider;
//     setSalesforce(crmProvider === "salesforce");
//     setGohighlevel(crmProvider === "gohighlevel");

//     const ss = asObj(a.speech_settings);
//     setTranscriptionLanguage(ss.transcription_language ? fromLangCode(ss.transcription_language) : "auto");
//     setBackgroundSound(ss.background_sound || "none");
//     if (ss.interruption_sensitivity != null) setInterruptionSensitivity(Number(ss.interruption_sensitivity));
//     const savedSpeed = ss.speed ?? ss.speech_speed;
//     if (savedSpeed != null) setSpeechSpeed(Number(savedSpeed));
//     const rem = asObj(ss.reminder_message);
//     setReminderMessage(rem.message || "");
//     if (rem.max_reminders != null) setReminderTimes(rem.max_reminders);
//     if (rem.interval_seconds != null) setReminderSeconds(rem.interval_seconds);

//     const cs = asObj(a.call_settings);
//     setVoicemailDetection(Boolean(cs.voicemail_detection));
//     const dur = asObj(cs.max_duration);
//     if (dur.duration_minutes != null) setDurationLimit(dur.duration_minutes);
//     const silence = asObj(cs.end_call_on_silence);
//     setEndOnSilence(Boolean(silence.enabled));
//     if (silence.timeout_seconds != null) setSilenceTimeout(silence.timeout_seconds);
//     const emergency = asObj(cs.emergency_fallback);
//     setEmergencyFallback(Boolean(emergency.enabled));
//     setEmergencyNumber(emergency.phone_number || "");
//     const ring = asObj(cs.advanced).ring_duration_seconds;
//     if (ring != null) setRingDuration(ring);

//     const pc = asObj(a.post_call_data_extraction);
//     if (pc.model) setExtractionModel(pc.model);
//     setExtractionFields(
//       (Array.isArray(pc.fields) ? pc.fields : []).map((f, i) => ({
//         id: `field-${Date.now()}-${i}`,
//         type: f.type,
//         name: f.name || `field_${i + 1}`,
//         description: f.description || "",
//         choices: Array.isArray(f.choices) ? f.choices.map(String) : [],
//         examples: Array.isArray(f.format_examples) ? f.format_examples.map(String) : [],
//       }))
//     );

//     const wh = asObj(a.webhook_settings);
//     setWebhooks(
//       (Array.isArray(wh.webhooks) ? wh.webhooks : wh.configuration?.url ? [wh.configuration] : []).map((w, i) => ({
//         id: `wh-${Date.now()}-${i}`,
//         url: w.url,
//         headers: w.headers || {},
//         retries: w.retries || 0,
//       }))
//     );

//     setPromptVars(
//       Object.entries(asObj(a.prompt_variables)).map(([key, value]) => ({ key, value: value ?? "" }))
//     );

//     setFunctions(
//       (Array.isArray(a.functions) ? a.functions : []).map((raw, i) => {
//         const fn = normalizeFunction(raw);
//         return { ...fn, id: fn.serverId || `missing-function-id-${i}` };
//       })
//     );
//     setFunctionReferencesDirty(false);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [isEditMode, loadedAgent, catalogLoaded, modelsLoaded]);

//   // ============================================================
//   // SAVE
//   // ============================================================
//   const handleSaveAgent = async () => {
//     if (isSaving || fnSaving || fnBusyId) return;
//     if (createdAgent && functionReferencesDirty) {
//       setIsSaving(true);
//       try {
//         const references = await buildAgentFunctionReferences(functions);
//         await axios.patch(`${config.BASE_URL}/agents/${encodeURIComponent(createdAgent.id || createdAgent.agent_id)}`,
//           { functions: references }, { headers: getAuthHeaders() });
//         setFunctionReferencesDirty(false);
//         setSaveMessage("Agent functions updated.");
//         toast.success("Agent functions updated.");
//       } catch (error) {
//         setSaveError(parseApiError(error, "Unable to save agent functions."));
//       } finally {
//         setIsSaving(false);
//       }
//       return;
//     }
//     if (createdAgent) {
//       if (testStatus !== "idle") await teardownTest();
//       navigate("/agents");
//       return;
//     }

//     if (agentLoading || (isEditMode && !appliedRef.current)) {
//       setSaveError("Agent details are still loading. Please wait a moment.");
//       return;
//     }

//     setSaveMessage("");
//     setSaveError("");

//     const trimmedName = agentName.trim();
//     if (!trimmedName || trimmedName === "Unnamed Agent") {
//       setSaveError("Please enter an agent name before saving.");
//       return;
//     }
//     setWelcomeError("");
//     if (welcomeMode !== "silent" && !welcomeMessage.trim()) {
//       setWelcomeError("Welcome message is required.");
//       setWelcomeOpen(true);
//       setSaveError("Please enter a welcome message before saving.");
//       return;
//     }
//     if (!systemPrompt.trim()) {
//       setSaveError("Please write a system prompt before saving.");
//       return;
//     }
//     if (!getToken()) {
//       setSaveError("Authentication token not found. Please login again.");
//       navigate("/login", { replace: true });
//       return;
//     }
//     if (catalogLoading || catalogError || !availableVoices.some((item) => item.id === voice)) {
//       setSaveError("Please load the voice catalog and select an available voice before saving.");
//       return;
//     }
//     if (webhookUrl.trim()) {
//       setSaveError("You typed a webhook URL but did not click Add. Add it or clear the field.");
//       return;
//     }
//     if (extractionFields.some((f) => !f.name.trim())) {
//       setSaveError("Every post-call extraction field needs a name.");
//       return;
//     }
//     if (emergencyFallback && !emergencyNumber.trim()) {
//       setSaveError("Enter a phone number for the emergency fallback or turn it off.");
//       return;
//     }

//     try {
//       setIsSaving(true);

//       const voiceMeta = catalog.voices.find((item) => item.id === voice);
//       const selectedAccent = catalog.accents.find((item) => item.id === accent);
//       const modelMeta = models.find((m) => m.id === model);

//       const calendarIds = selectedCalendar ? [selectedCalendar] : [];
//       const crmProvider = salesforce ? "salesforce" : gohighlevel ? "gohighlevel" : null;

//       const webhookList = webhooks.map(({ id, ...w }) => ({
//         url: w.url,
//         method: "POST",
//         headers: w.headers || {},
//         retries: Math.max(0, Number(w.retries) || 0),
//         timeout_seconds: 10,
//       }));

//       const promptVariables = {};
//       promptVars.forEach(({ key, value }) => {
//         if (key.trim()) promptVariables[key.trim()] = value ?? "";
//       });

//       const payload = {
//         name: trimmedName,
//         ...(isEditMode ? {} : { status: "active", ...(CLIENT_ID ? { client_id: CLIENT_ID } : {}) }),
//         timezone,

//         model: model ? { id: model, name: modelMeta?.id || model } : null,
//         voice: {
//           id: voiceMeta?.id || voice,
//           name: voiceMeta?.name || voice,
//           gender: (voiceMeta?.gender || "unknown").toLowerCase(),
//         },
//         memory: { enabled: memoryEnabled },
//         emotion: { enabled: emotionEnabled },
//         accent: {
//           country: selectedAccent?.label || accent,
//           language: langCode(selectedLanguage),
//           languages: selectedAccent?.languages?.length
//             ? selectedAccent.languages
//             : [selectedLanguage],
//         },
//         conversation_start_mode: welcomeMode,
//         welcome_message: {
//           enabled: welcomeMode !== "silent",
//           message: welcomeMode === "silent" ? null : welcomeMessage,
//         },

//         system_prompt: { content: systemPrompt },

//         functions: await buildAgentFunctionReferences(functions),

//         calendar: {
//           enabled: calendarIds.length > 0,
//           calendar_id: calendarIds[0] || null,
//           calendar_ids: calendarIds,
//         },
//         crm_sync: {
//           enabled: Boolean(crmProvider),
//           provider: crmProvider,
//           connection_id: null,
//           sync_leads: Boolean(crmProvider),
//           configuration: {},
//         },
//         knowledge_base: {
//           enabled: selectedKnowledgeBaseIds.length > 0,
//           knowledge_base_ids: selectedKnowledgeBaseIds,
//         },

//         speech_settings: {
//           language: langCode(selectedLanguage),
//           speed: speechSpeed,
//           speech_speed: speechSpeed,
//           pitch: 0,
//           silence: {
//             enabled: endOnSilence,
//             timeout_seconds: endOnSilence ? silenceTimeout : null,
//           },
//           transcription_language: transcriptionLanguage === "auto" ? null : langCode(transcriptionLanguage),
//           background_sound: backgroundSound === "none" ? null : backgroundSound,
//           interruption_sensitivity: interruptionSensitivity,
//           reminder_message: {
//             enabled: Boolean(reminderMessage.trim()),
//             message: reminderMessage.trim() || null,
//             max_reminders: Math.max(0, Number(reminderTimes) || 0),
//             interval_seconds: Math.max(1, Number(reminderSeconds) || 1),
//           },
//         },

//         call_settings: {
//           recording_enabled: true,
//           transcription_enabled: true,
//           voicemail_detection: voicemailDetection,
//           max_duration: { enabled: true, duration_minutes: durationLimit },
//           end_call_on_silence: {
//             enabled: endOnSilence,
//             timeout_seconds: endOnSilence ? silenceTimeout : null,
//           },
//           emergency_fallback: {
//             enabled: emergencyFallback,
//             phone_number: emergencyFallback ? emergencyNumber.trim() : null,
//           },
//           fallback: {
//             enabled: true,
//             message: "Sorry, I am unable to help with that right now. Please try again later.",
//           },
//           advanced: { ring_duration_seconds: ringDuration },
//         },

//         post_call_data_extraction: {
//           model: extractionModel,
//           fields: buildExtractionPayload(),
//         },

//         webhook_settings: {
//           enabled: webhookList.length > 0,
//           webhooks: webhookList,
//           events: ["call_started", "call_ended"],
//           configuration: webhookList[0] || {
//             url: null, method: "POST", headers: {}, retries: 0, timeout_seconds: 10,
//           },
//         },

//         prompt_variables: promptVariables,
//         metadata: { temperature },
//       };

//       if (isEditMode) {
//         const patchPayload = {
//           ...payload,
//           system_prompt: systemPrompt,
//           welcome_message: welcomeMode === "silent" ? "" : welcomeMessage,
//           voice: voiceMeta?.id || voice,
//           emotion: emotionEnabled ? "enabled" : "disabled",
//           accent: accent,
//           knowledge_base: selectedKnowledgeBaseIds.map((kbId) => {
//             const kb = knowledgeBases.find((item) => item.id === kbId);
//             return { id: kbId, knowledge_base_id: kbId, name: kb?.name || kb?.title || "" };
//           }),
//         };
//         await axios.patch(
//           `${config.BASE_URL}/agents/${encodeURIComponent(editId)}`,
//           patchPayload,
//           { headers: getAuthHeaders() }
//         );
//         setFunctionReferencesDirty(false);
//         setSaveMessage("Agent updated. You can run Start Test, or go back to Agents.");
//         toast.success("Agent updated successfully!", { position: "top-right", autoClose: 1800 });
//         return;
//       }

//       const response = await axios.post(`${config.BASE_URL}/agents`, payload, { headers: getAuthHeaders() });

//       setCreatedAgent(response.data);
//       setFunctionReferencesDirty(false);
//       setSaveMessage("Agent created. You can now run Start Test, then click Done.");
//       localStorage.setItem("ravanai_last_created_agent", JSON.stringify(response.data));

//       toast.success("Agent created successfully!", { position: "top-right", autoClose: 1800 });
//     } catch (error) {
//       console.error("Create Agent API failed:", {
//         status: error?.response?.status,
//         response: error?.response?.data,
//       });
//       const apiError = parseApiError(error, isEditMode ? "Unable to update the agent. Please try again." : "Unable to create the agent. Please try again.");
//       setSaveError(apiError);
//       toast.error(apiError);
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   // Accent changed (used by the Accent panel AND by the voice picker dropdown)
//   const handleAccentSelect = (accentId) => {
//     setAccent(accentId);
//     const chosen = catalog.accents.find((item) => item.id === accentId);
//     if (selectedLanguage !== AUTO_LANGUAGE_ID && chosen?.languages?.length && !chosen.languages.includes(selectedLanguage)) {
//       setSelectedLanguage(chosen.languages[0]);
//     }
//   };

//   const currentVoice = catalog.voices.find((item) => item.id === voice);
//   const voiceLabel = currentVoice?.name || "Select voice";
//   const accentLabel = catalog.accents.find((item) => item.id === accent)?.label || accent;

//   // Shared props for the function modals (add vs edit)
//   const modalSaveHandler = editingFn ? handleUpdateFunction : handleAddFunction;

//   // Mobile header helpers
//   const headerAgentId = createdAgent?.id || editId || "";
//   const handleCopyAgentId = () => {
//     if (!headerAgentId) {
//       toast.info("Save the agent first to copy its ID.");
//       return;
//     }
//     navigator.clipboard.writeText(headerAgentId);
//     toast.success("Agent ID copied");
//   };

//   // System prompt stats (mobile header chips)
//   const promptWords = systemPrompt.trim() ? systemPrompt.trim().split(/\s+/).length : 0;
//   const promptTokens = Math.floor(systemPrompt.length / 4);

//   // ============================================================
//   // RENDER
//   // ============================================================
//   return (
//     <div className="flex h-screen max-h-screen flex-col overflow-hidden bg-white text-zinc-900 transition-colors duration-300 lg:bg-zinc-100 dark:bg-[#09090B] dark:text-zinc-100">
//       <style>{`
//         .thin-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
//         .thin-scroll::-webkit-scrollbar-track { background: transparent; }
//         .thin-scroll::-webkit-scrollbar-thumb { background: rgba(120,120,130,0.35); border-radius: 9999px; }
//         .thin-scroll { scrollbar-width: thin; }
//       `}</style>

//       {/* TOP BAR */}
//       <div className="z-20 shrink-0 border-b border-black/[0.06] bg-white/95 backdrop-blur-xl lg:bg-zinc-100/95 dark:border-white/[0.06] dark:bg-[#09090B]/95">
//         <div className="hidden items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:flex lg:px-8">
//           <div className="flex min-w-0 items-center gap-3">
//             <button
//               onClick={() => navigate("/agents")}
//               className="flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
//             >
//               <ArrowLeft size={14} /> Back
//             </button>

//             <div className="min-w-0">
//               <div className="flex items-center gap-2">
//                 <span className="text-sm font-semibold text-zinc-500">Agent name :</span>
//                 {isEditingName && !createdAgent ? (
//                   <input
//                     autoFocus
//                     value={agentName}
//                     onChange={(e) => setAgentName(e.target.value)}
//                     onBlur={() => setIsEditingName(false)}
//                     onKeyDown={(e) => e.key === "Enter" && setIsEditingName(false)}
//                     className="bg-transparent text-sm font-semibold outline-none"
//                   />
//                 ) : (
//                   <span className="text-sm font-semibold">{agentName}</span>
//                 )}
//                 <HelpCircle size={13} className="text-zinc-400" />
//                 {!createdAgent && (
//                   <button onClick={() => setIsEditingName(true)} className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200">
//                     <Pencil size={13} />
//                   </button>
//                 )}
//               </div>
//               <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-zinc-500">
//                 <span>{createdAgent?.id ? `${createdAgent.id.slice(0, 8)}…` : isEditMode ? (agentLoading ? "Loading agent…" : `${editId.slice(0, 8)}…`) : "Not saved yet"}</span>
//                 {(createdAgent?.id || isEditMode) && (
//                   <button onClick={() => { navigator.clipboard.writeText(createdAgent?.id || editId); toast.success("Agent ID copied"); }}>
//                     <Copy size={11} />
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>

//           <div className="flex shrink-0 flex-col items-end gap-1">
//             <div className="flex items-center gap-2">
//               <ThemeToggle theme={theme} onToggle={handleThemeToggle} />
//               <button
//                 onClick={handleSaveAgent}
//                 disabled={isSaving || agentLoading}
//                 className="flex h-9 items-center rounded-lg bg-cyan-500 px-4 text-xs font-semibold text-white transition hover:bg-cyan-400 disabled:opacity-60 dark:bg-cyan-400 dark:text-slate-950"
//               >
//                 {isSaving ? "Saving..." : createdAgent && !functionReferencesDirty ? "Done" : isEditMode || createdAgent ? "Save Changes" : "Save"}
//               </button>
//             </div>
//             <div className="max-w-[420px] text-right text-[10px]">
//               {saveError ? (
//                 <span className="whitespace-pre-wrap text-red-500">{saveError}</span>
//               ) : saveMessage ? (
//                 <span className="text-emerald-500">{saveMessage}</span>
//               ) : null}
//             </div>
//           </div>
//         </div>

//         {/* MOBILE HEADER (below lg) */}
//         <div className="px-4 py-3 lg:hidden">
//           <div className="flex items-center gap-2.5">
//             <button
//               onClick={() => navigate("/agents")}
//               aria-label="Back"
//               className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-black/[0.08] bg-white text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
//             >
//               <ArrowLeft size={14} />
//             </button>
//             {isEditingName && !createdAgent ? (
//               <input
//                 autoFocus
//                 value={agentName}
//                 onChange={(e) => setAgentName(e.target.value)}
//                 onBlur={() => setIsEditingName(false)}
//                 onKeyDown={(e) => e.key === "Enter" && setIsEditingName(false)}
//                 className="min-w-0 flex-1 bg-transparent text-sm font-semibold outline-none"
//               />
//             ) : (
//               <span className="min-w-0 truncate text-sm font-semibold">{agentName}</span>
//             )}
//             <HelpCircle size={13} className="shrink-0 text-zinc-400" />
//             {!createdAgent && (
//               <button onClick={() => setIsEditingName(true)} aria-label="Edit agent name" className="shrink-0 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200">
//                 <Pencil size={13} />
//               </button>
//             )}
//           </div>

//           <div className="mt-2.5 flex items-center justify-between gap-2">
//             <div className="flex min-w-0 items-center gap-1.5 text-[11px] text-zinc-500">
//               <span className="truncate">{createdAgent?.id ? `${createdAgent.id.slice(0, 8)}…` : isEditMode ? (agentLoading ? "Loading agent…" : `${editId.slice(0, 8)}…`) : "Not saved yet"}</span>
//               {(createdAgent?.id || isEditMode) && (
//                 <button onClick={handleCopyAgentId}>
//                   <Copy size={11} />
//                 </button>
//               )}
//             </div>
//             <div className="flex shrink-0 items-center gap-1.5">
//               <span
//                 aria-hidden="true"
//                 className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-black/[0.08] bg-white text-cyan-600 dark:border-white/[0.08] dark:bg-[#101012] dark:text-cyan-400"
//               >
//                 <Compass size={14} />
//                 <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-cyan-500" />
//               </span>
//               <ThemeToggle theme={theme} onToggle={handleThemeToggle} />
//               <button
//                 type="button"
//                 onClick={handleCopyAgentId}
//                 aria-label="Copy agent ID"
//                 className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/[0.08] bg-white text-zinc-600 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
//               >
//                 <Copy size={14} />
//               </button>
//               <button
//                 onClick={handleSaveAgent}
//                 disabled={isSaving || agentLoading}
//                 className="flex h-8 items-center rounded-lg bg-cyan-500 px-4 text-xs font-semibold text-white transition hover:bg-cyan-400 disabled:opacity-60 dark:bg-cyan-400 dark:text-slate-950"
//               >
//                 {isSaving ? "Saving..." : createdAgent && !functionReferencesDirty ? "Done" : isEditMode || createdAgent ? "Save Changes" : "Save"}
//               </button>
//             </div>
//           </div>

//           {(saveError || saveMessage) && (
//             <div className="mt-1.5 text-right text-[10px]">
//               {saveError ? (
//                 <span className="whitespace-pre-wrap text-red-500">{saveError}</span>
//               ) : (
//                 <span className="text-emerald-500">{saveMessage}</span>
//               )}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* MOBILE TABS (below lg) */}
//       <div className="shrink-0 px-4 pt-3 lg:hidden">
//         <div role="tablist" className="grid grid-cols-3 gap-1 rounded-lg border border-black/[0.08] bg-white p-1 dark:border-white/[0.08] dark:bg-[#101012]">
//           {[["config", "Configuration"], ["tools", "Tools"], ["test", "Test Agent"]].map(([key, label]) => (
//             <button
//               key={key}
//               type="button"
//               role="tab"
//               aria-selected={mobileTab === key}
//               onClick={() => setMobileTab(key)}
//               className={`h-8 rounded-md text-[11px] font-medium transition ${
//                 mobileTab === key
//                   ? "bg-zinc-100 text-zinc-900 dark:bg-white/[0.08] dark:text-zinc-100"
//                   : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
//               }`}
//             >
//               {label}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* 3-COLUMN (desktop) / ONE TAB AT A TIME (mobile) */}
//       <div className={`grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-hidden p-3 sm:p-5 ${mobileTab === "test" ? "bg-zinc-100 dark:bg-transparent" : ""} lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)_minmax(300px,0.8fr)] lg:bg-transparent lg:p-4`}>
//         {/* LEFT */}
//         <div className={`thin-scroll ${mobileTab === "config" ? "flex" : "hidden"} h-full min-h-0 flex-col gap-3 overflow-y-auto pb-4 lg:flex lg:pr-2`}>
//           <div className="relative flex flex-col gap-2 lg:flex-row lg:flex-nowrap lg:items-center lg:gap-1.5">
//             {/* Model */}
//             <div className="relative flex w-full items-center gap-2 lg:w-auto lg:min-w-0 lg:shrink lg:gap-1">
//               <button onClick={() => setShowModelPicker((v) => !v)} className={`${pillBtn} min-w-0 flex-1 lg:flex-initial`}>
//                 <span className="min-w-0 max-w-[160px] truncate">{model || "Select model"}</span>
//                 <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
//                 <HelpCircle size={13} className="text-zinc-400 lg:hidden" />
//               </button>
//               <button
//                 onClick={() => setShowProviderSettings((v) => !v)}
//                 className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition lg:h-8 lg:w-8 ${
//                   showProviderSettings
//                     ? "border-cyan-500/50 bg-cyan-500/[0.08] text-cyan-600 dark:text-cyan-400"
//                     : "border-black/[0.08] bg-white text-zinc-500 dark:border-white/[0.08] dark:bg-[#101012]"
//                 }`}
//               >
//                 <SlidersHorizontal size={12} />
//               </button>
//               {showModelPicker && (
//                 <ModelDropdown
//                   models={models}
//                   current={model}
//                   onSelect={(id) => {
//                     setModel(id);
//                     setShowModelPicker(false);
//                   }}
//                   onClose={() => setShowModelPicker(false)}
//                 />
//               )}
//               {showProviderSettings && (
//                 <AIProviderSettings
//                   temperature={temperature}
//                   onTemperatureChange={setTemperature}
//                   onClose={() => setShowProviderSettings(false)}
//                 />
//               )}
//             </div>

//             {/* Voice */}
//             <div className="relative flex w-full items-center gap-1 lg:w-auto lg:min-w-0 lg:shrink">
//               <button onClick={() => setShowVoicePicker(true)} disabled={testStatus !== "idle"} className={`${pillBtn} lg:min-w-0 disabled:opacity-50`}>
//                 <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400 text-[9px] font-bold text-slate-900 lg:h-4 lg:w-4 lg:text-[8px]">
//                   {String(voiceLabel)[0]?.toUpperCase()}
//                 </span>
//                 <span className="min-w-0 truncate">{voiceLabel}</span>
//                 <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
//                 <HelpCircle size={13} className="text-zinc-400 lg:hidden" />
//               </button>
//             </div>

//             {/* Memory */}
//             <div className="relative w-full lg:w-auto lg:shrink-0">
//               <button onClick={() => setShowMemoryMenu((v) => !v)} className={pillBtn}>
//                 <span>Memory</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//                 <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
//               </button>
//               {showMemoryMenu && (
//                 <ToggleMenu
//                   onSelect={(v) => { setMemoryEnabled(v === "Enable"); setShowMemoryMenu(false); }}
//                   onClose={() => setShowMemoryMenu(false)}
//                   selected={memoryEnabled ? "Enable" : "Disable"}
//                 />
//               )}
//             </div>

//             {/* Emotion */}
//             <div className="relative w-full lg:w-auto lg:shrink-0">
//               <button onClick={() => setShowEmotionMenu((v) => !v)} className={pillBtn}>
//                 <span>Emotion</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//                 <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
//               </button>
//               {showEmotionMenu && (
//                 <ToggleMenu
//                   onSelect={(v) => { setEmotionEnabled(v === "Enable"); setShowEmotionMenu(false); }}
//                   onClose={() => setShowEmotionMenu(false)}
//                   selected={emotionEnabled ? "Enable" : "Disable"}
//                 />
//               )}
//             </div>

//             {/* Accent (desktop: the dropdown is anchored to the whole row so it lines up with the column's right edge) */}
//             <div className="relative w-full lg:static lg:w-auto lg:shrink-0">
//               <button onClick={() => setShowAccentPanel((v) => !v)} className={pillBtn}>
//                 <span>Accent</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//                 <span className="text-zinc-500">
//                   <span className="lg:hidden">{accentLabel || "None"}</span>
//                   <span className="hidden lg:inline">{String(accentLabel)[0]}.</span>
//                 </span>
//                 <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
//               </button>
//               {showAccentPanel && (
//                 <AccentPanel
//                   accents={catalog.accents}
//                   languages={catalog.languages}
//                   current={accent}
//                   selectedLanguage={selectedLanguage}
//                   onSelect={handleAccentSelect}
//                   onLanguageSelect={setSelectedLanguage}
//                   loading={catalogLoading}
//                   onClose={() => setShowAccentPanel(false)}
//                 />
//               )}
//             </div>
//           </div>

//           {/* Welcome Message */}
//           <div className="rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
//             <button onClick={() => setWelcomeOpen((v) => !v)} className="flex w-full items-center justify-between px-4 py-3">
//               <div className="flex items-center gap-2">
//                 <MessageSquare size={12} className="text-zinc-500" />
//                 <span className="text-xs font-medium">Welcome Message</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//               </div>
//               {welcomeOpen ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
//             </button>
//             {welcomeOpen && (
//               <div className="border-t border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
//                 <select value={welcomeMode} onChange={(e) => { setWelcomeMode(e.target.value); setWelcomeError(""); }}
//                   className="h-9 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[12px] dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
//                 >
//                   <option value="user_first">User speaks first</option>
//                   <option value="agent_first">Agent speaks first</option>
//                   <option value="silent">Silent</option>
//                 </select>
//                 <textarea
//                   value={welcomeMessage}
//                   onChange={(e) => { setWelcomeMessage(e.target.value); if (welcomeError) setWelcomeError(""); }}
//                   rows={3}
//                   disabled={welcomeMode === "silent"}
//                   required={welcomeMode !== "silent"}
//                   aria-invalid={Boolean(welcomeError)}
//                   placeholder="Enter the welcome message..."
//                   className={`mt-3 w-full resize-y rounded-lg border bg-white px-3 py-2.5 text-[12px] text-zinc-800 outline-none placeholder:text-zinc-400 disabled:opacity-50 dark:bg-[#0e0f12] dark:text-zinc-100 ${
//                     welcomeError
//                       ? "border-red-500 focus:border-red-500 dark:border-red-500"
//                       : "border-black/[0.08] dark:border-white/[0.08]"
//                   }`}
//                 />
//                 {welcomeError && <p className="mt-1.5 text-[11px] text-red-500">{welcomeError}</p>}
//               </div>
//             )}
//           </div>

//           {/* System Prompt */}
//           <div className="flex min-h-[260px] flex-1 flex-col overflow-hidden rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
//             <div className="flex flex-col items-start gap-2 border-b border-black/[0.06] px-4 py-2.5 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between dark:border-white/[0.06]">
//               <div className="flex items-center gap-2">
//                 <div className="flex items-center gap-1">
//                   <span className="h-2 w-2 rounded-full bg-red-400" />
//                   <span className="h-2 w-2 rounded-full bg-amber-400" />
//                   <span className="h-2 w-2 rounded-full bg-emerald-400" />
//                 </div>
//                 <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">System Prompt</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//               </div>
//               <div className="flex flex-wrap items-center gap-1.5">
//                 <div className="relative">
//                   <button
//                     onClick={() => setShowTimezonePicker((v) => !v)}
//                     className="flex items-center gap-1 rounded-md border border-black/[0.08] px-2 py-1 text-[10px] font-medium text-cyan-600 dark:border-white/[0.08] dark:text-cyan-400"
//                   >
//                     <Clock size={10} /> {timezone} <ChevronDown size={10} />
//                   </button>
//                   {showTimezonePicker && (
//                     <TimezonePicker current={timezone} onSelect={setTimezone} onClose={() => setShowTimezonePicker(false)} />
//                   )}
//                 </div>
//                 <span className="flex items-center gap-1 rounded-md border border-black/[0.08] px-2 py-1 text-[10px] text-zinc-600 dark:border-white/[0.08] dark:text-zinc-400">
//                   <span className="text-cyan-500">✱</span>
//                   <span className="lg:hidden">~{promptTokens} tokens</span>
//                   <span className="hidden lg:inline">≈{Math.ceil(systemPrompt.length / 4)} tokens</span>
//                 </span>
//                 <span className="hidden rounded-md border border-black/[0.08] px-2 py-1 text-[10px] text-zinc-600 lg:inline dark:border-white/[0.08] dark:text-zinc-400">
//                   {"{var}"} for variables
//                 </span>
//                 <span className="text-[10px] text-zinc-500 lg:hidden">{promptWords} / {MAX_PROMPT_WORDS} words</span>
//               </div>
//             </div>
//             <textarea
//               value={systemPrompt}
//               onChange={(e) => setSystemPrompt(e.target.value)}
//               placeholder="Type in a universal prompt for your agent, such as its role, conversational style, objective, etc."
//               className="min-h-0 flex-1 resize-none bg-transparent px-4 py-3 text-[13px] leading-relaxed outline-none placeholder:text-zinc-500 dark:text-zinc-200"
//             />
//           </div>
//         </div>

//         {/* MIDDLE */}
//         <div className={`thin-scroll ${mobileTab === "tools" ? "block" : "hidden"} h-full min-h-0 space-y-0 overflow-y-auto pb-4 lg:block lg:space-y-2.5 lg:pr-2`}>
//           {/* FUNCTIONS */}
//           <Section
//             icon={Braces}
//             title="Functions"
//             badge={String(functions.length)}
//             badgeTone="neutral"
//             extras={
//               <>
//                 <Compass size={14} className="text-cyan-600 dark:text-cyan-400" />
//                 <Info size={14} className="text-zinc-500 dark:text-zinc-400" />
//               </>
//             }
//             open={openSections.functions}
//             onToggle={() => toggleSection("functions")}
//           >
//             <div className="relative mb-3" ref={functionDropdownRef}>
//               <button ref={functionButtonRef} type="button" onClick={toggleFunctionDropdown} className={btnPrimary}>
//                 <Plus size={12} />
//                 Add Function
//                 <ChevronDown size={12} className={`transition-transform ${showFunctionDropdown ? "rotate-180" : ""}`} />
//               </button>

//               <button type="button" onClick={() => showSharedFunctions ? setShowSharedFunctions(false) : openSharedFunctions()} className={`${btnGhost} mt-2`}>
//                 <BookOpen size={12} /> Shared Functions
//               </button>
//               <AnimatePresence>
//                 {showFunctionDropdown && functionMenuPos && (
//                   <motion.div
//                     initial={{ opacity: 0, y: -6, scale: 0.98 }}
//                     animate={{ opacity: 1, y: 0, scale: 1 }}
//                     exit={{ opacity: 0, y: -4, scale: 0.98 }}
//                     transition={{ type: "spring", stiffness: 400, damping: 28 }}
//                     style={{ position: "fixed", width: 320, ...functionMenuPos }}
//                     className="z-[70] overflow-y-auto rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]"
//                   >
//                     {functionOptions.map((option, index) => {
//                       const Icon = option.icon;
//                       return (
//                         <button
//                           key={option.id}
//                           type="button"
//                           onClick={() => handleSelectFunctionType(option.id)}
//                           className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04] ${
//                             index !== functionOptions.length - 1 ? "border-b border-black/[0.05] dark:border-white/[0.05]" : ""
//                           }`}
//                         >
//                           <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/[0.08] bg-black/[0.02] dark:border-white/[0.08] dark:bg-white/[0.03]">
//                             <Icon size={15} className="text-zinc-600 dark:text-zinc-300" />
//                           </div>
//                           <div className="min-w-0 flex-1">
//                             <p className="text-[13.5px] font-semibold text-zinc-900 dark:text-zinc-100">{option.title}</p>
//                             <p className="mt-0.5 text-[12px] leading-snug text-zinc-500">{option.description}</p>
//                           </div>
//                         </button>
//                       );
//                     })}
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </div>

//             {showSharedFunctions && (
//               <div className="mb-3 space-y-2 rounded-lg border border-black/[0.08] p-3 dark:border-white/[0.08]">
//                 <div className="flex items-center justify-between">
//                   <p className="text-xs font-semibold">Organization functions</p>
//                   <button type="button" onClick={syncFunctionsFromServer} disabled={sharedLoading} aria-label="Refresh shared functions" className={btnGhost}><RefreshCw size={12} /></button>
//                 </div>
//                 <input className={inputCls} value={sharedSearch} onChange={(e) => setSharedSearch(e.target.value)} placeholder="Search shared functions..." />
//                 {sharedLoading ? <EmptyBox>Loading shared functions...</EmptyBox> : sharedError ? (
//                   <p role="alert" className="text-xs text-red-500">{sharedError}</p>
//                 ) : (
//                   <div className="thin-scroll max-h-60 space-y-2 overflow-y-auto">
//                     {sharedFunctions.filter((fn) => `${fn.name} ${fn.description}`.toLowerCase().includes(sharedSearch.trim().toLowerCase())).map((fn) => {
//                       const attached = functions.some((item) => item.serverId === fn.serverId);
//                       const busy = Boolean(fnBusyId || fnSaving || isSaving);
//                       return (
//                         <div key={fn.serverId} className="flex items-center gap-2 rounded-md border border-black/[0.06] p-2 dark:border-white/[0.06]">
//                           <div className="min-w-0 flex-1"><p className="truncate text-xs font-medium">{fn.name}</p><p className="truncate text-[10px] text-zinc-500">{functionTypeLabel(fn.type)}</p></div>
//                           <button type="button" disabled={attached || busy} onClick={() => handleAttachFunction(fn)} className={`${btnGhost} disabled:opacity-50`}>{attached ? "Attached" : "Attach"}</button>
//                           <button type="button" disabled={busy} onClick={() => handleEditFunction(fn)} aria-label="Edit shared function" title="Edit for all agents" className="p-1 text-zinc-400 disabled:opacity-50"><Pencil size={13} /></button>
//                           <button type="button" disabled={attached || busy} onClick={() => setDeleteTarget(fn)} aria-label="Delete shared function permanently" title="Delete shared function permanently" className="p-1 text-red-500 disabled:opacity-40"><Trash2 size={13} /></button>
//                         </div>
//                       );
//                     })}
//                     {sharedFunctions.length === 0 && <EmptyBox>No shared functions yet.</EmptyBox>}
//                   </div>
//                 )}
//               </div>
//             )}
//             <div className="mb-3 flex h-9 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-3 dark:border-white/[0.08] dark:bg-[#0e0f12]">
//               <Search size={13} className="shrink-0 text-zinc-500" />
//               <input
//                 type="text"
//                 value={functionSearch}
//                 onChange={(e) => setFunctionSearch(e.target.value)}
//                 placeholder="Search functions..."
//                 className="min-w-0 flex-1 bg-transparent text-[12px] text-zinc-800 outline-none placeholder:text-zinc-500 dark:text-zinc-200"
//               />
//               {functionSearch && (
//                 <button type="button" onClick={() => setFunctionSearch("")} className="shrink-0 rounded-full p-0.5 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-600 dark:hover:bg-white/[0.08] dark:hover:text-zinc-300">
//                   <X size={12} />
//                 </button>
//               )}
//             </div>

//             {functions.length === 0 ? (
//               <EmptyBox>No functions available yet.</EmptyBox>
//             ) : filteredFunctions.length === 0 ? (
//               <EmptyBox>
//                 No functions match "<span className="font-semibold text-zinc-700 dark:text-zinc-300">{functionSearch}</span>"
//               </EmptyBox>
//             ) : (
//               <div className="space-y-2">
//                 {filteredFunctions.map((fn) => {
//                   const isEnabled = fn.enabled !== false;
//                   const busy = fnBusyId === fn.id;
//                   return (
//                     <div
//                       key={fn.id}
//                       className={`rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 transition dark:border-white/[0.06] dark:bg-white/[0.02] ${busy ? "opacity-60" : ""}`}
//                     >
//                       <div className="flex items-start justify-between gap-2">
//                         <div className="min-w-0 flex-1">
//                           <div className="flex items-center gap-1.5">
//                             <Wrench size={13} className="shrink-0 text-zinc-500" />
//                             <p className="truncate text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{fn.name}</p>
//                             <Info size={12} className="shrink-0 text-zinc-400" />
//                           </div>
//                           {fn.description && (
//                             <p className="mt-1 truncate text-[11px] text-zinc-400 dark:text-zinc-500" title={fn.description}>
//                               {fn.description}
//                             </p>
//                           )}
//                         </div>
//                         <div className="flex shrink-0 items-center gap-2.5">
//                           <button
//                             type="button"
//                             onClick={() => handleEditFunction(fn)}
//                             disabled={busy}
//                             aria-label="Edit function"
//                             className="rounded-md p-1 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-700 disabled:opacity-50 dark:hover:bg-white/[0.06] dark:hover:text-zinc-200"
//                           >
//                             <Pencil size={13} />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleRemoveFunction(fn)}
//                             disabled={Boolean(fnBusyId || fnSaving || isSaving)}
//                             aria-label="Detach function from this agent"
//                             title="Detach from this agent (save to apply)"
//                             className="rounded-md p-1 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500 disabled:opacity-50"
//                           >
//                             <Trash2 size={13} />
//                           </button>
//                           <span title="Enable or disable this shared function for all assigned agents"><Switch value={isEnabled} onChange={() => handleToggleFunction(fn)} size="sm" /></span>
//                         </div>
//                       </div>
//                       <div className="mt-2 flex flex-wrap items-center gap-1.5">
//                         <span className="rounded-md border border-black/[0.08] bg-white px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-wide text-zinc-500 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-400">
//                           {functionTypeLabel(fn.type)}
//                         </span>
//                         <span className="rounded-md bg-cyan-500/10 px-1.5 py-0.5 text-[9.5px] font-semibold text-cyan-600 dark:text-cyan-400">
//                           Agent
//                         </span>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             )}
//           </Section>

//           {/* CALENDARS */}
//           <Section icon={Calendar} title="Calendars" open={openSections.calendars} onToggle={() => toggleSection("calendars")}>
//             <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
//               <Globe size={12} className="text-zinc-500" />
//               Calendar Time Zone
//               <HelpCircle size={11} className="text-zinc-400" />
//             </p>
//             <select value={calendarTimezone} onChange={(e) => setCalendarTimezone(e.target.value)} className={`${inputCls} mb-3`}>
//               {TIMEZONES.map((tz) => (<option key={tz} value={tz}>{tz}</option>))}
//             </select>

//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Select a calendar integration. Only one can be active at a time.
//             </p>

//             <div className="space-y-2">
//               <RadioOption label="GoHighLevel (GHL)" sub="GoHighLevel / Lead Connector calendar" name="calendar" value="ghl" selected={selectedCalendar} onSelect={setSelectedCalendar} />
//               <RadioOption label="Cal.com" sub="Cal.com appointment scheduling" name="calendar" value="calcom" selected={selectedCalendar} onSelect={setSelectedCalendar} />
//             </div>
//             {selectedCalendar && (
//               <button type="button" onClick={() => setSelectedCalendar("")} className="mt-2 text-[11px] text-zinc-500 underline">
//                 Clear selection
//               </button>
//             )}
//           </Section>

//           {/* CRM SYNC */}
//           <Section icon={RefreshCw} title="CRM Sync" badge="Connect a CRM to sync leads" open={openSections.crm} onToggle={() => toggleSection("crm")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Pick the CRM that should receive leads from this agent. Only one provider can be selected.
//             </p>
//             <div className="space-y-2">
//               <ToggleRow label="Salesforce" sub="Sync leads to Salesforce" badge="NOT CONNECTED" value={salesforce} onChange={(v) => { setSalesforce(v); if (v) setGohighlevel(false); }} />
//               <ToggleRow label="GoHighLevel" sub="Sync leads to GoHighLevel / Lead Connector" badge="NOT CONNECTED" value={gohighlevel} onChange={(v) => { setGohighlevel(v); if (v) setSalesforce(false); }} />
//             </div>
//           </Section>

//           {/* KNOWLEDGE BASE */}
//           <Section icon={BookOpen} title="Knowledge Base" open={openSections.knowledge} onToggle={() => toggleSection("knowledge")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">Select a knowledge base for this agent</p>
//             <div className="space-y-3 rounded-lg border border-black/[0.08] bg-white p-3 dark:border-white/[0.10] dark:bg-white/[0.02]">
//               <label className="block text-[12px] font-medium text-zinc-700 dark:text-zinc-300">Select Knowledge Base</label>
//               {knowledgeBasesLoading ? (
//                 <p className="text-[12px] text-zinc-500">Loading knowledge bases...</p>
//               ) : knowledgeBases.length === 0 ? (
//                 <p className="text-[12px] text-zinc-500">No knowledge bases found. Create one first.</p>
//               ) : (
//                 <div className="max-h-48 space-y-2 overflow-y-auto">
//                   {knowledgeBases.map((kb) => (
//                     <label key={kb.id} className="flex cursor-pointer items-start gap-2 rounded-lg border border-black/[0.06] p-2.5 text-[12px] dark:border-white/[0.08]">
//                       <input
//                         type="checkbox"
//                         checked={selectedKnowledgeBaseIds.includes(kb.id)}
//                         onChange={(e) =>
//                           setSelectedKnowledgeBaseIds((cur) => (e.target.checked ? [...cur, kb.id] : cur.filter((id) => id !== kb.id)))
//                         }
//                         className="mt-0.5 accent-cyan-500"
//                       />
//                       <span className="min-w-0 flex-1">
//                         <span className="block font-medium text-zinc-800 dark:text-zinc-200">{kb.name}</span>
//                         <span className="block truncate text-zinc-500">{kb.description || "No description"}</span>
//                       </span>
//                     </label>
//                   ))}
//                 </div>
//               )}
//               <button type="button" onClick={() => navigate("/knowledge-base")} className={btnGhost}>
//                 <ExternalLink size={13} /> Manage Knowledge Bases
//               </button>
//             </div>
//           </Section>

//           {/* SPEECH SETTINGS */}
//           <Section icon={Mic2} title="Speech Settings" open={openSections.speech} onToggle={() => toggleSection("speech")}>
//             <Label>Transcription Language</Label>
//             <select value={transcriptionLanguage} onChange={(e) => setTranscriptionLanguage(e.target.value)} className={`${inputCls} mb-4`}>
//               <option value="auto">Auto-detect (default)</option>
//               {catalog.languages.filter((language) => language.id !== "auto").map((language) => (
//                 <option key={language.id} value={language.id}>{language.label}</option>
//               ))}
//             </select>

//             <Label>Background Sound</Label>
//             <select value={backgroundSound} onChange={(e) => setBackgroundSound(e.target.value)} className={`${inputCls} mb-4 capitalize`}>
//               {BACKGROUND_SOUNDS.map((s) => (<option key={s} value={s}>{s}</option>))}
//             </select>

//             <SliderRow label="Interruption Sensitivity" value={interruptionSensitivity} min={0} max={1} step={0.1} display={interruptionSensitivity.toFixed(1)} onChange={setInterruptionSensitivity} />
//             <SliderRow label="Speech Speed" value={speechSpeed} min={0.5} max={2} step={0.1} display={speechSpeed.toFixed(1)} onChange={setSpeechSpeed} />

//             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Reminder Message Frequency</p>
//               <p className="mt-0.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">Control how often AI sends a reminder message.</p>

//               <div className="mt-4 flex items-center gap-3">
//                 <input type="number" min="1" value={reminderSeconds} onChange={(e) => setReminderSeconds(Number(e.target.value))} className={`${inputCls} !w-[80px]`} />
//                 <span className="text-[12px] text-zinc-500 dark:text-zinc-400">seconds</span>
//                 <input type="number" min="0" value={reminderTimes} onChange={(e) => setReminderTimes(Number(e.target.value))} className={`${inputCls} !w-[70px]`} />
//                 <span className="text-[12px] text-zinc-500 dark:text-zinc-400">times</span>
//               </div>

//               <p className="mb-2 mt-4 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">Reminder Message</p>
//               <textarea value={reminderMessage} onChange={(e) => setReminderMessage(e.target.value)} placeholder="Enter reminder message..." rows={4} className={textareaCls} />
//             </div>
//           </Section>

//           {/* CALL SETTINGS */}
//           <Section icon={Phone} title="Call Settings" open={openSections.call} onToggle={() => toggleSection("call")}>
//             <SwitchCard title="Voicemail detection" sub="Detect and handle voicemail automatically." value={voicemailDetection} onChange={setVoicemailDetection} />

//             <SwitchCard title="End call on silence" sub="End call when prolonged silence is detected." value={endOnSilence} onChange={setEndOnSilence}>
//               {endOnSilence && (
//                 <SliderRow label="Silence timeout" value={silenceTimeout} min={5} max={30} step={1} display={`${silenceTimeout} s`} onChange={setSilenceTimeout} integer />
//               )}
//             </SwitchCard>

//             <div className={`mb-2 ${cardCls}`}>
//               <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Max duration</p>
//               <p className="mb-3 mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">Set a maximum call duration.</p>
//               <SliderRow label="Duration limit" value={durationLimit} min={5} max={60} step={1} display={`${durationLimit} min`} onChange={setDurationLimit} integer />
//             </div>

//             <SwitchCard title="Emergency fallback" sub="Transfer the call to a backup number on failure." value={emergencyFallback} onChange={setEmergencyFallback}>
//               {emergencyFallback && (
//                 <input value={emergencyNumber} onChange={(e) => setEmergencyNumber(e.target.value)} placeholder="+919876543210" className={inputCls} />
//               )}
//             </SwitchCard>

//             <div className="rounded-lg border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <button type="button" onClick={() => setAdvancedOpen((v) => !v)} className="flex w-full items-center justify-between gap-2 px-3.5 py-3">
//                 <span className="flex items-center gap-1.5 text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
//                   Advanced <HelpCircle size={11} className="text-zinc-400" />
//                 </span>
//                 {advancedOpen ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
//               </button>
//               {advancedOpen && (
//                 <div className="border-t border-black/[0.06] px-3.5 pb-3.5 pt-3 dark:border-white/[0.06]">
//                   <SliderRow label="Ring duration" value={ringDuration} min={5} max={60} step={1} display={`${ringDuration} s`} onChange={setRingDuration} integer />
//                 </div>
//               )}
//             </div>
//           </Section>

//           {/* POST-CALL DATA EXTRACTION */}
//           <Section icon={BarChart3} title="Post-Call Data Extraction" open={openSections.postcall} onToggle={() => toggleSection("postcall")}>
//             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <div className="flex items-start justify-between gap-3">
//                 <div className="min-w-0 flex-1">
//                   <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Post Call Data Retrieval</p>
//                   <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">Define the information you need to extract from the call.</p>
//                 </div>
//                 <div className="flex shrink-0 items-center gap-2">
//                   <button type="button" onClick={handleCopyExtraction} className={btnGhost}><ClipboardCopy size={12} />Copy</button>
//                   <button type="button" onClick={handlePasteExtraction} className={btnGhost}><ClipboardPaste size={12} />Paste</button>
//                 </div>
//               </div>

//               {extractionFields.length === 0 ? (
//                 <p className="mt-4 text-[12px] text-zinc-500 dark:text-zinc-400">No fields yet. Add one below.</p>
//               ) : (
//                 <div className="mt-4 space-y-2">
//                   {extractionFields.map((field) => {
//                     const typeMeta = EXTRACTION_FIELD_TYPES.find((t) => t.id === field.type);
//                     const TypeIcon = typeMeta?.icon || Equal;
//                     return (
//                       <div key={field.id} className="flex items-center gap-3 rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
//                         <TypeIcon size={14} className="shrink-0 text-zinc-500" />
//                         <div className="min-w-0 flex-1">
//                           <p className="truncate font-mono text-[12.5px] font-medium text-zinc-800 dark:text-zinc-200" title={field.name}>{field.name}</p>
//                           {field.description && (
//                             <p className="mt-0.5 truncate text-[11px] text-indigo-500 dark:text-indigo-400" title={field.description}>{field.description}</p>
//                           )}
//                         </div>
//                         <div className="flex shrink-0 items-center gap-1">
//                           <button
//                             type="button"
//                             onClick={() => openExtractionModal(field.type, field)}
//                             aria-label="Edit field"
//                             className="rounded-md p-1.5 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-700 dark:hover:bg-white/[0.06] dark:hover:text-zinc-200"
//                           >
//                             <Pencil size={13} />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleRemoveExtractionField(field.id)}
//                             aria-label="Delete field"
//                             className="rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500"
//                           >
//                             <Trash2 size={13} />
//                           </button>
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               )}

//               <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">
//                 <div className="relative" ref={addFieldRef}>
//                   <button type="button" onClick={() => setShowAddFieldDropdown((v) => !v)} className={btnGhost}>
//                     <Plus size={12} />Add
//                   </button>
//                   <AnimatePresence>
//                     {showAddFieldDropdown && (
//                       <motion.div
//                         initial={{ opacity: 0, y: 6, scale: 0.98 }}
//                         animate={{ opacity: 1, y: 0, scale: 1 }}
//                         exit={{ opacity: 0, y: 4, scale: 0.98 }}
//                         transition={{ type: "spring", stiffness: 400, damping: 28 }}
//                         className="absolute bottom-full left-0 z-50 mb-2 w-[220px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:border-white/[0.08] dark:bg-[#161618] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
//                       >
//                         {EXTRACTION_FIELD_TYPES.map((type) => {
//                           const Icon = type.icon;
//                           return (
//                             <button key={type.id} type="button" onClick={() => openExtractionModal(type.id)} className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13px] text-zinc-700 transition hover:bg-black/[0.03] dark:text-zinc-300 dark:hover:bg-white/[0.04]">
//                               <Icon size={14} className="text-zinc-500" />
//                               {type.label}
//                             </button>
//                           );
//                         })}
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>

//                 <div className="relative" ref={extractionModelRef}>
//                   <button type="button" onClick={() => setShowExtractionModelDropdown((v) => !v)} className={btnGhost}>
//                     <SlidersHorizontal size={12} className="text-zinc-500" />
//                     {extractionModel}
//                     <ChevronDown size={12} className="text-zinc-400" />
//                   </button>
//                   <AnimatePresence>
//                     {showExtractionModelDropdown && (
//                       <motion.div
//                         initial={{ opacity: 0, y: 6, scale: 0.98 }}
//                         animate={{ opacity: 1, y: 0, scale: 1 }}
//                         exit={{ opacity: 0, y: 4, scale: 0.98 }}
//                         transition={{ type: "spring", stiffness: 400, damping: 28 }}
//                         className="absolute bottom-full right-0 z-50 mb-2 w-[200px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:border-white/[0.08] dark:bg-[#161618] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
//                       >
//                         {EXTRACTION_MODELS.map((m) => (
//                           <button
//                             key={m}
//                             type="button"
//                             onClick={() => { setExtractionModel(m); setShowExtractionModelDropdown(false); }}
//                             className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04] ${
//                               extractionModel === m ? "font-semibold text-cyan-600 dark:text-cyan-400" : "text-zinc-700 dark:text-zinc-300"
//                             }`}
//                           >
//                             {m}
//                             {extractionModel === m && <Check size={13} className="text-cyan-500" />}
//                           </button>
//                         ))}
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               </div>
//             </div>
//           </Section>

//           {/* WEBHOOK SETTINGS */}
//           <Section icon={Webhook} title="Webhook Settings" open={openSections.webhook} onToggle={() => toggleSection("webhook")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Add webhook URLs to receive event notifications when calls are completed.
//             </p>

//             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <input type="text" value={webhookUrl} onChange={(e) => setWebhookUrl(e.target.value)} placeholder="Enter webhook URL" className={inputCls} />
//               <div className="mt-3 grid grid-cols-2 gap-3">
//                 <input type="text" value={webhookHeaderName} onChange={(e) => setWebhookHeaderName(e.target.value)} placeholder="Header name" className={inputCls} />
//                 <input type="text" value={webhookHeaderValue} onChange={(e) => setWebhookHeaderValue(e.target.value)} placeholder="Header value" className={inputCls} />
//               </div>
//               <div className="mt-3 flex items-center justify-between gap-3">
//                 <div className="flex items-center gap-2">
//                   <span className="text-[12px] text-zinc-600 dark:text-zinc-400">Retries</span>
//                   <input type="number" min="0" value={webhookRetries} onChange={(e) => setWebhookRetries(Number(e.target.value))} className={`${inputCls} !w-[80px]`} />
//                 </div>
//                 <button type="button" onClick={handleAddWebhook} className={`${btnPrimary} !px-4 !py-2.5 !text-[13px]`}>
//                   <Plus size={13} />Add
//                 </button>
//               </div>
//             </div>

//             {webhooks.length === 0 ? (
//               <div className="mt-3"><EmptyBox>No webhooks added yet. Add a URL above to get started.</EmptyBox></div>
//             ) : (
//               <div className="mt-3 space-y-2">
//                 {webhooks.map((wh) => (
//                   <div key={wh.id} className="flex items-center justify-between gap-3 rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
//                     <div className="min-w-0 flex-1">
//                       <p className="truncate text-[12px] font-semibold text-zinc-800 dark:text-zinc-200">{wh.url}</p>
//                       <p className="mt-0.5 text-[10px] text-zinc-500">
//                         {Object.keys(wh.headers).length > 0 && `${Object.keys(wh.headers).length} header(s) · `}
//                         Retries: {wh.retries}
//                       </p>
//                     </div>
//                     <button type="button" onClick={() => handleRemoveWebhook(wh.id)} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
//                       <Trash2 size={13} />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </Section>

//           {/* PROMPT VARIABLES */}
//           <div>
//             <Section icon={Variable} title="Prompt Variables" badge={String(promptVars.length)} open={openSections.vars} onToggle={() => toggleSection("vars")}>
//               <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//                 Use these in the system prompt as {"{key}"}, e.g. {"{hospital_name}"}.
//               </p>
//               <div className="space-y-2">
//                 {promptVars.map((v, i) => (
//                   <div key={i} className="flex items-center gap-2">
//                     <input
//                       value={v.key}
//                       onChange={(e) => setPromptVars((prev) => prev.map((x, idx) => (idx === i ? { ...x, key: e.target.value } : x)))}
//                       placeholder="key"
//                       className={`${inputCls} !w-[40%]`}
//                     />
//                     <input
//                       value={v.value}
//                       onChange={(e) => setPromptVars((prev) => prev.map((x, idx) => (idx === i ? { ...x, value: e.target.value } : x)))}
//                       placeholder="value"
//                       className={inputCls}
//                     />
//                     <button type="button" onClick={() => setPromptVars((prev) => prev.filter((_, idx) => idx !== i))} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
//                       <Trash2 size={13} />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//               <button type="button" onClick={() => setPromptVars((prev) => [...prev, { key: "", value: "" }])} className={`${btnGhost} mt-3`}>
//                 <Plus size={12} />Add variable
//               </button>
//             </Section>
//           </div>
//         </div>

//         {/* RIGHT — TEST AGENT */}
//         <div className={`thin-scroll ${mobileTab === "test" ? "flex" : "hidden"} h-full min-h-0 flex-col ${testStatus === "idle" ? "overflow-y-auto pb-4" : "overflow-hidden"} rounded-xl border border-black/[0.06] bg-white lg:flex dark:border-white/[0.08] dark:bg-[#101012]`}>
//           <div className="flex shrink-0 items-center justify-between border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
//             <div className="flex items-center gap-2">
//               <Mic size={13} className="text-cyan-500" />
//               <span className="text-xs font-semibold">Test Agent</span>
//               <HelpCircle size={12} className="text-cyan-500" />
//             </div>
//             <div className="flex items-center gap-2">
//               {testStatus === "live" && (
//                 <div className="flex items-center gap-2 text-[11px] font-medium text-zinc-500">
//                   <span className="relative flex h-2 w-2">
//                     <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
//                     <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
//                   </span>
//                   {formatElapsed(testElapsed)}
//                 </div>
//               )}
//             </div>
//           </div>

//           <div ref={audioContainerRef} className="hidden" />

//           {testStatus === "idle" ? (
//             <>
//               {/* Idle panel (same on mobile and desktop) */}
//               <div className="flex flex-col items-center px-5 py-10 text-center">
//                 <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-cyan-500/20 bg-cyan-500/[0.03]">
//                   <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/[0.08]">
//                     <Mic size={22} className="text-cyan-500" />
//                   </div>
//                 </div>
//                 <h4 className="mt-5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">Test your agent</h4>
//                 <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">Run a live call to test your agent's voice, prompt, and functions.</p>

//                 {!createdAgent && !isEditMode && (
//                   <p className="mt-3 text-[11px] text-amber-500">Save the agent first to enable testing.</p>
//                 )}

//                 <div className="mt-5 flex w-full items-start gap-2 rounded-lg border border-cyan-500/20 bg-cyan-500/[0.04] px-3 py-2.5 text-left">
//                   <HelpCircle size={12} className="mt-0.5 shrink-0 text-cyan-500 dark:text-cyan-400" />
//                   <p className="text-[11px] leading-relaxed text-cyan-700 dark:text-cyan-300">Please note memory is not supported in Webcall.</p>
//                 </div>

//                 {testError && (
//                   <p className="mt-3 w-full whitespace-pre-wrap rounded-lg border border-red-500/20 bg-red-500/[0.05] px-3 py-2 text-left text-[11px] text-red-500">
//                     {testError}
//                   </p>
//                 )}

//                 <button type="button" onClick={handleStartTest} className={`${btnPrimary} mt-5 !px-6 !py-2.5`}>
//                   <Mic size={13} /> Start Test
//                 </button>
//               </div>
//             </>
//           ) : (
//             <div className="flex min-h-0 flex-1 flex-col px-5 py-4" style={{ containerType: "size" }}>
//               <div className="flex shrink-0 flex-col items-center text-center">
//                 <CallVoiceOrb
//                   roomRef={roomRef}
//                   speaking={agentSpeaking}
//                   muted={testMuted}
//                   status={testStatus}
//                   theme={theme}
//                 />
//                 <h4 className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
//                   {testStatus === "connecting"
//                     ? "Connecting..."
//                     : testStatus === "ending"
//                       ? "Ending call..."
//                       : !testReady
//                         ? "Waiting for agent..."
//                         : agentSpeaking
//                           ? "Agent is speaking"
//                           : testMuted
//                             ? "Microphone muted"
//                             : "Listening..."}
//                 </h4>
//                 {testSession?.session_id && (
//                   <p className="mt-1 text-[10px] text-zinc-500">Session {testSession.session_id.slice(0, 8)}…</p>
//                 )}
//               </div>

//               <div className="mt-3 flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-black/[0.08] dark:border-white/[0.08]">
//                 <div className="border-b border-black/[0.06] px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-white/[0.06]">
//                   Live Transcript
//                 </div>
//                 <div className="thin-scroll min-h-0 flex-1 space-y-2 overflow-y-auto p-3">
//                   {testTranscript.length === 0 ? (
//                     <p className="text-[12px] text-zinc-500">Transcript will appear here as you talk.</p>
//                   ) : (
//                     testTranscript.map((line) => {
//                       const isAgent = line.role !== "user";
//                       return (
//                         <div key={line.id} className={`flex ${isAgent ? "justify-start" : "justify-end"}`}>
//                           <div
//                             className={`max-w-[85%] rounded-lg px-3 py-2 text-[12px] leading-snug transition-opacity ${
//                               isAgent
//                                 ? "bg-black/[0.05] text-zinc-800 dark:bg-white/[0.06] dark:text-zinc-200"
//                                 : "bg-cyan-500/[0.12] text-cyan-800 dark:text-cyan-200"
//                             } ${line.final ? "" : "italic opacity-60"}`}
//                           >
//                             {line.text}
//                             {line.interrupted && (
//                               <span className="ml-1.5 text-[10px] not-italic text-zinc-400">(interrupted)</span>
//                             )}
//                           </div>
//                         </div>
//                       );
//                     })
//                   )}
//                   <div ref={transcriptEndRef} />
//                 </div>
//               </div>

//               <div className="mt-3 flex shrink-0 items-center justify-center gap-3">
//                 <button
//                   type="button"
//                   onClick={handleToggleMute}
//                   disabled={testStatus !== "live"}
//                   className={`flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition disabled:opacity-50 ${
//                     testMuted
//                       ? "border-red-500/40 bg-red-500/[0.08] text-red-500"
//                       : "border-black/[0.08] bg-white text-zinc-700 hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]"
//                   }`}
//                 >
//                   {testMuted ? <MicOff size={13} /> : <Mic size={13} />}
//                   {testMuted ? "Unmute" : "Mute"}
//                 </button>
//                 <button
//                   type="button"
//                   onClick={handleEndTest}
//                   disabled={testStatus === "ending"}
//                   className="flex items-center gap-2 rounded-lg bg-red-500 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-red-400 disabled:opacity-60"
//                 >
//                   <PhoneOff size={13} /> End Call
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* END-OF-CALL FEEDBACK FORM */}
//       {feedbackTarget && (
//         <EndCallFeedback
//           target={feedbackTarget}
//           onClose={() => setFeedbackTarget(null)}
//         />
//       )}

//       {/* MODALS (add + edit share the same modals; `initial` pre-fills them in edit mode) */}
//       {activeModal === "end_call" && (
//         <EndCallModal key={editingFn?.id || "new"} initial={editingFn} saving={fnSaving} error={fnError} onClose={closeFunctionModal} onAddFunction={modalSaveHandler} />
//       )}
//       {activeModal === "transfer_call" && (
//         <TransferCallModal key={editingFn?.id || "new"} initial={editingFn} saving={fnSaving} error={fnError} onClose={closeFunctionModal} onAddFunction={modalSaveHandler} />
//       )}
//       {activeModal === "press_digit" && (
//         <IVRModal key={editingFn?.id || "new"} initial={editingFn} saving={fnSaving} error={fnError} onClose={closeFunctionModal} onAddFunction={modalSaveHandler} />
//       )}
//       {activeModal === "custom_function" && (
//         <CustomFunctionModal key={editingFn?.id || "new"} initial={editingFn} saving={fnSaving} error={fnError} onClose={closeFunctionModal} onAddFunction={modalSaveHandler} />
//       )}

//       {deleteTarget && (
//         <DeleteFunctionModal
//           name={deleteTarget.name}
//           deleting={fnBusyId === deleteTarget.id}
//           onCancel={() => setDeleteTarget(null)}
//           onConfirm={handleConfirmDelete}
//         />
//       )}

//       {extractionModal && (
//         <ExtractionFieldModal
//           key={extractionModal.field?.id || `new-${extractionModal.type}`}
//           type={extractionModal.type}
//           initial={extractionModal.field}
//           existingNames={extractionFields
//             .filter((f) => f.id !== extractionModal.field?.id)
//             .map((f) => String(f.name || "").trim().toLowerCase())}
//           onClose={closeExtractionModal}
//           onSave={handleSaveExtractionField}
//         />
//       )}

//       {showVoicePicker && (
//         <VoicePickerModal
//           current={voice}
//           voices={availableVoices}
//           loading={catalogLoading}
//           error={catalogError}
//           accents={catalog.accents}
//           accent={accent}
//           language={selectedLanguage}
//           languages={catalog.languages}
//           onAccentChange={handleAccentSelect}
//           onClose={() => setShowVoicePicker(false)}
//           onSelect={(v) => { setVoice(v); setShowVoicePicker(false); }}
//         />
//       )}
//     </div>
//   );
// }

// // ============================================================
// // FUNCTION MODALS
// // ============================================================

// const modalInput =
//   "h-10 w-full rounded-lg border border-black/[0.10] bg-white px-3 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.10] dark:bg-[#0f0f11] dark:text-zinc-200 dark:placeholder:text-zinc-600 dark:focus:border-cyan-500/50";
// const modalTextarea =
//   "w-full resize-none rounded-lg border border-black/[0.10] bg-white px-3 py-2.5 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.10] dark:bg-[#0f0f11] dark:text-zinc-200 dark:placeholder:text-zinc-600 dark:focus:border-cyan-500/50";

// function ModalShell({ title, subtitle, onClose, onSave, saveLabel = "Add Function", maxWidth = "max-w-[560px]", isEdit = false, saving = false, error = "", children }) {
//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
//       <div className={`flex max-h-[90vh] w-full ${maxWidth} flex-col overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-2xl dark:border-white/[0.08] dark:bg-[#18181b]`}>
//         <div className="flex items-start justify-between border-b border-black/[0.08] px-5 py-4 dark:border-white/[0.08]">
//           <div>
//             <h2 className="flex items-center gap-2 text-[18px] font-semibold text-zinc-900 dark:text-zinc-100">
//               {title}
//               {isEdit && <HelpCircle size={14} className="text-zinc-400" />}
//             </h2>
//             {subtitle && <p className="mt-1 text-[12px] text-zinc-500 dark:text-zinc-400">{subtitle}</p>}
//           </div>
//           <button onClick={onClose} className="text-xl text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200">×</button>
//         </div>
//         {error && (
//           <div role="alert" className="mx-5 mt-4 flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/[0.08] px-3 py-2.5 text-[12px] text-red-600 dark:text-red-400">
//             <Info size={14} className="mt-px shrink-0" />
//             <span className="min-w-0 flex-1 break-words">{error}</span>
//           </div>
//         )}
//         <div className="thin-scroll flex-1 space-y-4 overflow-y-auto p-5">{children}</div>
//         <div className="flex justify-end gap-2 border-t border-black/[0.08] px-5 py-3.5 dark:border-white/[0.08]">
//           <button onClick={onClose} className="rounded-lg border border-black/[0.08] px-4 py-2 text-[13px] text-zinc-600 hover:bg-black/[0.04] dark:border-white/[0.08] dark:text-zinc-400 dark:hover:bg-white/[0.05]">Cancel</button>
//           <button onClick={onSave} disabled={saving} className="rounded-lg bg-cyan-500 px-5 py-2 text-[13px] font-semibold text-white hover:bg-cyan-400 disabled:opacity-60 dark:text-slate-950">
//             {saving ? "Saving..." : saveLabel}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function MField({ label, required, children }) {
//   return (
//     <div>
//       <label className="mb-2 block text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">
//         {label} {required && <span className="text-red-400">*</span>}
//       </label>
//       {children}
//     </div>
//   );
// }

// function EndCallModal({ initial, saving, error, onClose, onAddFunction }) {
//   const isEdit = Boolean(initial);
//   const [formError, setFormError] = useState("");
//   const initCfg = asObj(initial?.configuration);
//   const [name, setName] = useState(initial?.name || "end_call");
//   const [description, setDescription] = useState(initial?.description || "");
//   const [executionMessage, setExecutionMessage] = useState(initCfg.execution_message || "");
//   const [onHold, setOnHold] = useState(Boolean(initCfg.on_hold));

//   const handleSave = () => {
//     setFormError("");
//     if (!name.trim()) return setFormError("Function name is required.");
//     if (!description.trim()) return setFormError("Description is required.");
//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "end_call",
//       description: description.trim(),
//       enabled: true,
//       configuration: {
//         ...(executionMessage.trim() ? { execution_message: executionMessage.trim() } : {}),
//         on_hold: onHold,
//       },
//     });
//   };

//   return (
//     <ModalShell
//       title={isEdit ? "Edit End Call" : "End Call"}
//       subtitle={isEdit ? "Update when the agent should end the call." : "Define when the agent should end the call."}
//       onClose={onClose}
//       onSave={handleSave}
//       saveLabel={isEdit ? "Save" : "Add Function"}
//       isEdit={isEdit}
//       saving={saving}
//       error={formError || error}
//     >
//       <MField label="Name" required>
//         <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
//       </MField>
//       <MField label="Description" required>
//         <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} placeholder="Describe when the assistant should call this function." className={`${modalTextarea} min-h-[106px]`} />
//       </MField>
//       <MField label="Execution Message">
//         <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while this function executes" className={modalInput} />
//       </MField>
//       <SwitchCard
//         title={<span className="flex items-center gap-1.5">On hold <HelpCircle size={11} className="text-zinc-400" /></span>}
//         sub="End the call when the participant puts it on hold."
//         value={onHold}
//         onChange={setOnHold}
//       />
//     </ModalShell>
//   );
// }

// function TransferCallModal({ initial, saving, error, onClose, onAddFunction }) {
//   const isEdit = Boolean(initial);
//   const [formError, setFormError] = useState("");
//   const initCfg = asObj(initial?.configuration);
//   const DYN_MARKER = "\n\nDynamic transfer instruction: ";
//   const [initDescription, initDynamicPrompt] = String(initial?.description || "Transfer the call to a human agent").split(DYN_MARKER);

//   const [name, setName] = useState(initial?.name || "transfer_call");
//   const [description, setDescription] = useState(initDescription);
//   const [executionMessage, setExecutionMessage] = useState(initCfg.execution_message || "");
//   const [transferMode, setTransferMode] = useState(initCfg.transfer_mode || "cold_transfer");
//   const [transferTo, setTransferTo] = useState(initCfg.transfer_to || "static");
//   const [phoneNumber, setPhoneNumber] = useState(initCfg.phone_number || "");
//   const [selectedCountry, setSelectedCountry] = useState(
//     COUNTRIES.find((c) => c.code === initCfg.country_code) || COUNTRIES[0]
//   );
//   const [prompt, setPrompt] = useState(initDynamicPrompt || "");
//   const [onHoldMusic, setOnHoldMusic] = useState(initCfg.on_hold_music !== false);

//   const handleSave = () => {
//     setFormError("");
//     if (!name.trim()) return setFormError("Function name is required.");
//     if (transferTo === "static") {
//       if (!phoneNumber.trim()) return setFormError("Please enter a phone number.");
//       if (!/^\d{6,15}$/.test(phoneNumber)) return setFormError("Enter a valid phone number (digits only).");
//     }
//     if (transferTo === "dynamic" && !prompt.trim()) return setFormError("Please enter a prompt.");

//     const finalDescription =
//       transferTo === "dynamic"
//         ? `${description.trim()}\n\nDynamic transfer instruction: ${prompt.trim()}`.slice(0, 1000)
//         : description.trim();

//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "transfer_call",
//       description: finalDescription,
//       enabled: true,
//       configuration: {
//         on_hold_music: onHoldMusic,
//         execution_message: executionMessage.trim() || null,
//         transfer_mode: transferMode,
//         transfer_to: transferTo,
//         country_code: selectedCountry.code,
//         ...(transferTo === "static" ? { phone_number: phoneNumber } : {}),
//       },
//     });
//   };

// const segBtn = (active) =>
//   `rounded-md px-4 py-2 text-[12px] font-semibold ${active ? "bg-white text-zinc-900 shadow-sm dark:bg-[#252529] dark:text-zinc-100 dark:shadow-none" : "text-zinc-500"}`;

//   return (
//     <ModalShell title={isEdit ? "Edit Transfer Call" : "Transfer Call"} onClose={onClose} onSave={handleSave} saveLabel="Save" maxWidth="max-w-[720px]" isEdit={isEdit} saving={saving} error={formError || error}>
//       <div className="grid grid-cols-[1fr_auto] items-end gap-4">
//         <MField label="Name" required>
//           <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
//         </MField>
//         <label className="mb-2 flex items-center gap-2 text-[13px] text-zinc-700 dark:text-zinc-300">
//           <input type="checkbox" checked={onHoldMusic} onChange={(e) => setOnHoldMusic(e.target.checked)} className="h-4 w-4 accent-cyan-500" />
//           On Hold Music
//         </label>
//       </div>

//       <MField label="Description">
//         <textarea value={description} maxLength={900} onChange={(e) => setDescription(e.target.value)} rows={2} className={modalTextarea} />
//       </MField>

//       <MField label="Execution Message">
//         <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while transferring" className={modalInput} />
//       </MField>

//       <MField label="Transfer Mode">
//         <div className="inline-flex rounded-lg border border-black/[0.08] bg-zinc-100 p-0.5 dark:border-white/[0.08] dark:bg-[#0b0b0d]">
//           <button type="button" onClick={() => setTransferMode("cold_transfer")} className={segBtn(transferMode === "cold_transfer")}>Cold Transfer</button>
//           <button type="button" onClick={() => setTransferMode("warm_transfer")} className={segBtn(transferMode === "warm_transfer")}>Warm Transfer</button>
//         </div>
//       </MField>

//       <MField label="Transfer To">
//         <div className="mb-3 inline-flex rounded-lg border border-black/[0.08] bg-zinc-100 p-0.5 dark:border-white/[0.08] dark:bg-[#0b0b0d]">
//           {["static", "dynamic"].map((t) => (
//             <button key={t} type="button" onClick={() => setTransferTo(t)} className={`${segBtn(transferTo === t)} capitalize`}>{t}</button>
//           ))}
//         </div>

//         {transferTo === "static" ? (
//           <div className="flex h-10 overflow-hidden rounded-lg border border-black/[0.10] bg-white dark:border-white/[0.10] dark:bg-[#0b0b0d]">
//             <select
//               value={selectedCountry.iso}
//               onChange={(e) => setSelectedCountry(COUNTRIES.find((c) => c.iso === e.target.value))}
//               className="w-[125px] shrink-0 border-r border-black/[0.08] bg-white px-3 text-[12px] text-zinc-700 outline-none dark:border-white/[0.08] dark:bg-[#0b0b0d] dark:text-zinc-300"
//             >
//               {COUNTRIES.map((c) => (<option key={c.iso} value={c.iso}>{c.iso} {c.code}</option>))}
//             </select>
//             <input
//               type="tel"
//               value={phoneNumber}
//               maxLength={15}
//               onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 15))}
//               placeholder="Enter destination number"
//               className="min-w-0 flex-1 bg-transparent px-3 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 dark:text-zinc-200 dark:placeholder:text-zinc-600"
//             />
//           </div>
//         ) : (
//           <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Ask the user which number to transfer to" rows={4} className={modalTextarea} />
//         )}
//       </MField>
//     </ModalShell>
//   );
// }

// function IVRModal({ initial, saving, error, onClose, onAddFunction }) {
//   const isEdit = Boolean(initial);
//   const [formError, setFormError] = useState("");
//   const initCfg = asObj(initial?.configuration);
//   const [name, setName] = useState(initial?.name || "press_digit");
//   const [description, setDescription] = useState(initial ? initial.description || "" : "Press a digit to navigate the IVR menu");
//   const [digit, setDigit] = useState(initCfg.digit || "1");
//   const [pauseDetectionDelay, setPauseDetectionDelay] = useState(initCfg.pause_detection_delay_ms ?? 1000);

//   const handleSave = () => {
//     setFormError("");
//     if (!name.trim()) return setFormError("Function name is required.");
//     if (!/^[0-9*#]$/.test(digit)) return setFormError("Digit must be a single character: 0-9, * or #.");
//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "press_digit",
//       description: description.trim(),
//       enabled: true,
//       configuration: {
//         digit,
//         pause_detection_delay_ms: Math.min(60000, Math.max(0, Number(pauseDetectionDelay) || 0)),
//       },
//     });
//   };

//   return (
//     <ModalShell
//       title={isEdit ? "Edit IVR / Press Digit" : "IVR / Press Digit"}
//       subtitle="Configure the digit-press IVR navigation function."
//       onClose={onClose}
//       onSave={handleSave}
//       saveLabel={isEdit ? "Save" : "Add Function"}
//       isEdit={isEdit}
//       saving={saving}
//       error={formError || error}
//     >
//       <MField label="Name" required>
//         <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
//       </MField>
//       <MField label="Description">
//         <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} rows={2} className={modalTextarea} />
//       </MField>
//       <div className="rounded-lg border border-black/[0.08] bg-zinc-50 p-4 dark:border-white/[0.08] dark:bg-[#1b1b1e]">
//         <p className="mb-4 text-[12px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Press Digit Config</p>
//         <MField label="Digit" required>
//           <input value={digit} maxLength={1} onChange={(e) => setDigit(e.target.value.slice(0, 1))} className={`${modalInput} !w-[80px] text-center`} />
//         </MField>
//         <div className="mt-4">
//           <MField label="Pause Detection Delay (ms)">
//             <input type="number" min="0" max="60000" value={pauseDetectionDelay} onChange={(e) => setPauseDetectionDelay(e.target.value)} className={modalInput} />
//           </MField>
//         </div>
//         <p className="mt-2 text-[11px] text-zinc-500">How long the agent waits after speaking before pressing a digit. Default: 1000ms.</p>
//       </div>
//     </ModalShell>
//   );
// }

// function CustomFunctionModal({ initial, saving, error, onClose, onAddFunction }) {
//   const isEdit = Boolean(initial);
//   const [formError, setFormError] = useState("");
//   const initCfg = asObj(initial?.configuration);
//   const [functionType, setFunctionType] = useState(initCfg.function_type || "custom");
//   const [method, setMethod] = useState(initCfg.method || "POST");
//   const [name, setName] = useState(initial?.name || "");
//   const [description, setDescription] = useState(initial?.description || "");
//   const [url, setUrl] = useState(initCfg.url || "");
//   const [executionMessage, setExecutionMessage] = useState(initCfg.execution_message || "");

//   const handleSave = () => {
//     setFormError("");
//     if (!name.trim()) return setFormError("Function name is required.");
//     if (!description.trim()) return setFormError("Description is required.");
//     if (functionType === "custom" && !url.trim()) return setFormError("Please enter the API URL.");

//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "custom_function",
//       description: description.trim(),
//       enabled: true,
//       configuration: {
//         function_type: functionType,
//         ...(functionType === "custom" ? { method, url: url.trim() } : {}),
//         ...(executionMessage.trim() ? { execution_message: executionMessage.trim() } : {}),
//       },
//     });
//   };

//   const typeBtn = (active) =>
//   `rounded-lg border px-4 py-2 text-[12px] font-semibold ${active ? "border-cyan-400 bg-cyan-400 text-slate-950" : "border-black/[0.10] text-zinc-600 dark:border-white/[0.10] dark:text-zinc-400"}`;

//   return (
//     <ModalShell
//       title={`${isEdit ? "Edit " : ""}${functionType === "custom" ? "Custom Function" : "Client Function"}`}
//       subtitle="Configure endpoint details and execution options."
//       onClose={onClose}
//       onSave={handleSave}
//       saveLabel="Save"
//       maxWidth="max-w-[720px]"
//       isEdit={isEdit}
//       saving={saving}
//       error={formError || error}
//     >
//       <div className="flex gap-2">
//         <button type="button" onClick={() => setFunctionType("custom")} className={typeBtn(functionType === "custom")}>Custom</button>
//         <button type="button" onClick={() => setFunctionType("client")} className={typeBtn(functionType === "client")}>Client Function</button>
//       </div>

//       <MField label="Name" required>
//         <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} placeholder="Enter function name" className={modalInput} />
//       </MField>
//       <MField label="Description" required>
//         <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Describe what this function does" className={modalTextarea} />
//       </MField>

//       {functionType === "custom" && (
//         <MField label="API Endpoint">
//           <div className="flex gap-2">
//             <select value={method} onChange={(e) => setMethod(e.target.value)} className="h-10 w-[150px] rounded-lg border border-black/[0.10] bg-white px-3 text-[12px] text-zinc-700 outline-none dark:border-white/[0.10] dark:bg-[#0b0b0d] dark:text-zinc-300">
//               {["GET", "POST", "PUT", "PATCH", "DELETE"].map((m) => (<option key={m}>{m}</option>))}
//             </select>
//             <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://api.example.com/endpoint" className={`${modalInput} flex-1`} />
//           </div>
//         </MField>
//       )}

//       <MField label="Execution Message">
//         <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while this function executes" className={modalInput} />
//       </MField>
//     </ModalShell>
//   );
// }

// // ============================================================
// // POST-CALL DATA EXTRACTION POPUP (Text / Selector / Yes-No / Number)
// // ============================================================
// const EXTRACTION_MODAL_PLACEHOLDERS = {
//   text: { name: "customer_name", description: "What is the customer's name?" },
//   selector: { name: "customer_type", description: "What type of customer is the user?" },
//   yes_no: { name: "appointment_booked", description: "Did the user book an appointment? This should be a yes/no question." },
//   number: { name: "user_age", description: "What is the user's age? This should be a numeric value." },
// };

// // Rows of inputs with a remove (x) button and a "+ Add" button (used for Choices and Format Examples)
// function ExtractionListEditor({ items, onChange, placeholder }) {
//   return (
//     <div className="space-y-2">
//       {items.map((value, i) => (
//         <div key={i} className="flex items-center gap-2">
//           <input
//             value={value}
//             onChange={(e) => onChange(items.map((x, idx) => (idx === i ? e.target.value : x)))}
//             placeholder={`${placeholder} ${i + 1}`}
//             className={`${modalInput} flex-1`}
//           />
//           <button
//             type="button"
//             aria-label="Remove"
//             onClick={() => onChange(items.filter((_, idx) => idx !== i))}
//             className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-700 dark:hover:bg-white/[0.06] dark:hover:text-zinc-200"
//           >
//             <X size={15} />
//           </button>
//         </div>
//       ))}
//       <button type="button" onClick={() => onChange([...items, ""])} className={btnGhost}>
//         <Plus size={12} /> Add
//       </button>
//     </div>
//   );
// }

// function ExtractionFieldModal({ type, initial, existingNames = [], onClose, onSave }) {
//   const meta = EXTRACTION_FIELD_TYPES.find((t) => t.id === type);
//   const TypeIcon = meta?.icon || Equal;
//   const ph = EXTRACTION_MODAL_PLACEHOLDERS[type] || EXTRACTION_MODAL_PLACEHOLDERS.text;

//   const [name, setName] = useState(initial?.name || "");
//   const [description, setDescription] = useState(initial?.description || "");
//   const [choices, setChoices] = useState(() => (initial?.choices?.length ? [...initial.choices] : [""]));
//   const [examples, setExamples] = useState(() => (Array.isArray(initial?.examples) ? [...initial.examples] : []));
//   const [error, setError] = useState("");

//   const clean = (list) => list.map((x) => String(x).trim()).filter(Boolean);

//   const handleSave = () => {
//     setError("");
//     const trimmed = name.trim();
//     if (!trimmed) return setError("Name is required.");
//     if (existingNames.includes(trimmed.toLowerCase())) return setError(`A field named "${trimmed}" already exists.`);
//     const cleanChoices = clean(choices);
//     if (type === "selector" && cleanChoices.length === 0) return setError("Add at least one choice.");
//     onSave({
//       type,
//       name: trimmed,
//       description: description.trim(),
//       choices: type === "selector" ? cleanChoices : [],
//       examples: type === "text" ? clean(examples) : [],
//     });
//   };

//   return (
//     <ModalShell
//       title={
//         <span className="flex items-center gap-2">
//           <TypeIcon size={16} className="text-zinc-500" />
//           {meta?.label || "Field"}
//         </span>
//       }
//       onClose={onClose}
//       onSave={handleSave}
//       saveLabel="Save"
//       maxWidth="max-w-[480px]"
//       error={error}
//     >
//       <MField label="Name">
//         <input
//           value={name}
//           maxLength={100}
//           onChange={(e) => setName(e.target.value)}
//           placeholder={ph.name}
//           className={`${modalInput} font-mono`}
//         />
//       </MField>

//       <MField label="Description">
//         <textarea
//           value={description}
//           maxLength={500}
//           onChange={(e) => setDescription(e.target.value)}
//           placeholder={ph.description}
//           rows={3}
//           className={`${modalTextarea} min-h-[96px]`}
//         />
//       </MField>

//       {type === "selector" && (
//         <MField label="Choices">
//           <ExtractionListEditor items={choices} onChange={setChoices} placeholder="Choice" />
//         </MField>
//       )}

//       {type === "text" && (
//         <MField label="Format Examples (Optional)">
//           <ExtractionListEditor items={examples} onChange={setExamples} placeholder="Example" />
//         </MField>
//       )}
//     </ModalShell>
//   );
// }

// // ============================================================
// // SMALL UI COMPONENTS
// // ============================================================

// function EmptyBox({ children }) {
//   return (
//     <div className="rounded-lg border border-dashed border-black/[0.12] px-4 py-5 text-center text-[12px] leading-relaxed text-zinc-500 dark:border-white/[0.10] dark:text-zinc-400">
//       {children}
//     </div>
//   );
// }

// function Label({ children }) {
//   return (
//     <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
//       {children}
//       <HelpCircle size={11} className="text-zinc-400" />
//     </p>
//   );
// }

// function DeleteFunctionModal({ name, deleting, onCancel, onConfirm }) {
//   return (
//     <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-4" onClick={deleting ? undefined : onCancel}>
//       <div
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="delete-function-title"
//         onClick={(e) => e.stopPropagation()}
//         className="w-full max-w-[440px] rounded-xl border border-black/[0.08] bg-white p-6 shadow-2xl dark:border-white/[0.08] dark:bg-[#18181b]"
//       >
//         <div className="flex items-start justify-between gap-4">
//           <h2 id="delete-function-title" className="text-[18px] font-semibold text-zinc-900 dark:text-zinc-100">Delete Function</h2>
//           <button
//             type="button"
//             aria-label="Close"
//             onClick={onCancel}
//             disabled={deleting}
//             className="rounded-md p-1 text-zinc-500 transition hover:bg-black/[0.05] hover:text-zinc-900 disabled:opacity-50 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
//           >
//             <X size={17} />
//           </button>
//         </div>
//         <p className="mt-4 text-[13px] text-zinc-600 dark:text-zinc-400">
//           Permanently delete the shared function "{name}" from the organization? This action cannot be undone. Functions assigned to any agent cannot be deleted.
//         </p>
//         <div className="mt-6 flex justify-end gap-2.5">
//           <button
//             type="button"
//             onClick={onCancel}
//             disabled={deleting}
//             className="rounded-lg border border-black/[0.10] bg-white px-4 py-2 text-[13px] font-medium text-zinc-700 transition hover:bg-black/[0.03] disabled:opacity-50 dark:border-white/[0.10] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.05]"
//           >
//             Cancel
//           </button>
//           <button
//             type="button"
//             onClick={onConfirm}
//             disabled={deleting}
//             className="flex items-center gap-2 rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-[13px] font-medium text-red-600 transition hover:bg-red-100 disabled:opacity-60 dark:border-red-500/30 dark:bg-red-500/[0.10] dark:text-red-400 dark:hover:bg-red-500/[0.18]"
//           >
//             <Trash2 size={14} />
//             {deleting ? "Deleting..." : "Delete"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Toggle: the knob is pinned with left-0 so it always stays INSIDE the track
// // (previously it had no left offset, so the browser centered it and it overflowed when ON).
// function Switch({ value, onChange, size = "md" }) {
//   const small = size === "sm";
//   return (
//     <button
//       type="button"
//       role="switch"
//       aria-checked={Boolean(value)}
//       onClick={() => onChange(!value)}
//       className={`relative inline-flex shrink-0 items-center rounded-full transition-colors ${small ? "h-[22px] w-10" : "h-6 w-11"} ${value ? "bg-cyan-500" : "bg-zinc-300 dark:bg-zinc-600"}`}
//     >
//       <span
//         className={`pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-white shadow-sm transition-transform ${small ? "h-[18px] w-[18px]" : "h-5 w-5"} ${
//           value ? (small ? "translate-x-[20px]" : "translate-x-[22px]") : "translate-x-[2px]"
//         }`}
//       />
//     </button>
//   );
// }

// function SwitchCard({ title, sub, value, onChange, children }) {
//   return (
//     <div className={`mb-2 ${cardCls}`}>
//       <div className="flex items-center justify-between gap-3">
//         <div className="min-w-0 flex-1">
//           <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{title}</p>
//           <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">{sub}</p>
//         </div>
//         <Switch value={value} onChange={onChange} />
//       </div>
//       {children && <div className="mt-3 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">{children}</div>}
//     </div>
//   );
// }

// function SliderRow({ label, value, min, max, step, display, onChange, integer }) {
//   const pct = ((value - min) / (max - min)) * 100;
//   return (
//     <div className="mb-4">
//       <div className="mb-2 flex items-center justify-between">
//         <span className="text-[12px] font-medium text-zinc-700 dark:text-zinc-300">{label}</span>
//         <span className="text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">{display}</span>
//       </div>
//       <input
//         type="range" min={min} max={max} step={step} value={value}
//         onChange={(e) => onChange(integer ? parseInt(e.target.value, 10) : parseFloat(e.target.value))}
//         className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-cyan-500 dark:bg-zinc-800"
//         style={{ background: gradient(pct) }}
//       />
//     </div>
//   );
// }

// function AIProviderSettings({ temperature, onTemperatureChange, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[360px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       <div className="border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
//         <h3 className="text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">AI Provider Settings</h3>
//         <p className="mt-0.5 text-[11px] text-zinc-500">Configure response behavior.</p>
//       </div>
//       <div className="p-4">
//         <SliderRow label="Temperature" value={temperature} min={0} max={1} step={0.1} display={temperature.toFixed(1)} onChange={onTemperatureChange} />
//       </div>
//     </div>
//   );
// }

// function ToggleMenu({ selected, onSelect, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[180px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       {["Enable", "Disable"].map((option) => (
//         <button key={option} onClick={() => onSelect(option)} className={`flex w-full items-center gap-2 px-4 py-2.5 text-left text-[13px] ${selected === option ? "bg-cyan-500/[0.08] font-semibold text-cyan-600 dark:text-cyan-400" : "font-medium text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
//           <Check size={13} className={selected === option ? "text-cyan-500 dark:text-cyan-400" : "text-transparent"} />
//           {option}
//         </button>
//       ))}
//     </div>
//   );
// }

// function TimezonePicker({ current, onSelect, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 max-h-[280px] w-[240px] overflow-y-auto rounded-xl border border-black/[0.08] bg-white shadow-xl lg:left-auto lg:right-0 dark:border-white/[0.08] dark:bg-[#15161a]">
//       {TIMEZONES.map((tz) => (
//         <button key={tz} onClick={() => { onSelect(tz); onClose(); }} className={`flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] ${current === tz ? "bg-cyan-500/[0.08] font-semibold text-cyan-600 dark:text-cyan-400" : "font-medium text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
//           {current === tz && <Check size={11} className="text-cyan-500" />}
//           {tz}
//         </button>
//       ))}
//     </div>
//   );
// }

// function AccentPanel({ accents, languages, current, selectedLanguage, onSelect, onLanguageSelect, loading, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   const selectedAccent = accents.find((item) => item.id === current);
//   const allowedLanguages = selectedAccent?.languages || languages.map((item) => item.id);
//   // "Auto Detect" is always the first option; selecting any option deselects the others
//   const languageOptions = [
//     { id: AUTO_LANGUAGE_ID, label: AUTO_LANGUAGE_LABEL },
//     ...languages.filter((item) => item.id !== AUTO_LANGUAGE_ID && allowedLanguages.includes(item.id)),
//   ];
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 max-h-[400px] w-[290px] max-w-[calc(100vw-2rem)] overflow-y-auto lg:left-auto lg:right-0 rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       <div className="border-b border-black/[0.06] p-3 dark:border-white/[0.06]">
//         <p className="mb-2 text-[11px] font-semibold text-zinc-500">ACCENT</p>
//         {loading ? (
//           <p className="text-xs text-zinc-500">Loading catalog...</p>
//         ) : accents.length ? (
//           <div className="flex flex-wrap gap-1.5">
//             {accents.map((item) => (
//               <button type="button" key={item.id} onClick={() => onSelect(item.id)} className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium ${current === item.id ? "bg-cyan-500 text-white" : "bg-black/[0.04] text-zinc-600 dark:bg-white/[0.05] dark:text-zinc-400"}`}>
//                 {item.label}
//               </button>
//             ))}
//           </div>
//         ) : (
//           <p className="text-xs text-amber-600">No accents returned by /catalog.</p>
//         )}
//       </div>
//       <div className="p-3">
//         <p className="mb-2 text-[11px] font-semibold text-zinc-500">LANGUAGE</p>
//         {languageOptions.map((item) => (
//           <button type="button" key={item.id} onClick={() => onLanguageSelect(item.id)} className={`mb-1 flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[12px] ${selectedLanguage === item.id ? "border-cyan-500/40 bg-cyan-500/[0.05] text-cyan-600 dark:text-cyan-400" : "border-black/[0.06] text-zinc-700 dark:border-white/[0.08] dark:text-zinc-300"}`}>
//             <span className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border ${selectedLanguage === item.id ? "border-cyan-500 bg-cyan-500" : "border-zinc-300 dark:border-zinc-600"}`}>
//               {selectedLanguage === item.id && <Check size={9} className="text-white" strokeWidth={3} />}
//             </span>
//             {item.label}
//           </button>
//         ))}
//         {!loading && !languages.length && <p className="text-xs text-zinc-500">No languages available.</p>}
//       </div>
//     </div>
//   );
// }

// function ModelDropdown({ models, current, onSelect, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[280px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       <div className="max-h-[320px] overflow-y-auto py-1">
//         {models.length === 0 && <p className="px-4 py-3 text-[12px] text-zinc-500">No models available.</p>}
//         {models.map((m) => (
//           <button key={m.id} onClick={() => onSelect(m.id)} className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] ${current === m.id ? "bg-cyan-500/[0.08] text-cyan-600 dark:text-cyan-400" : "text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
//             <span className="flex items-center gap-2">
//               {current === m.id && <Check size={13} className="text-cyan-500" />}
//               <span className={current === m.id ? "font-semibold" : "font-medium"}>{m.id}</span>
//             </span>
//             {m.provider && <span className="text-[11px] text-zinc-400">{m.provider}</span>}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

// // ============================================================
// // SECTION / RADIO / TOGGLE ROW / VOICE PICKER
// // ============================================================

// // Mobile: flat row with a bottom divider (matches the mobile Tools list).
// // Desktop (lg): the original rounded card.
// // `extras` (optional) renders small icons next to the chevron (used by Functions).
// // When omitted, mobile shows a default compass + info icon pair.
// // `badgeTone="neutral"` renders the count badge in grey instead of cyan.
// function Section({ icon: Icon, title, badge, badgeTone, extras, open, onToggle, children }) {
//   const badgeCls =
//     badgeTone === "neutral"
//       ? "bg-black/[0.06] text-zinc-600 dark:bg-white/[0.08] dark:text-zinc-300"
//       : "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400";
//   return (
//     <div className="overflow-hidden border-b border-black/[0.06] dark:border-white/[0.08] lg:rounded-xl lg:border lg:bg-white lg:dark:bg-[#101012]">
//       <button onClick={onToggle} className="flex w-full items-center justify-between gap-2 px-1 py-3.5 lg:px-4 lg:py-3">
//         <div className="flex min-w-0 items-center gap-2.5 lg:gap-2">
//           <Icon size={14} className="shrink-0 text-zinc-500" />
//           <span className="text-[13px] font-medium lg:text-xs lg:font-semibold">{title}</span>
//           {badge && <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${badgeCls}`}>{badge}</span>}
//         </div>
//         <div className="flex shrink-0 items-center gap-2.5">
//           {extras ?? (
//             <span className="flex items-center gap-2.5 lg:hidden">
//               <Compass size={14} className="text-cyan-500" />
//               <Info size={14} className="text-zinc-400" />
//             </span>
//           )}
//           {open ? <ChevronUp size={14} className="shrink-0 text-zinc-400" /> : <ChevronDown size={14} className="shrink-0 text-zinc-400" />}
//         </div>
//       </button>
//       {open && <div className="border-t border-black/[0.06] px-1 py-3 lg:px-4 dark:border-white/[0.06]">{children}</div>}
//     </div>
//   );
// }

// function RadioOption({ label, sub, name, value, selected, onSelect }) {
//   return (
//     <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-black/[0.06] p-3 text-[12px] dark:border-white/[0.08]">
//       <input type="radio" name={name} checked={selected === value} onChange={() => onSelect(value)} className="mt-0.5 accent-cyan-500" />
//       <span className="min-w-0 flex-1">
//         <span className="block font-medium text-zinc-800 dark:text-zinc-200">{label}</span>
//         <span className="block text-zinc-500">{sub}</span>
//       </span>
//     </label>
//   );
// }

// function ToggleRow({ label, sub, badge, value, onChange }) {
//   return (
//     <div className="flex items-center justify-between gap-3 rounded-lg border border-black/[0.06] p-3 dark:border-white/[0.08]">
//       <div className="min-w-0 flex-1">
//         <div className="flex items-center gap-2">
//           <p className="text-[12px] font-medium text-zinc-800 dark:text-zinc-200">{label}</p>
//           {badge && <span className="rounded-full bg-black/[0.05] px-1.5 py-0.5 text-[9px] font-semibold text-zinc-500 dark:bg-white/[0.05]">{badge}</span>}
//         </div>
//         <p className="mt-0.5 text-[11px] text-zinc-500">{sub}</p>
//       </div>
//       <Switch value={value} onChange={onChange} />
//     </div>
//   );
// }

// // Preview languages supported by GET /catalog/voices/{id}/preview?language=...
// const PREVIEW_LANGUAGES = ["english", "hindi", "hinglish", "marathi"];


// function VoicePickerModal({ current, voices = [], loading, error, accents = [], accent, language, languages = [], onAccentChange, onClose, onSelect }) {
//   const [query, setQuery] = useState("");
//   const [filter, setFilter] = useState("All");

//   // Accent / preview-language dropdown
//   const [showAccentPanel, setShowAccentPanel] = useState(false);
//   const [previewLanguage, setPreviewLanguage] = useState(
//     language && language !== AUTO_LANGUAGE_ID ? language : "english"
//   );
//   const accentPanelRef = useRef(null);
//   useClickOutside(accentPanelRef, () => setShowAccentPanel(false));

//   // Language options come from the `languages` array of the voices
//   const voiceLanguageIds = [];
//   voices.forEach((item) => {
//     (item.languages || []).forEach((id) => {
//       if (id && id !== AUTO_LANGUAGE_ID && !voiceLanguageIds.includes(id)) voiceLanguageIds.push(id);
//     });
//   });
//   const languageIds = voiceLanguageIds.length ? voiceLanguageIds : PREVIEW_LANGUAGES;
//   const activeLanguage = languageIds.includes(previewLanguage) ? previewLanguage : languageIds[0];
//   const languageLabel = (id) =>
//     languages.find((item) => item.id === id)?.label || id.charAt(0).toUpperCase() + id.slice(1);
//   const accentLabel = accents.find((item) => item.id === accent)?.label || accent || "Accent";

//   const filtered = voices.filter((v) => {
//     const searchText = [v.name, v.id, v.gender, v.accent_label, v.accent, ...(v.languages || [])]
//       .filter(Boolean).join(" ").toLowerCase();
//     const matchesQuery = searchText.includes(query.trim().toLowerCase());
//     const gender = String(v.gender || "").toLowerCase();
//     const matchesGender = filter === "All" || gender === filter.toLowerCase();
//     return matchesQuery && matchesGender;
//   });

//   const [previewLoading, setPreviewLoading] = useState(null);
//   const [playingVoice, setPlayingVoice] = useState(null);
//   const audioRef = useRef(null);
//   const audioUrlRef = useRef(null);
//   const previewRequestRef = useRef(null);

//   const releaseAudio = () => {
//     const audio = audioRef.current;
//     audioRef.current = null;
//     if (audio) {
//       audio.onended = null;
//       audio.onerror = null;
//       audio.pause();
//       audio.removeAttribute("src");
//     }
//     if (audioUrlRef.current) {
//       URL.revokeObjectURL(audioUrlRef.current);
//       audioUrlRef.current = null;
//     }
//   };

//   const stopPreview = () => {
//     releaseAudio();
//     setPlayingVoice(null);
//   };

//   useEffect(() => {
//     return () => {
//       previewRequestRef.current?.abort();
//       previewRequestRef.current = null;
//       releaseAudio();
//     };
//   }, []);

//   // Changing the accent or language stops any preview that is still playing / loading
//   useEffect(() => {
//     previewRequestRef.current?.abort();
//     stopPreview();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [accent, previewLanguage]);

//   const handlePreview = async (v) => {
//     if (previewRequestRef.current) return;
//     if (playingVoice === v.id) {
//       stopPreview();
//       return;
//     }
//     stopPreview();

//     const token = getToken();
//     if (!token) {
//       toast.error("Please login again.");
//       return;
//     }

//     // GET /catalog/voices/{voice_id}/preview?language=marathi  (english is the backend default)
//     const voiceLanguages = Array.isArray(v.languages) ? v.languages : [];
//     const previewParams = {
//       language:
//         voiceLanguages.length && !voiceLanguages.includes(activeLanguage)
//           ? voiceLanguages[0]
//           : activeLanguage,
//     };

//     const controller = new AbortController();
//     previewRequestRef.current = controller;
//     setPreviewLoading(v.id);

//     try {
//       const response = await axios.get(
//         `${config.BASE_URL}/catalog/voices/${encodeURIComponent(v.id)}/preview`,
//         {
//           headers: { Authorization: `Bearer ${token}`, Accept: "audio/wav" },
//           params: previewParams,
//           responseType: "blob",
//           signal: controller.signal,
//           timeout: 45000,
//         }
//       );
//       if (controller.signal.aborted) return;

//       const blob = response.data;
//       if (!(blob instanceof Blob) || !blob.size || !blob.type.startsWith("audio/")) {
//         throw new Error("Invalid preview audio received.");
//       }
//       const url = URL.createObjectURL(blob);
//       audioUrlRef.current = url;
//       const audio = new Audio(url);
//       audioRef.current = audio;
//       audio.onended = () => {
//         if (audioRef.current === audio) stopPreview();
//       };
//       audio.onerror = () => {
//         if (audioRef.current === audio) {
//           stopPreview();
//           toast.error("Unable to play preview audio.");
//         }
//       };
//       setPlayingVoice(v.id);
//       await audio.play();
//     } catch (err) {
//       if (controller.signal.aborted) return;
//       stopPreview();
//       let message = "Unable to play voice preview.";
//       if (err.response?.data instanceof Blob) {
//         try {
//           const data = JSON.parse(await err.response.data.text());
//           if (typeof data.detail === "string") message = data.detail;
//           else if (typeof data.error?.message === "string") message = data.error.message;
//         } catch { /* Keep fallback message. */ }
//       } else if (err.message) {
//         message = err.message;
//       }
//       if (!controller.signal.aborted) toast.error(message);
//     } finally {
//       if (previewRequestRef.current === controller) {
//         previewRequestRef.current = null;
//         setPreviewLoading(null);
//       }
//     }
//   };

//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5">
//       <button type="button" aria-label="Close voice picker" className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-[2px]" onClick={onClose} />

//       <section role="dialog" aria-modal="true" aria-labelledby="voice-picker-title" className="relative flex max-h-[86vh] w-full max-w-[724px] flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl dark:border-white/[0.08] dark:bg-[#18181b] dark:text-zinc-100">
//         <header className="flex shrink-0 items-start justify-between px-5 pb-4 pt-5 sm:px-[22px]">
//           <div>
//             <h3 id="voice-picker-title" className="text-[15px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Choose a Voice</h3>
//             <p className="mt-1 text-[12px] text-zinc-500 dark:text-zinc-400">
//               {loading ? "Loading voices..." : `${voices.length} ${voices.length === 1 ? "voice" : "voices"} available`}
//             </p>
//           </div>
//           <button type="button" aria-label="Close" onClick={onClose} className="-mr-1 -mt-1 rounded-md p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100">
//             <X size={17} />
//           </button>
//         </header>

//         <div className="flex shrink-0 flex-col gap-2.5 border-b border-zinc-200 px-5 pb-4 sm:flex-row sm:items-center sm:px-[22px] dark:border-white/[0.08]">
//           <div className="flex h-[36px] min-w-0 flex-1 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 focus-within:border-zinc-400 focus-within:ring-2 focus-within:ring-zinc-100 dark:border-white/[0.10] dark:bg-[#0e0f12] dark:focus-within:border-cyan-500/50 dark:focus-within:ring-0">
//             <Search size={15} className="shrink-0 text-zinc-400 dark:text-zinc-500" />
//             <input type="text" placeholder="Search voices..." value={query} onChange={(e) => setQuery(e.target.value)} className="min-w-0 flex-1 bg-transparent text-[12px] text-zinc-800 outline-none placeholder:text-zinc-400 dark:text-zinc-100 dark:placeholder:text-zinc-500" />
//             {query && (
//               <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200">
//                 <X size={13} />
//               </button>
//             )}
//           </div>
//           <div ref={accentPanelRef} className="relative shrink-0">
//             <button
//               type="button"
//               onClick={() => setShowAccentPanel((v) => !v)}
//               disabled={loading}
//               aria-haspopup="listbox"
//               aria-expanded={showAccentPanel}
//               title="Accent and preview language"
//               className="flex h-[36px] w-full items-center justify-between gap-2 rounded-lg border border-zinc-300 bg-white px-3 text-[12px] text-zinc-800 outline-none transition hover:bg-zinc-50 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 disabled:cursor-not-allowed disabled:opacity-60 sm:w-[175px] dark:border-white/[0.10] dark:bg-[#0e0f12] dark:text-zinc-100 dark:hover:bg-white/[0.04] dark:focus:ring-0"
//             >
//               <span className="truncate">{accentLabel} · {languageLabel(activeLanguage)}</span>
//               <ChevronDown size={13} className={`shrink-0 text-zinc-500 transition-transform dark:text-zinc-400 ${showAccentPanel ? "rotate-180" : ""}`} />
//             </button>

//             {showAccentPanel && (
//               <div className="absolute left-0 top-full z-50 mt-1 max-h-[320px] w-[290px] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-xl border border-zinc-200 bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//                 <div className="border-b border-zinc-200 p-3 dark:border-white/[0.08]">
//                   <p className="mb-2 text-[11px] font-semibold text-zinc-500">ACCENT</p>
//                   {accents.length ? (
//                     <div className="flex flex-wrap gap-1.5">
//                       {accents.map((item) => (
//                         <button
//                           type="button"
//                           key={item.id}
//                           onClick={() => { onAccentChange?.(item.id); setShowAccentPanel(false); }}
//                           className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium ${accent === item.id ? "bg-cyan-500 text-white" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-white/[0.05] dark:text-zinc-400 dark:hover:bg-white/[0.08]"}`}
//                         >
//                           {item.label || item.id}
//                         </button>
//                       ))}
//                     </div>
//                   ) : (
//                     <p className="text-xs text-zinc-500">No accents available.</p>
//                   )}
//                 </div>

//                 <div className="p-3">
//                   <p className="mb-2 text-[11px] font-semibold text-zinc-500">LANGUAGE</p>
//                   {languageIds.map((id) => (
//                     <button
//                       type="button"
//                       key={id}
//                       onClick={() => { setPreviewLanguage(id); setShowAccentPanel(false); }}
//                       className={`mb-1 flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[12px] ${
//                         activeLanguage === id
//                           ? "border-cyan-500/40 bg-cyan-500/[0.05] text-cyan-600 dark:text-cyan-400"
//                           : "border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-white/[0.08] dark:text-zinc-300 dark:hover:bg-white/[0.04]"
//                       }`}
//                     >
//                       <span className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border ${activeLanguage === id ? "border-cyan-500 bg-cyan-500" : "border-zinc-300 dark:border-zinc-600"}`}>
//                         {activeLanguage === id && <Check size={9} className="text-white" strokeWidth={3} />}
//                       </span>
//                       {languageLabel(id)}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//           <div className="flex h-[36px] shrink-0 items-center rounded-lg border border-zinc-200 p-1 dark:border-white/[0.10]">
//             {["All", "Female", "Male"].map((item) => (
//               <button type="button" key={item} onClick={() => setFilter(item)} className={`h-[26px] rounded-md px-3 text-[11px] font-medium transition ${filter === item ? "bg-zinc-100 text-zinc-900 dark:bg-white/[0.10] dark:text-zinc-100" : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-zinc-100"}`}>
//                 {item}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="min-h-[180px] flex-1 overflow-y-auto px-[18px] py-4">
//           {error && <p className="mb-3 rounded-lg border border-red-200 bg-red-50 p-3 text-[12px] text-red-600 dark:border-red-500/20 dark:bg-red-500/[0.08] dark:text-red-400">{error}</p>}
//           {loading ? (
//             <div className="flex min-h-[180px] items-center justify-center gap-2 text-[13px] text-zinc-500 dark:text-zinc-400">
//               <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-700 dark:border-zinc-600 dark:border-t-zinc-200" />
//               Loading voices...
//             </div>
//           ) : filtered.length === 0 ? (
//             <div className="flex min-h-[180px] flex-col items-center justify-center text-center">
//               <Mic2 size={24} className="mb-2 text-zinc-300 dark:text-zinc-600" />
//               <p className="text-[13px] font-medium text-zinc-700 dark:text-zinc-200">No voices found</p>
//               <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">Try another search or gender filter.</p>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
//               {filtered.map((item) => {
//                 const isSelected = current === item.id;
//                 const isFemale = String(item.gender || "").toLowerCase() === "female";
//                 const initials = String(item.name || item.id || "V").slice(0, 1).toUpperCase();
//                 return (
//                   <article
//                     key={item.id}
//                     onClick={() => onSelect(item.id)}
//                     onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(item.id); } }}
//                     role="button"
//                     tabIndex={0}
//                     aria-pressed={isSelected}
//                     className={`group flex min-h-[119px] cursor-pointer flex-col justify-between rounded-[14px] border p-[14px] text-left transition ${
//                       isSelected
//                         ? "border-cyan-400 bg-cyan-50/40 ring-1 ring-cyan-100 dark:border-cyan-400/60 dark:bg-cyan-500/[0.08] dark:ring-cyan-500/20"
//                         : "border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-sm dark:border-white/[0.08] dark:bg-white/[0.02] dark:hover:border-white/[0.16]"
//                     }`}
//                   >
//                     <div className="flex min-w-0 items-center gap-3">
//                       <div className="relative flex h-[44px] w-[44px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-zinc-200 bg-gradient-to-br from-zinc-100 to-zinc-200 text-[13px] font-semibold text-zinc-600 dark:border-white/[0.10] dark:from-zinc-700 dark:to-zinc-800 dark:text-zinc-200">
//                         {item.avatar_url || item.image_url ? (
//                           <img src={item.avatar_url || item.image_url} alt="" className="h-full w-full object-cover" />
//                         ) : initials}
//                         <span className={`absolute bottom-0 right-0 h-[10px] w-[10px] rounded-full border-2 border-white dark:border-[#18181b] ${isFemale ? "bg-rose-500" : "bg-cyan-600"}`} />
//                       </div>
//                       <div className="min-w-0 flex-1">
//                         <div className="flex items-center gap-1.5">
//                           <p className="truncate text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">{item.name || item.id}</p>
//                           {isSelected && <Check size={13} className="shrink-0 text-cyan-600 dark:text-cyan-400" />}
//                         </div>
//                         <p className="mt-0.5 text-[11px] capitalize text-zinc-500 dark:text-zinc-400">{item.gender || "Gender not specified"}</p>
//                       </div>
//                     </div>
//                     <button
//                       type="button"
//                       disabled={previewLoading !== null}
//                       onClick={(e) => { e.stopPropagation(); handlePreview(item); }}
//                       onKeyDown={(e) => e.stopPropagation()}
//                       className="mt-3 flex h-[33px] w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900 disabled:opacity-50 dark:border-white/[0.10] dark:bg-transparent dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
//                     >
//                       {previewLoading === item.id ? (
//                         <><RefreshCw size={12} className="animate-spin" /> Loading...</>
//                       ) : playingVoice === item.id ? (
//                         <><span aria-hidden="true">■</span> Stop Preview</>
//                       ) : (
//                         <><Play size={12} /> Preview</>
//                       )}
//                     </button>
//                   </article>
//                 );
//               })}
//             </div>
//           )}
//         </div>

//         <footer className="flex h-[59px] shrink-0 items-center justify-between border-t border-zinc-200 bg-white px-5 sm:px-[22px] dark:border-white/[0.08] dark:bg-[#18181b]">
//           <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
//             {loading ? "Loading results..." : `${filtered.length} ${filtered.length === 1 ? "result" : "results"}`}
//           </span>
//           <button type="button" onClick={onClose} className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900 dark:border-white/[0.10] dark:bg-transparent dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100">
//             Close
//           </button>
//         </footer>
//       </section>
//     </div>
//   );
// }




// import React, { useState, useRef, useEffect } from "react";
// import axios from "axios";
// import { useNavigate, useSearchParams } from "react-router-dom";
// import {
//   ArrowLeft, HelpCircle, Pencil, Copy, ChevronDown, ChevronUp,
//   Clock, Mic, Mic2, Braces, Calendar, RefreshCw,
//   BookOpen, Phone, BarChart3, Webhook, Plus, Search, Globe,
//   ExternalLink, Check, Play, MessageSquare, SlidersHorizontal,
//   PhoneForwarded, KeyRound, Trash2, X,
//   ClipboardCopy, ClipboardPaste, Equal, List, Hash, CircleDot,
//   MicOff, PhoneOff, Variable, Compass, Info, Wrench,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { toast } from "react-toastify";
// import { Room, RoomEvent, Track, createLocalAudioTrack } from "livekit-client";

// import ThemeToggle from "../../../components/ThemeToggle";
// import config from "../../../config/Config";
// import EndCallFeedback from "../self-learning/EndCallFeedback";

// // ============================================================
// // STATIC DATA
// // ============================================================
// const TIMEZONES = [
//   "UTC", "Asia/Kolkata", "Asia/Dubai", "Asia/Singapore",
//   "America/New_York", "Europe/London", "Australia/Sydney",
// ];

// const FUNCTION_OPTIONS = [
//   { id: "end_call", title: "End Call", description: "Terminate the call at a specific point", icon: Phone },
//   { id: "transfer_call", title: "Transfer Call", description: "Transfer the call to a phone number", icon: PhoneForwarded },
//   { id: "press_digit", title: "IVR / Press Digit", description: "Navigate an IVR menu by pressing a digit", icon: KeyRound },
//   { id: "custom_function", title: "Custom Function", description: "Webhook / HTTP API call", icon: Globe },
// ];

// const BACKEND_FUNCTION_TYPE = {
//   end_call: "end_call",
//   transfer_call: "transfer_call",
//   press_digit: "ivr_press_digit",
//   custom_function: "custom_function",
// };

// const EXTRACTION_FIELD_TYPES = [
//   { id: "text", label: "Text", icon: Equal },
//   { id: "selector", label: "Selector", icon: List },
//   { id: "yes_no", label: "Yes/No", icon: CircleDot },
//   { id: "number", label: "Number", icon: Hash },
// ];

// const EXTRACTION_MODELS = ["gpt-4o-mini", "gpt-4o", "gpt-4-turbo"];

// const COUNTRIES = [
//   { name: "India", code: "+91", iso: "IN" },
//   { name: "United States", code: "+1", iso: "US" },
//   { name: "United Kingdom", code: "+44", iso: "GB" },
//   { name: "Australia", code: "+61", iso: "AU" },
// ];

// const BACKGROUND_SOUNDS = ["none", "office", "restaurant", "cafe", "street"];

// // ============================================================
// // TEST SESSION (WEB CALL) CONSTANTS
// // ============================================================
// const TEST_CALLER_NAME = "test";
// const TEST_CALLER_NUMBER = "+919876243210";
// const SESSION_POLL_INTERVAL_MS = 2000;
// const AUDIO_CONTROL_TOPIC = "agni/audio-control";
// // Live transcript streamed by the backend over the LiveKit data channel
// const TRANSCRIPT_TOPIC = "agni/transcript";
// const TRANSCRIPT_REQUEST_TOPIC = "agni/transcript-request";

// // Create or replace transcript lines by id. Lines keep the order of first appearance.
// const upsertTranscriptLines = (prev, items) => {
//   const next = [...prev];
//   (Array.isArray(items) ? items : []).forEach((it) => {
//     if (!it || it.id == null) return;
//     const id = String(it.id);
//     const idx = next.findIndex((l) => l.id === id);
//     const old = idx === -1 ? null : next[idx];
//     const line = {
//       id,
//       role: (it.role ?? old?.role) === "user" ? "user" : "agent",
//       text: typeof it.text === "string" ? it.text : old?.text || "",
//       final: it.final !== false,
//       interrupted: Boolean(it.interrupted ?? old?.interrupted),
//     };
//     if (idx === -1) next.push(line);
//     else next[idx] = line;
//   });
//   return next;
// };

// // Apply one data-channel event ({ type: "transcript" | "discard" | "interrupted" | "snapshot", ... })
// const applyTranscriptEvent = (prev, ev) => {
//   if (!ev || typeof ev !== "object") return prev;
//   switch (ev.type) {
//     case "transcript":
//       return upsertTranscriptLines(prev, [ev]);
//     case "discard":
//       return prev.filter((l) => l.id !== String(ev.id));
//     case "interrupted":
//       return prev.map((l) => (l.id === String(ev.id) ? { ...l, interrupted: true } : l));
//     case "snapshot":
//       return upsertTranscriptLines(prev, ev.entries);
//     default:
//       return prev;
//   }
// };

// // Display-only (mobile system prompt header)
// const MAX_PROMPT_WORDS = 535;

// // Auto Detect language (backend language id: "auto")
// const AUTO_LANGUAGE_ID = "auto";
// const AUTO_LANGUAGE_LABEL = "Auto Detect";

// // ============================================================
// // SHARED STYLES
// // ============================================================
// const inputCls =
//   "h-10 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500";
// const textareaCls =
//   "w-full resize-none rounded-lg border border-black/[0.08] bg-white px-3 py-2.5 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500";
// const cardCls =
//   "rounded-lg border border-black/[0.06] bg-white p-3.5 dark:border-white/[0.08] dark:bg-white/[0.02]";
// const btnPrimary =
//   "flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-cyan-400 dark:bg-cyan-400 dark:text-slate-950";
// const btnGhost =
//   "flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-2 text-[12px] font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]";
// // Mobile: full-width stacked row. Desktop (lg): compact pill. Chevrons carry their own `ml-auto lg:ml-0`.
// const pillBtn =
//   "flex h-10 w-full items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-3 text-xs font-medium text-zinc-700 lg:h-8 lg:w-auto lg:gap-1.5 lg:px-2 dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300";

// // ============================================================
// // HELPERS
// // ============================================================
// const getToken = () => {
//   let auth = {};
//   try { auth = JSON.parse(localStorage.getItem("ravanai_auth") || "{}") || {}; } catch { /* Ignore invalid stored JSON. */ }
//   return localStorage.getItem("access_token") || localStorage.getItem("accessToken") || auth.token || auth.access_token || "";
// };

// const getAuthHeaders = () => {
//   const token = getToken();
//   return {
//     "Content-Type": "application/json",
//     Accept: "application/json",
//     ...(token ? { Authorization: `Bearer ${token}` } : {}),
//   };
// };

// const parseApiError = (error, fallback) => {
//   const responseData = error?.response?.data;
//   const detail = responseData?.detail;
//   if (Array.isArray(detail)) {
//     return detail
//       .map((item) => {
//         const field = Array.isArray(item?.loc) ? item.loc.filter((p) => p !== "body").join(".") : "Field";
//         return `${field || "Field"}: ${item?.msg || "Invalid value"}`;
//       })
//       .join("; ");
//   }
//   if (typeof detail === "string") return detail;
//   // Backend error envelope: { error: { code, message, details } }
//   if (typeof responseData?.error?.message === "string") return responseData.error.message;
//   if (typeof responseData?.message === "string") return responseData.message;
//   if (typeof error?.message === "string") return error.message;
//   return fallback;
// };

// const langCode = (id) => (id === "english" ? "en-IN" : id);
// const gradient = (pct) =>
//   `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${pct}%, rgb(228 228 231) ${pct}%, rgb(228 228 231) 100%)`;

// function useClickOutside(ref, handler) {
//   useEffect(() => {
//     const listener = (e) => {
//       if (ref.current && !ref.current.contains(e.target)) handler();
//     };
//     document.addEventListener("mousedown", listener);
//     return () => document.removeEventListener("mousedown", listener);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);
// }

// // ============================================================
// // EDIT MODE helpers
// // ============================================================
// const asObj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
// const fromLangCode = (code) => (code === "en-IN" ? "english" : code);
// const FRONTEND_FUNCTION_TYPE = {
//   ...Object.fromEntries(Object.entries(BACKEND_FUNCTION_TYPE).map(([ui, backend]) => [backend, ui])),
//   webhook: "custom_function",
//   press_digit: "press_digit",
// };
// const FUNCTION_API_TYPE = { end_call: "end_call", transfer_call: "transfer_call", press_digit: "press_digit", custom_function: "webhook" };

// // ============================================================
// // FUNCTIONS API  (/api/v1/functions ...)
// // config.BASE_URL already points at /api/v1 (same as /agents, /models, ...)
// // ============================================================
// const functionsApi = {
//   types: () => axios.get(`${config.BASE_URL}/functions/types`, { headers: getAuthHeaders() }),
//   list: (params) => axios.get(`${config.BASE_URL}/functions`, { headers: getAuthHeaders(), params }),
//   create: (body) => axios.post(`${config.BASE_URL}/functions`, body, { headers: getAuthHeaders() }),
//   get: (id) => axios.get(`${config.BASE_URL}/functions/${encodeURIComponent(id)}`, { headers: getAuthHeaders() }),
//   update: (id, body) => axios.patch(`${config.BASE_URL}/functions/${encodeURIComponent(id)}`, body, { headers: getAuthHeaders() }),
//   remove: (id) => axios.delete(`${config.BASE_URL}/functions/${encodeURIComponent(id)}`, { headers: getAuthHeaders() }),
// };

// const unwrapFunction = (raw) => {
//   const data = raw?.data && typeof raw.data === "object" ? raw.data : raw;
//   return data?.function || data;
// };

// const normalizeFunction = (raw) => {
//   const fn = unwrapFunction(raw);
//   const serverId = fn?.id || fn?.function_id || "";
//   return {
//     id: serverId,
//     serverId,
//     name: fn?.name || "",
//     type: FRONTEND_FUNCTION_TYPE[fn?.type] || fn?.type,
//     description: fn?.description || "",
//     enabled: fn?.enabled !== false,
//     configuration: asObj(fn?.configuration ?? fn?.config),
//   };
// };

// const buildFunctionBody = (fn) => ({
//   type: FUNCTION_API_TYPE[fn.type] || fn.type,
//   name: fn.name,
//   description: fn.description || "",
//   enabled: fn.enabled !== false,
//   config: fn.configuration || {},
// });

// // Existing records are referenced by their real backend ID. The agent schema
// // also requires type and name; omit other fields so a stale agent cannot
// // overwrite the shared description, enabled flag, config or masked secrets.
// const buildAgentFunctionReferences = async (attached) => {
//   if (attached.some((fn) => !fn.serverId)) {
//     throw new Error("A function is missing its backend ID. Reload or reattach it before saving.");
//   }
//   const ids = [...new Set(attached.map((fn) => fn.serverId))];
//   return Promise.all(ids.map(async (id) => {
//     const response = await functionsApi.get(id);
//     const current = normalizeFunction(response.data);
//     if (current.serverId !== id || !current.name || !current.type) {
//       throw new Error("Unable to resolve a shared function. Refresh and try again.");
//     }
//     return { id, type: BACKEND_FUNCTION_TYPE[current.type] || current.type, name: current.name };
//   }));
// };

// const functionTypeLabel = (type) => String(BACKEND_FUNCTION_TYPE[type] || type || "").toUpperCase();

// // Animated call indicator. It only reads existing LiveKit audio levels.
// function CallVoiceOrb({ roomRef, speaking, muted, status, theme }) {
//   const canvasRef = useRef(null);
//   const stateRef = useRef({ speaking, muted, theme });

//   useEffect(() => {
//     stateRef.current = { speaking, muted, theme };
//   }, [speaking, muted, theme]);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas?.getContext("2d");
//     if (!ctx) return;

//     const size = 280;
//     const dpr = Math.min(window.devicePixelRatio || 1, 2);
//     canvas.width = size * dpr;
//     canvas.height = size * dpr;

//     const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
//     let frame = 0;
//     let last = -Infinity;
//     let energy = 0;
//     let phase = 0;
//     let userEnergy = 0;
//     let rotation = 0;
//     const tau = Math.PI * 2;

//     const draw = (now) => {
//       const { speaking, muted, theme } = stateRef.current;
//       const room = roomRef.current;
//       const local = room?.localParticipant;
//       const localLevel = !muted ? Number(local?.audioLevel) || 0 : 0;
//       const userTarget = status === "live" && !muted
//         ? Math.min(1, Math.max(Math.sqrt(Math.max(0, localLevel - 0.015)) * 2.8, local?.isSpeaking ? 0.65 : 0))
//         : 0;
//       // Fast expansion on speech, smooth contraction during pauses.
//       userEnergy += (userTarget - userEnergy) * (userTarget > userEnergy ? 0.38 : 0.13);
//       let level = localLevel;
//       if (room?.remoteParticipants) {
//         for (const participant of room.remoteParticipants.values()) {
//           level = Math.max(level, Number(participant.audioLevel) || 0);
//         }
//       }
//       const target = Math.min(1, Math.max(level, speaking ? 0.25 : 0));
//       energy += (target - energy) * 0.18;
//       if (!reducedMotion.matches && status !== "ending") {
//         const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
//         phase += dt * (0.8 + energy * 2.2 + userEnergy * 1.8);
//         rotation = (rotation + dt * (0.12 + userEnergy * 4.0)) % tau;
//       }
//       last = now;

//       ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//       ctx.clearRect(0, 0, size, size);
//       ctx.save();
//       ctx.translate(size / 2, size / 2);
//       ctx.scale(2.05, 2.05);
//       if (!reducedMotion.matches) {
//         const scale = 1 + userEnergy * 0.45;
//         ctx.rotate(rotation);
//         ctx.scale(scale, scale);
//       }

//       const light = theme === "light";
//       const layers = 7;
//       for (let i = 0; i < layers; i++) {
//         const offset = i * 0.56;
//         const angle = phase * 0.3 + offset;
//         const gradient = ctx.createLinearGradient(
//           Math.cos(angle) * -40, Math.sin(angle) * -40,
//           Math.cos(angle) * 40, Math.sin(angle) * 40
//         );
//         gradient.addColorStop(0, light ? "rgba(0,112,144,0.12)" : "rgba(0,137,167,0.12)");
//         gradient.addColorStop(0.38, "rgba(0,192,218,0.32)");
//         gradient.addColorStop(0.72, light ? "rgba(0,160,197,0.72)" : "rgba(75,236,255,0.82)");
//         gradient.addColorStop(1, "rgba(0,216,240,0.16)");

//         const radius = (a, inner) => {
//           const ripple = Math.sin(a * 3 + phase + offset) * (3.7 + energy * 3)
//             + Math.cos(a * 5 - phase * 0.7 + offset * 2) * 1.8
//             + Math.sin(a * 2 - phase * 0.6 + offset) * 2.5;
//           return (inner ? 25.5 : 33.5) + ripple * (inner ? 0.53 : 1);
//         };

//         ctx.beginPath();
//         for (let j = 0; j <= 96; j++) {
//           const a = tau * j / 96;
//           const r = radius(a, false);
//           const x = Math.cos(a) * r;
//           const y = Math.sin(a) * r;
//           if (j === 0) ctx.moveTo(x, y);
//           else ctx.lineTo(x, y);
//         }
//         ctx.closePath();
//         for (let j = 96; j >= 0; j--) {
//           const a = tau * j / 96;
//           const r = radius(a, true);
//           const x = Math.cos(a) * r;
//           const y = Math.sin(a) * r;
//           if (j === 96) ctx.moveTo(x, y);
//           else ctx.lineTo(x, y);
//         }
//         ctx.closePath();
//         ctx.fillStyle = gradient;
//         ctx.shadowColor = "rgba(0,210,240,0.23)";
//         ctx.shadowBlur = 3 + energy * 3;
//         ctx.fill("evenodd");
//         ctx.shadowBlur = 0;
//         ctx.strokeStyle = light ? "rgba(0,138,175,0.09)" : "rgba(116,245,255,0.13)";
//         ctx.lineWidth = 0.55;
//         ctx.stroke();
//       }
//       ctx.restore();
//     };

//     const animate = (now) => {
//       if (now - last >= 1000 / 30) draw(now);
//       if (status !== "ending") frame = window.requestAnimationFrame(animate);
//     };

//     draw(performance.now());
//     if (status !== "ending") frame = window.requestAnimationFrame(animate);
//     return () => window.cancelAnimationFrame(frame);
//   }, [roomRef, status]);

//   return (
//     <div className="relative flex items-center justify-center" style={{ width: "clamp(84px, 48cqh, 264px)", height: "clamp(84px, 48cqh, 264px)", maxWidth: "100%", flexShrink: 0 }} aria-hidden="true">
//       <canvas ref={canvasRef} className="pointer-events-none absolute block" style={{ width: "100%", height: "100%", objectFit: "contain", left: "50%", top: "50%", transform: "translate(-50%, -50%)" }} />
//       {muted && <MicOff size={18} className="absolute text-red-500" />}
//     </div>
//   );
// }

// export default function CreateAgent() {
//   const navigate = useNavigate();

//   const [searchParams] = useSearchParams();
//   const editId = searchParams.get("edit") || "";
//   const isEditMode = Boolean(editId);

//   const [theme, setTheme] = useState(() => {
//     const saved = localStorage.getItem("ravanai-theme");
//     return saved === "light" ? "light" : "dark";
//   });

//   const handleThemeToggle = () => {
//     const next = theme === "dark" ? "light" : "dark";
//     setTheme(next);
//     localStorage.setItem("ravanai-theme", next);
//     document.documentElement.classList.toggle("dark", next === "dark");
//     document.documentElement.style.colorScheme = next;
//   };

//   const CLIENT_ID = import.meta.env.VITE_CLIENT_ID || null;

//   // BASIC
//   const [agentName, setAgentName] = useState("Unnamed Agent");
//   const [isEditingName, setIsEditingName] = useState(false);
//   const [welcomeMessage, setWelcomeMessage] = useState("Hello! Welcome to our customer support. How can I help you today?");
//   // Collapsed by default on mobile (matches the mobile design), open on desktop.
//   const [welcomeOpen, setWelcomeOpen] = useState(() =>
//     typeof window === "undefined" ? true : window.innerWidth >= 1024
//   );
//   const [welcomeMode, setWelcomeMode] = useState("user_first");
//   const [welcomeError, setWelcomeError] = useState("");
//   const [systemPrompt, setSystemPrompt] = useState("");
//   const [timezone, setTimezone] = useState("UTC");
//   const [showTimezonePicker, setShowTimezonePicker] = useState(false);

//   // MODEL
//   const [models, setModels] = useState([]);
//   const [model, setModel] = useState("");
//   const [showModelPicker, setShowModelPicker] = useState(false);
//   const [showProviderSettings, setShowProviderSettings] = useState(false);
//   const [temperature, setTemperature] = useState(0.7);

//   // VOICE / CATALOG
//   const [voice, setVoice] = useState("");
//   const [showVoicePicker, setShowVoicePicker] = useState(false);
//   const [catalog, setCatalog] = useState({ languages: [], accents: [], voices: [] });
//   const [catalogLoading, setCatalogLoading] = useState(false);
//   const [catalogError, setCatalogError] = useState("");
//   // New agents default to Auto Detect ("auto"); edit mode loads the saved language.
//   const [selectedLanguage, setSelectedLanguage] = useState(AUTO_LANGUAGE_ID);
//   const [accent, setAccent] = useState("indian");
//   const [showAccentPanel, setShowAccentPanel] = useState(false);

//   const [memoryEnabled, setMemoryEnabled] = useState(false);
//   const [showMemoryMenu, setShowMemoryMenu] = useState(false);
//   const [emotionEnabled, setEmotionEnabled] = useState(false);
//   const [showEmotionMenu, setShowEmotionMenu] = useState(false);

//   // KNOWLEDGE BASE
//   const [knowledgeBases, setKnowledgeBases] = useState([]);
//   const [knowledgeBasesLoading, setKnowledgeBasesLoading] = useState(false);
//   const [selectedKnowledgeBaseIds, setSelectedKnowledgeBaseIds] = useState([]);

//   // CALENDAR
//   const [calendarTimezone, setCalendarTimezone] = useState("UTC");
//   const [selectedCalendar, setSelectedCalendar] = useState("");

//   // CRM
//   const [salesforce, setSalesforce] = useState(false);
//   const [gohighlevel, setGohighlevel] = useState(false);

//   // SPEECH SETTINGS
//   const [transcriptionLanguage, setTranscriptionLanguage] = useState("auto");
//   const [backgroundSound, setBackgroundSound] = useState("none");
//   const [interruptionSensitivity, setInterruptionSensitivity] = useState(0.9);
//   const [speechSpeed, setSpeechSpeed] = useState(1.0);
//   const [reminderSeconds, setReminderSeconds] = useState(10);
//   const [reminderTimes, setReminderTimes] = useState(1);
//   const [reminderMessage, setReminderMessage] = useState("");

//   // CALL SETTINGS
//   const [voicemailDetection, setVoicemailDetection] = useState(false);
//   const [endOnSilence, setEndOnSilence] = useState(false);
//   const [silenceTimeout, setSilenceTimeout] = useState(10);
//   const [durationLimit, setDurationLimit] = useState(30);
//   const [emergencyFallback, setEmergencyFallback] = useState(false);
//   const [emergencyNumber, setEmergencyNumber] = useState("");
//   const [advancedOpen, setAdvancedOpen] = useState(true);
//   const [ringDuration, setRingDuration] = useState(30);

//   // POST-CALL EXTRACTION
//   const [extractionFields, setExtractionFields] = useState([]);
//   const [showAddFieldDropdown, setShowAddFieldDropdown] = useState(false);
//   const [extractionModel, setExtractionModel] = useState("gpt-4o-mini");
//   const [showExtractionModelDropdown, setShowExtractionModelDropdown] = useState(false);
//   const [extractionModal, setExtractionModal] = useState(null); // { type, field } - field is set when editing
//   const addFieldRef = useRef(null);
//   const extractionModelRef = useRef(null);
//   useClickOutside(addFieldRef, () => setShowAddFieldDropdown(false));
//   useClickOutside(extractionModelRef, () => setShowExtractionModelDropdown(false));

//   // WEBHOOKS
//   const [webhookUrl, setWebhookUrl] = useState("");
//   const [webhookHeaderName, setWebhookHeaderName] = useState("");
//   const [webhookHeaderValue, setWebhookHeaderValue] = useState("");
//   const [webhookRetries, setWebhookRetries] = useState(0);
//   const [webhooks, setWebhooks] = useState([]);

//   // PROMPT VARIABLES
//   const [promptVars, setPromptVars] = useState([]);

//   // FUNCTIONS
//   const [functions, setFunctions] = useState([]);
//   const [sharedFunctions, setSharedFunctions] = useState([]);
//   const [showSharedFunctions, setShowSharedFunctions] = useState(false);
//   const [sharedLoading, setSharedLoading] = useState(false);
//   const [sharedError, setSharedError] = useState("");
//   const [sharedSearch, setSharedSearch] = useState("");
//   const [functionReferencesDirty, setFunctionReferencesDirty] = useState(false);
//   const [functionSearch, setFunctionSearch] = useState("");
//   const [showFunctionDropdown, setShowFunctionDropdown] = useState(false);
//   const [activeModal, setActiveModal] = useState(null);
//   const [editingFn, setEditingFn] = useState(null);
//   const [fnSaving, setFnSaving] = useState(false);
//   const [fnBusyId, setFnBusyId] = useState(null);
//   const [fnError, setFnError] = useState("");
//   const [deleteTarget, setDeleteTarget] = useState(null);
//   const [detachTarget, setDetachTarget] = useState(null);
//   const [functionTypes, setFunctionTypes] = useState([]);
//   const functionDropdownRef = useRef(null);
//   useClickOutside(functionDropdownRef, () => setShowFunctionDropdown(false));

//   // Add Function menu is positioned with fixed coordinates so the Functions
//   // section / scroll area can never clip it; it flips upward when there is no room below.
//   const functionButtonRef = useRef(null);
//   const [functionMenuPos, setFunctionMenuPos] = useState(null);

//   const computeFunctionMenuPos = () => {
//     const rect = functionButtonRef.current?.getBoundingClientRect();
//     if (!rect) return null;
//     const MENU_W = 320;
//     const MENU_H = 280;
//     const GAP = 8;
//     const left = Math.max(8, Math.min(rect.left, window.innerWidth - MENU_W - 8));
//     const spaceBelow = window.innerHeight - rect.bottom;
//     const openUp = spaceBelow < MENU_H + GAP && rect.top > spaceBelow;
//     return openUp
//       ? { left, bottom: window.innerHeight - rect.top + GAP, maxHeight: Math.max(160, rect.top - 16) }
//       : { left, top: rect.bottom + GAP, maxHeight: Math.max(160, spaceBelow - GAP - 8) };
//   };

//   const toggleFunctionDropdown = () => {
//     if (showFunctionDropdown) {
//       setShowFunctionDropdown(false);
//       return;
//     }
//     setFunctionMenuPos(computeFunctionMenuPos());
//     setShowFunctionDropdown(true);
//   };

//   // keep the menu attached to the button while the page scrolls / resizes
//   useEffect(() => {
//     if (!showFunctionDropdown) return undefined;
//     const update = () => setFunctionMenuPos(computeFunctionMenuPos());
//     window.addEventListener("resize", update);
//     window.addEventListener("scroll", update, true);
//     return () => {
//       window.removeEventListener("resize", update);
//       window.removeEventListener("scroll", update, true);
//     };
//   }, [showFunctionDropdown]);

//   // MOBILE TABS (Configuration / Tools / Test Agent) - only used below the lg breakpoint
//   const [mobileTab, setMobileTab] = useState("config");

//   // SECTIONS
//   const [openSections, setOpenSections] = useState({
//     functions: false, calendars: false, crm: false, knowledge: false,
//     speech: false, call: false, postcall: false, webhook: false, vars: false,
//   });
//   const toggleSection = (key) => setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

//   // SAVE
//   const [isSaving, setIsSaving] = useState(false);
//   const [saveMessage, setSaveMessage] = useState("");
//   const [saveError, setSaveError] = useState("");
//   const [createdAgent, setCreatedAgent] = useState(null);

//   // EDIT MODE
//   const [loadedAgent, setLoadedAgent] = useState(null);
//   const [agentLoading, setAgentLoading] = useState(Boolean(editId));
//   const [catalogLoaded, setCatalogLoaded] = useState(false);
//   const [modelsLoaded, setModelsLoaded] = useState(false);
//   const appliedRef = useRef(false);

//   // ------------------------------------------------------------
//   // Webhook handlers
//   // ------------------------------------------------------------
//   const handleAddWebhook = () => {
//     if (!webhookUrl.trim()) return toast.error("Please enter a webhook URL");
//     const hasHeader = webhookHeaderName.trim() && webhookHeaderValue.trim();
//     setWebhooks((prev) => [
//       ...prev,
//       {
//         id: `wh-${Date.now()}`,
//         url: webhookUrl.trim(),
//         headers: hasHeader ? { [webhookHeaderName.trim()]: webhookHeaderValue.trim() } : {},
//         retries: webhookRetries,
//       },
//     ]);
//     setWebhookUrl("");
//     setWebhookHeaderName("");
//     setWebhookHeaderValue("");
//     setWebhookRetries(0);
//     toast.success("Webhook added successfully!");
//   };
//   const handleRemoveWebhook = (id) => setWebhooks((prev) => prev.filter((w) => w.id !== id));

//   // ------------------------------------------------------------
//   // Extraction handlers
//   // ------------------------------------------------------------
//   // "Add" dropdown (and the pencil on a field) opens a popup form for that field type
//   const openExtractionModal = (type, field = null) => {
//     setShowAddFieldDropdown(false);
//     setExtractionModal({ type, field });
//   };
//   const closeExtractionModal = () => setExtractionModal(null);
//   const handleSaveExtractionField = (data) => {
//     const editing = extractionModal?.field;
//     if (editing) {
//       setExtractionFields((prev) => prev.map((f) => (f.id === editing.id ? { ...f, ...data } : f)));
//     } else {
//       setExtractionFields((prev) => [...prev, { id: `field-${Date.now()}`, ...data }]);
//     }
//     setExtractionModal(null);
//   };
//   const handleRemoveExtractionField = (id) =>
//     setExtractionFields((prev) => prev.filter((f) => f.id !== id));

//   const buildExtractionPayload = () =>
//     extractionFields.map((f) => {
//       const base = { name: f.name.trim(), description: (f.description || "").trim(), type: f.type };
//       const clean = (list) => (Array.isArray(list) ? list : []).map((x) => String(x).trim()).filter(Boolean);
//       if (f.type === "text") return { ...base, format_examples: clean(f.examples) };
//       if (f.type === "selector") return { ...base, choices: clean(f.choices) };
//       return base;
//     });

//   const handleCopyExtraction = () => {
//     navigator.clipboard.writeText(JSON.stringify(buildExtractionPayload(), null, 2));
//     toast.success("Copied to clipboard");
//   };

//   const handlePasteExtraction = async () => {
//     try {
//       const text = await navigator.clipboard.readText();
//       const parsed = JSON.parse(text);
//       if (!Array.isArray(parsed)) return toast.error("Invalid format");
//       const valid = EXTRACTION_FIELD_TYPES.map((t) => t.id);
//       setExtractionFields(
//         parsed
//           .filter((f) => f && valid.includes(f.type))
//           .map((f, i) => ({
//             id: `field-${Date.now()}-${i}`,
//             type: f.type,
//             name: f.name || `field_${i + 1}`,
//             description: f.description || "",
//             choices: Array.isArray(f.choices) ? f.choices.map(String) : [],
//             examples: Array.isArray(f.format_examples) ? f.format_examples.map(String) : [],
//           }))
//       );
//       toast.success("Pasted successfully");
//     } catch {
//       toast.error("Nothing to paste");
//     }
//   };

//   // ------------------------------------------------------------
//   // Function handlers  (Functions API integration)
//   // ------------------------------------------------------------
//   // Shared function CRUD is independent of the agent. Only the agent save
//   // attaches/detaches references.
//   const functionClientId = loadedAgent?.client_id || createdAgent?.client_id || CLIENT_ID || null;

//   // GET /functions/types  → refines the Add Function menu text (falls back to the static list)
//   useEffect(() => {
//     let cancelled = false;
//     const loadTypes = async () => {
//       try {
//         const response = await functionsApi.types();
//         const raw = response.data;
//         const list = Array.isArray(raw)
//           ? raw
//           : Array.isArray(raw?.types) ? raw.types
//           : Array.isArray(raw?.items) ? raw.items
//           : Array.isArray(raw?.data) ? raw.data
//           : [];
//         if (!cancelled) setFunctionTypes(list);
//       } catch (error) {
//         console.error("Failed to load function types:", error?.response?.data || error);
//       }
//     };
//     loadTypes();
//     return () => { cancelled = true; };
//   }, []);

//   const functionOptions = FUNCTION_OPTIONS.map((option) => {
//     const backendType = FUNCTION_API_TYPE[option.id];
//     const meta = functionTypes.find((t) => {
//       const key = typeof t === "string" ? t : t?.type || t?.id || t?.name;
//       return key === backendType || key === option.id;
//     });
//     if (!meta || typeof meta === "string") return option;
//     return {
//       ...option,
//       title: meta.title || meta.label || option.title,
//       description: meta.description || option.description,
//     };
//   });

//   const closeFunctionModal = () => {
//     setActiveModal(null);
//     setEditingFn(null);
//     setFnError("");
//   };

//   const isDuplicateFunctionName = (name, ignoreId = null) => {
//     const n = String(name || "").trim().toLowerCase();
//     if (!n) return false;
//     return [...functions, ...sharedFunctions].some(
//       (f) => f.serverId !== ignoreId && String(f.name || "").trim().toLowerCase() === n
//     );
//   };

//   // Do not merge organization-wide functions into the attached agent list.
//   const syncFunctionsFromServer = async () => {
//     setSharedLoading(true);
//     setSharedError("");
//     try {
//       const records = new Map();
//       let offset = 0;
//       const limit = 100;
//       while (true) {
//         const response = await functionsApi.list({
//           limit, offset, ...(functionClientId ? { client_id: functionClientId } : {}),
//         });
//         const raw = response.data;
//         const data = raw?.data || raw;
//         const list = Array.isArray(data) ? data : data?.items || data?.functions;
//         if (!Array.isArray(list)) throw new Error("Invalid function list response.");
//         let added = 0;
//         for (const item of list) {
//           const fn = normalizeFunction(item);
//           if (fn.serverId && !records.has(fn.serverId)) {
//             records.set(fn.serverId, fn);
//             added += 1;
//           }
//         }
//         offset += list.length;
//         if (!added || list.length < limit || (Number.isFinite(data?.total) && offset >= data.total)) break;
//       }
//       setSharedFunctions([...records.values()]);
//     } catch (error) {
//       setSharedError(parseApiError(error, "Unable to load shared functions."));
//     } finally {
//       setSharedLoading(false);
//     }
//   };

//   const openSharedFunctions = () => {
//     setShowSharedFunctions(true);
//     setShowFunctionDropdown(false);
//     syncFunctionsFromServer();
//   };

//   const revealExistingFunctions = (msg) => {
//     if (!/already exists|already taken|duplicate/i.test(String(msg || ""))) return;
//     setOpenSections((prev) => ({ ...prev, functions: true }));
//     openSharedFunctions();
//   };

//   const handleSelectFunctionType = (type) => {
//     setShowFunctionDropdown(false);
//     setEditingFn(null);
//     setFnError("");
//     setActiveModal(type);
//   };

//   const handleAttachFunction = (fn) => {
//     if (isSaving || fnSaving || fnBusyId || !fn.serverId) return;
//     setFunctions((prev) => prev.some((item) => item.serverId === fn.serverId) ? prev : [...prev, fn]);
//     setFunctionReferencesDirty(true);
//     toast.success("Function selected. Save the agent to attach it.");
//   };

//   const handleEditFunction = async (fn) => {
//     if (isSaving || fnSaving || fnBusyId || !fn.serverId) return;
//     setFnBusyId(fn.id);
//     try {
//       const response = await functionsApi.get(fn.serverId);
//       const latest = normalizeFunction(response.data);
//       if (latest.serverId !== fn.serverId) throw new Error("Function ID does not match.");
//       setEditingFn(latest);
//       setFnError("");
//       setActiveModal(latest.type);
//     } catch (error) {
//       toast.error(parseApiError(error, "Unable to load the function."));
//     } finally {
//       setFnBusyId(null);
//     }
//   };

//   const handleAddFunction = async (fn) => {
//     if (fnSaving || isSaving) return;
//     setFnError("");
//     if (isDuplicateFunctionName(fn.name)) {
//       const msg = `A function named "${fn.name}" already exists. Attach the shared function instead.`;
//       setFnError(msg);
//       toast.error(msg);
//       openSharedFunctions();
//       return;
//     }
//     setFnSaving(true);
//     try {
//       const response = await functionsApi.create({
//         ...buildFunctionBody(fn),
//         ...(functionClientId ? { client_id: functionClientId } : {}),
//       });
//       const created = normalizeFunction(response.data);
//       if (!created.serverId) throw new Error("Function was created but its ID was not returned. Refresh the shared list before retrying.");
//       setFunctions((prev) => prev.some((item) => item.serverId === created.serverId) ? prev : [...prev, created]);
//       setSharedFunctions((prev) => [...prev.filter((item) => item.serverId !== created.serverId), created]);
//       setFunctionReferencesDirty(true);
//       closeFunctionModal();
//       toast.success(`${created.name} created. Save the agent to attach it.`);
//     } catch (error) {
//       const msg = parseApiError(error, "Unable to add the function.");
//       setFnError(msg);
//       toast.error(msg);
//       revealExistingFunctions(msg);
//     } finally {
//       setFnSaving(false);
//     }
//   };

//   const handleUpdateFunction = async (updated) => {
//     if (fnSaving || isSaving || !editingFn?.serverId) return;
//     setFnError("");
//     const current = editingFn;
//     if (isDuplicateFunctionName(updated.name, current.serverId)) {
//       const msg = `A function named "${updated.name}" already exists. Please use a different name.`;
//       setFnError(msg);
//       toast.error(msg);
//       return;
//     }
//     const next = { ...current, ...updated, id: current.id, serverId: current.serverId, enabled: current.enabled !== false };
//     // Retain masked headers and other fields not editable in the custom-function modal.
//     if (current.type === "custom_function") {
//       next.configuration = {
//         ...asObj(current.configuration),
//         ...asObj(updated.configuration),
//         ...(updated.configuration?.function_type === "client" ? { url: null } : {}),
//         execution_message: updated.configuration?.execution_message || null,
//       };
//     }
//     setFnSaving(true);
//     try {
//       const { type, ...body } = buildFunctionBody(next);
//       const response = await functionsApi.update(current.serverId, body);
//       const saved = normalizeFunction(response.data);
//       if (saved.serverId !== current.serverId) throw new Error("Updated function ID does not match.");
//       setFunctions((prev) => prev.map((f) => f.serverId === saved.serverId ? saved : f));
//       setSharedFunctions((prev) => prev.map((f) => f.serverId === saved.serverId ? saved : f));
//       closeFunctionModal();
//       toast.success(`${saved.name} updated for all assigned agents.`);
//     } catch (error) {
//       const msg = parseApiError(error, "Unable to update the function.");
//       setFnError(msg);
//       toast.error(msg);
//     } finally {
//       setFnSaving(false);
//     }
//   };

//   const handleToggleFunction = async (fn) => {
//     if (fnBusyId || fnSaving || isSaving || !fn.serverId) return;
//     const nextEnabled = fn.enabled === false;
//     setFnBusyId(fn.id);
//     try {
//       const response = await functionsApi.update(fn.serverId, { enabled: nextEnabled });
//       const saved = normalizeFunction(response.data);
//       if (saved.serverId !== fn.serverId) throw new Error("Updated function ID does not match.");
//       setFunctions((prev) => prev.map((f) => f.serverId === saved.serverId ? saved : f));
//       setSharedFunctions((prev) => prev.map((f) => f.serverId === saved.serverId ? saved : f));
//       toast.success("Shared function status updated for all assigned agents.");
//     } catch (error) {
//       toast.error(parseApiError(error, "Unable to update the function."));
//     } finally {
//       setFnBusyId(null);
//     }
//   };

//   // Detach from this agent only. Persist the changed reference list on Save.
//   const handleRemoveFunction = (fn) => {
//     if (fnBusyId || fnSaving || isSaving) return;
//     setFunctions((prev) => prev.filter((f) => f.id !== fn.id));
//     setFunctionReferencesDirty(true);
//     toast.success("Function detached locally. Save the agent to apply.");
//   };

//   const handleConfirmDetach = () => {
//     if (!detachTarget || fnBusyId || fnSaving || isSaving) return;
//     handleRemoveFunction(detachTarget);
//     setDetachTarget(null);
//   };

//   // Global deletion is only available from the shared-function library's
//   // explicit confirmation dialog. 409 leaves both lists intact.
//   const handleConfirmDelete = async () => {
//     if (!deleteTarget?.serverId || fnBusyId || fnSaving || isSaving) return;
//     setFnBusyId(deleteTarget.id);
//     try {
//       await functionsApi.remove(deleteTarget.serverId);
//       setSharedFunctions((prev) => prev.filter((f) => f.serverId !== deleteTarget.serverId));
//       setDeleteTarget(null);
//       toast.success("Shared function permanently deleted.");
//     } catch (error) {
//       if (error?.response?.status === 409) {
//         toast.error("This function is still assigned to agents. Detach it from every agent and save before deleting.");
//       } else {
//         toast.error(parseApiError(error, "Unable to delete the shared function."));
//       }
//     } finally {
//       setFnBusyId(null);
//     }
//   };

//   const filteredFunctions = functions.filter((fn) => {
//     const q = functionSearch.trim().toLowerCase();
//     if (!q) return true;
//     return (
//       fn.name?.toLowerCase().includes(q) ||
//       fn.type?.toLowerCase().includes(q) ||
//       fn.description?.toLowerCase().includes(q)
//     );
//   });

//   // ============================================================
//   // TEST AGENT — SESSION API + LIVEKIT
//   // ============================================================
//   const [testStatus, setTestStatus] = useState("idle");
//   const [testSession, setTestSession] = useState(null);
//   const [testReady, setTestReady] = useState(false);
//   const [testMuted, setTestMuted] = useState(false);
//   const [testError, setTestError] = useState("");
//   const [testTranscript, setTestTranscript] = useState([]);
//   const [agentSpeaking, setAgentSpeaking] = useState(false);
//   const [testElapsed, setTestElapsed] = useState(0);
//   const [feedbackTarget, setFeedbackTarget] = useState(null);

//   const callLiveRef = useRef(false);
//   const callIdRef = useRef("");
//   const callStartedAtRef = useRef(0);
//   const callAgentIdRef = useRef("");

//   const roomRef = useRef(null);
//   const sessionIdRef = useRef(null);
//   const pollRef = useRef(null);
//   const timerRef = useRef(null);
//   const audioContainerRef = useRef(null);
//   const transcriptEndRef = useRef(null);
//   const tearingDownRef = useRef(false);
//   const teardownPromiseRef = useRef(null);
//   const callTokenRef = useRef(null); // identifies the current test call; cleared on teardown
//   const pollRequestRef = useRef(null);

//   const stopPolling = () => {
//     if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
//     if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
//     pollRequestRef.current?.abort();
//     pollRequestRef.current = null;
//   };

//   // Idempotent teardown: if one is already in flight, wait for it.
//   const teardownTest = async ({ deleteSession = true } = {}) => {
//     if (teardownPromiseRef.current) return teardownPromiseRef.current;

//     tearingDownRef.current = true;

//     const p = (async () => {
//       setTestStatus("ending");
//       stopPolling();
//       callTokenRef.current = null;

//       const room = roomRef.current;
//       roomRef.current = null;
//       if (room) {
//         try { await room.disconnect(); }
//         catch (e) { console.error("LiveKit disconnect failed:", e); }
//       }
//       if (audioContainerRef.current) audioContainerRef.current.innerHTML = "";

//       const sessionId = sessionIdRef.current;
//       sessionIdRef.current = null;

//       // Remember the call so the feedback form can open after it ends.
//       const feedbackInfo =
//         callLiveRef.current && sessionId
//           ? {
//               sessionId,
//               callId: callIdRef.current,
//               agentId: callAgentIdRef.current,
//               startedAt: callStartedAtRef.current,
//             }
//           : null;

//       if (deleteSession && sessionId) {
//         try {
//           const deleted = await axios.delete(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() });
//           const endedCallId = deleted?.data?.call_id || deleted?.data?.call?.id;
//           if (endedCallId && feedbackInfo) feedbackInfo.callId = endedCallId;
//         } catch (error) {
//           console.error("Delete session failed:", error?.response?.data || error);
//         }
//       }

//       callLiveRef.current = false;
//       callIdRef.current = "";

//       setTestSession(null);
//       setTestReady(false);
//       setTestMuted(false);
//       setAgentSpeaking(false);
//       setTestElapsed(0);
//       setTestStatus("idle");

//       // Ask for feedback on the call that just ended.
//       if (feedbackInfo) setFeedbackTarget(feedbackInfo);
//     })();

//     teardownPromiseRef.current = p;
//     try {
//       await p;
//     } finally {
//       teardownPromiseRef.current = null;
//       tearingDownRef.current = false;
//     }
//   };

//   // Polling only drives "ready" and call-ended detection.
//   // The Live Transcript box is fed ONLY by the LiveKit data channel (agni/transcript).
//   const pollSession = async () => {
//     const sessionId = sessionIdRef.current;
//     const token = callTokenRef.current;
//     if (!sessionId || !token || pollRequestRef.current || tearingDownRef.current) return;
//     const controller = new AbortController();
//     pollRequestRef.current = controller;
//     const isCurrent = () => !controller.signal.aborted &&
//       sessionIdRef.current === sessionId && callTokenRef.current === token && !tearingDownRef.current;
//     try {
//       const response = await axios.get(`${config.BASE_URL}/sessions/${sessionId}`, {
//         headers: getAuthHeaders(), signal: controller.signal, timeout: 10000,
//       });
//       if (!isCurrent()) return;
//       const data = response.data || {};
//       setTestReady(Boolean(data.ready));
//       if (data.call_id || data.call?.id) callIdRef.current = data.call_id || data.call.id;

//       const ended =
//         data.status === "ended" ||
//         ["completed", "ended", "failed"].includes(String(data.call_status || "").toLowerCase());
//       if (ended) {
//         toast.info("Test call ended.");
//         await teardownTest({ deleteSession: false });
//       }
//     } catch (error) {
//       if (!isCurrent()) return;
//       if (error?.response?.status === 404) {
//         toast.info("Test call ended.");
//         await teardownTest({ deleteSession: false });
//         return;
//       }
//       console.error("Poll session failed:", error?.response?.data || error);
//     } finally {
//       if (pollRequestRef.current === controller) pollRequestRef.current = null;
//     }
//   };

//   const handleStartTest = async () => {
//     if (testStatus !== "idle" || showVoicePicker || callTokenRef.current || tearingDownRef.current) return;

//     const agentId = createdAgent?.id || createdAgent?.agent_id || editId || import.meta.env.VITE_TEST_AGENT_ID;
//     if (!agentId) {
//       toast.error("Please save the agent first, then start the test.");
//       return;
//     }

//     if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
//       const message =
//         "Microphone is blocked because this page is not secure. Open the app at http://localhost:5173 (or over HTTPS) instead of the IP address, then try again.";
//       setTestError(message);
//       toast.error(message);
//       return;
//     }

//     setTestError("");
//     const token = {};
//     callTokenRef.current = token;
//     const isCurrent = () => callTokenRef.current === token && !tearingDownRef.current;
//     setTestTranscript([]);
//     setTestStatus("connecting");

//     let micTrack = null;

//     try {
//       // 1) Acquire the mic FIRST — fail fast if the device is unavailable
//       //    instead of spawning a backend session that will never hear audio.
//       micTrack = await createLocalAudioTrack({
//         echoCancellation: true,
//         noiseSuppression: true,
//         autoGainControl: true,
//       });

//       if (!isCurrent()) { micTrack.stop(); return; }
//       const micSettings = micTrack.mediaStreamTrack.getSettings();
//       if (!micSettings.deviceId) {
//         throw new Error(
//           "No microphone device detected. Check your browser input settings."
//         );
//       }
//       console.log("[TEST] mic settings:", micSettings);

//       // 2) Now create the backend session.
//       const response = await axios.post(
//         `${config.BASE_URL}/sessions`,
//         {
//           agent_id: agentId,
//           caller_name: TEST_CALLER_NAME,
//           caller_number: TEST_CALLER_NUMBER,
//           language: langCode(selectedLanguage), // "auto" when Auto Detect is selected
//         },
//         { headers: getAuthHeaders() }
//       );
//       const data = response.data;
//       if (!isCurrent()) {
//         micTrack.stop();
//         if (data?.session_id) {
//           axios.delete(`${config.BASE_URL}/sessions/${data.session_id}`, { headers: getAuthHeaders() }).catch(() => {});
//         }
//         return;
//       }
//       sessionIdRef.current = data.session_id;
//       callIdRef.current = data.call_id || data.call?.id || "";
//       callStartedAtRef.current = Date.now();
//       callAgentIdRef.current = agentId;
//       setTestSession(data);

//       // 3) Join the LiveKit room.
//       const room = new Room({ adaptiveStream: true, dynacast: true });
//       roomRef.current = room;

//       room.on(RoomEvent.TrackSubscribed, (track, publication) => {
//         if (track.kind !== Track.Kind.Audio) return;
//         const expected = data.tracks?.agent_audio || "voice-output";
//         if (publication?.trackName && publication.trackName !== expected) return;
//         const el = track.attach();
//         if (audioContainerRef.current) audioContainerRef.current.appendChild(el);
//       });
//       room.on(RoomEvent.TrackUnsubscribed, (track) => {
//         track.detach().forEach((el) => el.remove());
//       });
//       room.on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
//         setAgentSpeaking(speakers.some((s) => !s.isLocal));
//       });
//       room.on(RoomEvent.DataReceived, (payload, _participant, _kind, topic) => {
//         if (!isCurrent() || roomRef.current !== room) return;

//         // Live transcript stream (agni/transcript)
//         if (topic === TRANSCRIPT_TOPIC) {
//           let ev;
//           try {
//             ev = JSON.parse(new TextDecoder().decode(payload));
//           } catch (e) {
//             console.warn("Bad transcript payload:", e);
//             return;
//           }
//           setTestTranscript((prev) => applyTranscriptEvent(prev, ev));
//           return;
//         }

//         // Existing audio stop/resume handling
//         if (topic !== AUDIO_CONTROL_TOPIC) return;
//         const msg = new TextDecoder().decode(payload);
//         if (msg !== "stop" && msg !== "resume") return;
//         audioContainerRef.current?.querySelectorAll("audio").forEach((el) => {
//           el.muted = msg === "stop";
//         });
//       });
//       room.on(RoomEvent.Disconnected, () => {
//         if (isCurrent() && roomRef.current === room) teardownTest();
//       });

//       await room.connect(data.livekit.url, data.livekit.token);
//       if (!isCurrent() || roomRef.current !== room) {
//         micTrack?.stop();
//         return;
//       }

//       // Ask the backend to replay the transcript so far (page refresh / late join).
//       try {
//         await room.localParticipant.publishData(new Uint8Array([1]), {
//           reliable: true,
//           topic: TRANSCRIPT_REQUEST_TOPIC,
//         });
//       } catch (e) {
//         console.warn("Transcript history request failed:", e);
//       }

//       // Publish the pre-acquired mic under the track name the worker expects.
//       await room.localParticipant.publishTrack(micTrack, {
//         name: data.tracks?.microphone || "microphone",
//         source: Track.Source.Microphone,
//       });
//       micTrack = null; // ownership transferred to the room

//       try { await room.startAudio(); } catch { /* autoplay may already be allowed */ }

//       if (!isCurrent() || roomRef.current !== room) return;
//       callLiveRef.current = true;
//       setTestStatus("live");

//       pollSession();
//       pollRef.current = setInterval(pollSession, SESSION_POLL_INTERVAL_MS);
//       timerRef.current = setInterval(() => setTestElapsed((s) => s + 1), 1000);
//     } catch (error) {
//       if (!isCurrent()) {
//         if (micTrack) {
//           try { micTrack.stop(); } catch { /* already stopped */ }
//         }
//         return;
//       }
//       console.error("Start test failed:", error?.response?.data || error);
//       const message = parseApiError(
//         error,
//         error?.message || "Unable to start the test call."
//       );
//       setTestError(message);
//       toast.error(message);
//       if (micTrack) {
//         try { micTrack.stop(); } catch { /* already stopped */ }
//       }
//       await teardownTest();
//     }
//   };

//   const handleEndTest = () => teardownTest();

//   const handleToggleMute = async () => {
//     const room = roomRef.current;
//     if (!room) return;
//     const nextMuted = !testMuted;
//     try {
//       await room.localParticipant.setMicrophoneEnabled(!nextMuted);
//       setTestMuted(nextMuted);
//     } catch (error) {
//       console.error("Toggle mic failed:", error);
//       toast.error("Unable to change microphone state.");
//     }
//   };

//   useEffect(() => {
//     const transcript = transcriptEndRef.current?.parentElement;
//     if (transcript) transcript.scrollTop = transcript.scrollHeight;
//   }, [testTranscript]);

//   useEffect(() => {
//     return () => {
//       stopPolling();
//       callTokenRef.current = null;
//       const room = roomRef.current;
//       roomRef.current = null;
//       if (room) room.disconnect();
//       const sessionId = sessionIdRef.current;
//       sessionIdRef.current = null;
//       if (sessionId) {
//         axios.delete(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() }).catch(() => {});
//       }
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const formatElapsed = (total) => {
//     const m = String(Math.floor(total / 60)).padStart(2, "0");
//     const s = String(total % 60).padStart(2, "0");
//     return `${m}:${s}`;
//   };

//   // ------------------------------------------------------------
//   // Load catalog
//   // ------------------------------------------------------------
//   useEffect(() => {
//     let cancelled = false;
//     const loadCatalog = async () => {
//       setCatalogLoading(true);
//       setCatalogError("");
//       try {
//         const response = await axios.get(`${config.BASE_URL}/catalog`, { headers: getAuthHeaders() });
//         const data = response.data || {};
//         const next = {
//           languages: Array.isArray(data.languages) ? data.languages : [],
//           accents: Array.isArray(data.accents) ? data.accents : [],
//           voices: Array.isArray(data.voices) ? data.voices : [],
//         };
//         if (cancelled) return;
//         setCatalog(next);
//         // Keep "auto" (Auto Detect) even if the catalog does not list it
//         if (next.languages.length)
//           setSelectedLanguage((cur) =>
//             cur === AUTO_LANGUAGE_ID || next.languages.some((i) => i.id === cur) ? cur : next.languages[0].id
//           );
//         if (next.accents.length)
//           setAccent((cur) => (next.accents.some((i) => i.id === cur) ? cur : next.accents[0].id));
//         if (next.voices.length)
//           setVoice((cur) => (next.voices.some((i) => i.id === cur) ? cur : next.voices[0].id));
//       } catch (error) {
//         console.error("Failed to load catalog:", error?.response?.data || error);
//         if (!cancelled) setCatalogError(parseApiError(error, "Unable to load languages, accents and voices."));
//       } finally {
//         if (!cancelled) { setCatalogLoading(false); setCatalogLoaded(true); }
//       }
//     };
//     loadCatalog();
//     return () => { cancelled = true; };
//   }, []);

//   // ------------------------------------------------------------
//   // Load LLM models
//   // ------------------------------------------------------------
//   useEffect(() => {
//     let cancelled = false;
//     const loadModels = async () => {
//       try {
//         const response = await axios.get(`${config.BASE_URL}/models`, { headers: getAuthHeaders() });
//         const list = Array.isArray(response.data?.models) ? response.data.models : [];
//         if (cancelled) return;
//         setModels(list);
//         if (list.length) setModel((cur) => (list.some((m) => m.id === cur) ? cur : list[0].id));
//       } catch (error) {
//         console.error("Failed to load models:", error?.response?.data || error);
//         if (!cancelled) toast.error("Unable to load models.");
//       } finally {
//         if (!cancelled) setModelsLoaded(true);
//       }
//     };
//     loadModels();
//     return () => { cancelled = true; };
//   }, []);

//   // ------------------------------------------------------------
//   // Load knowledge bases
//   // ------------------------------------------------------------
//   useEffect(() => {
//     let cancelled = false;
//     const loadKnowledgeBases = async () => {
//       setKnowledgeBasesLoading(true);
//       try {
//         const response = await axios.get(`${config.BASE_URL}/knowledge-bases`, { headers: getAuthHeaders() });
//         const items = Array.isArray(response.data?.items) ? response.data.items : [];
//         if (!cancelled) setKnowledgeBases(items);
//       } catch (error) {
//         console.error("Failed to load knowledge bases:", error);
//         if (!cancelled) setKnowledgeBases([]);
//       } finally {
//         if (!cancelled) setKnowledgeBasesLoading(false);
//       }
//     };
//     loadKnowledgeBases();
//     return () => { cancelled = true; };
//   }, []);

//   // Filter canonical catalog voices without treating auto as a spoken language.
//   const modelVoices = models.find((item) => item.id === model)?.voices;
//   const availableVoices = catalog.voices.filter((item) =>
//     (selectedLanguage === AUTO_LANGUAGE_ID || item.languages?.includes(selectedLanguage)) &&
//     (!accent || String(item.accent || "").toLowerCase() === accent.toLowerCase()) &&
//     (!Array.isArray(modelVoices) || modelVoices.some((v) => v.id === item.id))
//   );
//   const availableVoiceIds = availableVoices.map((item) => item.id).join(",");
//   useEffect(() => {
//     const ids = availableVoiceIds ? availableVoiceIds.split(",") : [];
//     setVoice((current) => ids.includes(current) ? current : (ids[0] || ""));
//   }, [availableVoiceIds]);

//   // ------------------------------------------------------------
//   // EDIT MODE: fetch the saved agent
//   // ------------------------------------------------------------
//   useEffect(() => {
//     if (!editId) return undefined;
//     let cancelled = false;
//     const loadAgent = async () => {
//       setAgentLoading(true);
//       try {
//         const response = await axios.get(
//           `${config.BASE_URL}/agents/${encodeURIComponent(editId)}`,
//           { headers: getAuthHeaders() }
//         );
//         let data = response.data;
//         if (data?.data && typeof data.data === "object") data = data.data;
//         if (data?.agent && typeof data.agent === "object") data = data.agent;
//         if (!cancelled) setLoadedAgent(data || {});
//       } catch (error) {
//         console.error("Failed to load agent:", error?.response?.data || error);
//         if (!cancelled) {
//           const msg = parseApiError(error, "Unable to load this agent.");
//           setSaveError(msg);
//           toast.error(msg);
//         }
//       } finally {
//         if (!cancelled) setAgentLoading(false);
//       }
//     };
//     loadAgent();
//     return () => { cancelled = true; };
//   }, [editId]);

//   // ------------------------------------------------------------
//   // EDIT MODE: fill the form once the agent AND catalog/models are ready
//   // ------------------------------------------------------------
//   useEffect(() => {
//     if (!isEditMode || !loadedAgent || appliedRef.current || !catalogLoaded || !modelsLoaded) return;
//     appliedRef.current = true;

//     const a = loadedAgent;

//     if (a.name) setAgentName(a.name);
//     if (a.timezone) setTimezone(a.timezone);

//     const welcome = a.welcome_message;
//     const savedStartMode = a.conversation_start_mode;
//     if (["user_first", "agent_first", "silent"].includes(savedStartMode)) {
//       setWelcomeMode(savedStartMode);
//     } else {
//       setWelcomeMode(asObj(welcome).enabled === false ? "silent" : "agent_first");
//     }
//     if (typeof welcome === "string") {
//       setWelcomeMessage(welcome);
//     } else {
//       const w = asObj(welcome);
//       if (w.message) setWelcomeMessage(w.message);
//     }

//     const sp = a.system_prompt;
//     setSystemPrompt(typeof sp === "string" ? sp : asObj(sp).content || "");

//     const savedTemp = asObj(a.metadata).temperature;
//     if (typeof savedTemp === "number") setTemperature(savedTemp);

//     setMemoryEnabled(Boolean(typeof a.memory === "object" ? asObj(a.memory).enabled : a.memory_enabled));
//     setEmotionEnabled(
//       typeof a.emotion === "string"
//         ? ["enabled", "true", "on"].includes(a.emotion.toLowerCase())
//         : Boolean(asObj(a.emotion).enabled)
//     );

//     const savedModelId = typeof a.model === "string" ? a.model : asObj(a.model).id || a.llm_model || "";
//     if (savedModelId) setModel(savedModelId);

//     const voiceKeys = [
//       typeof a.voice === "string" ? a.voice : asObj(a.voice).id,
//       asObj(a.voice).voice_id,
//       a.voice_id,
//       asObj(a.voice).name,
//     ]
//       .filter(Boolean)
//       .map((k) => String(k).toLowerCase());
//     const voiceMeta = catalog.voices.find(
//       (v) => voiceKeys.includes(String(v.id).toLowerCase()) || voiceKeys.includes(String(v.name || "").toLowerCase())
//     );
//     const savedVoiceId = voiceMeta?.id || "";

//     const savedAccentObj = asObj(a.accent);
//     const savedAccentKey = String(
//       typeof a.accent === "string" ? a.accent : savedAccentObj.country || savedAccentObj.id || ""
//     ).toLowerCase();
//     const accentMatch =
//       (voiceMeta?.accent &&
//         catalog.accents.find((x) => String(x.id).toLowerCase() === String(voiceMeta.accent).toLowerCase())) ||
//       catalog.accents.find(
//         (x) => String(x.id).toLowerCase() === savedAccentKey || String(x.label || "").toLowerCase() === savedAccentKey
//       );
//     if (accentMatch) setAccent(accentMatch.id);

//     // Saved "auto" stays Auto Detect. Older agents keep their saved language.
//     // Agents saved without any language keep the old behaviour (voice's first language).
//     let lang = fromLangCode(savedAccentObj.language || asObj(a.speech_settings).language || "");
//     if (lang !== AUTO_LANGUAGE_ID) {
//       if (!lang) {
//         lang =
//           voiceMeta?.languages?.[0] ||
//           catalog.languages.find((l) => l.id !== AUTO_LANGUAGE_ID)?.id ||
//           "english";
//       } else if (voiceMeta?.languages?.length && !voiceMeta.languages.includes(lang)) {
//         lang = voiceMeta.languages[0];
//       }
//     }
//     setSelectedLanguage(lang);

//     if (savedVoiceId) setVoice(savedVoiceId);

//     const kbSource = [
//       a.knowledge_base,
//       a.knowledge_bases,
//       asObj(a.knowledge_base).knowledge_base_ids,
//       asObj(a.knowledge_base).knowledge_bases,
//       a.knowledge_base_ids,
//       a.knowledge_base_id,
//     ].find((v) => (Array.isArray(v) && v.length) || (typeof v === "string" && v));
//     const kbList = Array.isArray(kbSource) ? kbSource : kbSource ? [kbSource] : [];
//     setSelectedKnowledgeBaseIds(
//       kbList
//         .map((item) =>
//           typeof item === "string" ? item : item?.id || item?.knowledge_base_id || item?.kb_id || ""
//         )
//         .filter(Boolean)
//     );

//     const cal = asObj(a.calendar);
//     setSelectedCalendar(
//       (Array.isArray(cal.calendar_ids) && cal.calendar_ids[0]) || cal.calendar_id || ""
//     );

//     const crmProvider = asObj(a.crm_sync).provider;
//     setSalesforce(crmProvider === "salesforce");
//     setGohighlevel(crmProvider === "gohighlevel");

//     const ss = asObj(a.speech_settings);
//     setTranscriptionLanguage(ss.transcription_language ? fromLangCode(ss.transcription_language) : "auto");
//     setBackgroundSound(ss.background_sound || "none");
//     if (ss.interruption_sensitivity != null) setInterruptionSensitivity(Number(ss.interruption_sensitivity));
//     const savedSpeed = ss.speed ?? ss.speech_speed;
//     if (savedSpeed != null) setSpeechSpeed(Number(savedSpeed));
//     const rem = asObj(ss.reminder_message);
//     setReminderMessage(rem.message || "");
//     if (rem.max_reminders != null) setReminderTimes(rem.max_reminders);
//     if (rem.interval_seconds != null) setReminderSeconds(rem.interval_seconds);

//     const cs = asObj(a.call_settings);
//     setVoicemailDetection(Boolean(cs.voicemail_detection));
//     const dur = asObj(cs.max_duration);
//     if (dur.duration_minutes != null) setDurationLimit(dur.duration_minutes);
//     const silence = asObj(cs.end_call_on_silence);
//     setEndOnSilence(Boolean(silence.enabled));
//     if (silence.timeout_seconds != null) setSilenceTimeout(silence.timeout_seconds);
//     const emergency = asObj(cs.emergency_fallback);
//     setEmergencyFallback(Boolean(emergency.enabled));
//     setEmergencyNumber(emergency.phone_number || "");
//     const ring = asObj(cs.advanced).ring_duration_seconds;
//     if (ring != null) setRingDuration(ring);

//     const pc = asObj(a.post_call_data_extraction);
//     if (pc.model) setExtractionModel(pc.model);
//     setExtractionFields(
//       (Array.isArray(pc.fields) ? pc.fields : []).map((f, i) => ({
//         id: `field-${Date.now()}-${i}`,
//         type: f.type,
//         name: f.name || `field_${i + 1}`,
//         description: f.description || "",
//         choices: Array.isArray(f.choices) ? f.choices.map(String) : [],
//         examples: Array.isArray(f.format_examples) ? f.format_examples.map(String) : [],
//       }))
//     );

//     const wh = asObj(a.webhook_settings);
//     setWebhooks(
//       (Array.isArray(wh.webhooks) ? wh.webhooks : wh.configuration?.url ? [wh.configuration] : []).map((w, i) => ({
//         id: `wh-${Date.now()}-${i}`,
//         url: w.url,
//         headers: w.headers || {},
//         retries: w.retries || 0,
//       }))
//     );

//     setPromptVars(
//       Object.entries(asObj(a.prompt_variables)).map(([key, value]) => ({ key, value: value ?? "" }))
//     );

//     setFunctions(
//       (Array.isArray(a.functions) ? a.functions : []).map((raw, i) => {
//         const fn = normalizeFunction(raw);
//         return { ...fn, id: fn.serverId || `missing-function-id-${i}` };
//       })
//     );
//     setFunctionReferencesDirty(false);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [isEditMode, loadedAgent, catalogLoaded, modelsLoaded]);

//   // ============================================================
//   // SAVE
//   // ============================================================
//   const handleSaveAgent = async () => {
//     if (isSaving || fnSaving || fnBusyId) return;
//     if (createdAgent && functionReferencesDirty) {
//       setIsSaving(true);
//       try {
//         const references = await buildAgentFunctionReferences(functions);
//         await axios.patch(`${config.BASE_URL}/agents/${encodeURIComponent(createdAgent.id || createdAgent.agent_id)}`,
//           { functions: references }, { headers: getAuthHeaders() });
//         setFunctionReferencesDirty(false);
//         setSaveMessage("Agent functions updated.");
//         toast.success("Agent functions updated.");
//       } catch (error) {
//         setSaveError(parseApiError(error, "Unable to save agent functions."));
//       } finally {
//         setIsSaving(false);
//       }
//       return;
//     }
//     if (createdAgent) {
//       if (testStatus !== "idle") await teardownTest();
//       navigate("/agents");
//       return;
//     }

//     if (agentLoading || (isEditMode && !appliedRef.current)) {
//       setSaveError("Agent details are still loading. Please wait a moment.");
//       return;
//     }

//     setSaveMessage("");
//     setSaveError("");

//     const trimmedName = agentName.trim();
//     if (!trimmedName || trimmedName === "Unnamed Agent") {
//       setSaveError("Please enter an agent name before saving.");
//       return;
//     }
//     setWelcomeError("");
//     if (welcomeMode !== "silent" && !welcomeMessage.trim()) {
//       setWelcomeError("Welcome message is required.");
//       setWelcomeOpen(true);
//       setSaveError("Please enter a welcome message before saving.");
//       return;
//     }
//     if (!systemPrompt.trim()) {
//       setSaveError("Please write a system prompt before saving.");
//       return;
//     }
//     if (!getToken()) {
//       setSaveError("Authentication token not found. Please login again.");
//       navigate("/login", { replace: true });
//       return;
//     }
//     if (catalogLoading || catalogError || !availableVoices.some((item) => item.id === voice)) {
//       setSaveError("Please load the voice catalog and select an available voice before saving.");
//       return;
//     }
//     if (webhookUrl.trim()) {
//       setSaveError("You typed a webhook URL but did not click Add. Add it or clear the field.");
//       return;
//     }
//     if (extractionFields.some((f) => !f.name.trim())) {
//       setSaveError("Every post-call extraction field needs a name.");
//       return;
//     }
//     if (emergencyFallback && !emergencyNumber.trim()) {
//       setSaveError("Enter a phone number for the emergency fallback or turn it off.");
//       return;
//     }

//     try {
//       setIsSaving(true);

//       const voiceMeta = catalog.voices.find((item) => item.id === voice);
//       const selectedAccent = catalog.accents.find((item) => item.id === accent);
//       const modelMeta = models.find((m) => m.id === model);

//       const calendarIds = selectedCalendar ? [selectedCalendar] : [];
//       const crmProvider = salesforce ? "salesforce" : gohighlevel ? "gohighlevel" : null;

//       const webhookList = webhooks.map(({ id, ...w }) => ({
//         url: w.url,
//         method: "POST",
//         headers: w.headers || {},
//         retries: Math.max(0, Number(w.retries) || 0),
//         timeout_seconds: 10,
//       }));

//       const promptVariables = {};
//       promptVars.forEach(({ key, value }) => {
//         if (key.trim()) promptVariables[key.trim()] = value ?? "";
//       });

//       const payload = {
//         name: trimmedName,
//         ...(isEditMode ? {} : { status: "active", ...(CLIENT_ID ? { client_id: CLIENT_ID } : {}) }),
//         timezone,

//         model: model ? { id: model, name: modelMeta?.id || model } : null,
//         voice: {
//           id: voiceMeta?.id || voice,
//           name: voiceMeta?.name || voice,
//           gender: (voiceMeta?.gender || "unknown").toLowerCase(),
//         },
//         memory: { enabled: memoryEnabled },
//         emotion: { enabled: emotionEnabled },
//         accent: {
//           country: selectedAccent?.label || accent,
//           language: langCode(selectedLanguage),
//           languages: selectedAccent?.languages?.length
//             ? selectedAccent.languages
//             : [selectedLanguage],
//         },
//         conversation_start_mode: welcomeMode,
//         welcome_message: {
//           enabled: welcomeMode !== "silent",
//           message: welcomeMode === "silent" ? null : welcomeMessage,
//         },

//         system_prompt: { content: systemPrompt },

//         functions: await buildAgentFunctionReferences(functions),

//         calendar: {
//           enabled: calendarIds.length > 0,
//           calendar_id: calendarIds[0] || null,
//           calendar_ids: calendarIds,
//         },
//         crm_sync: {
//           enabled: Boolean(crmProvider),
//           provider: crmProvider,
//           connection_id: null,
//           sync_leads: Boolean(crmProvider),
//           configuration: {},
//         },
//         knowledge_base: {
//           enabled: selectedKnowledgeBaseIds.length > 0,
//           knowledge_base_ids: selectedKnowledgeBaseIds,
//         },

//         speech_settings: {
//           language: langCode(selectedLanguage),
//           speed: speechSpeed,
//           speech_speed: speechSpeed,
//           pitch: 0,
//           silence: {
//             enabled: endOnSilence,
//             timeout_seconds: endOnSilence ? silenceTimeout : null,
//           },
//           transcription_language: transcriptionLanguage === "auto" ? null : langCode(transcriptionLanguage),
//           background_sound: backgroundSound === "none" ? null : backgroundSound,
//           interruption_sensitivity: interruptionSensitivity,
//           reminder_message: {
//             enabled: Boolean(reminderMessage.trim()),
//             message: reminderMessage.trim() || null,
//             max_reminders: Math.max(0, Number(reminderTimes) || 0),
//             interval_seconds: Math.max(1, Number(reminderSeconds) || 1),
//           },
//         },

//         call_settings: {
//           recording_enabled: true,
//           transcription_enabled: true,
//           voicemail_detection: voicemailDetection,
//           max_duration: { enabled: true, duration_minutes: durationLimit },
//           end_call_on_silence: {
//             enabled: endOnSilence,
//             timeout_seconds: endOnSilence ? silenceTimeout : null,
//           },
//           emergency_fallback: {
//             enabled: emergencyFallback,
//             phone_number: emergencyFallback ? emergencyNumber.trim() : null,
//           },
//           fallback: {
//             enabled: true,
//             message: "Sorry, I am unable to help with that right now. Please try again later.",
//           },
//           advanced: { ring_duration_seconds: ringDuration },
//         },

//         post_call_data_extraction: {
//           model: extractionModel,
//           fields: buildExtractionPayload(),
//         },

//         webhook_settings: {
//           enabled: webhookList.length > 0,
//           webhooks: webhookList,
//           events: ["call_started", "call_ended"],
//           configuration: webhookList[0] || {
//             url: null, method: "POST", headers: {}, retries: 0, timeout_seconds: 10,
//           },
//         },

//         prompt_variables: promptVariables,
//         metadata: { temperature },
//       };

//       if (isEditMode) {
//         const patchPayload = {
//           ...payload,
//           system_prompt: systemPrompt,
//           welcome_message: welcomeMode === "silent" ? "" : welcomeMessage,
//           voice: voiceMeta?.id || voice,
//           emotion: emotionEnabled ? "enabled" : "disabled",
//           accent: accent,
//           knowledge_base: selectedKnowledgeBaseIds.map((kbId) => {
//             const kb = knowledgeBases.find((item) => item.id === kbId);
//             return { id: kbId, knowledge_base_id: kbId, name: kb?.name || kb?.title || "" };
//           }),
//         };
//         await axios.patch(
//           `${config.BASE_URL}/agents/${encodeURIComponent(editId)}`,
//           patchPayload,
//           { headers: getAuthHeaders() }
//         );
//         setFunctionReferencesDirty(false);
//         setSaveMessage("Agent updated. You can run Start Test, or go back to Agents.");
//         toast.success("Agent updated successfully!", { position: "top-right", autoClose: 1800 });
//         return;
//       }

//       const response = await axios.post(`${config.BASE_URL}/agents`, payload, { headers: getAuthHeaders() });

//       setCreatedAgent(response.data);
//       setFunctionReferencesDirty(false);
//       setSaveMessage("Agent created. You can now run Start Test, then click Done.");
//       localStorage.setItem("ravanai_last_created_agent", JSON.stringify(response.data));

//       toast.success("Agent created successfully!", { position: "top-right", autoClose: 1800 });
//     } catch (error) {
//       console.error("Create Agent API failed:", {
//         status: error?.response?.status,
//         response: error?.response?.data,
//       });
//       const apiError = parseApiError(error, isEditMode ? "Unable to update the agent. Please try again." : "Unable to create the agent. Please try again.");
//       setSaveError(apiError);
//       toast.error(apiError);
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   // Accent changed (used by the Accent panel AND by the voice picker dropdown)
//   const handleAccentSelect = (accentId) => {
//     setAccent(accentId);
//     const chosen = catalog.accents.find((item) => item.id === accentId);
//     if (selectedLanguage !== AUTO_LANGUAGE_ID && chosen?.languages?.length && !chosen.languages.includes(selectedLanguage)) {
//       setSelectedLanguage(chosen.languages[0]);
//     }
//   };

//   const currentVoice = catalog.voices.find((item) => item.id === voice);
//   const voiceLabel = currentVoice?.name || "Select voice";
//   const accentLabel = catalog.accents.find((item) => item.id === accent)?.label || accent;

//   // Shared props for the function modals (add vs edit)
//   const modalSaveHandler = editingFn ? handleUpdateFunction : handleAddFunction;

//   // Mobile header helpers
//   const headerAgentId = createdAgent?.id || editId || "";
//   const handleCopyAgentId = () => {
//     if (!headerAgentId) {
//       toast.info("Save the agent first to copy its ID.");
//       return;
//     }
//     navigator.clipboard.writeText(headerAgentId);
//     toast.success("Agent ID copied");
//   };

//   // System prompt stats (mobile header chips)
//   const promptWords = systemPrompt.trim() ? systemPrompt.trim().split(/\s+/).length : 0;
//   const promptTokens = Math.floor(systemPrompt.length / 4);

//   // ============================================================
//   // RENDER
//   // ============================================================
//   return (
//     <div className="flex h-screen max-h-screen flex-col overflow-hidden bg-white text-zinc-900 transition-colors duration-300 lg:bg-zinc-100 dark:bg-[#09090B] dark:text-zinc-100">
//       <style>{`
//         .thin-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
//         .thin-scroll::-webkit-scrollbar-track { background: transparent; }
//         .thin-scroll::-webkit-scrollbar-thumb { background: rgba(120,120,130,0.35); border-radius: 9999px; }
//         .thin-scroll { scrollbar-width: thin; }
//       `}</style>

//       {/* TOP BAR */}
//       <div className="z-20 shrink-0 border-b border-black/[0.06] bg-white/95 backdrop-blur-xl lg:bg-zinc-100/95 dark:border-white/[0.06] dark:bg-[#09090B]/95">
//         <div className="hidden items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:flex lg:px-8">
//           <div className="flex min-w-0 items-center gap-3">
//             <button
//               onClick={() => navigate("/agents")}
//               className="flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
//             >
//               <ArrowLeft size={14} /> Back
//             </button>

//             <div className="min-w-0">
//               <div className="flex items-center gap-2">
//                 <span className="text-sm font-semibold text-zinc-500">Agent name :</span>
//                 {isEditingName && !createdAgent ? (
//                   <input
//                     autoFocus
//                     value={agentName}
//                     onChange={(e) => setAgentName(e.target.value)}
//                     onBlur={() => setIsEditingName(false)}
//                     onKeyDown={(e) => e.key === "Enter" && setIsEditingName(false)}
//                     className="bg-transparent text-sm font-semibold outline-none"
//                   />
//                 ) : (
//                   <span className="text-sm font-semibold">{agentName}</span>
//                 )}
//                 <HelpCircle size={13} className="text-zinc-400" />
//                 {!createdAgent && (
//                   <button onClick={() => setIsEditingName(true)} className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200">
//                     <Pencil size={13} />
//                   </button>
//                 )}
//               </div>
//               <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-zinc-500">
//                 <span>{createdAgent?.id ? `${createdAgent.id.slice(0, 8)}…` : isEditMode ? (agentLoading ? "Loading agent…" : `${editId.slice(0, 8)}…`) : "Not saved yet"}</span>
//                 {(createdAgent?.id || isEditMode) && (
//                   <button onClick={() => { navigator.clipboard.writeText(createdAgent?.id || editId); toast.success("Agent ID copied"); }}>
//                     <Copy size={11} />
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>

//           <div className="flex shrink-0 flex-col items-end gap-1">
//             <div className="flex items-center gap-2">
//               <ThemeToggle theme={theme} onToggle={handleThemeToggle} />
//               <button
//                 onClick={handleSaveAgent}
//                 disabled={isSaving || agentLoading}
//                 className="flex h-9 items-center rounded-lg bg-cyan-500 px-4 text-xs font-semibold text-white transition hover:bg-cyan-400 disabled:opacity-60 dark:bg-cyan-400 dark:text-slate-950"
//               >
//                 {isSaving ? "Saving..." : createdAgent && !functionReferencesDirty ? "Done" : isEditMode || createdAgent ? "Save Changes" : "Save"}
//               </button>
//             </div>
//             <div className="max-w-[420px] text-right text-[10px]">
//               {saveError ? (
//                 <span className="whitespace-pre-wrap text-red-500">{saveError}</span>
//               ) : saveMessage ? (
//                 <span className="text-emerald-500">{saveMessage}</span>
//               ) : null}
//             </div>
//           </div>
//         </div>

//         {/* MOBILE HEADER (below lg) */}
//         <div className="px-4 py-3 lg:hidden">
//           <div className="flex items-center gap-2.5">
//             <button
//               onClick={() => navigate("/agents")}
//               aria-label="Back"
//               className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-black/[0.08] bg-white text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
//             >
//               <ArrowLeft size={14} />
//             </button>
//             {isEditingName && !createdAgent ? (
//               <input
//                 autoFocus
//                 value={agentName}
//                 onChange={(e) => setAgentName(e.target.value)}
//                 onBlur={() => setIsEditingName(false)}
//                 onKeyDown={(e) => e.key === "Enter" && setIsEditingName(false)}
//                 className="min-w-0 flex-1 bg-transparent text-sm font-semibold outline-none"
//               />
//             ) : (
//               <span className="min-w-0 truncate text-sm font-semibold">{agentName}</span>
//             )}
//             <HelpCircle size={13} className="shrink-0 text-zinc-400" />
//             {!createdAgent && (
//               <button onClick={() => setIsEditingName(true)} aria-label="Edit agent name" className="shrink-0 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200">
//                 <Pencil size={13} />
//               </button>
//             )}
//           </div>

//           <div className="mt-2.5 flex items-center justify-between gap-2">
//             <div className="flex min-w-0 items-center gap-1.5 text-[11px] text-zinc-500">
//               <span className="truncate">{createdAgent?.id ? `${createdAgent.id.slice(0, 8)}…` : isEditMode ? (agentLoading ? "Loading agent…" : `${editId.slice(0, 8)}…`) : "Not saved yet"}</span>
//               {(createdAgent?.id || isEditMode) && (
//                 <button onClick={handleCopyAgentId}>
//                   <Copy size={11} />
//                 </button>
//               )}
//             </div>
//             <div className="flex shrink-0 items-center gap-1.5">
//               <span
//                 aria-hidden="true"
//                 className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-black/[0.08] bg-white text-cyan-600 dark:border-white/[0.08] dark:bg-[#101012] dark:text-cyan-400"
//               >
//                 <Compass size={14} />
//                 <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-cyan-500" />
//               </span>
//               <ThemeToggle theme={theme} onToggle={handleThemeToggle} />
//               <button
//                 type="button"
//                 onClick={handleCopyAgentId}
//                 aria-label="Copy agent ID"
//                 className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/[0.08] bg-white text-zinc-600 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
//               >
//                 <Copy size={14} />
//               </button>
//               <button
//                 onClick={handleSaveAgent}
//                 disabled={isSaving || agentLoading}
//                 className="flex h-8 items-center rounded-lg bg-cyan-500 px-4 text-xs font-semibold text-white transition hover:bg-cyan-400 disabled:opacity-60 dark:bg-cyan-400 dark:text-slate-950"
//               >
//                 {isSaving ? "Saving..." : createdAgent && !functionReferencesDirty ? "Done" : isEditMode || createdAgent ? "Save Changes" : "Save"}
//               </button>
//             </div>
//           </div>

//           {(saveError || saveMessage) && (
//             <div className="mt-1.5 text-right text-[10px]">
//               {saveError ? (
//                 <span className="whitespace-pre-wrap text-red-500">{saveError}</span>
//               ) : (
//                 <span className="text-emerald-500">{saveMessage}</span>
//               )}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* MOBILE TABS (below lg) */}
//       <div className="shrink-0 px-4 pt-3 lg:hidden">
//         <div role="tablist" className="grid grid-cols-3 gap-1 rounded-lg border border-black/[0.08] bg-white p-1 dark:border-white/[0.08] dark:bg-[#101012]">
//           {[["config", "Configuration"], ["tools", "Tools"], ["test", "Test Agent"]].map(([key, label]) => (
//             <button
//               key={key}
//               type="button"
//               role="tab"
//               aria-selected={mobileTab === key}
//               onClick={() => setMobileTab(key)}
//               className={`h-8 rounded-md text-[11px] font-medium transition ${
//                 mobileTab === key
//                   ? "bg-zinc-100 text-zinc-900 dark:bg-white/[0.08] dark:text-zinc-100"
//                   : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
//               }`}
//             >
//               {label}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* 3-COLUMN (desktop) / ONE TAB AT A TIME (mobile) */}
//       <div className={`grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-hidden p-3 sm:p-5 ${mobileTab === "test" ? "bg-zinc-100 dark:bg-transparent" : ""} lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)_minmax(300px,0.8fr)] lg:bg-transparent lg:p-4`}>
//         {/* LEFT */}
//         <div className={`thin-scroll ${mobileTab === "config" ? "flex" : "hidden"} h-full min-h-0 flex-col gap-3 overflow-y-auto pb-4 lg:flex lg:pr-2`}>
//           <div className="relative flex flex-col gap-2 lg:flex-row lg:flex-nowrap lg:items-center lg:gap-1.5">
//             {/* Model */}
//             <div className="relative flex w-full items-center gap-2 lg:w-auto lg:min-w-0 lg:shrink lg:gap-1">
//               <button onClick={() => setShowModelPicker((v) => !v)} className={`${pillBtn} min-w-0 flex-1 lg:flex-initial`}>
//                 <span className="min-w-0 max-w-[160px] truncate">{model || "Select model"}</span>
//                 <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
//                 <HelpCircle size={13} className="text-zinc-400 lg:hidden" />
//               </button>
//               <button
//                 onClick={() => setShowProviderSettings((v) => !v)}
//                 className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition lg:h-8 lg:w-8 ${
//                   showProviderSettings
//                     ? "border-cyan-500/50 bg-cyan-500/[0.08] text-cyan-600 dark:text-cyan-400"
//                     : "border-black/[0.08] bg-white text-zinc-500 dark:border-white/[0.08] dark:bg-[#101012]"
//                 }`}
//               >
//                 <SlidersHorizontal size={12} />
//               </button>
//               {showModelPicker && (
//                 <ModelDropdown
//                   models={models}
//                   current={model}
//                   onSelect={(id) => {
//                     setModel(id);
//                     setShowModelPicker(false);
//                   }}
//                   onClose={() => setShowModelPicker(false)}
//                 />
//               )}
//               {showProviderSettings && (
//                 <AIProviderSettings
//                   temperature={temperature}
//                   onTemperatureChange={setTemperature}
//                   onClose={() => setShowProviderSettings(false)}
//                 />
//               )}
//             </div>

//             {/* Voice */}
//             <div className="relative flex w-full items-center gap-1 lg:w-auto lg:min-w-0 lg:shrink">
//               <button onClick={() => setShowVoicePicker(true)} disabled={testStatus !== "idle"} className={`${pillBtn} lg:min-w-0 disabled:opacity-50`}>
//                 <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400 text-[9px] font-bold text-slate-900 lg:h-4 lg:w-4 lg:text-[8px]">
//                   {String(voiceLabel)[0]?.toUpperCase()}
//                 </span>
//                 <span className="min-w-0 truncate">{voiceLabel}</span>
//                 <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
//                 <HelpCircle size={13} className="text-zinc-400 lg:hidden" />
//               </button>
//             </div>

//             {/* Memory */}
//             <div className="relative w-full lg:w-auto lg:shrink-0">
//               <button onClick={() => setShowMemoryMenu((v) => !v)} className={pillBtn}>
//                 <span>Memory</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//                 <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
//               </button>
//               {showMemoryMenu && (
//                 <ToggleMenu
//                   onSelect={(v) => { setMemoryEnabled(v === "Enable"); setShowMemoryMenu(false); }}
//                   onClose={() => setShowMemoryMenu(false)}
//                   selected={memoryEnabled ? "Enable" : "Disable"}
//                 />
//               )}
//             </div>

//             {/* Emotion */}
//             <div className="relative w-full lg:w-auto lg:shrink-0">
//               <button onClick={() => setShowEmotionMenu((v) => !v)} className={pillBtn}>
//                 <span>Emotion</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//                 <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
//               </button>
//               {showEmotionMenu && (
//                 <ToggleMenu
//                   onSelect={(v) => { setEmotionEnabled(v === "Enable"); setShowEmotionMenu(false); }}
//                   onClose={() => setShowEmotionMenu(false)}
//                   selected={emotionEnabled ? "Enable" : "Disable"}
//                 />
//               )}
//             </div>

//             {/* Accent (desktop: the dropdown is anchored to the whole row so it lines up with the column's right edge) */}
//             <div className="relative w-full lg:static lg:w-auto lg:shrink-0">
//               <button onClick={() => setShowAccentPanel((v) => !v)} className={pillBtn}>
//                 <span>Accent</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//                 <span className="text-zinc-500">
//                   <span className="lg:hidden">{accentLabel || "None"}</span>
//                   <span className="hidden lg:inline">{String(accentLabel)[0]}.</span>
//                 </span>
//                 <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
//               </button>
//               {showAccentPanel && (
//                 <AccentPanel
//                   accents={catalog.accents}
//                   languages={catalog.languages}
//                   current={accent}
//                   selectedLanguage={selectedLanguage}
//                   onSelect={handleAccentSelect}
//                   onLanguageSelect={setSelectedLanguage}
//                   loading={catalogLoading}
//                   onClose={() => setShowAccentPanel(false)}
//                 />
//               )}
//             </div>
//           </div>

//           {/* Welcome Message */}
//           <div className="rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
//             <button onClick={() => setWelcomeOpen((v) => !v)} className="flex w-full items-center justify-between px-4 py-3">
//               <div className="flex items-center gap-2">
//                 <MessageSquare size={12} className="text-zinc-500" />
//                 <span className="text-xs font-medium">Welcome Message</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//               </div>
//               {welcomeOpen ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
//             </button>
//             {welcomeOpen && (
//               <div className="border-t border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
//                 <select value={welcomeMode} onChange={(e) => { setWelcomeMode(e.target.value); setWelcomeError(""); }}
//                   className="h-9 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[12px] dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
//                 >
//                   <option value="user_first">User speaks first</option>
//                   <option value="agent_first">Agent speaks first</option>
//                   <option value="silent">Silent</option>
//                 </select>
//                 <textarea
//                   value={welcomeMessage}
//                   onChange={(e) => { setWelcomeMessage(e.target.value); if (welcomeError) setWelcomeError(""); }}
//                   rows={3}
//                   disabled={welcomeMode === "silent"}
//                   required={welcomeMode !== "silent"}
//                   aria-invalid={Boolean(welcomeError)}
//                   placeholder="Enter the welcome message..."
//                   className={`mt-3 w-full resize-y rounded-lg border bg-white px-3 py-2.5 text-[12px] text-zinc-800 outline-none placeholder:text-zinc-400 disabled:opacity-50 dark:bg-[#0e0f12] dark:text-zinc-100 ${
//                     welcomeError
//                       ? "border-red-500 focus:border-red-500 dark:border-red-500"
//                       : "border-black/[0.08] dark:border-white/[0.08]"
//                   }`}
//                 />
//                 {welcomeError && <p className="mt-1.5 text-[11px] text-red-500">{welcomeError}</p>}
//               </div>
//             )}
//           </div>

//           {/* System Prompt */}
//           <div className="flex min-h-[260px] flex-1 flex-col overflow-hidden rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
//             <div className="flex flex-col items-start gap-2 border-b border-black/[0.06] px-4 py-2.5 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between dark:border-white/[0.06]">
//               <div className="flex items-center gap-2">
//                 <div className="flex items-center gap-1">
//                   <span className="h-2 w-2 rounded-full bg-red-400" />
//                   <span className="h-2 w-2 rounded-full bg-amber-400" />
//                   <span className="h-2 w-2 rounded-full bg-emerald-400" />
//                 </div>
//                 <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">System Prompt</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//               </div>
//               <div className="flex flex-wrap items-center gap-1.5">
//                 <div className="relative">
//                   <button
//                     onClick={() => setShowTimezonePicker((v) => !v)}
//                     className="flex items-center gap-1 rounded-md border border-black/[0.08] px-2 py-1 text-[10px] font-medium text-cyan-600 dark:border-white/[0.08] dark:text-cyan-400"
//                   >
//                     <Clock size={10} /> {timezone} <ChevronDown size={10} />
//                   </button>
//                   {showTimezonePicker && (
//                     <TimezonePicker current={timezone} onSelect={setTimezone} onClose={() => setShowTimezonePicker(false)} />
//                   )}
//                 </div>
//                 <span className="flex items-center gap-1 rounded-md border border-black/[0.08] px-2 py-1 text-[10px] text-zinc-600 dark:border-white/[0.08] dark:text-zinc-400">
//                   <span className="text-cyan-500">✱</span>
//                   <span className="lg:hidden">~{promptTokens} tokens</span>
//                   <span className="hidden lg:inline">≈{Math.ceil(systemPrompt.length / 4)} tokens</span>
//                 </span>
//                 <span className="hidden rounded-md border border-black/[0.08] px-2 py-1 text-[10px] text-zinc-600 lg:inline dark:border-white/[0.08] dark:text-zinc-400">
//                   {"{var}"} for variables
//                 </span>
//                 <span className="text-[10px] text-zinc-500 lg:hidden">{promptWords} / {MAX_PROMPT_WORDS} words</span>
//               </div>
//             </div>
//             <textarea
//               value={systemPrompt}
//               onChange={(e) => setSystemPrompt(e.target.value)}
//               placeholder="Type in a universal prompt for your agent, such as its role, conversational style, objective, etc."
//               className="min-h-0 flex-1 resize-none bg-transparent px-4 py-3 text-[13px] leading-relaxed outline-none placeholder:text-zinc-500 dark:text-zinc-200"
//             />
//           </div>
//         </div>

//         {/* MIDDLE */}
//         <div className={`thin-scroll ${mobileTab === "tools" ? "block" : "hidden"} h-full min-h-0 space-y-0 overflow-y-auto pb-4 lg:block lg:space-y-2.5 lg:pr-2`}>
//           {/* FUNCTIONS */}
//           <Section
//             icon={Braces}
//             title="Functions"
//             badge={String(functions.length)}
//             badgeTone="neutral"
//             extras={
//               <>
//                 <Compass size={14} className="text-cyan-600 dark:text-cyan-400" />
//                 <Info size={14} className="text-zinc-500 dark:text-zinc-400" />
//               </>
//             }
//             open={openSections.functions}
//             onToggle={() => toggleSection("functions")}
//           >
//             <div className="relative mb-3" ref={functionDropdownRef}>
//               <button ref={functionButtonRef} type="button" onClick={toggleFunctionDropdown} className={btnPrimary}>
//                 <Plus size={12} />
//                 Add Function
//                 <ChevronDown size={12} className={`transition-transform ${showFunctionDropdown ? "rotate-180" : ""}`} />
//               </button>

//               <button type="button" onClick={() => showSharedFunctions ? setShowSharedFunctions(false) : openSharedFunctions()} className={`${btnGhost} mt-2`}>
//                 <BookOpen size={12} /> Shared Functions
//               </button>
//               <AnimatePresence>
//                 {showFunctionDropdown && functionMenuPos && (
//                   <motion.div
//                     initial={{ opacity: 0, y: -6, scale: 0.98 }}
//                     animate={{ opacity: 1, y: 0, scale: 1 }}
//                     exit={{ opacity: 0, y: -4, scale: 0.98 }}
//                     transition={{ type: "spring", stiffness: 400, damping: 28 }}
//                     style={{ position: "fixed", width: 320, ...functionMenuPos }}
//                     className="z-[70] overflow-y-auto rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]"
//                   >
//                     {functionOptions.map((option, index) => {
//                       const Icon = option.icon;
//                       return (
//                         <button
//                           key={option.id}
//                           type="button"
//                           onClick={() => handleSelectFunctionType(option.id)}
//                           className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04] ${
//                             index !== functionOptions.length - 1 ? "border-b border-black/[0.05] dark:border-white/[0.05]" : ""
//                           }`}
//                         >
//                           <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/[0.08] bg-black/[0.02] dark:border-white/[0.08] dark:bg-white/[0.03]">
//                             <Icon size={15} className="text-zinc-600 dark:text-zinc-300" />
//                           </div>
//                           <div className="min-w-0 flex-1">
//                             <p className="text-[13.5px] font-semibold text-zinc-900 dark:text-zinc-100">{option.title}</p>
//                             <p className="mt-0.5 text-[12px] leading-snug text-zinc-500">{option.description}</p>
//                           </div>
//                         </button>
//                       );
//                     })}
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </div>

//             {showSharedFunctions && (
//               <div className="mb-3 space-y-2 rounded-lg border border-black/[0.08] p-3 dark:border-white/[0.08]">
//                 <div className="flex items-center justify-between">
//                   <p className="text-xs font-semibold">Organization functions</p>
//                   <button type="button" onClick={syncFunctionsFromServer} disabled={sharedLoading} aria-label="Refresh shared functions" className={btnGhost}><RefreshCw size={12} /></button>
//                 </div>
//                 <input className={inputCls} value={sharedSearch} onChange={(e) => setSharedSearch(e.target.value)} placeholder="Search shared functions..." />
//                 {sharedLoading ? <EmptyBox>Loading shared functions...</EmptyBox> : sharedError ? (
//                   <p role="alert" className="text-xs text-red-500">{sharedError}</p>
//                 ) : (
//                   <div className="thin-scroll max-h-60 space-y-2 overflow-y-auto">
//                     {sharedFunctions.filter((fn) => `${fn.name} ${fn.description}`.toLowerCase().includes(sharedSearch.trim().toLowerCase())).map((fn) => {
//                       const attached = functions.some((item) => item.serverId === fn.serverId);
//                       const busy = Boolean(fnBusyId || fnSaving || isSaving);
//                       return (
//                         <div key={fn.serverId} className="flex items-center gap-2 rounded-md border border-black/[0.06] p-2 dark:border-white/[0.06]">
//                           <div className="min-w-0 flex-1"><p className="truncate text-xs font-medium">{fn.name}</p><p className="truncate text-[10px] text-zinc-500">{functionTypeLabel(fn.type)}</p></div>
//                           <button type="button" disabled={attached || busy} onClick={() => handleAttachFunction(fn)} className={`${btnGhost} disabled:opacity-50`}>{attached ? "Attached" : "Attach"}</button>
//                           <button type="button" disabled={busy} onClick={() => handleEditFunction(fn)} aria-label="Edit shared function" title="Edit for all agents" className="p-1 text-zinc-400 disabled:opacity-50"><Pencil size={13} /></button>
//                           <button type="button" disabled={attached || busy} onClick={() => setDeleteTarget(fn)} aria-label="Delete shared function permanently" title="Delete shared function permanently" className="p-1 text-red-500 disabled:opacity-40"><Trash2 size={13} /></button>
//                         </div>
//                       );
//                     })}
//                     {sharedFunctions.length === 0 && <EmptyBox>No shared functions yet.</EmptyBox>}
//                   </div>
//                 )}
//               </div>
//             )}
//             <div className="mb-3 flex h-9 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-3 dark:border-white/[0.08] dark:bg-[#0e0f12]">
//               <Search size={13} className="shrink-0 text-zinc-500" />
//               <input
//                 type="text"
//                 value={functionSearch}
//                 onChange={(e) => setFunctionSearch(e.target.value)}
//                 placeholder="Search functions..."
//                 className="min-w-0 flex-1 bg-transparent text-[12px] text-zinc-800 outline-none placeholder:text-zinc-500 dark:text-zinc-200"
//               />
//               {functionSearch && (
//                 <button type="button" onClick={() => setFunctionSearch("")} className="shrink-0 rounded-full p-0.5 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-600 dark:hover:bg-white/[0.08] dark:hover:text-zinc-300">
//                   <X size={12} />
//                 </button>
//               )}
//             </div>

//             {functions.length === 0 ? (
//               <EmptyBox>No functions available yet.</EmptyBox>
//             ) : filteredFunctions.length === 0 ? (
//               <EmptyBox>
//                 No functions match "<span className="font-semibold text-zinc-700 dark:text-zinc-300">{functionSearch}</span>"
//               </EmptyBox>
//             ) : (
//               <div className="space-y-2">
//                 {filteredFunctions.map((fn) => {
//                   const isEnabled = fn.enabled !== false;
//                   const busy = fnBusyId === fn.id;
//                   return (
//                     <div
//                       key={fn.id}
//                       className={`rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 transition dark:border-white/[0.06] dark:bg-white/[0.02] ${busy ? "opacity-60" : ""}`}
//                     >
//                       <div className="flex items-start justify-between gap-2">
//                         <div className="min-w-0 flex-1">
//                           <div className="flex items-center gap-1.5">
//                             <Wrench size={13} className="shrink-0 text-zinc-500" />
//                             <p className="truncate text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{fn.name}</p>
//                             <Info size={12} className="shrink-0 text-zinc-400" />
//                           </div>
//                           {fn.description && (
//                             <p className="mt-1 truncate text-[11px] text-zinc-400 dark:text-zinc-500" title={fn.description}>
//                               {fn.description}
//                             </p>
//                           )}
//                         </div>
//                         <div className="flex shrink-0 items-center gap-2.5">
//                           <button
//                             type="button"
//                             onClick={() => handleEditFunction(fn)}
//                             disabled={busy}
//                             aria-label="Edit function"
//                             className="rounded-md p-1 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-700 disabled:opacity-50 dark:hover:bg-white/[0.06] dark:hover:text-zinc-200"
//                           >
//                             <Pencil size={13} />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDetachTarget(fn)}
//                             disabled={Boolean(fnBusyId || fnSaving || isSaving)}
//                             aria-label="Detach function from this agent"
//                             title="Detach from this agent (save to apply)"
//                             className="rounded-md p-1 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500 disabled:opacity-50"
//                           >
//                             <Trash2 size={13} />
//                           </button>
//                           <span title="Enable or disable this shared function for all assigned agents"><Switch value={isEnabled} onChange={() => handleToggleFunction(fn)} size="sm" /></span>
//                         </div>
//                       </div>
//                       <div className="mt-2 flex flex-wrap items-center gap-1.5">
//                         <span className="rounded-md border border-black/[0.08] bg-white px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-wide text-zinc-500 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-400">
//                           {functionTypeLabel(fn.type)}
//                         </span>
//                         <span className="rounded-md bg-cyan-500/10 px-1.5 py-0.5 text-[9.5px] font-semibold text-cyan-600 dark:text-cyan-400">
//                           Agent
//                         </span>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             )}
//           </Section>

//           {/* CALENDARS */}
//           <Section icon={Calendar} title="Calendars" open={openSections.calendars} onToggle={() => toggleSection("calendars")}>
//             <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
//               <Globe size={12} className="text-zinc-500" />
//               Calendar Time Zone
//               <HelpCircle size={11} className="text-zinc-400" />
//             </p>
//             <select value={calendarTimezone} onChange={(e) => setCalendarTimezone(e.target.value)} className={`${inputCls} mb-3`}>
//               {TIMEZONES.map((tz) => (<option key={tz} value={tz}>{tz}</option>))}
//             </select>

//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Select a calendar integration. Only one can be active at a time.
//             </p>

//             <div className="space-y-2">
//               <RadioOption label="GoHighLevel (GHL)" sub="GoHighLevel / Lead Connector calendar" name="calendar" value="ghl" selected={selectedCalendar} onSelect={setSelectedCalendar} />
//               <RadioOption label="Cal.com" sub="Cal.com appointment scheduling" name="calendar" value="calcom" selected={selectedCalendar} onSelect={setSelectedCalendar} />
//             </div>
//             {selectedCalendar && (
//               <button type="button" onClick={() => setSelectedCalendar("")} className="mt-2 text-[11px] text-zinc-500 underline">
//                 Clear selection
//               </button>
//             )}
//           </Section>

//           {/* CRM SYNC */}
//           <Section icon={RefreshCw} title="CRM Sync" badge="Connect a CRM to sync leads" open={openSections.crm} onToggle={() => toggleSection("crm")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Pick the CRM that should receive leads from this agent. Only one provider can be selected.
//             </p>
//             <div className="space-y-2">
//               <ToggleRow label="Salesforce" sub="Sync leads to Salesforce" badge="NOT CONNECTED" value={salesforce} onChange={(v) => { setSalesforce(v); if (v) setGohighlevel(false); }} />
//               <ToggleRow label="GoHighLevel" sub="Sync leads to GoHighLevel / Lead Connector" badge="NOT CONNECTED" value={gohighlevel} onChange={(v) => { setGohighlevel(v); if (v) setSalesforce(false); }} />
//             </div>
//           </Section>

//           {/* KNOWLEDGE BASE */}
//           <Section icon={BookOpen} title="Knowledge Base" open={openSections.knowledge} onToggle={() => toggleSection("knowledge")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">Select a knowledge base for this agent</p>
//             <div className="space-y-3 rounded-lg border border-black/[0.08] bg-white p-3 dark:border-white/[0.10] dark:bg-white/[0.02]">
//               <label className="block text-[12px] font-medium text-zinc-700 dark:text-zinc-300">Select Knowledge Base</label>
//               {knowledgeBasesLoading ? (
//                 <p className="text-[12px] text-zinc-500">Loading knowledge bases...</p>
//               ) : knowledgeBases.length === 0 ? (
//                 <p className="text-[12px] text-zinc-500">No knowledge bases found. Create one first.</p>
//               ) : (
//                 <div className="max-h-48 space-y-2 overflow-y-auto">
//                   {knowledgeBases.map((kb) => (
//                     <label key={kb.id} className="flex cursor-pointer items-start gap-2 rounded-lg border border-black/[0.06] p-2.5 text-[12px] dark:border-white/[0.08]">
//                       <input
//                         type="checkbox"
//                         checked={selectedKnowledgeBaseIds.includes(kb.id)}
//                         onChange={(e) =>
//                           setSelectedKnowledgeBaseIds((cur) => (e.target.checked ? [...cur, kb.id] : cur.filter((id) => id !== kb.id)))
//                         }
//                         className="mt-0.5 accent-cyan-500"
//                       />
//                       <span className="min-w-0 flex-1">
//                         <span className="block font-medium text-zinc-800 dark:text-zinc-200">{kb.name}</span>
//                         <span className="block truncate text-zinc-500">{kb.description || "No description"}</span>
//                       </span>
//                     </label>
//                   ))}
//                 </div>
//               )}
//               <button type="button" onClick={() => navigate("/knowledge-base")} className={btnGhost}>
//                 <ExternalLink size={13} /> Manage Knowledge Bases
//               </button>
//             </div>
//           </Section>

//           {/* SPEECH SETTINGS */}
//           <Section icon={Mic2} title="Speech Settings" open={openSections.speech} onToggle={() => toggleSection("speech")}>
//             <Label>Transcription Language</Label>
//             <select value={transcriptionLanguage} onChange={(e) => setTranscriptionLanguage(e.target.value)} className={`${inputCls} mb-4`}>
//               <option value="auto">Auto-detect (default)</option>
//               {catalog.languages.filter((language) => language.id !== "auto").map((language) => (
//                 <option key={language.id} value={language.id}>{language.label}</option>
//               ))}
//             </select>

//             <Label>Background Sound</Label>
//             <select value={backgroundSound} onChange={(e) => setBackgroundSound(e.target.value)} className={`${inputCls} mb-4 capitalize`}>
//               {BACKGROUND_SOUNDS.map((s) => (<option key={s} value={s}>{s}</option>))}
//             </select>

//             <SliderRow label="Interruption Sensitivity" value={interruptionSensitivity} min={0} max={1} step={0.1} display={interruptionSensitivity.toFixed(1)} onChange={setInterruptionSensitivity} />
//             <SliderRow label="Speech Speed" value={speechSpeed} min={0.5} max={2} step={0.1} display={speechSpeed.toFixed(1)} onChange={setSpeechSpeed} />

//             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Reminder Message Frequency</p>
//               <p className="mt-0.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">Control how often AI sends a reminder message.</p>

//               <div className="mt-4 flex items-center gap-3">
//                 <input type="number" min="1" value={reminderSeconds} onChange={(e) => setReminderSeconds(Number(e.target.value))} className={`${inputCls} !w-[80px]`} />
//                 <span className="text-[12px] text-zinc-500 dark:text-zinc-400">seconds</span>
//                 <input type="number" min="0" value={reminderTimes} onChange={(e) => setReminderTimes(Number(e.target.value))} className={`${inputCls} !w-[70px]`} />
//                 <span className="text-[12px] text-zinc-500 dark:text-zinc-400">times</span>
//               </div>

//               <p className="mb-2 mt-4 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">Reminder Message</p>
//               <textarea value={reminderMessage} onChange={(e) => setReminderMessage(e.target.value)} placeholder="Enter reminder message..." rows={4} className={textareaCls} />
//             </div>
//           </Section>

//           {/* CALL SETTINGS */}
//           <Section icon={Phone} title="Call Settings" open={openSections.call} onToggle={() => toggleSection("call")}>
//             <SwitchCard title="Voicemail detection" sub="Detect and handle voicemail automatically." value={voicemailDetection} onChange={setVoicemailDetection} />

//             <SwitchCard title="End call on silence" sub="End call when prolonged silence is detected." value={endOnSilence} onChange={setEndOnSilence}>
//               {endOnSilence && (
//                 <SliderRow label="Silence timeout" value={silenceTimeout} min={5} max={30} step={1} display={`${silenceTimeout} s`} onChange={setSilenceTimeout} integer />
//               )}
//             </SwitchCard>

//             <div className={`mb-2 ${cardCls}`}>
//               <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Max duration</p>
//               <p className="mb-3 mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">Set a maximum call duration.</p>
//               <SliderRow label="Duration limit" value={durationLimit} min={5} max={60} step={1} display={`${durationLimit} min`} onChange={setDurationLimit} integer />
//             </div>

//             <SwitchCard title="Emergency fallback" sub="Transfer the call to a backup number on failure." value={emergencyFallback} onChange={setEmergencyFallback}>
//               {emergencyFallback && (
//                 <input value={emergencyNumber} onChange={(e) => setEmergencyNumber(e.target.value)} placeholder="+919876543210" className={inputCls} />
//               )}
//             </SwitchCard>

//             <div className="rounded-lg border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <button type="button" onClick={() => setAdvancedOpen((v) => !v)} className="flex w-full items-center justify-between gap-2 px-3.5 py-3">
//                 <span className="flex items-center gap-1.5 text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
//                   Advanced <HelpCircle size={11} className="text-zinc-400" />
//                 </span>
//                 {advancedOpen ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
//               </button>
//               {advancedOpen && (
//                 <div className="border-t border-black/[0.06] px-3.5 pb-3.5 pt-3 dark:border-white/[0.06]">
//                   <SliderRow label="Ring duration" value={ringDuration} min={5} max={60} step={1} display={`${ringDuration} s`} onChange={setRingDuration} integer />
//                 </div>
//               )}
//             </div>
//           </Section>

//           {/* POST-CALL DATA EXTRACTION */}
//           <Section icon={BarChart3} title="Post-Call Data Extraction" open={openSections.postcall} onToggle={() => toggleSection("postcall")}>
//             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <div className="flex items-start justify-between gap-3">
//                 <div className="min-w-0 flex-1">
//                   <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Post Call Data Retrieval</p>
//                   <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">Define the information you need to extract from the call.</p>
//                 </div>
//                 <div className="flex shrink-0 items-center gap-2">
//                   <button type="button" onClick={handleCopyExtraction} className={btnGhost}><ClipboardCopy size={12} />Copy</button>
//                   <button type="button" onClick={handlePasteExtraction} className={btnGhost}><ClipboardPaste size={12} />Paste</button>
//                 </div>
//               </div>

//               {extractionFields.length === 0 ? (
//                 <p className="mt-4 text-[12px] text-zinc-500 dark:text-zinc-400">No fields yet. Add one below.</p>
//               ) : (
//                 <div className="mt-4 space-y-2">
//                   {extractionFields.map((field) => {
//                     const typeMeta = EXTRACTION_FIELD_TYPES.find((t) => t.id === field.type);
//                     const TypeIcon = typeMeta?.icon || Equal;
//                     return (
//                       <div key={field.id} className="flex items-center gap-3 rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
//                         <TypeIcon size={14} className="shrink-0 text-zinc-500" />
//                         <div className="min-w-0 flex-1">
//                           <p className="truncate font-mono text-[12.5px] font-medium text-zinc-800 dark:text-zinc-200" title={field.name}>{field.name}</p>
//                           {field.description && (
//                             <p className="mt-0.5 truncate text-[11px] text-indigo-500 dark:text-indigo-400" title={field.description}>{field.description}</p>
//                           )}
//                         </div>
//                         <div className="flex shrink-0 items-center gap-1">
//                           <button
//                             type="button"
//                             onClick={() => openExtractionModal(field.type, field)}
//                             aria-label="Edit field"
//                             className="rounded-md p-1.5 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-700 dark:hover:bg-white/[0.06] dark:hover:text-zinc-200"
//                           >
//                             <Pencil size={13} />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleRemoveExtractionField(field.id)}
//                             aria-label="Delete field"
//                             className="rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500"
//                           >
//                             <Trash2 size={13} />
//                           </button>
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               )}

//               <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">
//                 <div className="relative" ref={addFieldRef}>
//                   <button type="button" onClick={() => setShowAddFieldDropdown((v) => !v)} className={btnGhost}>
//                     <Plus size={12} />Add
//                   </button>
//                   <AnimatePresence>
//                     {showAddFieldDropdown && (
//                       <motion.div
//                         initial={{ opacity: 0, y: 6, scale: 0.98 }}
//                         animate={{ opacity: 1, y: 0, scale: 1 }}
//                         exit={{ opacity: 0, y: 4, scale: 0.98 }}
//                         transition={{ type: "spring", stiffness: 400, damping: 28 }}
//                         className="absolute bottom-full left-0 z-50 mb-2 w-[220px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:border-white/[0.08] dark:bg-[#161618] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
//                       >
//                         {EXTRACTION_FIELD_TYPES.map((type) => {
//                           const Icon = type.icon;
//                           return (
//                             <button key={type.id} type="button" onClick={() => openExtractionModal(type.id)} className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13px] text-zinc-700 transition hover:bg-black/[0.03] dark:text-zinc-300 dark:hover:bg-white/[0.04]">
//                               <Icon size={14} className="text-zinc-500" />
//                               {type.label}
//                             </button>
//                           );
//                         })}
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>

//                 <div className="relative" ref={extractionModelRef}>
//                   <button type="button" onClick={() => setShowExtractionModelDropdown((v) => !v)} className={btnGhost}>
//                     <SlidersHorizontal size={12} className="text-zinc-500" />
//                     {extractionModel}
//                     <ChevronDown size={12} className="text-zinc-400" />
//                   </button>
//                   <AnimatePresence>
//                     {showExtractionModelDropdown && (
//                       <motion.div
//                         initial={{ opacity: 0, y: 6, scale: 0.98 }}
//                         animate={{ opacity: 1, y: 0, scale: 1 }}
//                         exit={{ opacity: 0, y: 4, scale: 0.98 }}
//                         transition={{ type: "spring", stiffness: 400, damping: 28 }}
//                         className="absolute bottom-full right-0 z-50 mb-2 w-[200px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:border-white/[0.08] dark:bg-[#161618] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
//                       >
//                         {EXTRACTION_MODELS.map((m) => (
//                           <button
//                             key={m}
//                             type="button"
//                             onClick={() => { setExtractionModel(m); setShowExtractionModelDropdown(false); }}
//                             className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04] ${
//                               extractionModel === m ? "font-semibold text-cyan-600 dark:text-cyan-400" : "text-zinc-700 dark:text-zinc-300"
//                             }`}
//                           >
//                             {m}
//                             {extractionModel === m && <Check size={13} className="text-cyan-500" />}
//                           </button>
//                         ))}
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               </div>
//             </div>
//           </Section>

//           {/* WEBHOOK SETTINGS */}
//           <Section icon={Webhook} title="Webhook Settings" open={openSections.webhook} onToggle={() => toggleSection("webhook")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Add webhook URLs to receive event notifications when calls are completed.
//             </p>

//             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <input type="text" value={webhookUrl} onChange={(e) => setWebhookUrl(e.target.value)} placeholder="Enter webhook URL" className={inputCls} />
//               <div className="mt-3 grid grid-cols-2 gap-3">
//                 <input type="text" value={webhookHeaderName} onChange={(e) => setWebhookHeaderName(e.target.value)} placeholder="Header name" className={inputCls} />
//                 <input type="text" value={webhookHeaderValue} onChange={(e) => setWebhookHeaderValue(e.target.value)} placeholder="Header value" className={inputCls} />
//               </div>
//               <div className="mt-3 flex items-center justify-between gap-3">
//                 <div className="flex items-center gap-2">
//                   <span className="text-[12px] text-zinc-600 dark:text-zinc-400">Retries</span>
//                   <input type="number" min="0" value={webhookRetries} onChange={(e) => setWebhookRetries(Number(e.target.value))} className={`${inputCls} !w-[80px]`} />
//                 </div>
//                 <button type="button" onClick={handleAddWebhook} className={`${btnPrimary} !px-4 !py-2.5 !text-[13px]`}>
//                   <Plus size={13} />Add
//                 </button>
//               </div>
//             </div>

//             {webhooks.length === 0 ? (
//               <div className="mt-3"><EmptyBox>No webhooks added yet. Add a URL above to get started.</EmptyBox></div>
//             ) : (
//               <div className="mt-3 space-y-2">
//                 {webhooks.map((wh) => (
//                   <div key={wh.id} className="flex items-center justify-between gap-3 rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
//                     <div className="min-w-0 flex-1">
//                       <p className="truncate text-[12px] font-semibold text-zinc-800 dark:text-zinc-200">{wh.url}</p>
//                       <p className="mt-0.5 text-[10px] text-zinc-500">
//                         {Object.keys(wh.headers).length > 0 && `${Object.keys(wh.headers).length} header(s) · `}
//                         Retries: {wh.retries}
//                       </p>
//                     </div>
//                     <button type="button" onClick={() => handleRemoveWebhook(wh.id)} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
//                       <Trash2 size={13} />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </Section>

//           {/* PROMPT VARIABLES */}
//           <div>
//             <Section icon={Variable} title="Prompt Variables" badge={String(promptVars.length)} open={openSections.vars} onToggle={() => toggleSection("vars")}>
//               <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//                 Use these in the system prompt as {"{key}"}, e.g. {"{hospital_name}"}.
//               </p>
//               <div className="space-y-2">
//                 {promptVars.map((v, i) => (
//                   <div key={i} className="flex items-center gap-2">
//                     <input
//                       value={v.key}
//                       onChange={(e) => setPromptVars((prev) => prev.map((x, idx) => (idx === i ? { ...x, key: e.target.value } : x)))}
//                       placeholder="key"
//                       className={`${inputCls} !w-[40%]`}
//                     />
//                     <input
//                       value={v.value}
//                       onChange={(e) => setPromptVars((prev) => prev.map((x, idx) => (idx === i ? { ...x, value: e.target.value } : x)))}
//                       placeholder="value"
//                       className={inputCls}
//                     />
//                     <button type="button" onClick={() => setPromptVars((prev) => prev.filter((_, idx) => idx !== i))} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
//                       <Trash2 size={13} />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//               <button type="button" onClick={() => setPromptVars((prev) => [...prev, { key: "", value: "" }])} className={`${btnGhost} mt-3`}>
//                 <Plus size={12} />Add variable
//               </button>
//             </Section>
//           </div>
//         </div>

//         {/* RIGHT — TEST AGENT */}
//         <div className={`thin-scroll ${mobileTab === "test" ? "flex" : "hidden"} h-full min-h-0 flex-col ${testStatus === "idle" ? "overflow-y-auto pb-4" : "overflow-hidden"} rounded-xl border border-black/[0.06] bg-white lg:flex dark:border-white/[0.08] dark:bg-[#101012]`}>
//           <div className="flex shrink-0 items-center justify-between border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
//             <div className="flex items-center gap-2">
//               <Mic size={13} className="text-cyan-500" />
//               <span className="text-xs font-semibold">Test Agent</span>
//               <HelpCircle size={12} className="text-cyan-500" />
//             </div>
//             <div className="flex items-center gap-2">
//               {testStatus === "live" && (
//                 <div className="flex items-center gap-2 text-[11px] font-medium text-zinc-500">
//                   <span className="relative flex h-2 w-2">
//                     <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
//                     <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
//                   </span>
//                   {formatElapsed(testElapsed)}
//                 </div>
//               )}
//             </div>
//           </div>

//           <div ref={audioContainerRef} className="hidden" />

//           {testStatus === "idle" ? (
//             <>
//               {/* Idle panel (same on mobile and desktop) */}
//               <div className="flex flex-col items-center px-5 py-10 text-center">
//                 <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-cyan-500/20 bg-cyan-500/[0.03]">
//                   <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/[0.08]">
//                     <Mic size={22} className="text-cyan-500" />
//                   </div>
//                 </div>
//                 <h4 className="mt-5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">Test your agent</h4>
//                 <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">Run a live call to test your agent's voice, prompt, and functions.</p>

//                 {!createdAgent && !isEditMode && (
//                   <p className="mt-3 text-[11px] text-amber-500">Save the agent first to enable testing.</p>
//                 )}

//                 <div className="mt-5 flex w-full items-start gap-2 rounded-lg border border-cyan-500/20 bg-cyan-500/[0.04] px-3 py-2.5 text-left">
//                   <HelpCircle size={12} className="mt-0.5 shrink-0 text-cyan-500 dark:text-cyan-400" />
//                   <p className="text-[11px] leading-relaxed text-cyan-700 dark:text-cyan-300">Please note memory is not supported in Webcall.</p>
//                 </div>

//                 {testError && (
//                   <p className="mt-3 w-full whitespace-pre-wrap rounded-lg border border-red-500/20 bg-red-500/[0.05] px-3 py-2 text-left text-[11px] text-red-500">
//                     {testError}
//                   </p>
//                 )}

//                 <button type="button" onClick={handleStartTest} className={`${btnPrimary} mt-5 !px-6 !py-2.5`}>
//                   <Mic size={13} /> Start Test
//                 </button>
//               </div>
//             </>
//           ) : (
//             <div className="flex min-h-0 flex-1 flex-col px-5 py-4" style={{ containerType: "size" }}>
//               <div className="flex shrink-0 flex-col items-center text-center">
//                 <CallVoiceOrb
//                   roomRef={roomRef}
//                   speaking={agentSpeaking}
//                   muted={testMuted}
//                   status={testStatus}
//                   theme={theme}
//                 />
//                 <h4 className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
//                   {testStatus === "connecting"
//                     ? "Connecting..."
//                     : testStatus === "ending"
//                       ? "Ending call..."
//                       : !testReady
//                         ? "Waiting for agent..."
//                         : agentSpeaking
//                           ? "Agent is speaking"
//                           : testMuted
//                             ? "Microphone muted"
//                             : "Listening..."}
//                 </h4>
//                 {testSession?.session_id && (
//                   <p className="mt-1 text-[10px] text-zinc-500">Session {testSession.session_id.slice(0, 8)}…</p>
//                 )}
//               </div>

//               <div className="mt-3 flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-black/[0.08] dark:border-white/[0.08]">
//                 <div className="border-b border-black/[0.06] px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-white/[0.06]">
//                   Live Transcript
//                 </div>
//                 <div className="thin-scroll min-h-0 flex-1 space-y-2 overflow-y-auto p-3">
//                   {testTranscript.length === 0 ? (
//                     <p className="text-[12px] text-zinc-500">Transcript will appear here as you talk.</p>
//                   ) : (
//                     testTranscript.map((line) => {
//                       const isAgent = line.role !== "user";
//                       return (
//                         <div key={line.id} className={`flex ${isAgent ? "justify-start" : "justify-end"}`}>
//                           <div
//                             className={`max-w-[85%] rounded-lg px-3 py-2 text-[12px] leading-snug transition-opacity ${
//                               isAgent
//                                 ? "bg-black/[0.05] text-zinc-800 dark:bg-white/[0.06] dark:text-zinc-200"
//                                 : "bg-cyan-500/[0.12] text-cyan-800 dark:text-cyan-200"
//                             } ${line.final ? "" : "italic opacity-60"}`}
//                           >
//                             {line.text}
//                             {line.interrupted && (
//                               <span className="ml-1.5 text-[10px] not-italic text-zinc-400">(interrupted)</span>
//                             )}
//                           </div>
//                         </div>
//                       );
//                     })
//                   )}
//                   <div ref={transcriptEndRef} />
//                 </div>
//               </div>

//               <div className="mt-3 flex shrink-0 items-center justify-center gap-3">
//                 <button
//                   type="button"
//                   onClick={handleToggleMute}
//                   disabled={testStatus !== "live"}
//                   className={`flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition disabled:opacity-50 ${
//                     testMuted
//                       ? "border-red-500/40 bg-red-500/[0.08] text-red-500"
//                       : "border-black/[0.08] bg-white text-zinc-700 hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]"
//                   }`}
//                 >
//                   {testMuted ? <MicOff size={13} /> : <Mic size={13} />}
//                   {testMuted ? "Unmute" : "Mute"}
//                 </button>
//                 <button
//                   type="button"
//                   onClick={handleEndTest}
//                   disabled={testStatus === "ending"}
//                   className="flex items-center gap-2 rounded-lg bg-red-500 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-red-400 disabled:opacity-60"
//                 >
//                   <PhoneOff size={13} /> End Call
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* END-OF-CALL FEEDBACK FORM */}
//       {feedbackTarget && (
//         <EndCallFeedback
//           target={feedbackTarget}
//           onClose={() => setFeedbackTarget(null)}
//         />
//       )}

//       {/* MODALS (add + edit share the same modals; `initial` pre-fills them in edit mode) */}
//       {activeModal === "end_call" && (
//         <EndCallModal key={editingFn?.id || "new"} initial={editingFn} saving={fnSaving} error={fnError} onClose={closeFunctionModal} onAddFunction={modalSaveHandler} />
//       )}
//       {activeModal === "transfer_call" && (
//         <TransferCallModal key={editingFn?.id || "new"} initial={editingFn} saving={fnSaving} error={fnError} onClose={closeFunctionModal} onAddFunction={modalSaveHandler} />
//       )}
//       {activeModal === "press_digit" && (
//         <IVRModal key={editingFn?.id || "new"} initial={editingFn} saving={fnSaving} error={fnError} onClose={closeFunctionModal} onAddFunction={modalSaveHandler} />
//       )}
//       {activeModal === "custom_function" && (
//         <CustomFunctionModal key={editingFn?.id || "new"} initial={editingFn} saving={fnSaving} error={fnError} onClose={closeFunctionModal} onAddFunction={modalSaveHandler} />
//       )}

//       {detachTarget && (
//         <DeleteFunctionModal
//           name={detachTarget.name}
//           detach
//           deleting={Boolean(fnBusyId || fnSaving || isSaving)}
//           onCancel={() => setDetachTarget(null)}
//           onConfirm={handleConfirmDetach}
//         />
//       )}

//       {deleteTarget && (
//         <DeleteFunctionModal
//           name={deleteTarget.name}
//           deleting={fnBusyId === deleteTarget.id}
//           onCancel={() => setDeleteTarget(null)}
//           onConfirm={handleConfirmDelete}
//         />
//       )}

//       {extractionModal && (
//         <ExtractionFieldModal
//           key={extractionModal.field?.id || `new-${extractionModal.type}`}
//           type={extractionModal.type}
//           initial={extractionModal.field}
//           existingNames={extractionFields
//             .filter((f) => f.id !== extractionModal.field?.id)
//             .map((f) => String(f.name || "").trim().toLowerCase())}
//           onClose={closeExtractionModal}
//           onSave={handleSaveExtractionField}
//         />
//       )}

//       {showVoicePicker && (
//         <VoicePickerModal
//           current={voice}
//           voices={availableVoices}
//           loading={catalogLoading}
//           error={catalogError}
//           accents={catalog.accents}
//           accent={accent}
//           language={selectedLanguage}
//           languages={catalog.languages}
//           onAccentChange={handleAccentSelect}
//           onClose={() => setShowVoicePicker(false)}
//           onSelect={(v) => { setVoice(v); setShowVoicePicker(false); }}
//         />
//       )}
//     </div>
//   );
// }

// // ============================================================
// // FUNCTION MODALS
// // ============================================================

// const modalInput =
//   "h-10 w-full rounded-lg border border-black/[0.10] bg-white px-3 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.10] dark:bg-[#0f0f11] dark:text-zinc-200 dark:placeholder:text-zinc-600 dark:focus:border-cyan-500/50";
// const modalTextarea =
//   "w-full resize-none rounded-lg border border-black/[0.10] bg-white px-3 py-2.5 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.10] dark:bg-[#0f0f11] dark:text-zinc-200 dark:placeholder:text-zinc-600 dark:focus:border-cyan-500/50";

// function ModalShell({ title, subtitle, onClose, onSave, saveLabel = "Add Function", maxWidth = "max-w-[560px]", isEdit = false, saving = false, error = "", children }) {
//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
//       <div className={`flex max-h-[90vh] w-full ${maxWidth} flex-col overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-2xl dark:border-white/[0.08] dark:bg-[#18181b]`}>
//         <div className="flex items-start justify-between border-b border-black/[0.08] px-5 py-4 dark:border-white/[0.08]">
//           <div>
//             <h2 className="flex items-center gap-2 text-[18px] font-semibold text-zinc-900 dark:text-zinc-100">
//               {title}
//               {isEdit && <HelpCircle size={14} className="text-zinc-400" />}
//             </h2>
//             {subtitle && <p className="mt-1 text-[12px] text-zinc-500 dark:text-zinc-400">{subtitle}</p>}
//           </div>
//           <button onClick={onClose} className="text-xl text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200">×</button>
//         </div>
//         {error && (
//           <div role="alert" className="mx-5 mt-4 flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/[0.08] px-3 py-2.5 text-[12px] text-red-600 dark:text-red-400">
//             <Info size={14} className="mt-px shrink-0" />
//             <span className="min-w-0 flex-1 break-words">{error}</span>
//           </div>
//         )}
//         <div className="thin-scroll flex-1 space-y-4 overflow-y-auto p-5">{children}</div>
//         <div className="flex justify-end gap-2 border-t border-black/[0.08] px-5 py-3.5 dark:border-white/[0.08]">
//           <button onClick={onClose} className="rounded-lg border border-black/[0.08] px-4 py-2 text-[13px] text-zinc-600 hover:bg-black/[0.04] dark:border-white/[0.08] dark:text-zinc-400 dark:hover:bg-white/[0.05]">Cancel</button>
//           <button onClick={onSave} disabled={saving} className="rounded-lg bg-cyan-500 px-5 py-2 text-[13px] font-semibold text-white hover:bg-cyan-400 disabled:opacity-60 dark:text-slate-950">
//             {saving ? "Saving..." : saveLabel}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function MField({ label, required, children }) {
//   return (
//     <div>
//       <label className="mb-2 block text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">
//         {label} {required && <span className="text-red-400">*</span>}
//       </label>
//       {children}
//     </div>
//   );
// }

// function EndCallModal({ initial, saving, error, onClose, onAddFunction }) {
//   const isEdit = Boolean(initial);
//   const [formError, setFormError] = useState("");
//   const initCfg = asObj(initial?.configuration);
//   const [name, setName] = useState(initial?.name || "end_call");
//   const [description, setDescription] = useState(initial?.description || "");
//   const [executionMessage, setExecutionMessage] = useState(initCfg.execution_message || "");
//   const [onHold, setOnHold] = useState(Boolean(initCfg.on_hold));

//   const handleSave = () => {
//     setFormError("");
//     if (!name.trim()) return setFormError("Function name is required.");
//     if (!description.trim()) return setFormError("Description is required.");
//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "end_call",
//       description: description.trim(),
//       enabled: true,
//       configuration: {
//         ...(executionMessage.trim() ? { execution_message: executionMessage.trim() } : {}),
//         on_hold: onHold,
//       },
//     });
//   };

//   return (
//     <ModalShell
//       title={isEdit ? "Edit End Call" : "End Call"}
//       subtitle={isEdit ? "Update when the agent should end the call." : "Define when the agent should end the call."}
//       onClose={onClose}
//       onSave={handleSave}
//       saveLabel={isEdit ? "Save" : "Add Function"}
//       isEdit={isEdit}
//       saving={saving}
//       error={formError || error}
//     >
//       <MField label="Name" required>
//         <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
//       </MField>
//       <MField label="Description" required>
//         <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} placeholder="Describe when the assistant should call this function." className={`${modalTextarea} min-h-[106px]`} />
//       </MField>
//       <MField label="Execution Message">
//         <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while this function executes" className={modalInput} />
//       </MField>
//       <SwitchCard
//         title={<span className="flex items-center gap-1.5">On hold <HelpCircle size={11} className="text-zinc-400" /></span>}
//         sub="End the call when the participant puts it on hold."
//         value={onHold}
//         onChange={setOnHold}
//       />
//     </ModalShell>
//   );
// }

// function TransferCallModal({ initial, saving, error, onClose, onAddFunction }) {
//   const isEdit = Boolean(initial);
//   const [formError, setFormError] = useState("");
//   const initCfg = asObj(initial?.configuration);
//   const DYN_MARKER = "\n\nDynamic transfer instruction: ";
//   const [initDescription, initDynamicPrompt] = String(initial?.description || "Transfer the call to a human agent").split(DYN_MARKER);

//   const [name, setName] = useState(initial?.name || "transfer_call");
//   const [description, setDescription] = useState(initDescription);
//   const [executionMessage, setExecutionMessage] = useState(initCfg.execution_message || "");
//   const [transferMode, setTransferMode] = useState(initCfg.transfer_mode || "cold_transfer");
//   const [transferTo, setTransferTo] = useState(initCfg.transfer_to || "static");
//   const [phoneNumber, setPhoneNumber] = useState(initCfg.phone_number || "");
//   const [selectedCountry, setSelectedCountry] = useState(
//     COUNTRIES.find((c) => c.code === initCfg.country_code) || COUNTRIES[0]
//   );
//   const [prompt, setPrompt] = useState(initDynamicPrompt || "");
//   const [onHoldMusic, setOnHoldMusic] = useState(initCfg.on_hold_music !== false);

//   const handleSave = () => {
//     setFormError("");
//     if (!name.trim()) return setFormError("Function name is required.");
//     if (transferTo === "static") {
//       if (!phoneNumber.trim()) return setFormError("Please enter a phone number.");
//       if (!/^\d{6,15}$/.test(phoneNumber)) return setFormError("Enter a valid phone number (digits only).");
//     }
//     if (transferTo === "dynamic" && !prompt.trim()) return setFormError("Please enter a prompt.");

//     const finalDescription =
//       transferTo === "dynamic"
//         ? `${description.trim()}\n\nDynamic transfer instruction: ${prompt.trim()}`.slice(0, 1000)
//         : description.trim();

//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "transfer_call",
//       description: finalDescription,
//       enabled: true,
//       configuration: {
//         on_hold_music: onHoldMusic,
//         execution_message: executionMessage.trim() || null,
//         transfer_mode: transferMode,
//         transfer_to: transferTo,
//         country_code: selectedCountry.code,
//         ...(transferTo === "static" ? { phone_number: phoneNumber } : {}),
//       },
//     });
//   };

// const segBtn = (active) =>
//   `rounded-md px-4 py-2 text-[12px] font-semibold ${active ? "bg-white text-zinc-900 shadow-sm dark:bg-[#252529] dark:text-zinc-100 dark:shadow-none" : "text-zinc-500"}`;

//   return (
//     <ModalShell title={isEdit ? "Edit Transfer Call" : "Transfer Call"} onClose={onClose} onSave={handleSave} saveLabel="Save" maxWidth="max-w-[720px]" isEdit={isEdit} saving={saving} error={formError || error}>
//       <div className="grid grid-cols-[1fr_auto] items-end gap-4">
//         <MField label="Name" required>
//           <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
//         </MField>
//         <label className="mb-2 flex items-center gap-2 text-[13px] text-zinc-700 dark:text-zinc-300">
//           <input type="checkbox" checked={onHoldMusic} onChange={(e) => setOnHoldMusic(e.target.checked)} className="h-4 w-4 accent-cyan-500" />
//           On Hold Music
//         </label>
//       </div>

//       <MField label="Description">
//         <textarea value={description} maxLength={900} onChange={(e) => setDescription(e.target.value)} rows={2} className={modalTextarea} />
//       </MField>

//       <MField label="Execution Message">
//         <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while transferring" className={modalInput} />
//       </MField>

//       <MField label="Transfer Mode">
//         <div className="inline-flex rounded-lg border border-black/[0.08] bg-zinc-100 p-0.5 dark:border-white/[0.08] dark:bg-[#0b0b0d]">
//           <button type="button" onClick={() => setTransferMode("cold_transfer")} className={segBtn(transferMode === "cold_transfer")}>Cold Transfer</button>
//           <button type="button" onClick={() => setTransferMode("warm_transfer")} className={segBtn(transferMode === "warm_transfer")}>Warm Transfer</button>
//         </div>
//       </MField>

//       <MField label="Transfer To">
//         <div className="mb-3 inline-flex rounded-lg border border-black/[0.08] bg-zinc-100 p-0.5 dark:border-white/[0.08] dark:bg-[#0b0b0d]">
//           {["static", "dynamic"].map((t) => (
//             <button key={t} type="button" onClick={() => setTransferTo(t)} className={`${segBtn(transferTo === t)} capitalize`}>{t}</button>
//           ))}
//         </div>

//         {transferTo === "static" ? (
//           <div className="flex h-10 overflow-hidden rounded-lg border border-black/[0.10] bg-white dark:border-white/[0.10] dark:bg-[#0b0b0d]">
//             <select
//               value={selectedCountry.iso}
//               onChange={(e) => setSelectedCountry(COUNTRIES.find((c) => c.iso === e.target.value))}
//               className="w-[125px] shrink-0 border-r border-black/[0.08] bg-white px-3 text-[12px] text-zinc-700 outline-none dark:border-white/[0.08] dark:bg-[#0b0b0d] dark:text-zinc-300"
//             >
//               {COUNTRIES.map((c) => (<option key={c.iso} value={c.iso}>{c.iso} {c.code}</option>))}
//             </select>
//             <input
//               type="tel"
//               value={phoneNumber}
//               maxLength={15}
//               onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 15))}
//               placeholder="Enter destination number"
//               className="min-w-0 flex-1 bg-transparent px-3 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 dark:text-zinc-200 dark:placeholder:text-zinc-600"
//             />
//           </div>
//         ) : (
//           <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Ask the user which number to transfer to" rows={4} className={modalTextarea} />
//         )}
//       </MField>
//     </ModalShell>
//   );
// }

// function IVRModal({ initial, saving, error, onClose, onAddFunction }) {
//   const isEdit = Boolean(initial);
//   const [formError, setFormError] = useState("");
//   const initCfg = asObj(initial?.configuration);
//   const [name, setName] = useState(initial?.name || "press_digit");
//   const [description, setDescription] = useState(initial ? initial.description || "" : "Press a digit to navigate the IVR menu");
//   const [digit, setDigit] = useState(initCfg.digit || "1");
//   const [pauseDetectionDelay, setPauseDetectionDelay] = useState(initCfg.pause_detection_delay_ms ?? 1000);

//   const handleSave = () => {
//     setFormError("");
//     if (!name.trim()) return setFormError("Function name is required.");
//     if (!/^[0-9*#]$/.test(digit)) return setFormError("Digit must be a single character: 0-9, * or #.");
//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "press_digit",
//       description: description.trim(),
//       enabled: true,
//       configuration: {
//         digit,
//         pause_detection_delay_ms: Math.min(60000, Math.max(0, Number(pauseDetectionDelay) || 0)),
//       },
//     });
//   };

//   return (
//     <ModalShell
//       title={isEdit ? "Edit IVR / Press Digit" : "IVR / Press Digit"}
//       subtitle="Configure the digit-press IVR navigation function."
//       onClose={onClose}
//       onSave={handleSave}
//       saveLabel={isEdit ? "Save" : "Add Function"}
//       isEdit={isEdit}
//       saving={saving}
//       error={formError || error}
//     >
//       <MField label="Name" required>
//         <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
//       </MField>
//       <MField label="Description">
//         <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} rows={2} className={modalTextarea} />
//       </MField>
//       <div className="rounded-lg border border-black/[0.08] bg-zinc-50 p-4 dark:border-white/[0.08] dark:bg-[#1b1b1e]">
//         <p className="mb-4 text-[12px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Press Digit Config</p>
//         <MField label="Digit" required>
//           <input value={digit} maxLength={1} onChange={(e) => setDigit(e.target.value.slice(0, 1))} className={`${modalInput} !w-[80px] text-center`} />
//         </MField>
//         <div className="mt-4">
//           <MField label="Pause Detection Delay (ms)">
//             <input type="number" min="0" max="60000" value={pauseDetectionDelay} onChange={(e) => setPauseDetectionDelay(e.target.value)} className={modalInput} />
//           </MField>
//         </div>
//         <p className="mt-2 text-[11px] text-zinc-500">How long the agent waits after speaking before pressing a digit. Default: 1000ms.</p>
//       </div>
//     </ModalShell>
//   );
// }

// function CustomFunctionModal({ initial, saving, error, onClose, onAddFunction }) {
//   const isEdit = Boolean(initial);
//   const [formError, setFormError] = useState("");
//   const initCfg = asObj(initial?.configuration);
//   const [functionType, setFunctionType] = useState(initCfg.function_type || "custom");
//   const [method, setMethod] = useState(initCfg.method || "POST");
//   const [name, setName] = useState(initial?.name || "");
//   const [description, setDescription] = useState(initial?.description || "");
//   const [url, setUrl] = useState(initCfg.url || "");
//   const [executionMessage, setExecutionMessage] = useState(initCfg.execution_message || "");

//   const handleSave = () => {
//     setFormError("");
//     if (!name.trim()) return setFormError("Function name is required.");
//     if (!description.trim()) return setFormError("Description is required.");
//     if (functionType === "custom" && !url.trim()) return setFormError("Please enter the API URL.");

//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "custom_function",
//       description: description.trim(),
//       enabled: true,
//       configuration: {
//         function_type: functionType,
//         ...(functionType === "custom" ? { method, url: url.trim() } : {}),
//         ...(executionMessage.trim() ? { execution_message: executionMessage.trim() } : {}),
//       },
//     });
//   };

//   const typeBtn = (active) =>
//   `rounded-lg border px-4 py-2 text-[12px] font-semibold ${active ? "border-cyan-400 bg-cyan-400 text-slate-950" : "border-black/[0.10] text-zinc-600 dark:border-white/[0.10] dark:text-zinc-400"}`;

//   return (
//     <ModalShell
//       title={`${isEdit ? "Edit " : ""}${functionType === "custom" ? "Custom Function" : "Client Function"}`}
//       subtitle="Configure endpoint details and execution options."
//       onClose={onClose}
//       onSave={handleSave}
//       saveLabel="Save"
//       maxWidth="max-w-[720px]"
//       isEdit={isEdit}
//       saving={saving}
//       error={formError || error}
//     >
//       <div className="flex gap-2">
//         <button type="button" onClick={() => setFunctionType("custom")} className={typeBtn(functionType === "custom")}>Custom</button>
//         <button type="button" onClick={() => setFunctionType("client")} className={typeBtn(functionType === "client")}>Client Function</button>
//       </div>

//       <MField label="Name" required>
//         <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} placeholder="Enter function name" className={modalInput} />
//       </MField>
//       <MField label="Description" required>
//         <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Describe what this function does" className={modalTextarea} />
//       </MField>

//       {functionType === "custom" && (
//         <MField label="API Endpoint">
//           <div className="flex gap-2">
//             <select value={method} onChange={(e) => setMethod(e.target.value)} className="h-10 w-[150px] rounded-lg border border-black/[0.10] bg-white px-3 text-[12px] text-zinc-700 outline-none dark:border-white/[0.10] dark:bg-[#0b0b0d] dark:text-zinc-300">
//               {["GET", "POST", "PUT", "PATCH", "DELETE"].map((m) => (<option key={m}>{m}</option>))}
//             </select>
//             <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://api.example.com/endpoint" className={`${modalInput} flex-1`} />
//           </div>
//         </MField>
//       )}

//       <MField label="Execution Message">
//         <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while this function executes" className={modalInput} />
//       </MField>
//     </ModalShell>
//   );
// }

// // ============================================================
// // POST-CALL DATA EXTRACTION POPUP (Text / Selector / Yes-No / Number)
// // ============================================================
// const EXTRACTION_MODAL_PLACEHOLDERS = {
//   text: { name: "customer_name", description: "What is the customer's name?" },
//   selector: { name: "customer_type", description: "What type of customer is the user?" },
//   yes_no: { name: "appointment_booked", description: "Did the user book an appointment? This should be a yes/no question." },
//   number: { name: "user_age", description: "What is the user's age? This should be a numeric value." },
// };

// // Rows of inputs with a remove (x) button and a "+ Add" button (used for Choices and Format Examples)
// function ExtractionListEditor({ items, onChange, placeholder }) {
//   return (
//     <div className="space-y-2">
//       {items.map((value, i) => (
//         <div key={i} className="flex items-center gap-2">
//           <input
//             value={value}
//             onChange={(e) => onChange(items.map((x, idx) => (idx === i ? e.target.value : x)))}
//             placeholder={`${placeholder} ${i + 1}`}
//             className={`${modalInput} flex-1`}
//           />
//           <button
//             type="button"
//             aria-label="Remove"
//             onClick={() => onChange(items.filter((_, idx) => idx !== i))}
//             className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-700 dark:hover:bg-white/[0.06] dark:hover:text-zinc-200"
//           >
//             <X size={15} />
//           </button>
//         </div>
//       ))}
//       <button type="button" onClick={() => onChange([...items, ""])} className={btnGhost}>
//         <Plus size={12} /> Add
//       </button>
//     </div>
//   );
// }

// function ExtractionFieldModal({ type, initial, existingNames = [], onClose, onSave }) {
//   const meta = EXTRACTION_FIELD_TYPES.find((t) => t.id === type);
//   const TypeIcon = meta?.icon || Equal;
//   const ph = EXTRACTION_MODAL_PLACEHOLDERS[type] || EXTRACTION_MODAL_PLACEHOLDERS.text;

//   const [name, setName] = useState(initial?.name || "");
//   const [description, setDescription] = useState(initial?.description || "");
//   const [choices, setChoices] = useState(() => (initial?.choices?.length ? [...initial.choices] : [""]));
//   const [examples, setExamples] = useState(() => (Array.isArray(initial?.examples) ? [...initial.examples] : []));
//   const [error, setError] = useState("");

//   const clean = (list) => list.map((x) => String(x).trim()).filter(Boolean);

//   const handleSave = () => {
//     setError("");
//     const trimmed = name.trim();
//     if (!trimmed) return setError("Name is required.");
//     if (existingNames.includes(trimmed.toLowerCase())) return setError(`A field named "${trimmed}" already exists.`);
//     const cleanChoices = clean(choices);
//     if (type === "selector" && cleanChoices.length === 0) return setError("Add at least one choice.");
//     onSave({
//       type,
//       name: trimmed,
//       description: description.trim(),
//       choices: type === "selector" ? cleanChoices : [],
//       examples: type === "text" ? clean(examples) : [],
//     });
//   };

//   return (
//     <ModalShell
//       title={
//         <span className="flex items-center gap-2">
//           <TypeIcon size={16} className="text-zinc-500" />
//           {meta?.label || "Field"}
//         </span>
//       }
//       onClose={onClose}
//       onSave={handleSave}
//       saveLabel="Save"
//       maxWidth="max-w-[480px]"
//       error={error}
//     >
//       <MField label="Name">
//         <input
//           value={name}
//           maxLength={100}
//           onChange={(e) => setName(e.target.value)}
//           placeholder={ph.name}
//           className={`${modalInput} font-mono`}
//         />
//       </MField>

//       <MField label="Description">
//         <textarea
//           value={description}
//           maxLength={500}
//           onChange={(e) => setDescription(e.target.value)}
//           placeholder={ph.description}
//           rows={3}
//           className={`${modalTextarea} min-h-[96px]`}
//         />
//       </MField>

//       {type === "selector" && (
//         <MField label="Choices">
//           <ExtractionListEditor items={choices} onChange={setChoices} placeholder="Choice" />
//         </MField>
//       )}

//       {type === "text" && (
//         <MField label="Format Examples (Optional)">
//           <ExtractionListEditor items={examples} onChange={setExamples} placeholder="Example" />
//         </MField>
//       )}
//     </ModalShell>
//   );
// }

// // ============================================================
// // SMALL UI COMPONENTS
// // ============================================================

// function EmptyBox({ children }) {
//   return (
//     <div className="rounded-lg border border-dashed border-black/[0.12] px-4 py-5 text-center text-[12px] leading-relaxed text-zinc-500 dark:border-white/[0.10] dark:text-zinc-400">
//       {children}
//     </div>
//   );
// }

// function Label({ children }) {
//   return (
//     <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
//       {children}
//       <HelpCircle size={11} className="text-zinc-400" />
//     </p>
//   );
// }

// function DeleteFunctionModal({ name, deleting, onCancel, onConfirm, detach = false }) {
//   return (
//     <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-4" onClick={deleting ? undefined : onCancel}>
//       <div
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="delete-function-title"
//         onClick={(e) => e.stopPropagation()}
//         className="w-full max-w-[440px] rounded-xl border border-black/[0.08] bg-white p-6 shadow-2xl dark:border-white/[0.08] dark:bg-[#18181b]"
//       >
//         <div className="flex items-start justify-between gap-4">
//           <h2 id="delete-function-title" className="text-[18px] font-semibold text-zinc-900 dark:text-zinc-100">Delete Function</h2>
//           <button
//             type="button"
//             aria-label="Close"
//             onClick={onCancel}
//             disabled={deleting}
//             className="rounded-md p-1 text-zinc-500 transition hover:bg-black/[0.05] hover:text-zinc-900 disabled:opacity-50 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
//           >
//             <X size={17} />
//           </button>
//         </div>
//         <p className="mt-4 break-words text-[13px] text-zinc-600 dark:text-zinc-400">
//           {detach
//             ? `Delete "${name}" from this agent? Save Changes to apply.`
//             : `Permanently delete the shared function "${name}" from the organization? This action cannot be undone. Functions assigned to any agent cannot be deleted.`}
//         </p>
//         <div className="mt-6 flex justify-end gap-2.5">
//           <button
//             type="button"
//             onClick={onCancel}
//             disabled={deleting}
//             className="rounded-lg border border-black/[0.10] bg-white px-4 py-2 text-[13px] font-semibold text-zinc-700 transition hover:bg-black/[0.03] disabled:opacity-50 dark:border-white/[0.10] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.05]"
//           >
//             Cancel
//           </button>
//           <button
//             type="button"
//             onClick={onConfirm}
//             disabled={deleting}
//             className="flex items-center gap-2 rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-[13px] font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-60 dark:border-red-500/30 dark:bg-red-500/[0.10] dark:text-red-400 dark:hover:bg-red-500/[0.18]"
//           >
//             <Trash2 size={14} />
//             {deleting ? "Deleting..." : "Delete"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Toggle: the knob is pinned with left-0 so it always stays INSIDE the track
// // (previously it had no left offset, so the browser centered it and it overflowed when ON).
// function Switch({ value, onChange, size = "md" }) {
//   const small = size === "sm";
//   return (
//     <button
//       type="button"
//       role="switch"
//       aria-checked={Boolean(value)}
//       onClick={() => onChange(!value)}
//       className={`relative inline-flex shrink-0 items-center rounded-full transition-colors ${small ? "h-[22px] w-10" : "h-6 w-11"} ${value ? "bg-cyan-500" : "bg-zinc-300 dark:bg-zinc-600"}`}
//     >
//       <span
//         className={`pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-white shadow-sm transition-transform ${small ? "h-[18px] w-[18px]" : "h-5 w-5"} ${
//           value ? (small ? "translate-x-[20px]" : "translate-x-[22px]") : "translate-x-[2px]"
//         }`}
//       />
//     </button>
//   );
// }

// function SwitchCard({ title, sub, value, onChange, children }) {
//   return (
//     <div className={`mb-2 ${cardCls}`}>
//       <div className="flex items-center justify-between gap-3">
//         <div className="min-w-0 flex-1">
//           <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{title}</p>
//           <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">{sub}</p>
//         </div>
//         <Switch value={value} onChange={onChange} />
//       </div>
//       {children && <div className="mt-3 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">{children}</div>}
//     </div>
//   );
// }

// function SliderRow({ label, value, min, max, step, display, onChange, integer }) {
//   const pct = ((value - min) / (max - min)) * 100;
//   return (
//     <div className="mb-4">
//       <div className="mb-2 flex items-center justify-between">
//         <span className="text-[12px] font-medium text-zinc-700 dark:text-zinc-300">{label}</span>
//         <span className="text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">{display}</span>
//       </div>
//       <input
//         type="range" min={min} max={max} step={step} value={value}
//         onChange={(e) => onChange(integer ? parseInt(e.target.value, 10) : parseFloat(e.target.value))}
//         className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-cyan-500 dark:bg-zinc-800"
//         style={{ background: gradient(pct) }}
//       />
//     </div>
//   );
// }

// function AIProviderSettings({ temperature, onTemperatureChange, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[360px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       <div className="border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
//         <h3 className="text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">AI Provider Settings</h3>
//         <p className="mt-0.5 text-[11px] text-zinc-500">Configure response behavior.</p>
//       </div>
//       <div className="p-4">
//         <SliderRow label="Temperature" value={temperature} min={0} max={1} step={0.1} display={temperature.toFixed(1)} onChange={onTemperatureChange} />
//       </div>
//     </div>
//   );
// }

// function ToggleMenu({ selected, onSelect, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[180px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       {["Enable", "Disable"].map((option) => (
//         <button key={option} onClick={() => onSelect(option)} className={`flex w-full items-center gap-2 px-4 py-2.5 text-left text-[13px] ${selected === option ? "bg-cyan-500/[0.08] font-semibold text-cyan-600 dark:text-cyan-400" : "font-medium text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
//           <Check size={13} className={selected === option ? "text-cyan-500 dark:text-cyan-400" : "text-transparent"} />
//           {option}
//         </button>
//       ))}
//     </div>
//   );
// }

// function TimezonePicker({ current, onSelect, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 max-h-[280px] w-[240px] overflow-y-auto rounded-xl border border-black/[0.08] bg-white shadow-xl lg:left-auto lg:right-0 dark:border-white/[0.08] dark:bg-[#15161a]">
//       {TIMEZONES.map((tz) => (
//         <button key={tz} onClick={() => { onSelect(tz); onClose(); }} className={`flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] ${current === tz ? "bg-cyan-500/[0.08] font-semibold text-cyan-600 dark:text-cyan-400" : "font-medium text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
//           {current === tz && <Check size={11} className="text-cyan-500" />}
//           {tz}
//         </button>
//       ))}
//     </div>
//   );
// }

// function AccentPanel({ accents, languages, current, selectedLanguage, onSelect, onLanguageSelect, loading, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   const selectedAccent = accents.find((item) => item.id === current);
//   const allowedLanguages = selectedAccent?.languages || languages.map((item) => item.id);
//   // "Auto Detect" is always the first option; selecting any option deselects the others
//   const languageOptions = [
//     { id: AUTO_LANGUAGE_ID, label: AUTO_LANGUAGE_LABEL },
//     ...languages.filter((item) => item.id !== AUTO_LANGUAGE_ID && allowedLanguages.includes(item.id)),
//   ];
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 max-h-[400px] w-[290px] max-w-[calc(100vw-2rem)] overflow-y-auto lg:left-auto lg:right-0 rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       <div className="border-b border-black/[0.06] p-3 dark:border-white/[0.06]">
//         <p className="mb-2 text-[11px] font-semibold text-zinc-500">ACCENT</p>
//         {loading ? (
//           <p className="text-xs text-zinc-500">Loading catalog...</p>
//         ) : accents.length ? (
//           <div className="flex flex-wrap gap-1.5">
//             {accents.map((item) => (
//               <button type="button" key={item.id} onClick={() => onSelect(item.id)} className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium ${current === item.id ? "bg-cyan-500 text-white" : "bg-black/[0.04] text-zinc-600 dark:bg-white/[0.05] dark:text-zinc-400"}`}>
//                 {item.label}
//               </button>
//             ))}
//           </div>
//         ) : (
//           <p className="text-xs text-amber-600">No accents returned by /catalog.</p>
//         )}
//       </div>
//       <div className="p-3">
//         <p className="mb-2 text-[11px] font-semibold text-zinc-500">LANGUAGE</p>
//         {languageOptions.map((item) => (
//           <button type="button" key={item.id} onClick={() => onLanguageSelect(item.id)} className={`mb-1 flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[12px] ${selectedLanguage === item.id ? "border-cyan-500/40 bg-cyan-500/[0.05] text-cyan-600 dark:text-cyan-400" : "border-black/[0.06] text-zinc-700 dark:border-white/[0.08] dark:text-zinc-300"}`}>
//             <span className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border ${selectedLanguage === item.id ? "border-cyan-500 bg-cyan-500" : "border-zinc-300 dark:border-zinc-600"}`}>
//               {selectedLanguage === item.id && <Check size={9} className="text-white" strokeWidth={3} />}
//             </span>
//             {item.label}
//           </button>
//         ))}
//         {!loading && !languages.length && <p className="text-xs text-zinc-500">No languages available.</p>}
//       </div>
//     </div>
//   );
// }

// function ModelDropdown({ models, current, onSelect, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[280px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       <div className="max-h-[320px] overflow-y-auto py-1">
//         {models.length === 0 && <p className="px-4 py-3 text-[12px] text-zinc-500">No models available.</p>}
//         {models.map((m) => (
//           <button key={m.id} onClick={() => onSelect(m.id)} className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] ${current === m.id ? "bg-cyan-500/[0.08] text-cyan-600 dark:text-cyan-400" : "text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
//             <span className="flex items-center gap-2">
//               {current === m.id && <Check size={13} className="text-cyan-500" />}
//               <span className={current === m.id ? "font-semibold" : "font-medium"}>{m.id}</span>
//             </span>
//             {m.provider && <span className="text-[11px] text-zinc-400">{m.provider}</span>}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

// // ============================================================
// // SECTION / RADIO / TOGGLE ROW / VOICE PICKER
// // ============================================================

// // Mobile: flat row with a bottom divider (matches the mobile Tools list).
// // Desktop (lg): the original rounded card.
// // `extras` (optional) renders small icons next to the chevron (used by Functions).
// // When omitted, mobile shows a default compass + info icon pair.
// // `badgeTone="neutral"` renders the count badge in grey instead of cyan.
// function Section({ icon: Icon, title, badge, badgeTone, extras, open, onToggle, children }) {
//   const badgeCls =
//     badgeTone === "neutral"
//       ? "bg-black/[0.06] text-zinc-600 dark:bg-white/[0.08] dark:text-zinc-300"
//       : "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400";
//   return (
//     <div className="overflow-hidden border-b border-black/[0.06] dark:border-white/[0.08] lg:rounded-xl lg:border lg:bg-white lg:dark:bg-[#101012]">
//       <button onClick={onToggle} className="flex w-full items-center justify-between gap-2 px-1 py-3.5 lg:px-4 lg:py-3">
//         <div className="flex min-w-0 items-center gap-2.5 lg:gap-2">
//           <Icon size={14} className="shrink-0 text-zinc-500" />
//           <span className="text-[13px] font-medium lg:text-xs lg:font-semibold">{title}</span>
//           {badge && <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${badgeCls}`}>{badge}</span>}
//         </div>
//         <div className="flex shrink-0 items-center gap-2.5">
//           {extras ?? (
//             <span className="flex items-center gap-2.5 lg:hidden">
//               <Compass size={14} className="text-cyan-500" />
//               <Info size={14} className="text-zinc-400" />
//             </span>
//           )}
//           {open ? <ChevronUp size={14} className="shrink-0 text-zinc-400" /> : <ChevronDown size={14} className="shrink-0 text-zinc-400" />}
//         </div>
//       </button>
//       {open && <div className="border-t border-black/[0.06] px-1 py-3 lg:px-4 dark:border-white/[0.06]">{children}</div>}
//     </div>
//   );
// }

// function RadioOption({ label, sub, name, value, selected, onSelect }) {
//   return (
//     <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-black/[0.06] p-3 text-[12px] dark:border-white/[0.08]">
//       <input type="radio" name={name} checked={selected === value} onChange={() => onSelect(value)} className="mt-0.5 accent-cyan-500" />
//       <span className="min-w-0 flex-1">
//         <span className="block font-medium text-zinc-800 dark:text-zinc-200">{label}</span>
//         <span className="block text-zinc-500">{sub}</span>
//       </span>
//     </label>
//   );
// }

// function ToggleRow({ label, sub, badge, value, onChange }) {
//   return (
//     <div className="flex items-center justify-between gap-3 rounded-lg border border-black/[0.06] p-3 dark:border-white/[0.08]">
//       <div className="min-w-0 flex-1">
//         <div className="flex items-center gap-2">
//           <p className="text-[12px] font-medium text-zinc-800 dark:text-zinc-200">{label}</p>
//           {badge && <span className="rounded-full bg-black/[0.05] px-1.5 py-0.5 text-[9px] font-semibold text-zinc-500 dark:bg-white/[0.05]">{badge}</span>}
//         </div>
//         <p className="mt-0.5 text-[11px] text-zinc-500">{sub}</p>
//       </div>
//       <Switch value={value} onChange={onChange} />
//     </div>
//   );
// }

// // Preview languages supported by GET /catalog/voices/{id}/preview?language=...
// const PREVIEW_LANGUAGES = ["english", "hindi", "hinglish", "marathi"];


// function VoicePickerModal({ current, voices = [], loading, error, accents = [], accent, language, languages = [], onAccentChange, onClose, onSelect }) {
//   const [query, setQuery] = useState("");
//   const [filter, setFilter] = useState("All");

//   // Accent / preview-language dropdown
//   const [showAccentPanel, setShowAccentPanel] = useState(false);
//   const [previewLanguage, setPreviewLanguage] = useState(
//     language && language !== AUTO_LANGUAGE_ID ? language : "english"
//   );
//   const accentPanelRef = useRef(null);
//   useClickOutside(accentPanelRef, () => setShowAccentPanel(false));

//   // Language options come from the `languages` array of the voices
//   const voiceLanguageIds = [];
//   voices.forEach((item) => {
//     (item.languages || []).forEach((id) => {
//       if (id && id !== AUTO_LANGUAGE_ID && !voiceLanguageIds.includes(id)) voiceLanguageIds.push(id);
//     });
//   });
//   const languageIds = voiceLanguageIds.length ? voiceLanguageIds : PREVIEW_LANGUAGES;
//   const activeLanguage = languageIds.includes(previewLanguage) ? previewLanguage : languageIds[0];
//   const languageLabel = (id) =>
//     languages.find((item) => item.id === id)?.label || id.charAt(0).toUpperCase() + id.slice(1);
//   const accentLabel = accents.find((item) => item.id === accent)?.label || accent || "Accent";

//   const filtered = voices.filter((v) => {
//     const searchText = [v.name, v.id, v.gender, v.accent_label, v.accent, ...(v.languages || [])]
//       .filter(Boolean).join(" ").toLowerCase();
//     const matchesQuery = searchText.includes(query.trim().toLowerCase());
//     const gender = String(v.gender || "").toLowerCase();
//     const matchesGender = filter === "All" || gender === filter.toLowerCase();
//     return matchesQuery && matchesGender;
//   });

//   const [previewLoading, setPreviewLoading] = useState(null);
//   const [playingVoice, setPlayingVoice] = useState(null);
//   const audioRef = useRef(null);
//   const audioUrlRef = useRef(null);
//   const previewRequestRef = useRef(null);

//   const releaseAudio = () => {
//     const audio = audioRef.current;
//     audioRef.current = null;
//     if (audio) {
//       audio.onended = null;
//       audio.onerror = null;
//       audio.pause();
//       audio.removeAttribute("src");
//     }
//     if (audioUrlRef.current) {
//       URL.revokeObjectURL(audioUrlRef.current);
//       audioUrlRef.current = null;
//     }
//   };

//   const stopPreview = () => {
//     releaseAudio();
//     setPlayingVoice(null);
//   };

//   useEffect(() => {
//     return () => {
//       previewRequestRef.current?.abort();
//       previewRequestRef.current = null;
//       releaseAudio();
//     };
//   }, []);

//   // Changing the accent or language stops any preview that is still playing / loading
//   useEffect(() => {
//     previewRequestRef.current?.abort();
//     stopPreview();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [accent, previewLanguage]);

//   const handlePreview = async (v) => {
//     if (previewRequestRef.current) return;
//     if (playingVoice === v.id) {
//       stopPreview();
//       return;
//     }
//     stopPreview();

//     const token = getToken();
//     if (!token) {
//       toast.error("Please login again.");
//       return;
//     }

//     // GET /catalog/voices/{voice_id}/preview?language=marathi  (english is the backend default)
//     const voiceLanguages = Array.isArray(v.languages) ? v.languages : [];
//     const previewParams = {
//       language:
//         voiceLanguages.length && !voiceLanguages.includes(activeLanguage)
//           ? voiceLanguages[0]
//           : activeLanguage,
//     };

//     const controller = new AbortController();
//     previewRequestRef.current = controller;
//     setPreviewLoading(v.id);

//     try {
//       const response = await axios.get(
//         `${config.BASE_URL}/catalog/voices/${encodeURIComponent(v.id)}/preview`,
//         {
//           headers: { Authorization: `Bearer ${token}`, Accept: "audio/wav" },
//           params: previewParams,
//           responseType: "blob",
//           signal: controller.signal,
//           timeout: 45000,
//         }
//       );
//       if (controller.signal.aborted) return;

//       const blob = response.data;
//       if (!(blob instanceof Blob) || !blob.size || !blob.type.startsWith("audio/")) {
//         throw new Error("Invalid preview audio received.");
//       }
//       const url = URL.createObjectURL(blob);
//       audioUrlRef.current = url;
//       const audio = new Audio(url);
//       audioRef.current = audio;
//       audio.onended = () => {
//         if (audioRef.current === audio) stopPreview();
//       };
//       audio.onerror = () => {
//         if (audioRef.current === audio) {
//           stopPreview();
//           toast.error("Unable to play preview audio.");
//         }
//       };
//       setPlayingVoice(v.id);
//       await audio.play();
//     } catch (err) {
//       if (controller.signal.aborted) return;
//       stopPreview();
//       let message = "Unable to play voice preview.";
//       if (err.response?.data instanceof Blob) {
//         try {
//           const data = JSON.parse(await err.response.data.text());
//           if (typeof data.detail === "string") message = data.detail;
//           else if (typeof data.error?.message === "string") message = data.error.message;
//         } catch { /* Keep fallback message. */ }
//       } else if (err.message) {
//         message = err.message;
//       }
//       if (!controller.signal.aborted) toast.error(message);
//     } finally {
//       if (previewRequestRef.current === controller) {
//         previewRequestRef.current = null;
//         setPreviewLoading(null);
//       }
//     }
//   };

//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5">
//       <button type="button" aria-label="Close voice picker" className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-[2px]" onClick={onClose} />

//       <section role="dialog" aria-modal="true" aria-labelledby="voice-picker-title" className="relative flex max-h-[86vh] w-full max-w-[724px] flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl dark:border-white/[0.08] dark:bg-[#18181b] dark:text-zinc-100">
//         <header className="flex shrink-0 items-start justify-between px-5 pb-4 pt-5 sm:px-[22px]">
//           <div>
//             <h3 id="voice-picker-title" className="text-[15px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Choose a Voice</h3>
//             <p className="mt-1 text-[12px] text-zinc-500 dark:text-zinc-400">
//               {loading ? "Loading voices..." : `${voices.length} ${voices.length === 1 ? "voice" : "voices"} available`}
//             </p>
//           </div>
//           <button type="button" aria-label="Close" onClick={onClose} className="-mr-1 -mt-1 rounded-md p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100">
//             <X size={17} />
//           </button>
//         </header>

//         <div className="flex shrink-0 flex-col gap-2.5 border-b border-zinc-200 px-5 pb-4 sm:flex-row sm:items-center sm:px-[22px] dark:border-white/[0.08]">
//           <div className="flex h-[36px] min-w-0 flex-1 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 focus-within:border-zinc-400 focus-within:ring-2 focus-within:ring-zinc-100 dark:border-white/[0.10] dark:bg-[#0e0f12] dark:focus-within:border-cyan-500/50 dark:focus-within:ring-0">
//             <Search size={15} className="shrink-0 text-zinc-400 dark:text-zinc-500" />
//             <input type="text" placeholder="Search voices..." value={query} onChange={(e) => setQuery(e.target.value)} className="min-w-0 flex-1 bg-transparent text-[12px] text-zinc-800 outline-none placeholder:text-zinc-400 dark:text-zinc-100 dark:placeholder:text-zinc-500" />
//             {query && (
//               <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200">
//                 <X size={13} />
//               </button>
//             )}
//           </div>
//           <div ref={accentPanelRef} className="relative shrink-0">
//             <button
//               type="button"
//               onClick={() => setShowAccentPanel((v) => !v)}
//               disabled={loading}
//               aria-haspopup="listbox"
//               aria-expanded={showAccentPanel}
//               title="Accent and preview language"
//               className="flex h-[36px] w-full items-center justify-between gap-2 rounded-lg border border-zinc-300 bg-white px-3 text-[12px] text-zinc-800 outline-none transition hover:bg-zinc-50 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 disabled:cursor-not-allowed disabled:opacity-60 sm:w-[175px] dark:border-white/[0.10] dark:bg-[#0e0f12] dark:text-zinc-100 dark:hover:bg-white/[0.04] dark:focus:ring-0"
//             >
//               <span className="truncate">{accentLabel} · {languageLabel(activeLanguage)}</span>
//               <ChevronDown size={13} className={`shrink-0 text-zinc-500 transition-transform dark:text-zinc-400 ${showAccentPanel ? "rotate-180" : ""}`} />
//             </button>

//             {showAccentPanel && (
//               <div className="absolute left-0 top-full z-50 mt-1 max-h-[320px] w-[290px] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-xl border border-zinc-200 bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//                 <div className="border-b border-zinc-200 p-3 dark:border-white/[0.08]">
//                   <p className="mb-2 text-[11px] font-semibold text-zinc-500">ACCENT</p>
//                   {accents.length ? (
//                     <div className="flex flex-wrap gap-1.5">
//                       {accents.map((item) => (
//                         <button
//                           type="button"
//                           key={item.id}
//                           onClick={() => { onAccentChange?.(item.id); setShowAccentPanel(false); }}
//                           className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium ${accent === item.id ? "bg-cyan-500 text-white" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-white/[0.05] dark:text-zinc-400 dark:hover:bg-white/[0.08]"}`}
//                         >
//                           {item.label || item.id}
//                         </button>
//                       ))}
//                     </div>
//                   ) : (
//                     <p className="text-xs text-zinc-500">No accents available.</p>
//                   )}
//                 </div>

//                 <div className="p-3">
//                   <p className="mb-2 text-[11px] font-semibold text-zinc-500">LANGUAGE</p>
//                   {languageIds.map((id) => (
//                     <button
//                       type="button"
//                       key={id}
//                       onClick={() => { setPreviewLanguage(id); setShowAccentPanel(false); }}
//                       className={`mb-1 flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[12px] ${
//                         activeLanguage === id
//                           ? "border-cyan-500/40 bg-cyan-500/[0.05] text-cyan-600 dark:text-cyan-400"
//                           : "border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-white/[0.08] dark:text-zinc-300 dark:hover:bg-white/[0.04]"
//                       }`}
//                     >
//                       <span className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border ${activeLanguage === id ? "border-cyan-500 bg-cyan-500" : "border-zinc-300 dark:border-zinc-600"}`}>
//                         {activeLanguage === id && <Check size={9} className="text-white" strokeWidth={3} />}
//                       </span>
//                       {languageLabel(id)}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//           <div className="flex h-[36px] shrink-0 items-center rounded-lg border border-zinc-200 p-1 dark:border-white/[0.10]">
//             {["All", "Female", "Male"].map((item) => (
//               <button type="button" key={item} onClick={() => setFilter(item)} className={`h-[26px] rounded-md px-3 text-[11px] font-medium transition ${filter === item ? "bg-zinc-100 text-zinc-900 dark:bg-white/[0.10] dark:text-zinc-100" : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-zinc-100"}`}>
//                 {item}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="min-h-[180px] flex-1 overflow-y-auto px-[18px] py-4">
//           {error && <p className="mb-3 rounded-lg border border-red-200 bg-red-50 p-3 text-[12px] text-red-600 dark:border-red-500/20 dark:bg-red-500/[0.08] dark:text-red-400">{error}</p>}
//           {loading ? (
//             <div className="flex min-h-[180px] items-center justify-center gap-2 text-[13px] text-zinc-500 dark:text-zinc-400">
//               <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-700 dark:border-zinc-600 dark:border-t-zinc-200" />
//               Loading voices...
//             </div>
//           ) : filtered.length === 0 ? (
//             <div className="flex min-h-[180px] flex-col items-center justify-center text-center">
//               <Mic2 size={24} className="mb-2 text-zinc-300 dark:text-zinc-600" />
//               <p className="text-[13px] font-medium text-zinc-700 dark:text-zinc-200">No voices found</p>
//               <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">Try another search or gender filter.</p>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
//               {filtered.map((item) => {
//                 const isSelected = current === item.id;
//                 const isFemale = String(item.gender || "").toLowerCase() === "female";
//                 const initials = String(item.name || item.id || "V").slice(0, 1).toUpperCase();
//                 return (
//                   <article
//                     key={item.id}
//                     onClick={() => onSelect(item.id)}
//                     onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(item.id); } }}
//                     role="button"
//                     tabIndex={0}
//                     aria-pressed={isSelected}
//                     className={`group flex min-h-[119px] cursor-pointer flex-col justify-between rounded-[14px] border p-[14px] text-left transition ${
//                       isSelected
//                         ? "border-cyan-400 bg-cyan-50/40 ring-1 ring-cyan-100 dark:border-cyan-400/60 dark:bg-cyan-500/[0.08] dark:ring-cyan-500/20"
//                         : "border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-sm dark:border-white/[0.08] dark:bg-white/[0.02] dark:hover:border-white/[0.16]"
//                     }`}
//                   >
//                     <div className="flex min-w-0 items-center gap-3">
//                       <div className="relative flex h-[44px] w-[44px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-zinc-200 bg-gradient-to-br from-zinc-100 to-zinc-200 text-[13px] font-semibold text-zinc-600 dark:border-white/[0.10] dark:from-zinc-700 dark:to-zinc-800 dark:text-zinc-200">
//                         {item.avatar_url || item.image_url ? (
//                           <img src={item.avatar_url || item.image_url} alt="" className="h-full w-full object-cover" />
//                         ) : initials}
//                         <span className={`absolute bottom-0 right-0 h-[10px] w-[10px] rounded-full border-2 border-white dark:border-[#18181b] ${isFemale ? "bg-rose-500" : "bg-cyan-600"}`} />
//                       </div>
//                       <div className="min-w-0 flex-1">
//                         <div className="flex items-center gap-1.5">
//                           <p className="truncate text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">{item.name || item.id}</p>
//                           {isSelected && <Check size={13} className="shrink-0 text-cyan-600 dark:text-cyan-400" />}
//                         </div>
//                         <p className="mt-0.5 text-[11px] capitalize text-zinc-500 dark:text-zinc-400">{item.gender || "Gender not specified"}</p>
//                       </div>
//                     </div>
//                     <button
//                       type="button"
//                       disabled={previewLoading !== null}
//                       onClick={(e) => { e.stopPropagation(); handlePreview(item); }}
//                       onKeyDown={(e) => e.stopPropagation()}
//                       className="mt-3 flex h-[33px] w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900 disabled:opacity-50 dark:border-white/[0.10] dark:bg-transparent dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
//                     >
//                       {previewLoading === item.id ? (
//                         <><RefreshCw size={12} className="animate-spin" /> Loading...</>
//                       ) : playingVoice === item.id ? (
//                         <><span aria-hidden="true">■</span> Stop Preview</>
//                       ) : (
//                         <><Play size={12} /> Preview</>
//                       )}
//                     </button>
//                   </article>
//                 );
//               })}
//             </div>
//           )}
//         </div>

//         <footer className="flex h-[59px] shrink-0 items-center justify-between border-t border-zinc-200 bg-white px-5 sm:px-[22px] dark:border-white/[0.08] dark:bg-[#18181b]">
//           <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
//             {loading ? "Loading results..." : `${filtered.length} ${filtered.length === 1 ? "result" : "results"}`}
//           </span>
//           <button type="button" onClick={onClose} className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900 dark:border-white/[0.10] dark:bg-transparent dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100">
//             Close
//           </button>
//         </footer>
//       </section>
//     </div>
//   );
// }






import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft, HelpCircle, Pencil, Copy, ChevronDown, ChevronUp,
  Clock, Mic, Mic2, Braces, Calendar, RefreshCw,
  BookOpen, Phone, BarChart3, Webhook, Plus, Search, Globe,
  ExternalLink, Check, Play, MessageSquare, SlidersHorizontal,
  PhoneForwarded, KeyRound, Trash2, X,
  ClipboardCopy, ClipboardPaste, Equal, List, Hash, CircleDot,
  MicOff, PhoneOff, Variable, Compass, Info, Wrench,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import { Room, RoomEvent, Track, createLocalAudioTrack } from "livekit-client";
import PhoneCallTest from "./PhoneCallTest";

import ThemeToggle from "../../../components/ThemeToggle";
import config from "../../../config/Config";
import EndCallFeedback from "../self-learning/EndCallFeedback";

// ============================================================
// STATIC DATA
// ============================================================
const TIMEZONES = [
  "UTC", "Asia/Kolkata", "Asia/Dubai", "Asia/Singapore",
  "America/New_York", "Europe/London", "Australia/Sydney",
];

const FUNCTION_OPTIONS = [
  { id: "end_call", title: "End Call", description: "Terminate the call at a specific point", icon: Phone },
  { id: "transfer_call", title: "Transfer Call", description: "Transfer the call to a phone number", icon: PhoneForwarded },
  { id: "press_digit", title: "IVR / Press Digit", description: "Navigate an IVR menu by pressing a digit", icon: KeyRound },
  { id: "custom_function", title: "Custom Function", description: "Webhook / HTTP API call", icon: Globe },
];

const BACKEND_FUNCTION_TYPE = {
  end_call: "end_call",
  transfer_call: "transfer_call",
  press_digit: "ivr_press_digit",
  custom_function: "custom_function",
};

const EXTRACTION_FIELD_TYPES = [
  { id: "text", label: "Text", icon: Equal },
  { id: "selector", label: "Selector", icon: List },
  { id: "yes_no", label: "Yes/No", icon: CircleDot },
  { id: "number", label: "Number", icon: Hash },
];

const EXTRACTION_MODELS = ["gpt-4o-mini", "gpt-4o", "gpt-4-turbo"];

const COUNTRIES = [
  { name: "India", code: "+91", iso: "IN" },
  { name: "United States", code: "+1", iso: "US" },
  { name: "United Kingdom", code: "+44", iso: "GB" },
  { name: "Australia", code: "+61", iso: "AU" },
];

const BACKGROUND_SOUNDS = ["none", "office", "restaurant", "cafe", "street"];

// ============================================================
// TEST SESSION (WEB CALL) CONSTANTS
// ============================================================
const TEST_CALLER_NAME = "test";
const TEST_CALLER_NUMBER = "+919876243210";
const SESSION_POLL_INTERVAL_MS = 2000;
const AUDIO_CONTROL_TOPIC = "agni/audio-control";
// Live transcript streamed by the backend over the LiveKit data channel
const TRANSCRIPT_TOPIC = "agni/transcript";
const TRANSCRIPT_REQUEST_TOPIC = "agni/transcript-request";

// Create or replace transcript lines by id. Lines keep the order of first appearance.
const upsertTranscriptLines = (prev, items) => {
  const next = [...prev];
  (Array.isArray(items) ? items : []).forEach((it) => {
    if (!it || it.id == null) return;
    const id = String(it.id);
    const idx = next.findIndex((l) => l.id === id);
    const old = idx === -1 ? null : next[idx];
    const line = {
      id,
      role: (it.role ?? old?.role) === "user" ? "user" : "agent",
      text: typeof it.text === "string" ? it.text : old?.text || "",
      final: it.final !== false,
      interrupted: Boolean(it.interrupted ?? old?.interrupted),
    };
    if (idx === -1) next.push(line);
    else next[idx] = line;
  });
  return next;
};

// Apply one data-channel event ({ type: "transcript" | "discard" | "interrupted" | "snapshot", ... })
const applyTranscriptEvent = (prev, ev) => {
  if (!ev || typeof ev !== "object") return prev;
  switch (ev.type) {
    case "transcript":
      return upsertTranscriptLines(prev, [ev]);
    case "discard":
      return prev.filter((l) => l.id !== String(ev.id));
    case "interrupted":
      return prev.map((l) => (l.id === String(ev.id) ? { ...l, interrupted: true } : l));
    case "snapshot":
      return upsertTranscriptLines(prev, ev.entries);
    default:
      return prev;
  }
};

// Display-only (mobile system prompt header)
const MAX_PROMPT_WORDS = 535;

// Auto Detect language (backend language id: "auto")
const AUTO_LANGUAGE_ID = "auto";
const AUTO_LANGUAGE_LABEL = "Auto Detect";

// ============================================================
// SHARED STYLES
// ============================================================
const inputCls =
  "h-10 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500";
const textareaCls =
  "w-full resize-none rounded-lg border border-black/[0.08] bg-white px-3 py-2.5 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500";
const cardCls =
  "rounded-lg border border-black/[0.06] bg-white p-3.5 dark:border-white/[0.08] dark:bg-white/[0.02]";
const btnPrimary =
  "flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-cyan-400 dark:bg-cyan-400 dark:text-slate-950";
const btnGhost =
  "flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-2 text-[12px] font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]";
// Mobile: full-width stacked row. Desktop (lg): compact pill. Chevrons carry their own `ml-auto lg:ml-0`.
const pillBtn =
  "flex h-10 w-full items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-3 text-xs font-medium text-zinc-700 lg:h-8 lg:w-auto lg:gap-1.5 lg:px-2 dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300";

// ============================================================
// HELPERS
// ============================================================
const getToken = () => {
  let auth = {};
  try { auth = JSON.parse(localStorage.getItem("ravanai_auth") || "{}") || {}; } catch { /* Ignore invalid stored JSON. */ }
  return localStorage.getItem("access_token") || localStorage.getItem("accessToken") || auth.token || auth.access_token || "";
};

const getAuthHeaders = () => {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    Accept: "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const parseApiError = (error, fallback) => {
  const responseData = error?.response?.data;
  const detail = responseData?.detail;
  if (Array.isArray(detail)) {
    return detail
      .map((item) => {
        const field = Array.isArray(item?.loc) ? item.loc.filter((p) => p !== "body").join(".") : "Field";
        return `${field || "Field"}: ${item?.msg || "Invalid value"}`;
      })
      .join("; ");
  }
  if (typeof detail === "string") return detail;
  // Backend error envelope: { error: { code, message, details } }
  if (typeof responseData?.error?.message === "string") return responseData.error.message;
  if (typeof responseData?.message === "string") return responseData.message;
  if (typeof error?.message === "string") return error.message;
  return fallback;
};

const langCode = (id) => (id === "english" ? "en-IN" : id);
const gradient = (pct) =>
  `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${pct}%, rgb(228 228 231) ${pct}%, rgb(228 228 231) 100%)`;

function useClickOutside(ref, handler) {
  useEffect(() => {
    const listener = (e) => {
      if (ref.current && !ref.current.contains(e.target)) handler();
    };
    document.addEventListener("mousedown", listener);
    return () => document.removeEventListener("mousedown", listener);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

// ============================================================
// EDIT MODE helpers
// ============================================================
const asObj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const fromLangCode = (code) => (code === "en-IN" ? "english" : code);
const FRONTEND_FUNCTION_TYPE = {
  ...Object.fromEntries(Object.entries(BACKEND_FUNCTION_TYPE).map(([ui, backend]) => [backend, ui])),
  webhook: "custom_function",
  press_digit: "press_digit",
};
const FUNCTION_API_TYPE = { end_call: "end_call", transfer_call: "transfer_call", press_digit: "press_digit", custom_function: "webhook" };

// ============================================================
// FUNCTIONS API  (/api/v1/functions ...)
// config.BASE_URL already points at /api/v1 (same as /agents, /models, ...)
// ============================================================
const functionsApi = {
  types: () => axios.get(`${config.BASE_URL}/functions/types`, { headers: getAuthHeaders() }),
  list: (params) => axios.get(`${config.BASE_URL}/functions`, { headers: getAuthHeaders(), params }),
  create: (body) => axios.post(`${config.BASE_URL}/functions`, body, { headers: getAuthHeaders() }),
  get: (id) => axios.get(`${config.BASE_URL}/functions/${encodeURIComponent(id)}`, { headers: getAuthHeaders() }),
  update: (id, body) => axios.patch(`${config.BASE_URL}/functions/${encodeURIComponent(id)}`, body, { headers: getAuthHeaders() }),
  remove: (id) => axios.delete(`${config.BASE_URL}/functions/${encodeURIComponent(id)}`, { headers: getAuthHeaders() }),
};

const unwrapFunction = (raw) => {
  const data = raw?.data && typeof raw.data === "object" ? raw.data : raw;
  return data?.function || data;
};

const normalizeFunction = (raw) => {
  const fn = unwrapFunction(raw);
  const serverId = fn?.id || fn?.function_id || "";
  return {
    id: serverId,
    serverId,
    name: fn?.name || "",
    type: FRONTEND_FUNCTION_TYPE[fn?.type] || fn?.type,
    description: fn?.description || "",
    enabled: fn?.enabled !== false,
    configuration: asObj(fn?.configuration ?? fn?.config),
  };
};

const buildFunctionBody = (fn) => ({
  type: FUNCTION_API_TYPE[fn.type] || fn.type,
  name: fn.name,
  description: fn.description || "",
  enabled: fn.enabled !== false,
  config: fn.configuration || {},
});

// Existing records are referenced by their real backend ID. The agent schema
// also requires type and name; omit other fields so a stale agent cannot
// overwrite the shared description, enabled flag, config or masked secrets.
const buildAgentFunctionReferences = async (attached) => {
  if (attached.some((fn) => !fn.serverId)) {
    throw new Error("A function is missing its backend ID. Reload or reattach it before saving.");
  }
  const ids = [...new Set(attached.map((fn) => fn.serverId))];
  return Promise.all(ids.map(async (id) => {
    const response = await functionsApi.get(id);
    const current = normalizeFunction(response.data);
    if (current.serverId !== id || !current.name || !current.type) {
      throw new Error("Unable to resolve a shared function. Refresh and try again.");
    }
    return { id, type: BACKEND_FUNCTION_TYPE[current.type] || current.type, name: current.name };
  }));
};

const functionTypeLabel = (type) => String(BACKEND_FUNCTION_TYPE[type] || type || "").toUpperCase();

// Animated call indicator. It only reads existing LiveKit audio levels.
function CallVoiceOrb({ roomRef, speaking, muted, status, theme }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ speaking, muted, theme });

  useEffect(() => {
    stateRef.current = { speaking, muted, theme };
  }, [speaking, muted, theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    const size = 280;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = -Infinity;
    let energy = 0;
    let phase = 0;
    let userEnergy = 0;
    let rotation = 0;
    const tau = Math.PI * 2;

    const draw = (now) => {
      const { speaking, muted, theme } = stateRef.current;
      const room = roomRef.current;
      const local = room?.localParticipant;
      const localLevel = !muted ? Number(local?.audioLevel) || 0 : 0;
      const userTarget = status === "live" && !muted
        ? Math.min(1, Math.max(Math.sqrt(Math.max(0, localLevel - 0.015)) * 2.8, local?.isSpeaking ? 0.65 : 0))
        : 0;
      // Fast expansion on speech, smooth contraction during pauses.
      userEnergy += (userTarget - userEnergy) * (userTarget > userEnergy ? 0.38 : 0.13);
      let level = localLevel;
      if (room?.remoteParticipants) {
        for (const participant of room.remoteParticipants.values()) {
          level = Math.max(level, Number(participant.audioLevel) || 0);
        }
      }
      const target = Math.min(1, Math.max(level, speaking ? 0.25 : 0));
      energy += (target - energy) * 0.18;
      if (!reducedMotion.matches && status !== "ending") {
        const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
        phase += dt * (0.8 + energy * 2.2 + userEnergy * 1.8);
        rotation = (rotation + dt * (0.12 + userEnergy * 4.0)) % tau;
      }
      last = now;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      ctx.save();
      ctx.translate(size / 2, size / 2);
      ctx.scale(2.05, 2.05);
      if (!reducedMotion.matches) {
        const scale = 1 + userEnergy * 0.45;
        ctx.rotate(rotation);
        ctx.scale(scale, scale);
      }

      const light = theme === "light";
      const layers = 7;
      for (let i = 0; i < layers; i++) {
        const offset = i * 0.56;
        const angle = phase * 0.3 + offset;
        const gradient = ctx.createLinearGradient(
          Math.cos(angle) * -40, Math.sin(angle) * -40,
          Math.cos(angle) * 40, Math.sin(angle) * 40
        );
        gradient.addColorStop(0, light ? "rgba(0,112,144,0.12)" : "rgba(0,137,167,0.12)");
        gradient.addColorStop(0.38, "rgba(0,192,218,0.32)");
        gradient.addColorStop(0.72, light ? "rgba(0,160,197,0.72)" : "rgba(75,236,255,0.82)");
        gradient.addColorStop(1, "rgba(0,216,240,0.16)");

        const radius = (a, inner) => {
          const ripple = Math.sin(a * 3 + phase + offset) * (3.7 + energy * 3)
            + Math.cos(a * 5 - phase * 0.7 + offset * 2) * 1.8
            + Math.sin(a * 2 - phase * 0.6 + offset) * 2.5;
          return (inner ? 25.5 : 33.5) + ripple * (inner ? 0.53 : 1);
        };

        ctx.beginPath();
        for (let j = 0; j <= 96; j++) {
          const a = tau * j / 96;
          const r = radius(a, false);
          const x = Math.cos(a) * r;
          const y = Math.sin(a) * r;
          if (j === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        for (let j = 96; j >= 0; j--) {
          const a = tau * j / 96;
          const r = radius(a, true);
          const x = Math.cos(a) * r;
          const y = Math.sin(a) * r;
          if (j === 96) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = gradient;
        ctx.shadowColor = "rgba(0,210,240,0.23)";
        ctx.shadowBlur = 3 + energy * 3;
        ctx.fill("evenodd");
        ctx.shadowBlur = 0;
        ctx.strokeStyle = light ? "rgba(0,138,175,0.09)" : "rgba(116,245,255,0.13)";
        ctx.lineWidth = 0.55;
        ctx.stroke();
      }
      ctx.restore();
    };

    const animate = (now) => {
      if (now - last >= 1000 / 30) draw(now);
      if (status !== "ending") frame = window.requestAnimationFrame(animate);
    };

    draw(performance.now());
    if (status !== "ending") frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, [roomRef, status]);

  return (
    <div className="relative flex items-center justify-center" style={{ width: "clamp(84px, 48cqh, 264px)", height: "clamp(84px, 48cqh, 264px)", maxWidth: "100%", flexShrink: 0 }} aria-hidden="true">
      <canvas ref={canvasRef} className="pointer-events-none absolute block" style={{ width: "100%", height: "100%", objectFit: "contain", left: "50%", top: "50%", transform: "translate(-50%, -50%)" }} />
      {muted && <MicOff size={18} className="absolute text-red-500" />}
    </div>
  );
}

export default function CreateAgent() {
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const editId = searchParams.get("edit") || "";
  const isEditMode = Boolean(editId);

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("ravanai-theme");
    return saved === "light" ? "light" : "dark";
  });

  const handleThemeToggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("ravanai-theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.style.colorScheme = next;
  };

  const CLIENT_ID = import.meta.env.VITE_CLIENT_ID || null;

  // BASIC
  const [agentName, setAgentName] = useState("Unnamed Agent");
  const [isEditingName, setIsEditingName] = useState(false);
  const [welcomeMessage, setWelcomeMessage] = useState("Hello! Welcome to our customer support. How can I help you today?");
  // Collapsed by default on mobile (matches the mobile design), open on desktop.
  const [welcomeOpen, setWelcomeOpen] = useState(() =>
    typeof window === "undefined" ? true : window.innerWidth >= 1024
  );
  const [welcomeMode, setWelcomeMode] = useState("user_first");
  const [welcomeError, setWelcomeError] = useState("");
  const [systemPrompt, setSystemPrompt] = useState("");
  const [timezone, setTimezone] = useState("UTC");
  const [showTimezonePicker, setShowTimezonePicker] = useState(false);

  // MODEL
  const [models, setModels] = useState([]);
  const [model, setModel] = useState("");
  const [showModelPicker, setShowModelPicker] = useState(false);
  const [showProviderSettings, setShowProviderSettings] = useState(false);
  const [temperature, setTemperature] = useState(0.7);

  // VOICE / CATALOG
  const [voice, setVoice] = useState("");
  const [showVoicePicker, setShowVoicePicker] = useState(false);
  const [catalog, setCatalog] = useState({ languages: [], accents: [], voices: [] });
  const [catalogLoading, setCatalogLoading] = useState(false);
  const [catalogError, setCatalogError] = useState("");
  // New agents default to Auto Detect ("auto"); edit mode loads the saved language.
  const [selectedLanguage, setSelectedLanguage] = useState(AUTO_LANGUAGE_ID);
  const [accent, setAccent] = useState("indian");
  const [showAccentPanel, setShowAccentPanel] = useState(false);

  const [memoryEnabled, setMemoryEnabled] = useState(false);
  const [showMemoryMenu, setShowMemoryMenu] = useState(false);
  const [emotionEnabled, setEmotionEnabled] = useState(false);
  const [showEmotionMenu, setShowEmotionMenu] = useState(false);

  // KNOWLEDGE BASE
  const [knowledgeBases, setKnowledgeBases] = useState([]);
  const [knowledgeBasesLoading, setKnowledgeBasesLoading] = useState(false);
  const [selectedKnowledgeBaseIds, setSelectedKnowledgeBaseIds] = useState([]);

  // CALENDAR
  const [calendarTimezone, setCalendarTimezone] = useState("UTC");
  const [selectedCalendar, setSelectedCalendar] = useState("");

  // CRM
  const [salesforce, setSalesforce] = useState(false);
  const [gohighlevel, setGohighlevel] = useState(false);

  // SPEECH SETTINGS
  const [transcriptionLanguage, setTranscriptionLanguage] = useState("auto");
  const [backgroundSound, setBackgroundSound] = useState("none");
  const [interruptionSensitivity, setInterruptionSensitivity] = useState(0.9);
  const [speechSpeed, setSpeechSpeed] = useState(1.0);
  const [reminderSeconds, setReminderSeconds] = useState(10);
  const [reminderTimes, setReminderTimes] = useState(1);
  const [reminderMessage, setReminderMessage] = useState("");

  // CALL SETTINGS
  const [voicemailDetection, setVoicemailDetection] = useState(false);
  const [endOnSilence, setEndOnSilence] = useState(false);
  const [silenceTimeout, setSilenceTimeout] = useState(10);
  const [durationLimit, setDurationLimit] = useState(30);
  const [emergencyFallback, setEmergencyFallback] = useState(false);
  const [emergencyNumber, setEmergencyNumber] = useState("");
  const [advancedOpen, setAdvancedOpen] = useState(true);
  const [ringDuration, setRingDuration] = useState(30);

  // POST-CALL EXTRACTION
  const [extractionFields, setExtractionFields] = useState([]);
  const [showAddFieldDropdown, setShowAddFieldDropdown] = useState(false);
  const [extractionModel, setExtractionModel] = useState("gpt-4o-mini");
  const [showExtractionModelDropdown, setShowExtractionModelDropdown] = useState(false);
  const [extractionModal, setExtractionModal] = useState(null); // { type, field } - field is set when editing
  const addFieldRef = useRef(null);
  const extractionModelRef = useRef(null);
  useClickOutside(addFieldRef, () => setShowAddFieldDropdown(false));
  useClickOutside(extractionModelRef, () => setShowExtractionModelDropdown(false));

  // WEBHOOKS
  const [webhookUrl, setWebhookUrl] = useState("");
  const [webhookHeaderName, setWebhookHeaderName] = useState("");
  const [webhookHeaderValue, setWebhookHeaderValue] = useState("");
  const [webhookRetries, setWebhookRetries] = useState(0);
  const [webhooks, setWebhooks] = useState([]);

  // PROMPT VARIABLES
  const [promptVars, setPromptVars] = useState([]);

  // FUNCTIONS
  const [functions, setFunctions] = useState([]);
  const [sharedFunctions, setSharedFunctions] = useState([]);
  const [showSharedFunctions, setShowSharedFunctions] = useState(false);
  const [sharedLoading, setSharedLoading] = useState(false);
  const [sharedError, setSharedError] = useState("");
  const [sharedSearch, setSharedSearch] = useState("");
  const [functionReferencesDirty, setFunctionReferencesDirty] = useState(false);
  const [functionSearch, setFunctionSearch] = useState("");
  const [showFunctionDropdown, setShowFunctionDropdown] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [editingFn, setEditingFn] = useState(null);
  const [fnSaving, setFnSaving] = useState(false);
  const [fnBusyId, setFnBusyId] = useState(null);
  const [fnError, setFnError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [detachTarget, setDetachTarget] = useState(null);
  const [functionTypes, setFunctionTypes] = useState([]);
  const functionDropdownRef = useRef(null);
  useClickOutside(functionDropdownRef, () => setShowFunctionDropdown(false));

  // Add Function menu is positioned with fixed coordinates so the Functions
  // section / scroll area can never clip it; it flips upward when there is no room below.
  const functionButtonRef = useRef(null);
  const [functionMenuPos, setFunctionMenuPos] = useState(null);

  const computeFunctionMenuPos = () => {
    const rect = functionButtonRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const MENU_W = 320;
    const MENU_H = 280;
    const GAP = 8;
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - MENU_W - 8));
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUp = spaceBelow < MENU_H + GAP && rect.top > spaceBelow;
    return openUp
      ? { left, bottom: window.innerHeight - rect.top + GAP, maxHeight: Math.max(160, rect.top - 16) }
      : { left, top: rect.bottom + GAP, maxHeight: Math.max(160, spaceBelow - GAP - 8) };
  };

  const toggleFunctionDropdown = () => {
    if (showFunctionDropdown) {
      setShowFunctionDropdown(false);
      return;
    }
    setFunctionMenuPos(computeFunctionMenuPos());
    setShowFunctionDropdown(true);
  };

  // keep the menu attached to the button while the page scrolls / resizes
  useEffect(() => {
    if (!showFunctionDropdown) return undefined;
    const update = () => setFunctionMenuPos(computeFunctionMenuPos());
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [showFunctionDropdown]);

  // MOBILE TABS (Configuration / Tools / Test Agent) - only used below the lg breakpoint
  const [mobileTab, setMobileTab] = useState("config");

  // SECTIONS
  const [openSections, setOpenSections] = useState({
    functions: false, calendars: false, crm: false, knowledge: false,
    speech: false, call: false, postcall: false, webhook: false, vars: false,
  });
  const toggleSection = (key) => setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  // SAVE
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState("");
  const [createdAgent, setCreatedAgent] = useState(null);

  // EDIT MODE
  const [loadedAgent, setLoadedAgent] = useState(null);
  const [agentLoading, setAgentLoading] = useState(Boolean(editId));
  const [catalogLoaded, setCatalogLoaded] = useState(false);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const appliedRef = useRef(false);

  // ------------------------------------------------------------
  // Webhook handlers
  // ------------------------------------------------------------
  const handleAddWebhook = () => {
    if (!webhookUrl.trim()) return toast.error("Please enter a webhook URL");
    const hasHeader = webhookHeaderName.trim() && webhookHeaderValue.trim();
    setWebhooks((prev) => [
      ...prev,
      {
        id: `wh-${Date.now()}`,
        url: webhookUrl.trim(),
        headers: hasHeader ? { [webhookHeaderName.trim()]: webhookHeaderValue.trim() } : {},
        retries: webhookRetries,
      },
    ]);
    setWebhookUrl("");
    setWebhookHeaderName("");
    setWebhookHeaderValue("");
    setWebhookRetries(0);
    toast.success("Webhook added successfully!");
  };
  const handleRemoveWebhook = (id) => setWebhooks((prev) => prev.filter((w) => w.id !== id));

  // ------------------------------------------------------------
  // Extraction handlers
  // ------------------------------------------------------------
  // "Add" dropdown (and the pencil on a field) opens a popup form for that field type
  const openExtractionModal = (type, field = null) => {
    setShowAddFieldDropdown(false);
    setExtractionModal({ type, field });
  };
  const closeExtractionModal = () => setExtractionModal(null);
  const handleSaveExtractionField = (data) => {
    const editing = extractionModal?.field;
    if (editing) {
      setExtractionFields((prev) => prev.map((f) => (f.id === editing.id ? { ...f, ...data } : f)));
    } else {
      setExtractionFields((prev) => [...prev, { id: `field-${Date.now()}`, ...data }]);
    }
    setExtractionModal(null);
  };
  const handleRemoveExtractionField = (id) =>
    setExtractionFields((prev) => prev.filter((f) => f.id !== id));

  const buildExtractionPayload = () =>
    extractionFields.map((f) => {
      const base = { name: f.name.trim(), description: (f.description || "").trim(), type: f.type };
      const clean = (list) => (Array.isArray(list) ? list : []).map((x) => String(x).trim()).filter(Boolean);
      if (f.type === "text") return { ...base, format_examples: clean(f.examples) };
      if (f.type === "selector") return { ...base, choices: clean(f.choices) };
      return base;
    });

  const handleCopyExtraction = () => {
    navigator.clipboard.writeText(JSON.stringify(buildExtractionPayload(), null, 2));
    toast.success("Copied to clipboard");
  };

  const handlePasteExtraction = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const parsed = JSON.parse(text);
      if (!Array.isArray(parsed)) return toast.error("Invalid format");
      const valid = EXTRACTION_FIELD_TYPES.map((t) => t.id);
      setExtractionFields(
        parsed
          .filter((f) => f && valid.includes(f.type))
          .map((f, i) => ({
            id: `field-${Date.now()}-${i}`,
            type: f.type,
            name: f.name || `field_${i + 1}`,
            description: f.description || "",
            choices: Array.isArray(f.choices) ? f.choices.map(String) : [],
            examples: Array.isArray(f.format_examples) ? f.format_examples.map(String) : [],
          }))
      );
      toast.success("Pasted successfully");
    } catch {
      toast.error("Nothing to paste");
    }
  };

  // ------------------------------------------------------------
  // Function handlers  (Functions API integration)
  // ------------------------------------------------------------
  // Shared function CRUD is independent of the agent. Only the agent save
  // attaches/detaches references.
  const functionClientId = loadedAgent?.client_id || createdAgent?.client_id || CLIENT_ID || null;

  // GET /functions/types  → refines the Add Function menu text (falls back to the static list)
  useEffect(() => {
    let cancelled = false;
    const loadTypes = async () => {
      try {
        const response = await functionsApi.types();
        const raw = response.data;
        const list = Array.isArray(raw)
          ? raw
          : Array.isArray(raw?.types) ? raw.types
          : Array.isArray(raw?.items) ? raw.items
          : Array.isArray(raw?.data) ? raw.data
          : [];
        if (!cancelled) setFunctionTypes(list);
      } catch (error) {
        console.error("Failed to load function types:", error?.response?.data || error);
      }
    };
    loadTypes();
    return () => { cancelled = true; };
  }, []);

  const functionOptions = FUNCTION_OPTIONS.map((option) => {
    const backendType = FUNCTION_API_TYPE[option.id];
    const meta = functionTypes.find((t) => {
      const key = typeof t === "string" ? t : t?.type || t?.id || t?.name;
      return key === backendType || key === option.id;
    });
    if (!meta || typeof meta === "string") return option;
    return {
      ...option,
      title: meta.title || meta.label || option.title,
      description: meta.description || option.description,
    };
  });

  const closeFunctionModal = () => {
    setActiveModal(null);
    setEditingFn(null);
    setFnError("");
  };

  const isDuplicateFunctionName = (name, ignoreId = null) => {
    const n = String(name || "").trim().toLowerCase();
    if (!n) return false;
    return [...functions, ...sharedFunctions].some(
      (f) => f.serverId !== ignoreId && String(f.name || "").trim().toLowerCase() === n
    );
  };

  // Do not merge organization-wide functions into the attached agent list.
  const syncFunctionsFromServer = async () => {
    setSharedLoading(true);
    setSharedError("");
    try {
      const records = new Map();
      let offset = 0;
      const limit = 100;
      while (true) {
        const response = await functionsApi.list({
          limit, offset, ...(functionClientId ? { client_id: functionClientId } : {}),
        });
        const raw = response.data;
        const data = raw?.data || raw;
        const list = Array.isArray(data) ? data : data?.items || data?.functions;
        if (!Array.isArray(list)) throw new Error("Invalid function list response.");
        let added = 0;
        for (const item of list) {
          const fn = normalizeFunction(item);
          if (fn.serverId && !records.has(fn.serverId)) {
            records.set(fn.serverId, fn);
            added += 1;
          }
        }
        offset += list.length;
        if (!added || list.length < limit || (Number.isFinite(data?.total) && offset >= data.total)) break;
      }
      setSharedFunctions([...records.values()]);
    } catch (error) {
      setSharedError(parseApiError(error, "Unable to load shared functions."));
    } finally {
      setSharedLoading(false);
    }
  };

  const openSharedFunctions = () => {
    setShowSharedFunctions(true);
    setShowFunctionDropdown(false);
    syncFunctionsFromServer();
  };

  const revealExistingFunctions = (msg) => {
    if (!/already exists|already taken|duplicate/i.test(String(msg || ""))) return;
    setOpenSections((prev) => ({ ...prev, functions: true }));
    openSharedFunctions();
  };

  const handleSelectFunctionType = (type) => {
    setShowFunctionDropdown(false);
    setEditingFn(null);
    setFnError("");
    setActiveModal(type);
  };

  const handleAttachFunction = (fn) => {
    if (isSaving || fnSaving || fnBusyId || !fn.serverId) return;
    setFunctions((prev) => prev.some((item) => item.serverId === fn.serverId) ? prev : [...prev, fn]);
    setFunctionReferencesDirty(true);
    toast.success("Function selected. Save the agent to attach it.");
  };

  const handleEditFunction = async (fn) => {
    if (isSaving || fnSaving || fnBusyId || !fn.serverId) return;
    setFnBusyId(fn.id);
    try {
      const response = await functionsApi.get(fn.serverId);
      const latest = normalizeFunction(response.data);
      if (latest.serverId !== fn.serverId) throw new Error("Function ID does not match.");
      setEditingFn(latest);
      setFnError("");
      setActiveModal(latest.type);
    } catch (error) {
      toast.error(parseApiError(error, "Unable to load the function."));
    } finally {
      setFnBusyId(null);
    }
  };

  const handleAddFunction = async (fn) => {
    if (fnSaving || isSaving) return;
    setFnError("");
    if (isDuplicateFunctionName(fn.name)) {
      const msg = `A function named "${fn.name}" already exists. Attach the shared function instead.`;
      setFnError(msg);
      toast.error(msg);
      openSharedFunctions();
      return;
    }
    setFnSaving(true);
    try {
      const response = await functionsApi.create({
        ...buildFunctionBody(fn),
        ...(functionClientId ? { client_id: functionClientId } : {}),
      });
      const created = normalizeFunction(response.data);
      if (!created.serverId) throw new Error("Function was created but its ID was not returned. Refresh the shared list before retrying.");
      setFunctions((prev) => prev.some((item) => item.serverId === created.serverId) ? prev : [...prev, created]);
      setSharedFunctions((prev) => [...prev.filter((item) => item.serverId !== created.serverId), created]);
      setFunctionReferencesDirty(true);
      closeFunctionModal();
      toast.success(`${created.name} created. Save the agent to attach it.`);
    } catch (error) {
      const msg = parseApiError(error, "Unable to add the function.");
      setFnError(msg);
      toast.error(msg);
      revealExistingFunctions(msg);
    } finally {
      setFnSaving(false);
    }
  };

  const handleUpdateFunction = async (updated) => {
    if (fnSaving || isSaving || !editingFn?.serverId) return;
    setFnError("");
    const current = editingFn;
    if (isDuplicateFunctionName(updated.name, current.serverId)) {
      const msg = `A function named "${updated.name}" already exists. Please use a different name.`;
      setFnError(msg);
      toast.error(msg);
      return;
    }
    const next = { ...current, ...updated, id: current.id, serverId: current.serverId, enabled: current.enabled !== false };
    // Retain masked headers and other fields not editable in the custom-function modal.
    if (current.type === "custom_function") {
      next.configuration = {
        ...asObj(current.configuration),
        ...asObj(updated.configuration),
        ...(updated.configuration?.function_type === "client" ? { url: null } : {}),
        execution_message: updated.configuration?.execution_message || null,
      };
    }
    setFnSaving(true);
    try {
      const { type, ...body } = buildFunctionBody(next);
      const response = await functionsApi.update(current.serverId, body);
      const saved = normalizeFunction(response.data);
      if (saved.serverId !== current.serverId) throw new Error("Updated function ID does not match.");
      setFunctions((prev) => prev.map((f) => f.serverId === saved.serverId ? saved : f));
      setSharedFunctions((prev) => prev.map((f) => f.serverId === saved.serverId ? saved : f));
      closeFunctionModal();
      toast.success(`${saved.name} updated for all assigned agents.`);
    } catch (error) {
      const msg = parseApiError(error, "Unable to update the function.");
      setFnError(msg);
      toast.error(msg);
    } finally {
      setFnSaving(false);
    }
  };

  const handleToggleFunction = async (fn) => {
    if (fnBusyId || fnSaving || isSaving || !fn.serverId) return;
    const nextEnabled = fn.enabled === false;
    setFnBusyId(fn.id);
    try {
      const response = await functionsApi.update(fn.serverId, { enabled: nextEnabled });
      const saved = normalizeFunction(response.data);
      if (saved.serverId !== fn.serverId) throw new Error("Updated function ID does not match.");
      setFunctions((prev) => prev.map((f) => f.serverId === saved.serverId ? saved : f));
      setSharedFunctions((prev) => prev.map((f) => f.serverId === saved.serverId ? saved : f));
      toast.success("Shared function status updated for all assigned agents.");
    } catch (error) {
      toast.error(parseApiError(error, "Unable to update the function."));
    } finally {
      setFnBusyId(null);
    }
  };

  // Detach from this agent only. Persist the changed reference list on Save.
  const handleRemoveFunction = (fn) => {
    if (fnBusyId || fnSaving || isSaving) return;
    setFunctions((prev) => prev.filter((f) => f.id !== fn.id));
    setFunctionReferencesDirty(true);
    toast.success("Function detached locally. Save the agent to apply.");
  };

  const handleConfirmDetach = () => {
    if (!detachTarget || fnBusyId || fnSaving || isSaving) return;
    handleRemoveFunction(detachTarget);
    setDetachTarget(null);
  };

  // Global deletion is only available from the shared-function library's
  // explicit confirmation dialog. 409 leaves both lists intact.
  const handleConfirmDelete = async () => {
    if (!deleteTarget?.serverId || fnBusyId || fnSaving || isSaving) return;
    setFnBusyId(deleteTarget.id);
    try {
      await functionsApi.remove(deleteTarget.serverId);
      setSharedFunctions((prev) => prev.filter((f) => f.serverId !== deleteTarget.serverId));
      setDeleteTarget(null);
      toast.success("Shared function permanently deleted.");
    } catch (error) {
      if (error?.response?.status === 409) {
        toast.error("This function is still assigned to agents. Detach it from every agent and save before deleting.");
      } else {
        toast.error(parseApiError(error, "Unable to delete the shared function."));
      }
    } finally {
      setFnBusyId(null);
    }
  };

  const filteredFunctions = functions.filter((fn) => {
    const q = functionSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      fn.name?.toLowerCase().includes(q) ||
      fn.type?.toLowerCase().includes(q) ||
      fn.description?.toLowerCase().includes(q)
    );
  });

  // ============================================================
  // TEST AGENT — SESSION API + LIVEKIT
  // ============================================================
  const [testStatus, setTestStatus] = useState("idle");
  const [testResetKey, setTestResetKey] = useState(0);
  const [testSession, setTestSession] = useState(null);
  const [testReady, setTestReady] = useState(false);
  const [testMuted, setTestMuted] = useState(false);
  const [testError, setTestError] = useState("");
  const [testTranscript, setTestTranscript] = useState([]);
  const [agentSpeaking, setAgentSpeaking] = useState(false);
  const [testElapsed, setTestElapsed] = useState(0);
  const [feedbackTarget, setFeedbackTarget] = useState(null);

  const callLiveRef = useRef(false);
  const callIdRef = useRef("");
  const callStartedAtRef = useRef(0);
  const callAgentIdRef = useRef("");

  const roomRef = useRef(null);
  const sessionIdRef = useRef(null);
  const pollRef = useRef(null);
  const timerRef = useRef(null);
  const audioContainerRef = useRef(null);
  const transcriptEndRef = useRef(null);
  const tearingDownRef = useRef(false);
  const teardownPromiseRef = useRef(null);
  const callTokenRef = useRef(null); // identifies the current test call; cleared on teardown
  const pollRequestRef = useRef(null);

  const stopPolling = () => {
    if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
    pollRequestRef.current?.abort();
    pollRequestRef.current = null;
  };

  // Idempotent teardown: if one is already in flight, wait for it.
  const teardownTest = async ({ deleteSession = true } = {}) => {
    if (teardownPromiseRef.current) return teardownPromiseRef.current;

    tearingDownRef.current = true;

    const p = (async () => {
      setTestStatus("ending");
      stopPolling();
      callTokenRef.current = null;

      const room = roomRef.current;
      roomRef.current = null;
      if (room) {
        try { await room.disconnect(); }
        catch (e) { console.error("LiveKit disconnect failed:", e); }
      }
      if (audioContainerRef.current) audioContainerRef.current.innerHTML = "";

      const sessionId = sessionIdRef.current;
      sessionIdRef.current = null;

      // Remember the call so the feedback form can open after it ends.
      const feedbackInfo =
        callLiveRef.current && sessionId
          ? {
              sessionId,
              callId: callIdRef.current,
              agentId: callAgentIdRef.current,
              startedAt: callStartedAtRef.current,
            }
          : null;

      if (deleteSession && sessionId) {
        try {
          const deleted = await axios.delete(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() });
          const endedCallId = deleted?.data?.call_id || deleted?.data?.call?.id;
          if (endedCallId && feedbackInfo) feedbackInfo.callId = endedCallId;
        } catch (error) {
          console.error("Delete session failed:", error?.response?.data || error);
        }
      }

      callLiveRef.current = false;
      callIdRef.current = "";

      setTestSession(null);
      setTestReady(false);
      setTestMuted(false);
      setAgentSpeaking(false);
      setTestElapsed(0);
      setTestStatus("idle");

      // Ask for feedback on the call that just ended.
      if (feedbackInfo) setFeedbackTarget(feedbackInfo);
    })();

    teardownPromiseRef.current = p;
    try {
      await p;
    } finally {
      teardownPromiseRef.current = null;
      tearingDownRef.current = false;
    }
  };

  // Polling only drives "ready" and call-ended detection.
  // The Live Transcript box is fed ONLY by the LiveKit data channel (agni/transcript).
  const pollSession = async () => {
    const sessionId = sessionIdRef.current;
    const token = callTokenRef.current;
    if (!sessionId || !token || pollRequestRef.current || tearingDownRef.current) return;
    const controller = new AbortController();
    pollRequestRef.current = controller;
    const isCurrent = () => !controller.signal.aborted &&
      sessionIdRef.current === sessionId && callTokenRef.current === token && !tearingDownRef.current;
    try {
      const response = await axios.get(`${config.BASE_URL}/sessions/${sessionId}`, {
        headers: getAuthHeaders(), signal: controller.signal, timeout: 10000,
      });
      if (!isCurrent()) return;
      const data = response.data || {};
      setTestReady(Boolean(data.ready));
      if (data.call_id || data.call?.id) callIdRef.current = data.call_id || data.call.id;

      const ended =
        data.status === "ended" ||
        ["completed", "ended", "failed"].includes(String(data.call_status || "").toLowerCase());
      if (ended) {
        toast.info("Test call ended.");
        await teardownTest({ deleteSession: false });
      }
    } catch (error) {
      if (!isCurrent()) return;
      if (error?.response?.status === 404) {
        toast.info("Test call ended.");
        await teardownTest({ deleteSession: false });
        return;
      }
      console.error("Poll session failed:", error?.response?.data || error);
    } finally {
      if (pollRequestRef.current === controller) pollRequestRef.current = null;
    }
  };

  const handleStartTest = async (metadata = {}) => {
    if (testStatus !== "idle" || showVoicePicker || callTokenRef.current || tearingDownRef.current) return;

    const agentId = createdAgent?.id || createdAgent?.agent_id || editId || import.meta.env.VITE_TEST_AGENT_ID;
    if (!agentId) {
      toast.error("Please save the agent first, then start the test.");
      return;
    }

    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      const message =
        "Microphone is blocked because this page is not secure. Open the app at http://localhost:5173 (or over HTTPS) instead of the IP address, then try again.";
      setTestError(message);
      toast.error(message);
      return;
    }

    setTestError("");
    const token = {};
    callTokenRef.current = token;
    const isCurrent = () => callTokenRef.current === token && !tearingDownRef.current;
    setTestTranscript([]);
    setTestStatus("connecting");

    let micTrack = null;

    try {
      // 1) Acquire the mic FIRST — fail fast if the device is unavailable
      //    instead of spawning a backend session that will never hear audio.
      micTrack = await createLocalAudioTrack({
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      });

      if (!isCurrent()) { micTrack.stop(); return; }
      const micSettings = micTrack.mediaStreamTrack.getSettings();
      if (!micSettings.deviceId) {
        throw new Error(
          "No microphone device detected. Check your browser input settings."
        );
      }
      console.log("[TEST] mic settings:", micSettings);

      // 2) Now create the backend session.
      const response = await axios.post(
        `${config.BASE_URL}/sessions`,
        {
          agent_id: agentId,
          caller_name: TEST_CALLER_NAME,
          caller_number: TEST_CALLER_NUMBER,
          metadata,
          language: langCode(selectedLanguage), // "auto" when Auto Detect is selected
        },
        { headers: getAuthHeaders() }
      );
      const data = response.data;
      if (!isCurrent()) {
        micTrack.stop();
        if (data?.session_id) {
          axios.delete(`${config.BASE_URL}/sessions/${data.session_id}`, { headers: getAuthHeaders() }).catch(() => {});
        }
        return;
      }
      sessionIdRef.current = data.session_id;
      callIdRef.current = data.call_id || data.call?.id || "";
      callStartedAtRef.current = Date.now();
      callAgentIdRef.current = agentId;
      setTestSession(data);

      // 3) Join the LiveKit room.
      const room = new Room({ adaptiveStream: true, dynacast: true });
      roomRef.current = room;

      room.on(RoomEvent.TrackSubscribed, (track, publication) => {
        if (track.kind !== Track.Kind.Audio) return;
        const expected = data.tracks?.agent_audio || "voice-output";
        if (publication?.trackName && publication.trackName !== expected) return;
        const el = track.attach();
        if (audioContainerRef.current) audioContainerRef.current.appendChild(el);
      });
      room.on(RoomEvent.TrackUnsubscribed, (track) => {
        track.detach().forEach((el) => el.remove());
      });
      room.on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
        setAgentSpeaking(speakers.some((s) => !s.isLocal));
      });
      room.on(RoomEvent.DataReceived, (payload, _participant, _kind, topic) => {
        if (!isCurrent() || roomRef.current !== room) return;

        // Live transcript stream (agni/transcript)
        if (topic === TRANSCRIPT_TOPIC) {
          let ev;
          try {
            ev = JSON.parse(new TextDecoder().decode(payload));
          } catch (e) {
            console.warn("Bad transcript payload:", e);
            return;
          }
          setTestTranscript((prev) => applyTranscriptEvent(prev, ev));
          return;
        }

        // Existing audio stop/resume handling
        if (topic !== AUDIO_CONTROL_TOPIC) return;
        const msg = new TextDecoder().decode(payload);
        if (msg !== "stop" && msg !== "resume") return;
        audioContainerRef.current?.querySelectorAll("audio").forEach((el) => {
          el.muted = msg === "stop";
        });
      });
      room.on(RoomEvent.Disconnected, () => {
        if (isCurrent() && roomRef.current === room) teardownTest();
      });

      await room.connect(data.livekit.url, data.livekit.token);
      if (!isCurrent() || roomRef.current !== room) {
        micTrack?.stop();
        return;
      }

      // Ask the backend to replay the transcript so far (page refresh / late join).
      try {
        await room.localParticipant.publishData(new Uint8Array([1]), {
          reliable: true,
          topic: TRANSCRIPT_REQUEST_TOPIC,
        });
      } catch (e) {
        console.warn("Transcript history request failed:", e);
      }

      // Publish the pre-acquired mic under the track name the worker expects.
      await room.localParticipant.publishTrack(micTrack, {
        name: data.tracks?.microphone || "microphone",
        source: Track.Source.Microphone,
      });
      micTrack = null; // ownership transferred to the room

      try { await room.startAudio(); } catch { /* autoplay may already be allowed */ }

      if (!isCurrent() || roomRef.current !== room) return;
      callLiveRef.current = true;
      setTestStatus("live");

      pollSession();
      pollRef.current = setInterval(pollSession, SESSION_POLL_INTERVAL_MS);
      timerRef.current = setInterval(() => setTestElapsed((s) => s + 1), 1000);
    } catch (error) {
      if (!isCurrent()) {
        if (micTrack) {
          try { micTrack.stop(); } catch { /* already stopped */ }
        }
        return;
      }
      console.error("Start test failed:", error?.response?.data || error);
      const message = parseApiError(
        error,
        error?.message || "Unable to start the test call."
      );
      setTestError(message);
      toast.error(message);
      if (micTrack) {
        try { micTrack.stop(); } catch { /* already stopped */ }
      }
      await teardownTest();
    }
  };

  const handleEndTest = () => teardownTest();

  const handleToggleMute = async () => {
    const room = roomRef.current;
    if (!room) return;
    const nextMuted = !testMuted;
    try {
      await room.localParticipant.setMicrophoneEnabled(!nextMuted);
      setTestMuted(nextMuted);
    } catch (error) {
      console.error("Toggle mic failed:", error);
      toast.error("Unable to change microphone state.");
    }
  };

  useEffect(() => {
    const transcript = transcriptEndRef.current?.parentElement;
    if (transcript) transcript.scrollTop = transcript.scrollHeight;
  }, [testTranscript]);

  useEffect(() => {
    return () => {
      stopPolling();
      callTokenRef.current = null;
      const room = roomRef.current;
      roomRef.current = null;
      if (room) room.disconnect();
      const sessionId = sessionIdRef.current;
      sessionIdRef.current = null;
      if (sessionId) {
        axios.delete(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() }).catch(() => {});
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatElapsed = (total) => {
    const m = String(Math.floor(total / 60)).padStart(2, "0");
    const s = String(total % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  // ------------------------------------------------------------
  // Load catalog
  // ------------------------------------------------------------
  useEffect(() => {
    let cancelled = false;
    const loadCatalog = async () => {
      setCatalogLoading(true);
      setCatalogError("");
      try {
        const response = await axios.get(`${config.BASE_URL}/catalog`, { headers: getAuthHeaders() });
        const data = response.data || {};
        const next = {
          languages: Array.isArray(data.languages) ? data.languages : [],
          accents: Array.isArray(data.accents) ? data.accents : [],
          voices: Array.isArray(data.voices) ? data.voices : [],
        };
        if (cancelled) return;
        setCatalog(next);
        // Keep "auto" (Auto Detect) even if the catalog does not list it
        if (next.languages.length)
          setSelectedLanguage((cur) =>
            cur === AUTO_LANGUAGE_ID || next.languages.some((i) => i.id === cur) ? cur : next.languages[0].id
          );
        if (next.accents.length)
          setAccent((cur) => (next.accents.some((i) => i.id === cur) ? cur : next.accents[0].id));
        if (next.voices.length)
          setVoice((cur) => (next.voices.some((i) => i.id === cur) ? cur : next.voices[0].id));
      } catch (error) {
        console.error("Failed to load catalog:", error?.response?.data || error);
        if (!cancelled) setCatalogError(parseApiError(error, "Unable to load languages, accents and voices."));
      } finally {
        if (!cancelled) { setCatalogLoading(false); setCatalogLoaded(true); }
      }
    };
    loadCatalog();
    return () => { cancelled = true; };
  }, []);

  // ------------------------------------------------------------
  // Load LLM models
  // ------------------------------------------------------------
  useEffect(() => {
    let cancelled = false;
    const loadModels = async () => {
      try {
        const response = await axios.get(`${config.BASE_URL}/models`, { headers: getAuthHeaders() });
        const list = Array.isArray(response.data?.models) ? response.data.models : [];
        if (cancelled) return;
        setModels(list);
        if (list.length) setModel((cur) => (list.some((m) => m.id === cur) ? cur : list[0].id));
      } catch (error) {
        console.error("Failed to load models:", error?.response?.data || error);
        if (!cancelled) toast.error("Unable to load models.");
      } finally {
        if (!cancelled) setModelsLoaded(true);
      }
    };
    loadModels();
    return () => { cancelled = true; };
  }, []);

  // ------------------------------------------------------------
  // Load knowledge bases
  // ------------------------------------------------------------
  useEffect(() => {
    let cancelled = false;
    const loadKnowledgeBases = async () => {
      setKnowledgeBasesLoading(true);
      try {
        const response = await axios.get(`${config.BASE_URL}/knowledge-bases`, { headers: getAuthHeaders() });
        const items = Array.isArray(response.data?.items) ? response.data.items : [];
        if (!cancelled) setKnowledgeBases(items);
      } catch (error) {
        console.error("Failed to load knowledge bases:", error);
        if (!cancelled) setKnowledgeBases([]);
      } finally {
        if (!cancelled) setKnowledgeBasesLoading(false);
      }
    };
    loadKnowledgeBases();
    return () => { cancelled = true; };
  }, []);

  // Filter canonical catalog voices without treating auto as a spoken language.
  const modelVoices = models.find((item) => item.id === model)?.voices;
  const availableVoices = catalog.voices.filter((item) =>
    (selectedLanguage === AUTO_LANGUAGE_ID || item.languages?.includes(selectedLanguage)) &&
    (!accent || String(item.accent || "").toLowerCase() === accent.toLowerCase()) &&
    (!Array.isArray(modelVoices) || modelVoices.some((v) => v.id === item.id))
  );
  const availableVoiceIds = availableVoices.map((item) => item.id).join(",");
  useEffect(() => {
    const ids = availableVoiceIds ? availableVoiceIds.split(",") : [];
    setVoice((current) => ids.includes(current) ? current : (ids[0] || ""));
  }, [availableVoiceIds]);

  // ------------------------------------------------------------
  // EDIT MODE: fetch the saved agent
  // ------------------------------------------------------------
  useEffect(() => {
    if (!editId) return undefined;
    let cancelled = false;
    const loadAgent = async () => {
      setAgentLoading(true);
      try {
        const response = await axios.get(
          `${config.BASE_URL}/agents/${encodeURIComponent(editId)}`,
          { headers: getAuthHeaders() }
        );
        let data = response.data;
        if (data?.data && typeof data.data === "object") data = data.data;
        if (data?.agent && typeof data.agent === "object") data = data.agent;
        if (!cancelled) setLoadedAgent(data || {});
      } catch (error) {
        console.error("Failed to load agent:", error?.response?.data || error);
        if (!cancelled) {
          const msg = parseApiError(error, "Unable to load this agent.");
          setSaveError(msg);
          toast.error(msg);
        }
      } finally {
        if (!cancelled) setAgentLoading(false);
      }
    };
    loadAgent();
    return () => { cancelled = true; };
  }, [editId]);

  // ------------------------------------------------------------
  // EDIT MODE: fill the form once the agent AND catalog/models are ready
  // ------------------------------------------------------------
  useEffect(() => {
    if (!isEditMode || !loadedAgent || appliedRef.current || !catalogLoaded || !modelsLoaded) return;
    appliedRef.current = true;

    const a = loadedAgent;

    if (a.name) setAgentName(a.name);
    if (a.timezone) setTimezone(a.timezone);

    const welcome = a.welcome_message;
    const savedStartMode = a.conversation_start_mode;
    if (["user_first", "agent_first", "silent"].includes(savedStartMode)) {
      setWelcomeMode(savedStartMode);
    } else {
      setWelcomeMode(asObj(welcome).enabled === false ? "silent" : "agent_first");
    }
    if (typeof welcome === "string") {
      setWelcomeMessage(welcome);
    } else {
      const w = asObj(welcome);
      if (w.message) setWelcomeMessage(w.message);
    }

    const sp = a.system_prompt;
    setSystemPrompt(typeof sp === "string" ? sp : asObj(sp).content || "");

    const savedTemp = asObj(a.metadata).temperature;
    if (typeof savedTemp === "number") setTemperature(savedTemp);

    setMemoryEnabled(Boolean(typeof a.memory === "object" ? asObj(a.memory).enabled : a.memory_enabled));
    setEmotionEnabled(
      typeof a.emotion === "string"
        ? ["enabled", "true", "on"].includes(a.emotion.toLowerCase())
        : Boolean(asObj(a.emotion).enabled)
    );

    const savedModelId = typeof a.model === "string" ? a.model : asObj(a.model).id || a.llm_model || "";
    if (savedModelId) setModel(savedModelId);

    const voiceKeys = [
      typeof a.voice === "string" ? a.voice : asObj(a.voice).id,
      asObj(a.voice).voice_id,
      a.voice_id,
      asObj(a.voice).name,
    ]
      .filter(Boolean)
      .map((k) => String(k).toLowerCase());
    const voiceMeta = catalog.voices.find(
      (v) => voiceKeys.includes(String(v.id).toLowerCase()) || voiceKeys.includes(String(v.name || "").toLowerCase())
    );
    const savedVoiceId = voiceMeta?.id || "";

    const savedAccentObj = asObj(a.accent);
    const savedAccentKey = String(
      typeof a.accent === "string" ? a.accent : savedAccentObj.country || savedAccentObj.id || ""
    ).toLowerCase();
    const accentMatch =
      (voiceMeta?.accent &&
        catalog.accents.find((x) => String(x.id).toLowerCase() === String(voiceMeta.accent).toLowerCase())) ||
      catalog.accents.find(
        (x) => String(x.id).toLowerCase() === savedAccentKey || String(x.label || "").toLowerCase() === savedAccentKey
      );
    if (accentMatch) setAccent(accentMatch.id);

    // Saved "auto" stays Auto Detect. Older agents keep their saved language.
    // Agents saved without any language keep the old behaviour (voice's first language).
    let lang = fromLangCode(savedAccentObj.language || asObj(a.speech_settings).language || "");
    if (lang !== AUTO_LANGUAGE_ID) {
      if (!lang) {
        lang =
          voiceMeta?.languages?.[0] ||
          catalog.languages.find((l) => l.id !== AUTO_LANGUAGE_ID)?.id ||
          "english";
      } else if (voiceMeta?.languages?.length && !voiceMeta.languages.includes(lang)) {
        lang = voiceMeta.languages[0];
      }
    }
    setSelectedLanguage(lang);

    if (savedVoiceId) setVoice(savedVoiceId);

    const kbSource = [
      a.knowledge_base,
      a.knowledge_bases,
      asObj(a.knowledge_base).knowledge_base_ids,
      asObj(a.knowledge_base).knowledge_bases,
      a.knowledge_base_ids,
      a.knowledge_base_id,
    ].find((v) => (Array.isArray(v) && v.length) || (typeof v === "string" && v));
    const kbList = Array.isArray(kbSource) ? kbSource : kbSource ? [kbSource] : [];
    setSelectedKnowledgeBaseIds(
      kbList
        .map((item) =>
          typeof item === "string" ? item : item?.id || item?.knowledge_base_id || item?.kb_id || ""
        )
        .filter(Boolean)
    );

    const cal = asObj(a.calendar);
    setSelectedCalendar(
      (Array.isArray(cal.calendar_ids) && cal.calendar_ids[0]) || cal.calendar_id || ""
    );

    const crmProvider = asObj(a.crm_sync).provider;
    setSalesforce(crmProvider === "salesforce");
    setGohighlevel(crmProvider === "gohighlevel");

    const ss = asObj(a.speech_settings);
    setTranscriptionLanguage(ss.transcription_language ? fromLangCode(ss.transcription_language) : "auto");
    setBackgroundSound(ss.background_sound || "none");
    if (ss.interruption_sensitivity != null) setInterruptionSensitivity(Number(ss.interruption_sensitivity));
    const savedSpeed = ss.speed ?? ss.speech_speed;
    if (savedSpeed != null) setSpeechSpeed(Number(savedSpeed));
    const rem = asObj(ss.reminder_message);
    setReminderMessage(rem.message || "");
    if (rem.max_reminders != null) setReminderTimes(rem.max_reminders);
    if (rem.interval_seconds != null) setReminderSeconds(rem.interval_seconds);

    const cs = asObj(a.call_settings);
    setVoicemailDetection(Boolean(cs.voicemail_detection));
    const dur = asObj(cs.max_duration);
    if (dur.duration_minutes != null) setDurationLimit(dur.duration_minutes);
    const silence = asObj(cs.end_call_on_silence);
    setEndOnSilence(Boolean(silence.enabled));
    if (silence.timeout_seconds != null) setSilenceTimeout(silence.timeout_seconds);
    const emergency = asObj(cs.emergency_fallback);
    setEmergencyFallback(Boolean(emergency.enabled));
    setEmergencyNumber(emergency.phone_number || "");
    const ring = asObj(cs.advanced).ring_duration_seconds;
    if (ring != null) setRingDuration(ring);

    const pc = asObj(a.post_call_data_extraction);
    if (pc.model) setExtractionModel(pc.model);
    setExtractionFields(
      (Array.isArray(pc.fields) ? pc.fields : []).map((f, i) => ({
        id: `field-${Date.now()}-${i}`,
        type: f.type,
        name: f.name || `field_${i + 1}`,
        description: f.description || "",
        choices: Array.isArray(f.choices) ? f.choices.map(String) : [],
        examples: Array.isArray(f.format_examples) ? f.format_examples.map(String) : [],
      }))
    );

    const wh = asObj(a.webhook_settings);
    setWebhooks(
      (Array.isArray(wh.webhooks) ? wh.webhooks : wh.configuration?.url ? [wh.configuration] : []).map((w, i) => ({
        id: `wh-${Date.now()}-${i}`,
        url: w.url,
        headers: w.headers || {},
        retries: w.retries || 0,
      }))
    );

    setPromptVars(
      Object.entries(asObj(a.prompt_variables)).map(([key, value]) => ({ key, value: value ?? "" }))
    );

    setFunctions(
      (Array.isArray(a.functions) ? a.functions : []).map((raw, i) => {
        const fn = normalizeFunction(raw);
        return { ...fn, id: fn.serverId || `missing-function-id-${i}` };
      })
    );
    setFunctionReferencesDirty(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEditMode, loadedAgent, catalogLoaded, modelsLoaded]);

  // ============================================================
  // SAVE
  // ============================================================
  const handleSaveAgent = async () => {
    if (isSaving || fnSaving || fnBusyId) return;
    if (createdAgent && functionReferencesDirty) {
      setIsSaving(true);
      try {
        const references = await buildAgentFunctionReferences(functions);
        await axios.patch(`${config.BASE_URL}/agents/${encodeURIComponent(createdAgent.id || createdAgent.agent_id)}`,
          { functions: references }, { headers: getAuthHeaders() });
        setFunctionReferencesDirty(false);
        setSaveMessage("Agent functions updated.");
        toast.success("Agent functions updated.");
      } catch (error) {
        setSaveError(parseApiError(error, "Unable to save agent functions."));
      } finally {
        setIsSaving(false);
      }
      return;
    }
    if (createdAgent) {
      if (testStatus !== "idle") await teardownTest();
      navigate("/agents");
      return;
    }

    if (agentLoading || (isEditMode && !appliedRef.current)) {
      setSaveError("Agent details are still loading. Please wait a moment.");
      return;
    }

    setSaveMessage("");
    setSaveError("");

    const trimmedName = agentName.trim();
    if (!trimmedName || trimmedName === "Unnamed Agent") {
      setSaveError("Please enter an agent name before saving.");
      return;
    }
    setWelcomeError("");
    if (welcomeMode !== "silent" && !welcomeMessage.trim()) {
      setWelcomeError("Welcome message is required.");
      setWelcomeOpen(true);
      setSaveError("Please enter a welcome message before saving.");
      return;
    }
    if (!systemPrompt.trim()) {
      setSaveError("Please write a system prompt before saving.");
      return;
    }
    if (!getToken()) {
      setSaveError("Authentication token not found. Please login again.");
      navigate("/login", { replace: true });
      return;
    }
    if (catalogLoading || catalogError || !availableVoices.some((item) => item.id === voice)) {
      setSaveError("Please load the voice catalog and select an available voice before saving.");
      return;
    }
    if (webhookUrl.trim()) {
      setSaveError("You typed a webhook URL but did not click Add. Add it or clear the field.");
      return;
    }
    if (extractionFields.some((f) => !f.name.trim())) {
      setSaveError("Every post-call extraction field needs a name.");
      return;
    }
    if (emergencyFallback && !emergencyNumber.trim()) {
      setSaveError("Enter a phone number for the emergency fallback or turn it off.");
      return;
    }

    try {
      setIsSaving(true);

      const voiceMeta = catalog.voices.find((item) => item.id === voice);
      const selectedAccent = catalog.accents.find((item) => item.id === accent);
      const modelMeta = models.find((m) => m.id === model);

      const calendarIds = selectedCalendar ? [selectedCalendar] : [];
      const crmProvider = salesforce ? "salesforce" : gohighlevel ? "gohighlevel" : null;

      const webhookList = webhooks.map(({ id, ...w }) => ({
        url: w.url,
        method: "POST",
        headers: w.headers || {},
        retries: Math.max(0, Number(w.retries) || 0),
        timeout_seconds: 10,
      }));

      const promptVariables = {};
      promptVars.forEach(({ key, value }) => {
        if (key.trim()) promptVariables[key.trim()] = value ?? "";
      });

      const payload = {
        name: trimmedName,
        ...(isEditMode ? {} : { status: "active", ...(CLIENT_ID ? { client_id: CLIENT_ID } : {}) }),
        timezone,

        model: model ? { id: model, name: modelMeta?.id || model } : null,
        voice: {
          id: voiceMeta?.id || voice,
          name: voiceMeta?.name || voice,
          gender: (voiceMeta?.gender || "unknown").toLowerCase(),
        },
        memory: { enabled: memoryEnabled },
        emotion: { enabled: emotionEnabled },
        accent: {
          country: selectedAccent?.label || accent,
          language: langCode(selectedLanguage),
          languages: selectedAccent?.languages?.length
            ? selectedAccent.languages
            : [selectedLanguage],
        },
        conversation_start_mode: welcomeMode,
        welcome_message: {
          enabled: welcomeMode !== "silent",
          message: welcomeMode === "silent" ? null : welcomeMessage,
        },

        system_prompt: { content: systemPrompt },

        functions: await buildAgentFunctionReferences(functions),

        calendar: {
          enabled: calendarIds.length > 0,
          calendar_id: calendarIds[0] || null,
          calendar_ids: calendarIds,
        },
        crm_sync: {
          enabled: Boolean(crmProvider),
          provider: crmProvider,
          connection_id: null,
          sync_leads: Boolean(crmProvider),
          configuration: {},
        },
        knowledge_base: {
          enabled: selectedKnowledgeBaseIds.length > 0,
          knowledge_base_ids: selectedKnowledgeBaseIds,
        },

        speech_settings: {
          language: langCode(selectedLanguage),
          speed: speechSpeed,
          speech_speed: speechSpeed,
          pitch: 0,
          silence: {
            enabled: endOnSilence,
            timeout_seconds: endOnSilence ? silenceTimeout : null,
          },
          transcription_language: transcriptionLanguage === "auto" ? null : langCode(transcriptionLanguage),
          background_sound: backgroundSound === "none" ? null : backgroundSound,
          interruption_sensitivity: interruptionSensitivity,
          reminder_message: {
            enabled: Boolean(reminderMessage.trim()),
            message: reminderMessage.trim() || null,
            max_reminders: Math.max(0, Number(reminderTimes) || 0),
            interval_seconds: Math.max(1, Number(reminderSeconds) || 1),
          },
        },

        call_settings: {
          recording_enabled: true,
          transcription_enabled: true,
          voicemail_detection: voicemailDetection,
          max_duration: { enabled: true, duration_minutes: durationLimit },
          end_call_on_silence: {
            enabled: endOnSilence,
            timeout_seconds: endOnSilence ? silenceTimeout : null,
          },
          emergency_fallback: {
            enabled: emergencyFallback,
            phone_number: emergencyFallback ? emergencyNumber.trim() : null,
          },
          fallback: {
            enabled: true,
            message: "Sorry, I am unable to help with that right now. Please try again later.",
          },
          advanced: { ring_duration_seconds: ringDuration },
        },

        post_call_data_extraction: {
          model: extractionModel,
          fields: buildExtractionPayload(),
        },

        webhook_settings: {
          enabled: webhookList.length > 0,
          webhooks: webhookList,
          events: ["call_started", "call_ended"],
          configuration: webhookList[0] || {
            url: null, method: "POST", headers: {}, retries: 0, timeout_seconds: 10,
          },
        },

        prompt_variables: promptVariables,
        metadata: { temperature },
      };

      if (isEditMode) {
        const patchPayload = {
          ...payload,
          system_prompt: systemPrompt,
          welcome_message: welcomeMode === "silent" ? "" : welcomeMessage,
          voice: voiceMeta?.id || voice,
          emotion: emotionEnabled ? "enabled" : "disabled",
          accent: accent,
          knowledge_base: selectedKnowledgeBaseIds.map((kbId) => {
            const kb = knowledgeBases.find((item) => item.id === kbId);
            return { id: kbId, knowledge_base_id: kbId, name: kb?.name || kb?.title || "" };
          }),
        };
        await axios.patch(
          `${config.BASE_URL}/agents/${encodeURIComponent(editId)}`,
          patchPayload,
          { headers: getAuthHeaders() }
        );
        setFunctionReferencesDirty(false);
        setSaveMessage("Agent updated. You can run Start Test, or go back to Agents.");
        toast.success("Agent updated successfully!", { position: "top-right", autoClose: 1800 });
        return;
      }

      const response = await axios.post(`${config.BASE_URL}/agents`, payload, { headers: getAuthHeaders() });

      setCreatedAgent(response.data);
      setFunctionReferencesDirty(false);
      setSaveMessage("Agent created. You can now run Start Test, then click Done.");
      localStorage.setItem("ravanai_last_created_agent", JSON.stringify(response.data));

      toast.success("Agent created successfully!", { position: "top-right", autoClose: 1800 });
    } catch (error) {
      console.error("Create Agent API failed:", {
        status: error?.response?.status,
        response: error?.response?.data,
      });
      const apiError = parseApiError(error, isEditMode ? "Unable to update the agent. Please try again." : "Unable to create the agent. Please try again.");
      setSaveError(apiError);
      toast.error(apiError);
    } finally {
      setIsSaving(false);
    }
  };

  // Accent changed (used by the Accent panel AND by the voice picker dropdown)
  const handleAccentSelect = (accentId) => {
    setAccent(accentId);
    const chosen = catalog.accents.find((item) => item.id === accentId);
    if (selectedLanguage !== AUTO_LANGUAGE_ID && chosen?.languages?.length && !chosen.languages.includes(selectedLanguage)) {
      setSelectedLanguage(chosen.languages[0]);
    }
  };

  const currentVoice = catalog.voices.find((item) => item.id === voice);
  const voiceLabel = currentVoice?.name || "Select voice";
  const accentLabel = catalog.accents.find((item) => item.id === accent)?.label || accent;

  // Shared props for the function modals (add vs edit)
  const modalSaveHandler = editingFn ? handleUpdateFunction : handleAddFunction;

  // Mobile header helpers
  const headerAgentId = createdAgent?.id || editId || "";
  const handleCopyAgentId = () => {
    if (!headerAgentId) {
      toast.info("Save the agent first to copy its ID.");
      return;
    }
    navigator.clipboard.writeText(headerAgentId);
    toast.success("Agent ID copied");
  };

  // System prompt stats (mobile header chips)
  const promptWords = systemPrompt.trim() ? systemPrompt.trim().split(/\s+/).length : 0;
  const promptTokens = Math.floor(systemPrompt.length / 4);

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <div className="flex h-screen max-h-screen flex-col overflow-hidden bg-white text-zinc-900 transition-colors duration-300 lg:bg-zinc-100 dark:bg-[#09090B] dark:text-zinc-100">
      <style>{`
        .thin-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
        .thin-scroll::-webkit-scrollbar-track { background: transparent; }
        .thin-scroll::-webkit-scrollbar-thumb { background: rgba(120,120,130,0.35); border-radius: 9999px; }
        .thin-scroll { scrollbar-width: thin; }
      `}</style>

      {/* TOP BAR */}
      <div className="z-20 shrink-0 border-b border-black/[0.06] bg-white/95 backdrop-blur-xl lg:bg-zinc-100/95 dark:border-white/[0.06] dark:bg-[#09090B]/95">
        <div className="hidden items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:flex lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => navigate("/agents")}
              className="flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
            >
              <ArrowLeft size={14} /> Back
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-zinc-500">Agent name :</span>
                {isEditingName && !createdAgent ? (
                  <input
                    autoFocus
                    value={agentName}
                    onChange={(e) => setAgentName(e.target.value)}
                    onBlur={() => setIsEditingName(false)}
                    onKeyDown={(e) => e.key === "Enter" && setIsEditingName(false)}
                    className="bg-transparent text-sm font-semibold outline-none"
                  />
                ) : (
                  <span className="text-sm font-semibold">{agentName}</span>
                )}
                <HelpCircle size={13} className="text-zinc-400" />
                {!createdAgent && (
                  <button onClick={() => setIsEditingName(true)} className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200">
                    <Pencil size={13} />
                  </button>
                )}
              </div>
              <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-zinc-500">
                <span>{createdAgent?.id ? `${createdAgent.id.slice(0, 8)}…` : isEditMode ? (agentLoading ? "Loading agent…" : `${editId.slice(0, 8)}…`) : "Not saved yet"}</span>
                {(createdAgent?.id || isEditMode) && (
                  <button onClick={() => { navigator.clipboard.writeText(createdAgent?.id || editId); toast.success("Agent ID copied"); }}>
                    <Copy size={11} />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1">
            <div className="flex items-center gap-2">
              <ThemeToggle theme={theme} onToggle={handleThemeToggle} />
              <button
                onClick={handleSaveAgent}
                disabled={isSaving || agentLoading}
                className="flex h-9 items-center rounded-lg bg-cyan-500 px-4 text-xs font-semibold text-white transition hover:bg-cyan-400 disabled:opacity-60 dark:bg-cyan-400 dark:text-slate-950"
              >
                {isSaving ? "Saving..." : createdAgent && !functionReferencesDirty ? "Done" : isEditMode || createdAgent ? "Save Changes" : "Save"}
              </button>
            </div>
            <div className="max-w-[420px] text-right text-[10px]">
              {saveError ? (
                <span className="whitespace-pre-wrap text-red-500">{saveError}</span>
              ) : saveMessage ? (
                <span className="text-emerald-500">{saveMessage}</span>
              ) : null}
            </div>
          </div>
        </div>

        {/* MOBILE HEADER (below lg) */}
        <div className="px-4 py-3 lg:hidden">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => navigate("/agents")}
              aria-label="Back"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-black/[0.08] bg-white text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
            >
              <ArrowLeft size={14} />
            </button>
            {isEditingName && !createdAgent ? (
              <input
                autoFocus
                value={agentName}
                onChange={(e) => setAgentName(e.target.value)}
                onBlur={() => setIsEditingName(false)}
                onKeyDown={(e) => e.key === "Enter" && setIsEditingName(false)}
                className="min-w-0 flex-1 bg-transparent text-sm font-semibold outline-none"
              />
            ) : (
              <span className="min-w-0 truncate text-sm font-semibold">{agentName}</span>
            )}
            <HelpCircle size={13} className="shrink-0 text-zinc-400" />
            {!createdAgent && (
              <button onClick={() => setIsEditingName(true)} aria-label="Edit agent name" className="shrink-0 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200">
                <Pencil size={13} />
              </button>
            )}
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-1.5 text-[11px] text-zinc-500">
              <span className="truncate">{createdAgent?.id ? `${createdAgent.id.slice(0, 8)}…` : isEditMode ? (agentLoading ? "Loading agent…" : `${editId.slice(0, 8)}…`) : "Not saved yet"}</span>
              {(createdAgent?.id || isEditMode) && (
                <button onClick={handleCopyAgentId}>
                  <Copy size={11} />
                </button>
              )}
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <span
                aria-hidden="true"
                className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-black/[0.08] bg-white text-cyan-600 dark:border-white/[0.08] dark:bg-[#101012] dark:text-cyan-400"
              >
                <Compass size={14} />
                <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-cyan-500" />
              </span>
              <ThemeToggle theme={theme} onToggle={handleThemeToggle} />
              <button
                type="button"
                onClick={handleCopyAgentId}
                aria-label="Copy agent ID"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/[0.08] bg-white text-zinc-600 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
              >
                <Copy size={14} />
              </button>
              <button
                onClick={handleSaveAgent}
                disabled={isSaving || agentLoading}
                className="flex h-8 items-center rounded-lg bg-cyan-500 px-4 text-xs font-semibold text-white transition hover:bg-cyan-400 disabled:opacity-60 dark:bg-cyan-400 dark:text-slate-950"
              >
                {isSaving ? "Saving..." : createdAgent && !functionReferencesDirty ? "Done" : isEditMode || createdAgent ? "Save Changes" : "Save"}
              </button>
            </div>
          </div>

          {(saveError || saveMessage) && (
            <div className="mt-1.5 text-right text-[10px]">
              {saveError ? (
                <span className="whitespace-pre-wrap text-red-500">{saveError}</span>
              ) : (
                <span className="text-emerald-500">{saveMessage}</span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* MOBILE TABS (below lg) */}
      <div className="shrink-0 px-4 pt-3 lg:hidden">
        <div role="tablist" className="grid grid-cols-3 gap-1 rounded-lg border border-black/[0.08] bg-white p-1 dark:border-white/[0.08] dark:bg-[#101012]">
          {[["config", "Configuration"], ["tools", "Tools"], ["test", "Test Agent"]].map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={mobileTab === key}
              onClick={() => setMobileTab(key)}
              className={`h-8 rounded-md text-[11px] font-medium transition ${
                mobileTab === key
                  ? "bg-zinc-100 text-zinc-900 dark:bg-white/[0.08] dark:text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* 3-COLUMN (desktop) / ONE TAB AT A TIME (mobile) */}
      <div className={`grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-hidden p-3 sm:p-5 ${mobileTab === "test" ? "bg-zinc-100 dark:bg-transparent" : ""} lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)_minmax(300px,0.8fr)] lg:bg-transparent lg:p-4`}>
        {/* LEFT */}
        <div className={`thin-scroll ${mobileTab === "config" ? "flex" : "hidden"} h-full min-h-0 flex-col gap-3 overflow-y-auto pb-4 lg:flex lg:pr-2`}>
          <div className="relative flex flex-col gap-2 lg:flex-row lg:flex-nowrap lg:items-center lg:gap-1.5">
            {/* Model */}
            <div className="relative flex w-full items-center gap-2 lg:w-auto lg:min-w-0 lg:shrink lg:gap-1">
              <button onClick={() => setShowModelPicker((v) => !v)} className={`${pillBtn} min-w-0 flex-1 lg:flex-initial`}>
                <span className="min-w-0 max-w-[160px] truncate">{model || "Select model"}</span>
                <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
                <HelpCircle size={13} className="text-zinc-400 lg:hidden" />
              </button>
              <button
                onClick={() => setShowProviderSettings((v) => !v)}
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition lg:h-8 lg:w-8 ${
                  showProviderSettings
                    ? "border-cyan-500/50 bg-cyan-500/[0.08] text-cyan-600 dark:text-cyan-400"
                    : "border-black/[0.08] bg-white text-zinc-500 dark:border-white/[0.08] dark:bg-[#101012]"
                }`}
              >
                <SlidersHorizontal size={12} />
              </button>
              {showModelPicker && (
                <ModelDropdown
                  models={models}
                  current={model}
                  onSelect={(id) => {
                    setModel(id);
                    setShowModelPicker(false);
                  }}
                  onClose={() => setShowModelPicker(false)}
                />
              )}
              {showProviderSettings && (
                <AIProviderSettings
                  temperature={temperature}
                  onTemperatureChange={setTemperature}
                  onClose={() => setShowProviderSettings(false)}
                />
              )}
            </div>

            {/* Voice */}
            <div className="relative flex w-full items-center gap-1 lg:w-auto lg:min-w-0 lg:shrink">
              <button onClick={() => setShowVoicePicker(true)} disabled={testStatus !== "idle"} className={`${pillBtn} lg:min-w-0 disabled:opacity-50`}>
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400 text-[9px] font-bold text-slate-900 lg:h-4 lg:w-4 lg:text-[8px]">
                  {String(voiceLabel)[0]?.toUpperCase()}
                </span>
                <span className="min-w-0 truncate">{voiceLabel}</span>
                <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
                <HelpCircle size={13} className="text-zinc-400 lg:hidden" />
              </button>
            </div>

            {/* Memory */}
            <div className="relative w-full lg:w-auto lg:shrink-0">
              <button onClick={() => setShowMemoryMenu((v) => !v)} className={pillBtn}>
                <span>Memory</span>
                <HelpCircle size={11} className="text-zinc-400" />
                <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
              </button>
              {showMemoryMenu && (
                <ToggleMenu
                  onSelect={(v) => { setMemoryEnabled(v === "Enable"); setShowMemoryMenu(false); }}
                  onClose={() => setShowMemoryMenu(false)}
                  selected={memoryEnabled ? "Enable" : "Disable"}
                />
              )}
            </div>

            {/* Emotion */}
            <div className="relative w-full lg:w-auto lg:shrink-0">
              <button onClick={() => setShowEmotionMenu((v) => !v)} className={pillBtn}>
                <span>Emotion</span>
                <HelpCircle size={11} className="text-zinc-400" />
                <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
              </button>
              {showEmotionMenu && (
                <ToggleMenu
                  onSelect={(v) => { setEmotionEnabled(v === "Enable"); setShowEmotionMenu(false); }}
                  onClose={() => setShowEmotionMenu(false)}
                  selected={emotionEnabled ? "Enable" : "Disable"}
                />
              )}
            </div>

            {/* Accent (desktop: the dropdown is anchored to the whole row so it lines up with the column's right edge) */}
            <div className="relative w-full lg:static lg:w-auto lg:shrink-0">
              <button onClick={() => setShowAccentPanel((v) => !v)} className={pillBtn}>
                <span>Accent</span>
                <HelpCircle size={11} className="text-zinc-400" />
                <span className="text-zinc-500">
                  <span className="lg:hidden">{accentLabel || "None"}</span>
                  <span className="hidden lg:inline">{String(accentLabel)[0]}.</span>
                </span>
                <ChevronDown size={11} className="ml-auto shrink-0 text-zinc-400 lg:ml-0" />
              </button>
              {showAccentPanel && (
                <AccentPanel
                  accents={catalog.accents}
                  languages={catalog.languages}
                  current={accent}
                  selectedLanguage={selectedLanguage}
                  onSelect={handleAccentSelect}
                  onLanguageSelect={setSelectedLanguage}
                  loading={catalogLoading}
                  onClose={() => setShowAccentPanel(false)}
                />
              )}
            </div>
          </div>

          {/* Welcome Message */}
          <div className="rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
            <button onClick={() => setWelcomeOpen((v) => !v)} className="flex w-full items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2">
                <MessageSquare size={12} className="text-zinc-500" />
                <span className="text-xs font-medium">Welcome Message</span>
                <HelpCircle size={11} className="text-zinc-400" />
              </div>
              {welcomeOpen ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
            </button>
            {welcomeOpen && (
              <div className="border-t border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
                <select value={welcomeMode} onChange={(e) => { setWelcomeMode(e.target.value); setWelcomeError(""); }}
                  className="h-9 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[12px] dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
                >
                  <option value="user_first">User speaks first</option>
                  <option value="agent_first">Agent speaks first</option>
                  <option value="silent">Silent</option>
                </select>
                <textarea
                  value={welcomeMessage}
                  onChange={(e) => { setWelcomeMessage(e.target.value); if (welcomeError) setWelcomeError(""); }}
                  rows={3}
                  disabled={welcomeMode === "silent"}
                  required={welcomeMode !== "silent"}
                  aria-invalid={Boolean(welcomeError)}
                  placeholder="Enter the welcome message..."
                  className={`mt-3 w-full resize-y rounded-lg border bg-white px-3 py-2.5 text-[12px] text-zinc-800 outline-none placeholder:text-zinc-400 disabled:opacity-50 dark:bg-[#0e0f12] dark:text-zinc-100 ${
                    welcomeError
                      ? "border-red-500 focus:border-red-500 dark:border-red-500"
                      : "border-black/[0.08] dark:border-white/[0.08]"
                  }`}
                />
                {welcomeError && <p className="mt-1.5 text-[11px] text-red-500">{welcomeError}</p>}
              </div>
            )}
          </div>

          {/* System Prompt */}
          <div className="flex min-h-[260px] flex-1 flex-col overflow-hidden rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
            <div className="flex flex-col items-start gap-2 border-b border-black/[0.06] px-4 py-2.5 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between dark:border-white/[0.06]">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-red-400" />
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">System Prompt</span>
                <HelpCircle size={11} className="text-zinc-400" />
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <div className="relative">
                  <button
                    onClick={() => setShowTimezonePicker((v) => !v)}
                    className="flex items-center gap-1 rounded-md border border-black/[0.08] px-2 py-1 text-[10px] font-medium text-cyan-600 dark:border-white/[0.08] dark:text-cyan-400"
                  >
                    <Clock size={10} /> {timezone} <ChevronDown size={10} />
                  </button>
                  {showTimezonePicker && (
                    <TimezonePicker current={timezone} onSelect={setTimezone} onClose={() => setShowTimezonePicker(false)} />
                  )}
                </div>
                <span className="flex items-center gap-1 rounded-md border border-black/[0.08] px-2 py-1 text-[10px] text-zinc-600 dark:border-white/[0.08] dark:text-zinc-400">
                  <span className="text-cyan-500">✱</span>
                  <span className="lg:hidden">~{promptTokens} tokens</span>
                  <span className="hidden lg:inline">≈{Math.ceil(systemPrompt.length / 4)} tokens</span>
                </span>
                <span className="hidden rounded-md border border-black/[0.08] px-2 py-1 text-[10px] text-zinc-600 lg:inline dark:border-white/[0.08] dark:text-zinc-400">
                  {"{var}"} for variables
                </span>
                <span className="text-[10px] text-zinc-500 lg:hidden">{promptWords} / {MAX_PROMPT_WORDS} words</span>
              </div>
            </div>
            <textarea
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              placeholder="Type in a universal prompt for your agent, such as its role, conversational style, objective, etc."
              className="min-h-0 flex-1 resize-none bg-transparent px-4 py-3 text-[13px] leading-relaxed outline-none placeholder:text-zinc-500 dark:text-zinc-200"
            />
          </div>
        </div>

        {/* MIDDLE */}
        <div className={`thin-scroll ${mobileTab === "tools" ? "block" : "hidden"} h-full min-h-0 space-y-0 overflow-y-auto pb-4 lg:block lg:space-y-2.5 lg:pr-2`}>
          {/* FUNCTIONS */}
          <Section
            icon={Braces}
            title="Functions"
            badge={String(functions.length)}
            badgeTone="neutral"
            extras={
              <>
                <Compass size={14} className="text-cyan-600 dark:text-cyan-400" />
                <Info size={14} className="text-zinc-500 dark:text-zinc-400" />
              </>
            }
            open={openSections.functions}
            onToggle={() => toggleSection("functions")}
          >
            <div className="relative mb-3" ref={functionDropdownRef}>
              <button ref={functionButtonRef} type="button" onClick={toggleFunctionDropdown} className={btnPrimary}>
                <Plus size={12} />
                Add Function
                <ChevronDown size={12} className={`transition-transform ${showFunctionDropdown ? "rotate-180" : ""}`} />
              </button>

              <button type="button" onClick={() => showSharedFunctions ? setShowSharedFunctions(false) : openSharedFunctions()} className={`${btnGhost} mt-2`}>
                <BookOpen size={12} /> Shared Functions
              </button>
              <AnimatePresence>
                {showFunctionDropdown && functionMenuPos && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 28 }}
                    style={{ position: "fixed", width: 320, ...functionMenuPos }}
                    className="z-[70] overflow-y-auto rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]"
                  >
                    {functionOptions.map((option, index) => {
                      const Icon = option.icon;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => handleSelectFunctionType(option.id)}
                          className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04] ${
                            index !== functionOptions.length - 1 ? "border-b border-black/[0.05] dark:border-white/[0.05]" : ""
                          }`}
                        >
                          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/[0.08] bg-black/[0.02] dark:border-white/[0.08] dark:bg-white/[0.03]">
                            <Icon size={15} className="text-zinc-600 dark:text-zinc-300" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[13.5px] font-semibold text-zinc-900 dark:text-zinc-100">{option.title}</p>
                            <p className="mt-0.5 text-[12px] leading-snug text-zinc-500">{option.description}</p>
                          </div>
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {showSharedFunctions && (
              <div className="mb-3 space-y-2 rounded-lg border border-black/[0.08] p-3 dark:border-white/[0.08]">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold">Organization functions</p>
                  <button type="button" onClick={syncFunctionsFromServer} disabled={sharedLoading} aria-label="Refresh shared functions" className={btnGhost}><RefreshCw size={12} /></button>
                </div>
                <input className={inputCls} value={sharedSearch} onChange={(e) => setSharedSearch(e.target.value)} placeholder="Search shared functions..." />
                {sharedLoading ? <EmptyBox>Loading shared functions...</EmptyBox> : sharedError ? (
                  <p role="alert" className="text-xs text-red-500">{sharedError}</p>
                ) : (
                  <div className="thin-scroll max-h-60 space-y-2 overflow-y-auto">
                    {sharedFunctions.filter((fn) => `${fn.name} ${fn.description}`.toLowerCase().includes(sharedSearch.trim().toLowerCase())).map((fn) => {
                      const attached = functions.some((item) => item.serverId === fn.serverId);
                      const busy = Boolean(fnBusyId || fnSaving || isSaving);
                      return (
                        <div key={fn.serverId} className="flex items-center gap-2 rounded-md border border-black/[0.06] p-2 dark:border-white/[0.06]">
                          <div className="min-w-0 flex-1"><p className="truncate text-xs font-medium">{fn.name}</p><p className="truncate text-[10px] text-zinc-500">{functionTypeLabel(fn.type)}</p></div>
                          <button type="button" disabled={attached || busy} onClick={() => handleAttachFunction(fn)} className={`${btnGhost} disabled:opacity-50`}>{attached ? "Attached" : "Attach"}</button>
                          <button type="button" disabled={busy} onClick={() => handleEditFunction(fn)} aria-label="Edit shared function" title="Edit for all agents" className="p-1 text-zinc-400 disabled:opacity-50"><Pencil size={13} /></button>
                          <button type="button" disabled={attached || busy} onClick={() => setDeleteTarget(fn)} aria-label="Delete shared function permanently" title="Delete shared function permanently" className="p-1 text-red-500 disabled:opacity-40"><Trash2 size={13} /></button>
                        </div>
                      );
                    })}
                    {sharedFunctions.length === 0 && <EmptyBox>No shared functions yet.</EmptyBox>}
                  </div>
                )}
              </div>
            )}
            <div className="mb-3 flex h-9 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-3 dark:border-white/[0.08] dark:bg-[#0e0f12]">
              <Search size={13} className="shrink-0 text-zinc-500" />
              <input
                type="text"
                value={functionSearch}
                onChange={(e) => setFunctionSearch(e.target.value)}
                placeholder="Search functions..."
                className="min-w-0 flex-1 bg-transparent text-[12px] text-zinc-800 outline-none placeholder:text-zinc-500 dark:text-zinc-200"
              />
              {functionSearch && (
                <button type="button" onClick={() => setFunctionSearch("")} className="shrink-0 rounded-full p-0.5 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-600 dark:hover:bg-white/[0.08] dark:hover:text-zinc-300">
                  <X size={12} />
                </button>
              )}
            </div>

            {functions.length === 0 ? (
              <EmptyBox>No functions available yet.</EmptyBox>
            ) : filteredFunctions.length === 0 ? (
              <EmptyBox>
                No functions match "<span className="font-semibold text-zinc-700 dark:text-zinc-300">{functionSearch}</span>"
              </EmptyBox>
            ) : (
              <div className="space-y-2">
                {filteredFunctions.map((fn) => {
                  const isEnabled = fn.enabled !== false;
                  const busy = fnBusyId === fn.id;
                  return (
                    <div
                      key={fn.id}
                      className={`rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 transition dark:border-white/[0.06] dark:bg-white/[0.02] ${busy ? "opacity-60" : ""}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <Wrench size={13} className="shrink-0 text-zinc-500" />
                            <p className="truncate text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{fn.name}</p>
                            <Info size={12} className="shrink-0 text-zinc-400" />
                          </div>
                          {fn.description && (
                            <p className="mt-1 truncate text-[11px] text-zinc-400 dark:text-zinc-500" title={fn.description}>
                              {fn.description}
                            </p>
                          )}
                        </div>
                        <div className="flex shrink-0 items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => handleEditFunction(fn)}
                            disabled={busy}
                            aria-label="Edit function"
                            className="rounded-md p-1 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-700 disabled:opacity-50 dark:hover:bg-white/[0.06] dark:hover:text-zinc-200"
                          >
                            <Pencil size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDetachTarget(fn)}
                            disabled={Boolean(fnBusyId || fnSaving || isSaving)}
                            aria-label="Detach function from this agent"
                            title="Detach from this agent (save to apply)"
                            className="rounded-md p-1 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500 disabled:opacity-50"
                          >
                            <Trash2 size={13} />
                          </button>
                          <span title="Enable or disable this shared function for all assigned agents"><Switch value={isEnabled} onChange={() => handleToggleFunction(fn)} size="sm" /></span>
                        </div>
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <span className="rounded-md border border-black/[0.08] bg-white px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-wide text-zinc-500 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-400">
                          {functionTypeLabel(fn.type)}
                        </span>
                        <span className="rounded-md bg-cyan-500/10 px-1.5 py-0.5 text-[9.5px] font-semibold text-cyan-600 dark:text-cyan-400">
                          Agent
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Section>

          {/* CALENDARS */}
          <Section icon={Calendar} title="Calendars" open={openSections.calendars} onToggle={() => toggleSection("calendars")}>
            <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
              <Globe size={12} className="text-zinc-500" />
              Calendar Time Zone
              <HelpCircle size={11} className="text-zinc-400" />
            </p>
            <select value={calendarTimezone} onChange={(e) => setCalendarTimezone(e.target.value)} className={`${inputCls} mb-3`}>
              {TIMEZONES.map((tz) => (<option key={tz} value={tz}>{tz}</option>))}
            </select>

            <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
              Select a calendar integration. Only one can be active at a time.
            </p>

            <div className="space-y-2">
              <RadioOption label="GoHighLevel (GHL)" sub="GoHighLevel / Lead Connector calendar" name="calendar" value="ghl" selected={selectedCalendar} onSelect={setSelectedCalendar} />
              <RadioOption label="Cal.com" sub="Cal.com appointment scheduling" name="calendar" value="calcom" selected={selectedCalendar} onSelect={setSelectedCalendar} />
            </div>
            {selectedCalendar && (
              <button type="button" onClick={() => setSelectedCalendar("")} className="mt-2 text-[11px] text-zinc-500 underline">
                Clear selection
              </button>
            )}
          </Section>

          {/* CRM SYNC */}
          <Section icon={RefreshCw} title="CRM Sync" badge="Connect a CRM to sync leads" open={openSections.crm} onToggle={() => toggleSection("crm")}>
            <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
              Pick the CRM that should receive leads from this agent. Only one provider can be selected.
            </p>
            <div className="space-y-2">
              <ToggleRow label="Salesforce" sub="Sync leads to Salesforce" badge="NOT CONNECTED" value={salesforce} onChange={(v) => { setSalesforce(v); if (v) setGohighlevel(false); }} />
              <ToggleRow label="GoHighLevel" sub="Sync leads to GoHighLevel / Lead Connector" badge="NOT CONNECTED" value={gohighlevel} onChange={(v) => { setGohighlevel(v); if (v) setSalesforce(false); }} />
            </div>
          </Section>

          {/* KNOWLEDGE BASE */}
          <Section icon={BookOpen} title="Knowledge Base" open={openSections.knowledge} onToggle={() => toggleSection("knowledge")}>
            <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">Select a knowledge base for this agent</p>
            <div className="space-y-3 rounded-lg border border-black/[0.08] bg-white p-3 dark:border-white/[0.10] dark:bg-white/[0.02]">
              <label className="block text-[12px] font-medium text-zinc-700 dark:text-zinc-300">Select Knowledge Base</label>
              {knowledgeBasesLoading ? (
                <p className="text-[12px] text-zinc-500">Loading knowledge bases...</p>
              ) : knowledgeBases.length === 0 ? (
                <p className="text-[12px] text-zinc-500">No knowledge bases found. Create one first.</p>
              ) : (
                <div className="max-h-48 space-y-2 overflow-y-auto">
                  {knowledgeBases.map((kb) => (
                    <label key={kb.id} className="flex cursor-pointer items-start gap-2 rounded-lg border border-black/[0.06] p-2.5 text-[12px] dark:border-white/[0.08]">
                      <input
                        type="checkbox"
                        checked={selectedKnowledgeBaseIds.includes(kb.id)}
                        onChange={(e) =>
                          setSelectedKnowledgeBaseIds((cur) => (e.target.checked ? [...cur, kb.id] : cur.filter((id) => id !== kb.id)))
                        }
                        className="mt-0.5 accent-cyan-500"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium text-zinc-800 dark:text-zinc-200">{kb.name}</span>
                        <span className="block truncate text-zinc-500">{kb.description || "No description"}</span>
                      </span>
                    </label>
                  ))}
                </div>
              )}
              <button type="button" onClick={() => navigate("/knowledge-base")} className={btnGhost}>
                <ExternalLink size={13} /> Manage Knowledge Bases
              </button>
            </div>
          </Section>

          {/* SPEECH SETTINGS */}
          <Section icon={Mic2} title="Speech Settings" open={openSections.speech} onToggle={() => toggleSection("speech")}>
            <Label>Transcription Language</Label>
            <select value={transcriptionLanguage} onChange={(e) => setTranscriptionLanguage(e.target.value)} className={`${inputCls} mb-4`}>
              <option value="auto">Auto-detect (default)</option>
              {catalog.languages.filter((language) => language.id !== "auto").map((language) => (
                <option key={language.id} value={language.id}>{language.label}</option>
              ))}
            </select>

            <Label>Background Sound</Label>
            <select value={backgroundSound} onChange={(e) => setBackgroundSound(e.target.value)} className={`${inputCls} mb-4 capitalize`}>
              {BACKGROUND_SOUNDS.map((s) => (<option key={s} value={s}>{s}</option>))}
            </select>

            <SliderRow label="Interruption Sensitivity" value={interruptionSensitivity} min={0} max={1} step={0.1} display={interruptionSensitivity.toFixed(1)} onChange={setInterruptionSensitivity} />
            <SliderRow label="Speech Speed" value={speechSpeed} min={0.5} max={2} step={0.1} display={speechSpeed.toFixed(1)} onChange={setSpeechSpeed} />

            <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
              <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Reminder Message Frequency</p>
              <p className="mt-0.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">Control how often AI sends a reminder message.</p>

              <div className="mt-4 flex items-center gap-3">
                <input type="number" min="1" value={reminderSeconds} onChange={(e) => setReminderSeconds(Number(e.target.value))} className={`${inputCls} !w-[80px]`} />
                <span className="text-[12px] text-zinc-500 dark:text-zinc-400">seconds</span>
                <input type="number" min="0" value={reminderTimes} onChange={(e) => setReminderTimes(Number(e.target.value))} className={`${inputCls} !w-[70px]`} />
                <span className="text-[12px] text-zinc-500 dark:text-zinc-400">times</span>
              </div>

              <p className="mb-2 mt-4 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">Reminder Message</p>
              <textarea value={reminderMessage} onChange={(e) => setReminderMessage(e.target.value)} placeholder="Enter reminder message..." rows={4} className={textareaCls} />
            </div>
          </Section>

          {/* CALL SETTINGS */}
          <Section icon={Phone} title="Call Settings" open={openSections.call} onToggle={() => toggleSection("call")}>
            <SwitchCard title="Voicemail detection" sub="Detect and handle voicemail automatically." value={voicemailDetection} onChange={setVoicemailDetection} />

            <SwitchCard title="End call on silence" sub="End call when prolonged silence is detected." value={endOnSilence} onChange={setEndOnSilence}>
              {endOnSilence && (
                <SliderRow label="Silence timeout" value={silenceTimeout} min={5} max={30} step={1} display={`${silenceTimeout} s`} onChange={setSilenceTimeout} integer />
              )}
            </SwitchCard>

            <div className={`mb-2 ${cardCls}`}>
              <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Max duration</p>
              <p className="mb-3 mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">Set a maximum call duration.</p>
              <SliderRow label="Duration limit" value={durationLimit} min={5} max={60} step={1} display={`${durationLimit} min`} onChange={setDurationLimit} integer />
            </div>

            <SwitchCard title="Emergency fallback" sub="Transfer the call to a backup number on failure." value={emergencyFallback} onChange={setEmergencyFallback}>
              {emergencyFallback && (
                <input value={emergencyNumber} onChange={(e) => setEmergencyNumber(e.target.value)} placeholder="+919876543210" className={inputCls} />
              )}
            </SwitchCard>

            <div className="rounded-lg border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-white/[0.02]">
              <button type="button" onClick={() => setAdvancedOpen((v) => !v)} className="flex w-full items-center justify-between gap-2 px-3.5 py-3">
                <span className="flex items-center gap-1.5 text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
                  Advanced <HelpCircle size={11} className="text-zinc-400" />
                </span>
                {advancedOpen ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
              </button>
              {advancedOpen && (
                <div className="border-t border-black/[0.06] px-3.5 pb-3.5 pt-3 dark:border-white/[0.06]">
                  <SliderRow label="Ring duration" value={ringDuration} min={5} max={60} step={1} display={`${ringDuration} s`} onChange={setRingDuration} integer />
                </div>
              )}
            </div>
          </Section>

          {/* POST-CALL DATA EXTRACTION */}
          <Section icon={BarChart3} title="Post-Call Data Extraction" open={openSections.postcall} onToggle={() => toggleSection("postcall")}>
            <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Post Call Data Retrieval</p>
                  <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">Define the information you need to extract from the call.</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button type="button" onClick={handleCopyExtraction} className={btnGhost}><ClipboardCopy size={12} />Copy</button>
                  <button type="button" onClick={handlePasteExtraction} className={btnGhost}><ClipboardPaste size={12} />Paste</button>
                </div>
              </div>

              {extractionFields.length === 0 ? (
                <p className="mt-4 text-[12px] text-zinc-500 dark:text-zinc-400">No fields yet. Add one below.</p>
              ) : (
                <div className="mt-4 space-y-2">
                  {extractionFields.map((field) => {
                    const typeMeta = EXTRACTION_FIELD_TYPES.find((t) => t.id === field.type);
                    const TypeIcon = typeMeta?.icon || Equal;
                    return (
                      <div key={field.id} className="flex items-center gap-3 rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
                        <TypeIcon size={14} className="shrink-0 text-zinc-500" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-mono text-[12.5px] font-medium text-zinc-800 dark:text-zinc-200" title={field.name}>{field.name}</p>
                          {field.description && (
                            <p className="mt-0.5 truncate text-[11px] text-indigo-500 dark:text-indigo-400" title={field.description}>{field.description}</p>
                          )}
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openExtractionModal(field.type, field)}
                            aria-label="Edit field"
                            className="rounded-md p-1.5 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-700 dark:hover:bg-white/[0.06] dark:hover:text-zinc-200"
                          >
                            <Pencil size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveExtractionField(field.id)}
                            aria-label="Delete field"
                            className="rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">
                <div className="relative" ref={addFieldRef}>
                  <button type="button" onClick={() => setShowAddFieldDropdown((v) => !v)} className={btnGhost}>
                    <Plus size={12} />Add
                  </button>
                  <AnimatePresence>
                    {showAddFieldDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 400, damping: 28 }}
                        className="absolute bottom-full left-0 z-50 mb-2 w-[220px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:border-white/[0.08] dark:bg-[#161618] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                      >
                        {EXTRACTION_FIELD_TYPES.map((type) => {
                          const Icon = type.icon;
                          return (
                            <button key={type.id} type="button" onClick={() => openExtractionModal(type.id)} className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13px] text-zinc-700 transition hover:bg-black/[0.03] dark:text-zinc-300 dark:hover:bg-white/[0.04]">
                              <Icon size={14} className="text-zinc-500" />
                              {type.label}
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="relative" ref={extractionModelRef}>
                  <button type="button" onClick={() => setShowExtractionModelDropdown((v) => !v)} className={btnGhost}>
                    <SlidersHorizontal size={12} className="text-zinc-500" />
                    {extractionModel}
                    <ChevronDown size={12} className="text-zinc-400" />
                  </button>
                  <AnimatePresence>
                    {showExtractionModelDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 400, damping: 28 }}
                        className="absolute bottom-full right-0 z-50 mb-2 w-[200px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:border-white/[0.08] dark:bg-[#161618] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                      >
                        {EXTRACTION_MODELS.map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => { setExtractionModel(m); setShowExtractionModelDropdown(false); }}
                            className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04] ${
                              extractionModel === m ? "font-semibold text-cyan-600 dark:text-cyan-400" : "text-zinc-700 dark:text-zinc-300"
                            }`}
                          >
                            {m}
                            {extractionModel === m && <Check size={13} className="text-cyan-500" />}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </Section>

          {/* WEBHOOK SETTINGS */}
          <Section icon={Webhook} title="Webhook Settings" open={openSections.webhook} onToggle={() => toggleSection("webhook")}>
            <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
              Add webhook URLs to receive event notifications when calls are completed.
            </p>

            <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
              <input type="text" value={webhookUrl} onChange={(e) => setWebhookUrl(e.target.value)} placeholder="Enter webhook URL" className={inputCls} />
              <div className="mt-3 grid grid-cols-2 gap-3">
                <input type="text" value={webhookHeaderName} onChange={(e) => setWebhookHeaderName(e.target.value)} placeholder="Header name" className={inputCls} />
                <input type="text" value={webhookHeaderValue} onChange={(e) => setWebhookHeaderValue(e.target.value)} placeholder="Header value" className={inputCls} />
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-zinc-600 dark:text-zinc-400">Retries</span>
                  <input type="number" min="0" value={webhookRetries} onChange={(e) => setWebhookRetries(Number(e.target.value))} className={`${inputCls} !w-[80px]`} />
                </div>
                <button type="button" onClick={handleAddWebhook} className={`${btnPrimary} !px-4 !py-2.5 !text-[13px]`}>
                  <Plus size={13} />Add
                </button>
              </div>
            </div>

            {webhooks.length === 0 ? (
              <div className="mt-3"><EmptyBox>No webhooks added yet. Add a URL above to get started.</EmptyBox></div>
            ) : (
              <div className="mt-3 space-y-2">
                {webhooks.map((wh) => (
                  <div key={wh.id} className="flex items-center justify-between gap-3 rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] font-semibold text-zinc-800 dark:text-zinc-200">{wh.url}</p>
                      <p className="mt-0.5 text-[10px] text-zinc-500">
                        {Object.keys(wh.headers).length > 0 && `${Object.keys(wh.headers).length} header(s) · `}
                        Retries: {wh.retries}
                      </p>
                    </div>
                    <button type="button" onClick={() => handleRemoveWebhook(wh.id)} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </Section>

          {/* PROMPT VARIABLES */}
          <div>
            <Section icon={Variable} title="Prompt Variables" badge={String(promptVars.length)} open={openSections.vars} onToggle={() => toggleSection("vars")}>
              <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                Use these in the system prompt as {"{key}"}, e.g. {"{hospital_name}"}.
              </p>
              <div className="space-y-2">
                {promptVars.map((v, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      value={v.key}
                      onChange={(e) => setPromptVars((prev) => prev.map((x, idx) => (idx === i ? { ...x, key: e.target.value } : x)))}
                      placeholder="key"
                      className={`${inputCls} !w-[40%]`}
                    />
                    <input
                      value={v.value}
                      onChange={(e) => setPromptVars((prev) => prev.map((x, idx) => (idx === i ? { ...x, value: e.target.value } : x)))}
                      placeholder="value"
                      className={inputCls}
                    />
                    <button type="button" onClick={() => setPromptVars((prev) => prev.filter((_, idx) => idx !== i))} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
              <button type="button" onClick={() => setPromptVars((prev) => [...prev, { key: "", value: "" }])} className={`${btnGhost} mt-3`}>
                <Plus size={12} />Add variable
              </button>
            </Section>
          </div>
        </div>

        {/* RIGHT — TEST AGENT */}
        <div className={`thin-scroll ${mobileTab === "test" ? "flex" : "hidden"} h-full min-h-0 flex-col ${testStatus === "idle" ? "overflow-y-auto pb-4" : "overflow-hidden"} rounded-xl border border-black/[0.06] bg-white lg:flex dark:border-white/[0.08] dark:bg-[#101012]`}>
          <div className="flex shrink-0 items-center justify-between border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
            <div className="flex items-center gap-2">
              <Mic size={13} className="text-cyan-500" />
              <span className="text-xs font-semibold">Test Agent</span>
              <HelpCircle size={12} className="text-cyan-500" />
            </div>
            <div className="flex items-center gap-2">
              {testStatus === "idle" && (
                <button type="button" onClick={() => { setTestError(""); setTestResetKey((n) => n + 1); }}
                  className="rounded-lg border border-cyan-500/60 px-4 py-1.5 text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                  Reset
                </button>
              )}
              {testStatus === "live" && (
                <div className="flex items-center gap-2 text-[11px] font-medium text-zinc-500">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  {formatElapsed(testElapsed)}
                </div>
              )}
            </div>
          </div>

          <div ref={audioContainerRef} className="hidden" />


          {testStatus === "idle" ? (
            <PhoneCallTest
              key={testResetKey}
              agentId={createdAgent?.id || createdAgent?.agent_id || editId}
              webError={testError}
              onStartWeb={handleStartTest}
            />
          ) : (
            <div className="flex min-h-0 flex-1 flex-col px-5 py-4" style={{ containerType: "size" }}>
              <div className="flex shrink-0 flex-col items-center text-center">
                <CallVoiceOrb
                  roomRef={roomRef}
                  speaking={agentSpeaking}
                  muted={testMuted}
                  status={testStatus}
                  theme={theme}
                />
                <h4 className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {testStatus === "connecting"
                    ? "Connecting..."
                    : testStatus === "ending"
                      ? "Ending call..."
                      : !testReady
                        ? "Waiting for agent..."
                        : agentSpeaking
                          ? "Agent is speaking"
                          : testMuted
                            ? "Microphone muted"
                            : "Listening..."}
                </h4>
                {testSession?.session_id && (
                  <p className="mt-1 text-[10px] text-zinc-500">Session {testSession.session_id.slice(0, 8)}…</p>
                )}
              </div>

              <div className="mt-3 flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-black/[0.08] dark:border-white/[0.08]">
                <div className="border-b border-black/[0.06] px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-white/[0.06]">
                  Live Transcript
                </div>
                <div className="thin-scroll min-h-0 flex-1 space-y-2 overflow-y-auto p-3">
                  {testTranscript.length === 0 ? (
                    <p className="text-[12px] text-zinc-500">Transcript will appear here as you talk.</p>
                  ) : (
                    testTranscript.map((line) => {
                      const isAgent = line.role !== "user";
                      return (
                        <div key={line.id} className={`flex ${isAgent ? "justify-start" : "justify-end"}`}>
                          <div
                            className={`max-w-[85%] rounded-lg px-3 py-2 text-[12px] leading-snug transition-opacity ${
                              isAgent
                                ? "bg-black/[0.05] text-zinc-800 dark:bg-white/[0.06] dark:text-zinc-200"
                                : "bg-cyan-500/[0.12] text-cyan-800 dark:text-cyan-200"
                            } ${line.final ? "" : "italic opacity-60"}`}
                          >
                            {line.text}
                            {line.interrupted && (
                              <span className="ml-1.5 text-[10px] not-italic text-zinc-400">(interrupted)</span>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                  <div ref={transcriptEndRef} />
                </div>
              </div>

              <div className="mt-3 flex shrink-0 items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleToggleMute}
                  disabled={testStatus !== "live"}
                  className={`flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition disabled:opacity-50 ${
                    testMuted
                      ? "border-red-500/40 bg-red-500/[0.08] text-red-500"
                      : "border-black/[0.08] bg-white text-zinc-700 hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]"
                  }`}
                >
                  {testMuted ? <MicOff size={13} /> : <Mic size={13} />}
                  {testMuted ? "Unmute" : "Mute"}
                </button>
                <button
                  type="button"
                  onClick={handleEndTest}
                  disabled={testStatus === "ending"}
                  className="flex items-center gap-2 rounded-lg bg-red-500 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-red-400 disabled:opacity-60"
                >
                  <PhoneOff size={13} /> End Call
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* END-OF-CALL FEEDBACK FORM */}
      {feedbackTarget && (
        <EndCallFeedback
          target={feedbackTarget}
          onClose={() => setFeedbackTarget(null)}
        />
      )}

      {/* MODALS (add + edit share the same modals; `initial` pre-fills them in edit mode) */}
      {activeModal === "end_call" && (
        <EndCallModal key={editingFn?.id || "new"} initial={editingFn} saving={fnSaving} error={fnError} onClose={closeFunctionModal} onAddFunction={modalSaveHandler} />
      )}
      {activeModal === "transfer_call" && (
        <TransferCallModal key={editingFn?.id || "new"} initial={editingFn} saving={fnSaving} error={fnError} onClose={closeFunctionModal} onAddFunction={modalSaveHandler} />
      )}
      {activeModal === "press_digit" && (
        <IVRModal key={editingFn?.id || "new"} initial={editingFn} saving={fnSaving} error={fnError} onClose={closeFunctionModal} onAddFunction={modalSaveHandler} />
      )}
      {activeModal === "custom_function" && (
        <CustomFunctionModal key={editingFn?.id || "new"} initial={editingFn} saving={fnSaving} error={fnError} onClose={closeFunctionModal} onAddFunction={modalSaveHandler} />
      )}

      {detachTarget && (
        <DeleteFunctionModal
          name={detachTarget.name}
          detach
          deleting={Boolean(fnBusyId || fnSaving || isSaving)}
          onCancel={() => setDetachTarget(null)}
          onConfirm={handleConfirmDetach}
        />
      )}

      {deleteTarget && (
        <DeleteFunctionModal
          name={deleteTarget.name}
          deleting={fnBusyId === deleteTarget.id}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={handleConfirmDelete}
        />
      )}

      {extractionModal && (
        <ExtractionFieldModal
          key={extractionModal.field?.id || `new-${extractionModal.type}`}
          type={extractionModal.type}
          initial={extractionModal.field}
          existingNames={extractionFields
            .filter((f) => f.id !== extractionModal.field?.id)
            .map((f) => String(f.name || "").trim().toLowerCase())}
          onClose={closeExtractionModal}
          onSave={handleSaveExtractionField}
        />
      )}

      {showVoicePicker && (
        <VoicePickerModal
          current={voice}
          voices={availableVoices}
          loading={catalogLoading}
          error={catalogError}
          accents={catalog.accents}
          accent={accent}
          language={selectedLanguage}
          languages={catalog.languages}
          onAccentChange={handleAccentSelect}
          onClose={() => setShowVoicePicker(false)}
          onSelect={(v) => { setVoice(v); setShowVoicePicker(false); }}
        />
      )}
    </div>
  );
}

// ============================================================
// FUNCTION MODALS
// ============================================================

const modalInput =
  "h-10 w-full rounded-lg border border-black/[0.10] bg-white px-3 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.10] dark:bg-[#0f0f11] dark:text-zinc-200 dark:placeholder:text-zinc-600 dark:focus:border-cyan-500/50";
const modalTextarea =
  "w-full resize-none rounded-lg border border-black/[0.10] bg-white px-3 py-2.5 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.10] dark:bg-[#0f0f11] dark:text-zinc-200 dark:placeholder:text-zinc-600 dark:focus:border-cyan-500/50";

function ModalShell({ title, subtitle, onClose, onSave, saveLabel = "Add Function", maxWidth = "max-w-[560px]", isEdit = false, saving = false, error = "", children }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
      <div className={`flex max-h-[90vh] w-full ${maxWidth} flex-col overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-2xl dark:border-white/[0.08] dark:bg-[#18181b]`}>
        <div className="flex items-start justify-between border-b border-black/[0.08] px-5 py-4 dark:border-white/[0.08]">
          <div>
            <h2 className="flex items-center gap-2 text-[18px] font-semibold text-zinc-900 dark:text-zinc-100">
              {title}
              {isEdit && <HelpCircle size={14} className="text-zinc-400" />}
            </h2>
            {subtitle && <p className="mt-1 text-[12px] text-zinc-500 dark:text-zinc-400">{subtitle}</p>}
          </div>
          <button onClick={onClose} className="text-xl text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200">×</button>
        </div>
        {error && (
          <div role="alert" className="mx-5 mt-4 flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/[0.08] px-3 py-2.5 text-[12px] text-red-600 dark:text-red-400">
            <Info size={14} className="mt-px shrink-0" />
            <span className="min-w-0 flex-1 break-words">{error}</span>
          </div>
        )}
        <div className="thin-scroll flex-1 space-y-4 overflow-y-auto p-5">{children}</div>
        <div className="flex justify-end gap-2 border-t border-black/[0.08] px-5 py-3.5 dark:border-white/[0.08]">
          <button onClick={onClose} className="rounded-lg border border-black/[0.08] px-4 py-2 text-[13px] text-zinc-600 hover:bg-black/[0.04] dark:border-white/[0.08] dark:text-zinc-400 dark:hover:bg-white/[0.05]">Cancel</button>
          <button onClick={onSave} disabled={saving} className="rounded-lg bg-cyan-500 px-5 py-2 text-[13px] font-semibold text-white hover:bg-cyan-400 disabled:opacity-60 dark:text-slate-950">
            {saving ? "Saving..." : saveLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

function MField({ label, required, children }) {
  return (
    <div>
      <label className="mb-2 block text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      {children}
    </div>
  );
}

function EndCallModal({ initial, saving, error, onClose, onAddFunction }) {
  const isEdit = Boolean(initial);
  const [formError, setFormError] = useState("");
  const initCfg = asObj(initial?.configuration);
  const [name, setName] = useState(initial?.name || "end_call");
  const [description, setDescription] = useState(initial?.description || "");
  const [executionMessage, setExecutionMessage] = useState(initCfg.execution_message || "");
  const [onHold, setOnHold] = useState(Boolean(initCfg.on_hold));

  const handleSave = () => {
    setFormError("");
    if (!name.trim()) return setFormError("Function name is required.");
    if (!description.trim()) return setFormError("Description is required.");
    onAddFunction({
      id: `fn-${Date.now()}`,
      name: name.trim(),
      type: "end_call",
      description: description.trim(),
      enabled: true,
      configuration: {
        ...(executionMessage.trim() ? { execution_message: executionMessage.trim() } : {}),
        on_hold: onHold,
      },
    });
  };

  return (
    <ModalShell
      title={isEdit ? "Edit End Call" : "End Call"}
      subtitle={isEdit ? "Update when the agent should end the call." : "Define when the agent should end the call."}
      onClose={onClose}
      onSave={handleSave}
      saveLabel={isEdit ? "Save" : "Add Function"}
      isEdit={isEdit}
      saving={saving}
      error={formError || error}
    >
      <MField label="Name" required>
        <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
      </MField>
      <MField label="Description" required>
        <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} placeholder="Describe when the assistant should call this function." className={`${modalTextarea} min-h-[106px]`} />
      </MField>
      <MField label="Execution Message">
        <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while this function executes" className={modalInput} />
      </MField>
      <SwitchCard
        title={<span className="flex items-center gap-1.5">On hold <HelpCircle size={11} className="text-zinc-400" /></span>}
        sub="End the call when the participant puts it on hold."
        value={onHold}
        onChange={setOnHold}
      />
    </ModalShell>
  );
}

function TransferCallModal({ initial, saving, error, onClose, onAddFunction }) {
  const isEdit = Boolean(initial);
  const [formError, setFormError] = useState("");
  const initCfg = asObj(initial?.configuration);
  const DYN_MARKER = "\n\nDynamic transfer instruction: ";
  const [initDescription, initDynamicPrompt] = String(initial?.description || "Transfer the call to a human agent").split(DYN_MARKER);

  const [name, setName] = useState(initial?.name || "transfer_call");
  const [description, setDescription] = useState(initDescription);
  const [executionMessage, setExecutionMessage] = useState(initCfg.execution_message || "");
  const [transferMode, setTransferMode] = useState(initCfg.transfer_mode || "cold_transfer");
  const [transferTo, setTransferTo] = useState(initCfg.transfer_to || "static");
  const [phoneNumber, setPhoneNumber] = useState(initCfg.phone_number || "");
  const [selectedCountry, setSelectedCountry] = useState(
    COUNTRIES.find((c) => c.code === initCfg.country_code) || COUNTRIES[0]
  );
  const [prompt, setPrompt] = useState(initDynamicPrompt || "");
  const [onHoldMusic, setOnHoldMusic] = useState(initCfg.on_hold_music !== false);

  const handleSave = () => {
    setFormError("");
    if (!name.trim()) return setFormError("Function name is required.");
    if (transferTo === "static") {
      if (!phoneNumber.trim()) return setFormError("Please enter a phone number.");
      if (!/^\d{6,15}$/.test(phoneNumber)) return setFormError("Enter a valid phone number (digits only).");
    }
    if (transferTo === "dynamic" && !prompt.trim()) return setFormError("Please enter a prompt.");

    const finalDescription =
      transferTo === "dynamic"
        ? `${description.trim()}\n\nDynamic transfer instruction: ${prompt.trim()}`.slice(0, 1000)
        : description.trim();

    onAddFunction({
      id: `fn-${Date.now()}`,
      name: name.trim(),
      type: "transfer_call",
      description: finalDescription,
      enabled: true,
      configuration: {
        on_hold_music: onHoldMusic,
        execution_message: executionMessage.trim() || null,
        transfer_mode: transferMode,
        transfer_to: transferTo,
        country_code: selectedCountry.code,
        ...(transferTo === "static" ? { phone_number: phoneNumber } : {}),
      },
    });
  };

const segBtn = (active) =>
  `rounded-md px-4 py-2 text-[12px] font-semibold ${active ? "bg-white text-zinc-900 shadow-sm dark:bg-[#252529] dark:text-zinc-100 dark:shadow-none" : "text-zinc-500"}`;

  return (
    <ModalShell title={isEdit ? "Edit Transfer Call" : "Transfer Call"} onClose={onClose} onSave={handleSave} saveLabel="Save" maxWidth="max-w-[720px]" isEdit={isEdit} saving={saving} error={formError || error}>
      <div className="grid grid-cols-[1fr_auto] items-end gap-4">
        <MField label="Name" required>
          <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
        </MField>
        <label className="mb-2 flex items-center gap-2 text-[13px] text-zinc-700 dark:text-zinc-300">
          <input type="checkbox" checked={onHoldMusic} onChange={(e) => setOnHoldMusic(e.target.checked)} className="h-4 w-4 accent-cyan-500" />
          On Hold Music
        </label>
      </div>

      <MField label="Description">
        <textarea value={description} maxLength={900} onChange={(e) => setDescription(e.target.value)} rows={2} className={modalTextarea} />
      </MField>

      <MField label="Execution Message">
        <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while transferring" className={modalInput} />
      </MField>

      <MField label="Transfer Mode">
        <div className="inline-flex rounded-lg border border-black/[0.08] bg-zinc-100 p-0.5 dark:border-white/[0.08] dark:bg-[#0b0b0d]">
          <button type="button" onClick={() => setTransferMode("cold_transfer")} className={segBtn(transferMode === "cold_transfer")}>Cold Transfer</button>
          <button type="button" onClick={() => setTransferMode("warm_transfer")} className={segBtn(transferMode === "warm_transfer")}>Warm Transfer</button>
        </div>
      </MField>

      <MField label="Transfer To">
        <div className="mb-3 inline-flex rounded-lg border border-black/[0.08] bg-zinc-100 p-0.5 dark:border-white/[0.08] dark:bg-[#0b0b0d]">
          {["static", "dynamic"].map((t) => (
            <button key={t} type="button" onClick={() => setTransferTo(t)} className={`${segBtn(transferTo === t)} capitalize`}>{t}</button>
          ))}
        </div>

        {transferTo === "static" ? (
          <div className="flex h-10 overflow-hidden rounded-lg border border-black/[0.10] bg-white dark:border-white/[0.10] dark:bg-[#0b0b0d]">
            <select
              value={selectedCountry.iso}
              onChange={(e) => setSelectedCountry(COUNTRIES.find((c) => c.iso === e.target.value))}
              className="w-[125px] shrink-0 border-r border-black/[0.08] bg-white px-3 text-[12px] text-zinc-700 outline-none dark:border-white/[0.08] dark:bg-[#0b0b0d] dark:text-zinc-300"
            >
              {COUNTRIES.map((c) => (<option key={c.iso} value={c.iso}>{c.iso} {c.code}</option>))}
            </select>
            <input
              type="tel"
              value={phoneNumber}
              maxLength={15}
              onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 15))}
              placeholder="Enter destination number"
              className="min-w-0 flex-1 bg-transparent px-3 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 dark:text-zinc-200 dark:placeholder:text-zinc-600"
            />
          </div>
        ) : (
          <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Ask the user which number to transfer to" rows={4} className={modalTextarea} />
        )}
      </MField>
    </ModalShell>
  );
}

function IVRModal({ initial, saving, error, onClose, onAddFunction }) {
  const isEdit = Boolean(initial);
  const [formError, setFormError] = useState("");
  const initCfg = asObj(initial?.configuration);
  const [name, setName] = useState(initial?.name || "press_digit");
  const [description, setDescription] = useState(initial ? initial.description || "" : "Press a digit to navigate the IVR menu");
  const [digit, setDigit] = useState(initCfg.digit || "1");
  const [pauseDetectionDelay, setPauseDetectionDelay] = useState(initCfg.pause_detection_delay_ms ?? 1000);

  const handleSave = () => {
    setFormError("");
    if (!name.trim()) return setFormError("Function name is required.");
    if (!/^[0-9*#]$/.test(digit)) return setFormError("Digit must be a single character: 0-9, * or #.");
    onAddFunction({
      id: `fn-${Date.now()}`,
      name: name.trim(),
      type: "press_digit",
      description: description.trim(),
      enabled: true,
      configuration: {
        digit,
        pause_detection_delay_ms: Math.min(60000, Math.max(0, Number(pauseDetectionDelay) || 0)),
      },
    });
  };

  return (
    <ModalShell
      title={isEdit ? "Edit IVR / Press Digit" : "IVR / Press Digit"}
      subtitle="Configure the digit-press IVR navigation function."
      onClose={onClose}
      onSave={handleSave}
      saveLabel={isEdit ? "Save" : "Add Function"}
      isEdit={isEdit}
      saving={saving}
      error={formError || error}
    >
      <MField label="Name" required>
        <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
      </MField>
      <MField label="Description">
        <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} rows={2} className={modalTextarea} />
      </MField>
      <div className="rounded-lg border border-black/[0.08] bg-zinc-50 p-4 dark:border-white/[0.08] dark:bg-[#1b1b1e]">
        <p className="mb-4 text-[12px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Press Digit Config</p>
        <MField label="Digit" required>
          <input value={digit} maxLength={1} onChange={(e) => setDigit(e.target.value.slice(0, 1))} className={`${modalInput} !w-[80px] text-center`} />
        </MField>
        <div className="mt-4">
          <MField label="Pause Detection Delay (ms)">
            <input type="number" min="0" max="60000" value={pauseDetectionDelay} onChange={(e) => setPauseDetectionDelay(e.target.value)} className={modalInput} />
          </MField>
        </div>
        <p className="mt-2 text-[11px] text-zinc-500">How long the agent waits after speaking before pressing a digit. Default: 1000ms.</p>
      </div>
    </ModalShell>
  );
}

function CustomFunctionModal({ initial, saving, error, onClose, onAddFunction }) {
  const isEdit = Boolean(initial);
  const [formError, setFormError] = useState("");
  const initCfg = asObj(initial?.configuration);
  const [functionType, setFunctionType] = useState(initCfg.function_type || "custom");
  const [method, setMethod] = useState(initCfg.method || "POST");
  const [name, setName] = useState(initial?.name || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [url, setUrl] = useState(initCfg.url || "");
  const [executionMessage, setExecutionMessage] = useState(initCfg.execution_message || "");

  const handleSave = () => {
    setFormError("");
    if (!name.trim()) return setFormError("Function name is required.");
    if (!description.trim()) return setFormError("Description is required.");
    if (functionType === "custom" && !url.trim()) return setFormError("Please enter the API URL.");

    onAddFunction({
      id: `fn-${Date.now()}`,
      name: name.trim(),
      type: "custom_function",
      description: description.trim(),
      enabled: true,
      configuration: {
        function_type: functionType,
        ...(functionType === "custom" ? { method, url: url.trim() } : {}),
        ...(executionMessage.trim() ? { execution_message: executionMessage.trim() } : {}),
      },
    });
  };

  const typeBtn = (active) =>
  `rounded-lg border px-4 py-2 text-[12px] font-semibold ${active ? "border-cyan-400 bg-cyan-400 text-slate-950" : "border-black/[0.10] text-zinc-600 dark:border-white/[0.10] dark:text-zinc-400"}`;

  return (
    <ModalShell
      title={`${isEdit ? "Edit " : ""}${functionType === "custom" ? "Custom Function" : "Client Function"}`}
      subtitle="Configure endpoint details and execution options."
      onClose={onClose}
      onSave={handleSave}
      saveLabel="Save"
      maxWidth="max-w-[720px]"
      isEdit={isEdit}
      saving={saving}
      error={formError || error}
    >
      <div className="flex gap-2">
        <button type="button" onClick={() => setFunctionType("custom")} className={typeBtn(functionType === "custom")}>Custom</button>
        <button type="button" onClick={() => setFunctionType("client")} className={typeBtn(functionType === "client")}>Client Function</button>
      </div>

      <MField label="Name" required>
        <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} placeholder="Enter function name" className={modalInput} />
      </MField>
      <MField label="Description" required>
        <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Describe what this function does" className={modalTextarea} />
      </MField>

      {functionType === "custom" && (
        <MField label="API Endpoint">
          <div className="flex gap-2">
            <select value={method} onChange={(e) => setMethod(e.target.value)} className="h-10 w-[150px] rounded-lg border border-black/[0.10] bg-white px-3 text-[12px] text-zinc-700 outline-none dark:border-white/[0.10] dark:bg-[#0b0b0d] dark:text-zinc-300">
              {["GET", "POST", "PUT", "PATCH", "DELETE"].map((m) => (<option key={m}>{m}</option>))}
            </select>
            <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://api.example.com/endpoint" className={`${modalInput} flex-1`} />
          </div>
        </MField>
      )}

      <MField label="Execution Message">
        <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while this function executes" className={modalInput} />
      </MField>
    </ModalShell>
  );
}

// ============================================================
// POST-CALL DATA EXTRACTION POPUP (Text / Selector / Yes-No / Number)
// ============================================================
const EXTRACTION_MODAL_PLACEHOLDERS = {
  text: { name: "customer_name", description: "What is the customer's name?" },
  selector: { name: "customer_type", description: "What type of customer is the user?" },
  yes_no: { name: "appointment_booked", description: "Did the user book an appointment? This should be a yes/no question." },
  number: { name: "user_age", description: "What is the user's age? This should be a numeric value." },
};

// Rows of inputs with a remove (x) button and a "+ Add" button (used for Choices and Format Examples)
function ExtractionListEditor({ items, onChange, placeholder }) {
  return (
    <div className="space-y-2">
      {items.map((value, i) => (
        <div key={i} className="flex items-center gap-2">
          <input
            value={value}
            onChange={(e) => onChange(items.map((x, idx) => (idx === i ? e.target.value : x)))}
            placeholder={`${placeholder} ${i + 1}`}
            className={`${modalInput} flex-1`}
          />
          <button
            type="button"
            aria-label="Remove"
            onClick={() => onChange(items.filter((_, idx) => idx !== i))}
            className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-700 dark:hover:bg-white/[0.06] dark:hover:text-zinc-200"
          >
            <X size={15} />
          </button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...items, ""])} className={btnGhost}>
        <Plus size={12} /> Add
      </button>
    </div>
  );
}

function ExtractionFieldModal({ type, initial, existingNames = [], onClose, onSave }) {
  const meta = EXTRACTION_FIELD_TYPES.find((t) => t.id === type);
  const TypeIcon = meta?.icon || Equal;
  const ph = EXTRACTION_MODAL_PLACEHOLDERS[type] || EXTRACTION_MODAL_PLACEHOLDERS.text;

  const [name, setName] = useState(initial?.name || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [choices, setChoices] = useState(() => (initial?.choices?.length ? [...initial.choices] : [""]));
  const [examples, setExamples] = useState(() => (Array.isArray(initial?.examples) ? [...initial.examples] : []));
  const [error, setError] = useState("");

  const clean = (list) => list.map((x) => String(x).trim()).filter(Boolean);

  const handleSave = () => {
    setError("");
    const trimmed = name.trim();
    if (!trimmed) return setError("Name is required.");
    if (existingNames.includes(trimmed.toLowerCase())) return setError(`A field named "${trimmed}" already exists.`);
    const cleanChoices = clean(choices);
    if (type === "selector" && cleanChoices.length === 0) return setError("Add at least one choice.");
    onSave({
      type,
      name: trimmed,
      description: description.trim(),
      choices: type === "selector" ? cleanChoices : [],
      examples: type === "text" ? clean(examples) : [],
    });
  };

  return (
    <ModalShell
      title={
        <span className="flex items-center gap-2">
          <TypeIcon size={16} className="text-zinc-500" />
          {meta?.label || "Field"}
        </span>
      }
      onClose={onClose}
      onSave={handleSave}
      saveLabel="Save"
      maxWidth="max-w-[480px]"
      error={error}
    >
      <MField label="Name">
        <input
          value={name}
          maxLength={100}
          onChange={(e) => setName(e.target.value)}
          placeholder={ph.name}
          className={`${modalInput} font-mono`}
        />
      </MField>

      <MField label="Description">
        <textarea
          value={description}
          maxLength={500}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={ph.description}
          rows={3}
          className={`${modalTextarea} min-h-[96px]`}
        />
      </MField>

      {type === "selector" && (
        <MField label="Choices">
          <ExtractionListEditor items={choices} onChange={setChoices} placeholder="Choice" />
        </MField>
      )}

      {type === "text" && (
        <MField label="Format Examples (Optional)">
          <ExtractionListEditor items={examples} onChange={setExamples} placeholder="Example" />
        </MField>
      )}
    </ModalShell>
  );
}

// ============================================================
// SMALL UI COMPONENTS
// ============================================================

function EmptyBox({ children }) {
  return (
    <div className="rounded-lg border border-dashed border-black/[0.12] px-4 py-5 text-center text-[12px] leading-relaxed text-zinc-500 dark:border-white/[0.10] dark:text-zinc-400">
      {children}
    </div>
  );
}

function Label({ children }) {
  return (
    <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
      {children}
      <HelpCircle size={11} className="text-zinc-400" />
    </p>
  );
}

function DeleteFunctionModal({ name, deleting, onCancel, onConfirm, detach = false }) {
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-4" onClick={deleting ? undefined : onCancel}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-function-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[440px] rounded-xl border border-black/[0.08] bg-white p-6 shadow-2xl dark:border-white/[0.08] dark:bg-[#18181b]"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="delete-function-title" className="text-[18px] font-semibold text-zinc-900 dark:text-zinc-100">Delete Function</h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onCancel}
            disabled={deleting}
            className="rounded-md p-1 text-zinc-500 transition hover:bg-black/[0.05] hover:text-zinc-900 disabled:opacity-50 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
          >
            <X size={17} />
          </button>
        </div>
        <p className="mt-4 break-words text-[13px] text-zinc-600 dark:text-zinc-400">
          {detach
            ? `Delete "${name}" from this agent? Save Changes to apply.`
            : `Permanently delete the shared function "${name}" from the organization? This action cannot be undone. Functions assigned to any agent cannot be deleted.`}
        </p>
        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            disabled={deleting}
            className="rounded-lg border border-black/[0.10] bg-white px-4 py-2 text-[13px] font-semibold text-zinc-700 transition hover:bg-black/[0.03] disabled:opacity-50 dark:border-white/[0.10] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.05]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={deleting}
            className="flex items-center gap-2 rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-[13px] font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-60 dark:border-red-500/30 dark:bg-red-500/[0.10] dark:text-red-400 dark:hover:bg-red-500/[0.18]"
          >
            <Trash2 size={14} />
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

// Toggle: the knob is pinned with left-0 so it always stays INSIDE the track
// (previously it had no left offset, so the browser centered it and it overflowed when ON).
function Switch({ value, onChange, size = "md" }) {
  const small = size === "sm";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={Boolean(value)}
      onClick={() => onChange(!value)}
      className={`relative inline-flex shrink-0 items-center rounded-full transition-colors ${small ? "h-[22px] w-10" : "h-6 w-11"} ${value ? "bg-cyan-500" : "bg-zinc-300 dark:bg-zinc-600"}`}
    >
      <span
        className={`pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-white shadow-sm transition-transform ${small ? "h-[18px] w-[18px]" : "h-5 w-5"} ${
          value ? (small ? "translate-x-[20px]" : "translate-x-[22px]") : "translate-x-[2px]"
        }`}
      />
    </button>
  );
}

function SwitchCard({ title, sub, value, onChange, children }) {
  return (
    <div className={`mb-2 ${cardCls}`}>
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{title}</p>
          <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">{sub}</p>
        </div>
        <Switch value={value} onChange={onChange} />
      </div>
      {children && <div className="mt-3 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">{children}</div>}
    </div>
  );
}

function SliderRow({ label, value, min, max, step, display, onChange, integer }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="mb-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[12px] font-medium text-zinc-700 dark:text-zinc-300">{label}</span>
        <span className="text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">{display}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(integer ? parseInt(e.target.value, 10) : parseFloat(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-cyan-500 dark:bg-zinc-800"
        style={{ background: gradient(pct) }}
      />
    </div>
  );
}

function AIProviderSettings({ temperature, onTemperatureChange, onClose }) {
  const ref = useRef(null);
  useClickOutside(ref, onClose);
  return (
    <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[360px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
      <div className="border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
        <h3 className="text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">AI Provider Settings</h3>
        <p className="mt-0.5 text-[11px] text-zinc-500">Configure response behavior.</p>
      </div>
      <div className="p-4">
        <SliderRow label="Temperature" value={temperature} min={0} max={1} step={0.1} display={temperature.toFixed(1)} onChange={onTemperatureChange} />
      </div>
    </div>
  );
}

function ToggleMenu({ selected, onSelect, onClose }) {
  const ref = useRef(null);
  useClickOutside(ref, onClose);
  return (
    <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[180px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
      {["Enable", "Disable"].map((option) => (
        <button key={option} onClick={() => onSelect(option)} className={`flex w-full items-center gap-2 px-4 py-2.5 text-left text-[13px] ${selected === option ? "bg-cyan-500/[0.08] font-semibold text-cyan-600 dark:text-cyan-400" : "font-medium text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
          <Check size={13} className={selected === option ? "text-cyan-500 dark:text-cyan-400" : "text-transparent"} />
          {option}
        </button>
      ))}
    </div>
  );
}

function TimezonePicker({ current, onSelect, onClose }) {
  const ref = useRef(null);
  useClickOutside(ref, onClose);
  return (
    <div ref={ref} className="absolute left-0 top-full z-50 mt-1 max-h-[280px] w-[240px] overflow-y-auto rounded-xl border border-black/[0.08] bg-white shadow-xl lg:left-auto lg:right-0 dark:border-white/[0.08] dark:bg-[#15161a]">
      {TIMEZONES.map((tz) => (
        <button key={tz} onClick={() => { onSelect(tz); onClose(); }} className={`flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] ${current === tz ? "bg-cyan-500/[0.08] font-semibold text-cyan-600 dark:text-cyan-400" : "font-medium text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
          {current === tz && <Check size={11} className="text-cyan-500" />}
          {tz}
        </button>
      ))}
    </div>
  );
}

function AccentPanel({ accents, languages, current, selectedLanguage, onSelect, onLanguageSelect, loading, onClose }) {
  const ref = useRef(null);
  useClickOutside(ref, onClose);
  const selectedAccent = accents.find((item) => item.id === current);
  const allowedLanguages = selectedAccent?.languages || languages.map((item) => item.id);
  // "Auto Detect" is always the first option; selecting any option deselects the others
  const languageOptions = [
    { id: AUTO_LANGUAGE_ID, label: AUTO_LANGUAGE_LABEL },
    ...languages.filter((item) => item.id !== AUTO_LANGUAGE_ID && allowedLanguages.includes(item.id)),
  ];
  return (
    <div ref={ref} className="absolute left-0 top-full z-50 mt-1 max-h-[400px] w-[290px] max-w-[calc(100vw-2rem)] overflow-y-auto lg:left-auto lg:right-0 rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
      <div className="border-b border-black/[0.06] p-3 dark:border-white/[0.06]">
        <p className="mb-2 text-[11px] font-semibold text-zinc-500">ACCENT</p>
        {loading ? (
          <p className="text-xs text-zinc-500">Loading catalog...</p>
        ) : accents.length ? (
          <div className="flex flex-wrap gap-1.5">
            {accents.map((item) => (
              <button type="button" key={item.id} onClick={() => onSelect(item.id)} className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium ${current === item.id ? "bg-cyan-500 text-white" : "bg-black/[0.04] text-zinc-600 dark:bg-white/[0.05] dark:text-zinc-400"}`}>
                {item.label}
              </button>
            ))}
          </div>
        ) : (
          <p className="text-xs text-amber-600">No accents returned by /catalog.</p>
        )}
      </div>
      <div className="p-3">
        <p className="mb-2 text-[11px] font-semibold text-zinc-500">LANGUAGE</p>
        {languageOptions.map((item) => (
          <button type="button" key={item.id} onClick={() => onLanguageSelect(item.id)} className={`mb-1 flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[12px] ${selectedLanguage === item.id ? "border-cyan-500/40 bg-cyan-500/[0.05] text-cyan-600 dark:text-cyan-400" : "border-black/[0.06] text-zinc-700 dark:border-white/[0.08] dark:text-zinc-300"}`}>
            <span className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border ${selectedLanguage === item.id ? "border-cyan-500 bg-cyan-500" : "border-zinc-300 dark:border-zinc-600"}`}>
              {selectedLanguage === item.id && <Check size={9} className="text-white" strokeWidth={3} />}
            </span>
            {item.label}
          </button>
        ))}
        {!loading && !languages.length && <p className="text-xs text-zinc-500">No languages available.</p>}
      </div>
    </div>
  );
}

function ModelDropdown({ models, current, onSelect, onClose }) {
  const ref = useRef(null);
  useClickOutside(ref, onClose);
  return (
    <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[280px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
      <div className="max-h-[320px] overflow-y-auto py-1">
        {models.length === 0 && <p className="px-4 py-3 text-[12px] text-zinc-500">No models available.</p>}
        {models.map((m) => (
          <button key={m.id} onClick={() => onSelect(m.id)} className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] ${current === m.id ? "bg-cyan-500/[0.08] text-cyan-600 dark:text-cyan-400" : "text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
            <span className="flex items-center gap-2">
              {current === m.id && <Check size={13} className="text-cyan-500" />}
              <span className={current === m.id ? "font-semibold" : "font-medium"}>{m.id}</span>
            </span>
            {m.provider && <span className="text-[11px] text-zinc-400">{m.provider}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// SECTION / RADIO / TOGGLE ROW / VOICE PICKER
// ============================================================

// Mobile: flat row with a bottom divider (matches the mobile Tools list).
// Desktop (lg): the original rounded card.
// `extras` (optional) renders small icons next to the chevron (used by Functions).
// When omitted, mobile shows a default compass + info icon pair.
// `badgeTone="neutral"` renders the count badge in grey instead of cyan.
function Section({ icon: Icon, title, badge, badgeTone, extras, open, onToggle, children }) {
  const badgeCls =
    badgeTone === "neutral"
      ? "bg-black/[0.06] text-zinc-600 dark:bg-white/[0.08] dark:text-zinc-300"
      : "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400";
  return (
    <div className="overflow-hidden border-b border-black/[0.06] dark:border-white/[0.08] lg:rounded-xl lg:border lg:bg-white lg:dark:bg-[#101012]">
      <button onClick={onToggle} className="flex w-full items-center justify-between gap-2 px-1 py-3.5 lg:px-4 lg:py-3">
        <div className="flex min-w-0 items-center gap-2.5 lg:gap-2">
          <Icon size={14} className="shrink-0 text-zinc-500" />
          <span className="text-[13px] font-medium lg:text-xs lg:font-semibold">{title}</span>
          {badge && <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${badgeCls}`}>{badge}</span>}
        </div>
        <div className="flex shrink-0 items-center gap-2.5">
          {extras ?? (
            <span className="flex items-center gap-2.5 lg:hidden">
              <Compass size={14} className="text-cyan-500" />
              <Info size={14} className="text-zinc-400" />
            </span>
          )}
          {open ? <ChevronUp size={14} className="shrink-0 text-zinc-400" /> : <ChevronDown size={14} className="shrink-0 text-zinc-400" />}
        </div>
      </button>
      {open && <div className="border-t border-black/[0.06] px-1 py-3 lg:px-4 dark:border-white/[0.06]">{children}</div>}
    </div>
  );
}

function RadioOption({ label, sub, name, value, selected, onSelect }) {
  return (
    <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-black/[0.06] p-3 text-[12px] dark:border-white/[0.08]">
      <input type="radio" name={name} checked={selected === value} onChange={() => onSelect(value)} className="mt-0.5 accent-cyan-500" />
      <span className="min-w-0 flex-1">
        <span className="block font-medium text-zinc-800 dark:text-zinc-200">{label}</span>
        <span className="block text-zinc-500">{sub}</span>
      </span>
    </label>
  );
}

function ToggleRow({ label, sub, badge, value, onChange }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-black/[0.06] p-3 dark:border-white/[0.08]">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="text-[12px] font-medium text-zinc-800 dark:text-zinc-200">{label}</p>
          {badge && <span className="rounded-full bg-black/[0.05] px-1.5 py-0.5 text-[9px] font-semibold text-zinc-500 dark:bg-white/[0.05]">{badge}</span>}
        </div>
        <p className="mt-0.5 text-[11px] text-zinc-500">{sub}</p>
      </div>
      <Switch value={value} onChange={onChange} />
    </div>
  );
}

// Preview languages supported by GET /catalog/voices/{id}/preview?language=...
const PREVIEW_LANGUAGES = ["english", "hindi", "hinglish", "marathi"];


function VoicePickerModal({ current, voices = [], loading, error, accents = [], accent, language, languages = [], onAccentChange, onClose, onSelect }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  // Accent / preview-language dropdown
  const [showAccentPanel, setShowAccentPanel] = useState(false);
  const [previewLanguage, setPreviewLanguage] = useState(
    language && language !== AUTO_LANGUAGE_ID ? language : "english"
  );
  const accentPanelRef = useRef(null);
  useClickOutside(accentPanelRef, () => setShowAccentPanel(false));

  // Language options come from the `languages` array of the voices
  const voiceLanguageIds = [];
  voices.forEach((item) => {
    (item.languages || []).forEach((id) => {
      if (id && id !== AUTO_LANGUAGE_ID && !voiceLanguageIds.includes(id)) voiceLanguageIds.push(id);
    });
  });
  const languageIds = voiceLanguageIds.length ? voiceLanguageIds : PREVIEW_LANGUAGES;
  const activeLanguage = languageIds.includes(previewLanguage) ? previewLanguage : languageIds[0];
  const languageLabel = (id) =>
    languages.find((item) => item.id === id)?.label || id.charAt(0).toUpperCase() + id.slice(1);
  const accentLabel = accents.find((item) => item.id === accent)?.label || accent || "Accent";

  const filtered = voices.filter((v) => {
    const searchText = [v.name, v.id, v.gender, v.accent_label, v.accent, ...(v.languages || [])]
      .filter(Boolean).join(" ").toLowerCase();
    const matchesQuery = searchText.includes(query.trim().toLowerCase());
    const gender = String(v.gender || "").toLowerCase();
    const matchesGender = filter === "All" || gender === filter.toLowerCase();
    return matchesQuery && matchesGender;
  });

  const [previewLoading, setPreviewLoading] = useState(null);
  const [playingVoice, setPlayingVoice] = useState(null);
  const audioRef = useRef(null);
  const audioUrlRef = useRef(null);
  const previewRequestRef = useRef(null);

  const releaseAudio = () => {
    const audio = audioRef.current;
    audioRef.current = null;
    if (audio) {
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      audio.removeAttribute("src");
    }
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
  };

  const stopPreview = () => {
    releaseAudio();
    setPlayingVoice(null);
  };

  useEffect(() => {
    return () => {
      previewRequestRef.current?.abort();
      previewRequestRef.current = null;
      releaseAudio();
    };
  }, []);

  // Changing the accent or language stops any preview that is still playing / loading
  useEffect(() => {
    previewRequestRef.current?.abort();
    stopPreview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accent, previewLanguage]);

  const handlePreview = async (v) => {
    if (previewRequestRef.current) return;
    if (playingVoice === v.id) {
      stopPreview();
      return;
    }
    stopPreview();

    const token = getToken();
    if (!token) {
      toast.error("Please login again.");
      return;
    }

    // GET /catalog/voices/{voice_id}/preview?language=marathi  (english is the backend default)
    const voiceLanguages = Array.isArray(v.languages) ? v.languages : [];
    const previewParams = {
      language:
        voiceLanguages.length && !voiceLanguages.includes(activeLanguage)
          ? voiceLanguages[0]
          : activeLanguage,
    };

    const controller = new AbortController();
    previewRequestRef.current = controller;
    setPreviewLoading(v.id);

    try {
      const response = await axios.get(
        `${config.BASE_URL}/catalog/voices/${encodeURIComponent(v.id)}/preview`,
        {
          headers: { Authorization: `Bearer ${token}`, Accept: "audio/wav" },
          params: previewParams,
          responseType: "blob",
          signal: controller.signal,
          timeout: 45000,
        }
      );
      if (controller.signal.aborted) return;

      const blob = response.data;
      if (!(blob instanceof Blob) || !blob.size || !blob.type.startsWith("audio/")) {
        throw new Error("Invalid preview audio received.");
      }
      const url = URL.createObjectURL(blob);
      audioUrlRef.current = url;
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.onended = () => {
        if (audioRef.current === audio) stopPreview();
      };
      audio.onerror = () => {
        if (audioRef.current === audio) {
          stopPreview();
          toast.error("Unable to play preview audio.");
        }
      };
      setPlayingVoice(v.id);
      await audio.play();
    } catch (err) {
      if (controller.signal.aborted) return;
      stopPreview();
      let message = "Unable to play voice preview.";
      if (err.response?.data instanceof Blob) {
        try {
          const data = JSON.parse(await err.response.data.text());
          if (typeof data.detail === "string") message = data.detail;
          else if (typeof data.error?.message === "string") message = data.error.message;
        } catch { /* Keep fallback message. */ }
      } else if (err.message) {
        message = err.message;
      }
      if (!controller.signal.aborted) toast.error(message);
    } finally {
      if (previewRequestRef.current === controller) {
        previewRequestRef.current = null;
        setPreviewLoading(null);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5">
      <button type="button" aria-label="Close voice picker" className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-[2px]" onClick={onClose} />

      <section role="dialog" aria-modal="true" aria-labelledby="voice-picker-title" className="relative flex max-h-[86vh] w-full max-w-[724px] flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl dark:border-white/[0.08] dark:bg-[#18181b] dark:text-zinc-100">
        <header className="flex shrink-0 items-start justify-between px-5 pb-4 pt-5 sm:px-[22px]">
          <div>
            <h3 id="voice-picker-title" className="text-[15px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Choose a Voice</h3>
            <p className="mt-1 text-[12px] text-zinc-500 dark:text-zinc-400">
              {loading ? "Loading voices..." : `${voices.length} ${voices.length === 1 ? "voice" : "voices"} available`}
            </p>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} className="-mr-1 -mt-1 rounded-md p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100">
            <X size={17} />
          </button>
        </header>

        <div className="flex shrink-0 flex-col gap-2.5 border-b border-zinc-200 px-5 pb-4 sm:flex-row sm:items-center sm:px-[22px] dark:border-white/[0.08]">
          <div className="flex h-[36px] min-w-0 flex-1 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 focus-within:border-zinc-400 focus-within:ring-2 focus-within:ring-zinc-100 dark:border-white/[0.10] dark:bg-[#0e0f12] dark:focus-within:border-cyan-500/50 dark:focus-within:ring-0">
            <Search size={15} className="shrink-0 text-zinc-400 dark:text-zinc-500" />
            <input type="text" placeholder="Search voices..." value={query} onChange={(e) => setQuery(e.target.value)} className="min-w-0 flex-1 bg-transparent text-[12px] text-zinc-800 outline-none placeholder:text-zinc-400 dark:text-zinc-100 dark:placeholder:text-zinc-500" />
            {query && (
              <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200">
                <X size={13} />
              </button>
            )}
          </div>
          <div ref={accentPanelRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setShowAccentPanel((v) => !v)}
              disabled={loading}
              aria-haspopup="listbox"
              aria-expanded={showAccentPanel}
              title="Accent and preview language"
              className="flex h-[36px] w-full items-center justify-between gap-2 rounded-lg border border-zinc-300 bg-white px-3 text-[12px] text-zinc-800 outline-none transition hover:bg-zinc-50 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 disabled:cursor-not-allowed disabled:opacity-60 sm:w-[175px] dark:border-white/[0.10] dark:bg-[#0e0f12] dark:text-zinc-100 dark:hover:bg-white/[0.04] dark:focus:ring-0"
            >
              <span className="truncate">{accentLabel} · {languageLabel(activeLanguage)}</span>
              <ChevronDown size={13} className={`shrink-0 text-zinc-500 transition-transform dark:text-zinc-400 ${showAccentPanel ? "rotate-180" : ""}`} />
            </button>

            {showAccentPanel && (
              <div className="absolute left-0 top-full z-50 mt-1 max-h-[320px] w-[290px] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-xl border border-zinc-200 bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
                <div className="border-b border-zinc-200 p-3 dark:border-white/[0.08]">
                  <p className="mb-2 text-[11px] font-semibold text-zinc-500">ACCENT</p>
                  {accents.length ? (
                    <div className="flex flex-wrap gap-1.5">
                      {accents.map((item) => (
                        <button
                          type="button"
                          key={item.id}
                          onClick={() => { onAccentChange?.(item.id); setShowAccentPanel(false); }}
                          className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium ${accent === item.id ? "bg-cyan-500 text-white" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-white/[0.05] dark:text-zinc-400 dark:hover:bg-white/[0.08]"}`}
                        >
                          {item.label || item.id}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-zinc-500">No accents available.</p>
                  )}
                </div>

                <div className="p-3">
                  <p className="mb-2 text-[11px] font-semibold text-zinc-500">LANGUAGE</p>
                  {languageIds.map((id) => (
                    <button
                      type="button"
                      key={id}
                      onClick={() => { setPreviewLanguage(id); setShowAccentPanel(false); }}
                      className={`mb-1 flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[12px] ${
                        activeLanguage === id
                          ? "border-cyan-500/40 bg-cyan-500/[0.05] text-cyan-600 dark:text-cyan-400"
                          : "border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-white/[0.08] dark:text-zinc-300 dark:hover:bg-white/[0.04]"
                      }`}
                    >
                      <span className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border ${activeLanguage === id ? "border-cyan-500 bg-cyan-500" : "border-zinc-300 dark:border-zinc-600"}`}>
                        {activeLanguage === id && <Check size={9} className="text-white" strokeWidth={3} />}
                      </span>
                      {languageLabel(id)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="flex h-[36px] shrink-0 items-center rounded-lg border border-zinc-200 p-1 dark:border-white/[0.10]">
            {["All", "Female", "Male"].map((item) => (
              <button type="button" key={item} onClick={() => setFilter(item)} className={`h-[26px] rounded-md px-3 text-[11px] font-medium transition ${filter === item ? "bg-zinc-100 text-zinc-900 dark:bg-white/[0.10] dark:text-zinc-100" : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-zinc-100"}`}>
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="min-h-[180px] flex-1 overflow-y-auto px-[18px] py-4">
          {error && <p className="mb-3 rounded-lg border border-red-200 bg-red-50 p-3 text-[12px] text-red-600 dark:border-red-500/20 dark:bg-red-500/[0.08] dark:text-red-400">{error}</p>}
          {loading ? (
            <div className="flex min-h-[180px] items-center justify-center gap-2 text-[13px] text-zinc-500 dark:text-zinc-400">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-700 dark:border-zinc-600 dark:border-t-zinc-200" />
              Loading voices...
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex min-h-[180px] flex-col items-center justify-center text-center">
              <Mic2 size={24} className="mb-2 text-zinc-300 dark:text-zinc-600" />
              <p className="text-[13px] font-medium text-zinc-700 dark:text-zinc-200">No voices found</p>
              <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">Try another search or gender filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => {
                const isSelected = current === item.id;
                const isFemale = String(item.gender || "").toLowerCase() === "female";
                const initials = String(item.name || item.id || "V").slice(0, 1).toUpperCase();
                return (
                  <article
                    key={item.id}
                    onClick={() => onSelect(item.id)}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(item.id); } }}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    className={`group flex min-h-[119px] cursor-pointer flex-col justify-between rounded-[14px] border p-[14px] text-left transition ${
                      isSelected
                        ? "border-cyan-400 bg-cyan-50/40 ring-1 ring-cyan-100 dark:border-cyan-400/60 dark:bg-cyan-500/[0.08] dark:ring-cyan-500/20"
                        : "border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-sm dark:border-white/[0.08] dark:bg-white/[0.02] dark:hover:border-white/[0.16]"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="relative flex h-[44px] w-[44px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-zinc-200 bg-gradient-to-br from-zinc-100 to-zinc-200 text-[13px] font-semibold text-zinc-600 dark:border-white/[0.10] dark:from-zinc-700 dark:to-zinc-800 dark:text-zinc-200">
                        {item.avatar_url || item.image_url ? (
                          <img src={item.avatar_url || item.image_url} alt="" className="h-full w-full object-cover" />
                        ) : initials}
                        <span className={`absolute bottom-0 right-0 h-[10px] w-[10px] rounded-full border-2 border-white dark:border-[#18181b] ${isFemale ? "bg-rose-500" : "bg-cyan-600"}`} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <p className="truncate text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">{item.name || item.id}</p>
                          {isSelected && <Check size={13} className="shrink-0 text-cyan-600 dark:text-cyan-400" />}
                        </div>
                        <p className="mt-0.5 text-[11px] capitalize text-zinc-500 dark:text-zinc-400">{item.gender || "Gender not specified"}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={previewLoading !== null}
                      onClick={(e) => { e.stopPropagation(); handlePreview(item); }}
                      onKeyDown={(e) => e.stopPropagation()}
                      className="mt-3 flex h-[33px] w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900 disabled:opacity-50 dark:border-white/[0.10] dark:bg-transparent dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
                    >
                      {previewLoading === item.id ? (
                        <><RefreshCw size={12} className="animate-spin" /> Loading...</>
                      ) : playingVoice === item.id ? (
                        <><span aria-hidden="true">■</span> Stop Preview</>
                      ) : (
                        <><Play size={12} /> Preview</>
                      )}
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <footer className="flex h-[59px] shrink-0 items-center justify-between border-t border-zinc-200 bg-white px-5 sm:px-[22px] dark:border-white/[0.08] dark:bg-[#18181b]">
          <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
            {loading ? "Loading results..." : `${filtered.length} ${filtered.length === 1 ? "result" : "results"}`}
          </span>
          <button type="button" onClick={onClose} className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900 dark:border-white/[0.10] dark:bg-transparent dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100">
            Close
          </button>
        </footer>
      </section>
    </div>
  );
}