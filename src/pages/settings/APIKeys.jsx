// import React, { useCallback, useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import {
//   KeyRound,
//   Plus,
//   Copy,
//   Trash2,
//   Loader2,
//   TriangleAlert,
// } from "lucide-react";

// import apiKeysApi from "./api/apiKeysApi";
// import { copyText, formatDate } from "./settingsUtils";

// const EXPIRY_OPTIONS = [
//   { value: "", label: "Never expires" },
//   { value: "30", label: "30 days" },
//   { value: "90", label: "90 days" },
//   { value: "180", label: "180 days" },
//   { value: "365", label: "1 year" },
// ];

// const getKeyStatus = (item) => {
//   if (item.revoked_at) return "revoked";

//   if (item.expires_at && new Date(item.expires_at) < new Date()) {
//     return "expired";
//   }

//   return "active";
// };

// const STATUS_STYLES = {
//   active: "bg-green-500/[0.10] text-green-400",
//   revoked: "bg-red-500/[0.10] text-red-400",
//   expired: "bg-amber-500/[0.10] text-amber-400",
// };

// export default function APIKeys() {
//   const [apiKeys, setApiKeys] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [loadError, setLoadError] = useState("");

//   const [showCreate, setShowCreate] = useState(false);
//   const [keyName, setKeyName] = useState("");
//   const [expiresInDays, setExpiresInDays] = useState("");
//   const [creating, setCreating] = useState(false);

//   // The full key is only returned once, right after creation
//   const [newKey, setNewKey] = useState(null);

//   const [revokingId, setRevokingId] = useState(null);

//   // =========================================
//   // LOAD KEYS
//   // =========================================

//   const loadKeys = useCallback(async () => {
//     try {
//       const data = await apiKeysApi.getApiKeys();
//       setApiKeys(Array.isArray(data) ? data : []);
//       setLoadError("");
//     } catch (error) {
//       setLoadError(error.message);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadKeys();
//   }, [loadKeys]);

//   // =========================================
//   // CREATE API KEY
//   // =========================================

//   const handleCreateKey = async (e) => {
//     e.preventDefault();

//     if (!keyName.trim()) {
//       toast.error("Please enter a key name.");
//       return;
//     }

//     setCreating(true);

//     try {
//       const created = await apiKeysApi.createApiKey(
//         keyName,
//         expiresInDays
//       );

//       setNewKey(created);
//       setKeyName("");
//       setExpiresInDays("");
//       setShowCreate(false);

//       await loadKeys();
//       toast.success("API key created.");
//     } catch (error) {
//       toast.error(error.message);
//     } finally {
//       setCreating(false);
//     }
//   };

//   // =========================================
//   // REVOKE KEY
//   // =========================================

//   const handleRevoke = async (id) => {
//     const confirmed = window.confirm(
//       "Revoke this API key? Anything using it will stop working immediately."
//     );

//     if (!confirmed) return;

//     setRevokingId(id);

//     try {
//       await apiKeysApi.revokeApiKey(id);

//       if (newKey && newKey.id === id) {
//         setNewKey(null);
//       }

//       await loadKeys();
//       toast.success("API key revoked.");
//     } catch (error) {
//       toast.error(error.message);
//     } finally {
//       setRevokingId(null);
//     }
//   };

//   // =========================================
//   // COPY KEY
//   // =========================================

//   const handleCopy = async (key) => {
//     const ok = await copyText(key);
//     ok
//       ? toast.success("API key copied.")
//       : toast.error("Unable to copy API key.");
//   };

//   return (
//     <div className="mx-auto max-w-[800px] px-7 py-10 text-white">

//       {/* =========================================
//           HEADER
//       ========================================= */}

//       <div className="mb-7 flex items-start justify-between">

//         <div>
//           <h2 className="text-[26px] font-bold tracking-tight">
//             API Keys
//           </h2>

//           <p className="mt-1 text-[14px] text-zinc-500">
//             Manage keys for programmatic access to your
//             organization.
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={() => setShowCreate(true)}
//           className="
//             flex items-center gap-2
//             rounded-lg
//             bg-cyan-400
//             px-4 py-2.5
//             text-[13px]
//             font-semibold
//             text-[#041015]
//             transition
//             hover:bg-cyan-300
//           "
//         >
//           <Plus size={17} />
//           New Key
//         </button>

//       </div>

//       {/* =========================================
//           NEWLY CREATED KEY (shown once)
//       ========================================= */}

//       {newKey && (
//         <div className="mb-6 rounded-xl border border-green-500/30 bg-green-500/[0.05] p-5">

//           <div className="mb-2 flex items-center gap-2 text-[14px] font-semibold text-green-400">
//             <KeyRound size={16} />
//             &quot;{newKey.name}&quot; created
//           </div>

//           <p className="mb-3 flex items-start gap-2 text-[12px] text-amber-400">
//             <TriangleAlert size={14} className="mt-0.5 shrink-0" />
//             Copy this key now. For security reasons it will not be shown
//             again.
//           </p>

//           <div className="flex items-center gap-2">
//             <code className="min-w-0 flex-1 truncate rounded-md bg-[#171719] px-3 py-2 text-[12px] text-zinc-200">
//               {newKey.key}
//             </code>

//             <button
//               type="button"
//               onClick={() => handleCopy(newKey.key)}
//               className="
//                 flex items-center gap-2
//                 rounded-lg
//                 bg-cyan-400
//                 px-3 py-2
//                 text-[12px]
//                 font-semibold
//                 text-[#041015]
//                 hover:bg-cyan-300
//               "
//             >
//               <Copy size={14} />
//               Copy
//             </button>

//             <button
//               type="button"
//               onClick={() => setNewKey(null)}
//               className="px-2 text-[12px] text-zinc-400 hover:text-white"
//             >
//               Dismiss
//             </button>
//           </div>

//         </div>
//       )}

//       {/* =========================================
//           CREATE NEW API KEY
//       ========================================= */}

//       {showCreate && (
//         <div
//           className="
//             mb-6
//             rounded-xl
//             border border-cyan-400/30
//             bg-[#0d0d10]
//             p-5
//           "
//         >

//           <h3 className="mb-4 text-[16px] font-bold">
//             Create New API Key
//           </h3>

//           <form onSubmit={handleCreateKey}>

//             <div className="grid grid-cols-[1fr_200px] gap-4">

//               <div>
//                 <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
//                   Key Name
//                 </label>

//                 <input
//                   type="text"
//                   maxLength={120}
//                   value={keyName}
//                   onChange={(e) => setKeyName(e.target.value)}
//                   placeholder="e.g. Production Server, Mobile App..."
//                   className="
//                     h-[46px]
//                     w-full
//                     rounded-lg
//                     border border-white/[0.08]
//                     bg-[#171719]
//                     px-3
//                     text-[14px]
//                     text-zinc-100
//                     outline-none
//                     placeholder:text-zinc-600
//                     focus:border-cyan-400/60
//                   "
//                 />
//               </div>

//               <div>
//                 <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
//                   Expiry
//                 </label>

//                 <select
//                   value={expiresInDays}
//                   onChange={(e) => setExpiresInDays(e.target.value)}
//                   className="
//                     h-[46px]
//                     w-full
//                     rounded-lg
//                     border border-white/[0.08]
//                     bg-[#171719]
//                     px-3
//                     text-[14px]
//                     text-zinc-100
//                     outline-none
//                     focus:border-cyan-400/60
//                   "
//                 >
//                   {EXPIRY_OPTIONS.map((option) => (
//                     <option key={option.value} value={option.value}>
//                       {option.label}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//             </div>

//             <div className="mt-4 flex items-center gap-5">

//               <button
//                 type="submit"
//                 disabled={creating}
//                 className="
//                   flex items-center gap-2
//                   rounded-lg
//                   bg-cyan-400
//                   px-5 py-2.5
//                   text-[13px]
//                   font-semibold
//                   text-[#041015]
//                   transition
//                   hover:bg-cyan-300
//                   disabled:cursor-not-allowed
//                   disabled:opacity-60
//                 "
//               >
//                 {creating && (
//                   <Loader2 size={15} className="animate-spin" />
//                 )}
//                 Create Key
//               </button>

//               <button
//                 type="button"
//                 onClick={() => {
//                   setShowCreate(false);
//                   setKeyName("");
//                   setExpiresInDays("");
//                 }}
//                 className="
//                   text-[13px]
//                   font-medium
//                   text-zinc-400
//                   transition
//                   hover:text-white
//                 "
//               >
//                 Cancel
//               </button>

//             </div>

//           </form>

//         </div>
//       )}

//       {/* =========================================
//           API KEY LIST
//       ========================================= */}

//       <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10]">

//         {loading ? (

//           <div className="flex min-h-[215px] items-center justify-center text-zinc-500">
//             <Loader2 size={22} className="animate-spin" />
//           </div>

//         ) : loadError ? (

//           <div className="flex min-h-[215px] flex-col items-center justify-center px-6 text-center">
//             <p className="text-[14px] text-red-400">{loadError}</p>

//             <button
//               type="button"
//               onClick={() => {
//                 setLoading(true);
//                 loadKeys();
//               }}
//               className="mt-3 text-[13px] text-cyan-400 hover:text-cyan-300"
//             >
//               Try again
//             </button>
//           </div>

//         ) : apiKeys.length === 0 ? (

//           <div
//             className="
//               flex
//               min-h-[215px]
//               flex-col
//               items-center
//               justify-center
//               px-6
//               text-center
//             "
//           >

//             <div className="mb-4 text-zinc-600">
//               <KeyRound size={42} strokeWidth={1.5} />
//             </div>

//             <h3 className="text-[16px] font-semibold text-zinc-300">
//               No API keys yet.
//             </h3>

//             <p className="mt-1 text-[13px] text-zinc-500">
//               Create a key to access the API programmatically.
//             </p>

//           </div>

//         ) : (

//           <div>

//             <div className="border-b border-white/[0.07] px-6 py-4">
//               <h3 className="text-[16px] font-bold">
//                 API Keys
//               </h3>
//             </div>

//             <div className="divide-y divide-white/[0.06]">

//               {apiKeys.map((item) => {
//                 const status = getKeyStatus(item);

//                 return (
//                   <div
//                     key={item.id}
//                     className="
//                       flex
//                       items-center
//                       justify-between
//                       gap-5
//                       px-6 py-5
//                     "
//                   >

//                     <div className="min-w-0">

//                       <div className="flex items-center gap-3">

//                         <div
//                           className="
//                             flex h-9 w-9
//                             shrink-0
//                             items-center
//                             justify-center
//                             rounded-lg
//                             bg-cyan-400/[0.10]
//                           "
//                         >
//                           <KeyRound size={17} className="text-cyan-400" />
//                         </div>

//                         <div>
//                           <div className="flex items-center gap-2">
//                             <p className="text-[14px] font-semibold">
//                               {item.name}
//                             </p>

//                             <span
//                               className={`rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize ${STATUS_STYLES[status]}`}
//                             >
//                               {status}
//                             </span>
//                           </div>

//                           <p className="mt-1 text-[11px] text-zinc-600">
//                             Created {formatDate(item.created_at)}
//                             {" · "}
//                             {item.last_used_at
//                               ? `Last used ${formatDate(item.last_used_at)}`
//                               : "Never used"}
//                             {item.expires_at &&
//                               ` · ${
//                                 status === "expired" ? "Expired" : "Expires"
//                               } ${formatDate(item.expires_at)}`}
//                           </p>
//                         </div>

//                       </div>

//                       {/* Only the prefix is retrievable after creation */}

//                       <div className="mt-3">
//                         <code className="rounded-md bg-[#171719] px-3 py-2 text-[12px] text-zinc-400">
//                           {item.prefix}••••••••••••••••
//                         </code>
//                       </div>

//                     </div>

//                     {status !== "revoked" && (
//                       <button
//                         type="button"
//                         onClick={() => handleRevoke(item.id)}
//                         disabled={revokingId === item.id}
//                         className="
//                           flex
//                           shrink-0
//                           items-center
//                           gap-2
//                           rounded-lg
//                           border
//                           border-red-500/30
//                           px-3 py-2
//                           text-[12px]
//                           font-medium
//                           text-red-400
//                           transition
//                           hover:bg-red-500/[0.08]
//                           disabled:cursor-not-allowed
//                           disabled:opacity-50
//                         "
//                       >
//                         {revokingId === item.id ? (
//                           <Loader2 size={15} className="animate-spin" />
//                         ) : (
//                           <Trash2 size={15} />
//                         )}
//                         Revoke
//                       </button>
//                     )}

//                   </div>
//                 );
//               })}

//             </div>

//           </div>
//         )}

//       </div>

//     </div>
//   );
// }





import React, { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  KeyRound,
  Plus,
  Copy,
  Trash2,
  Loader2,
  TriangleAlert,
} from "lucide-react";

import apiKeysApi from "./api/apiKeysApi";
import { copyText, formatDate } from "./settingsUtils";

const EXPIRY_OPTIONS = [
  { value: "", label: "Never expires" },
  { value: "30", label: "30 days" },
  { value: "90", label: "90 days" },
  { value: "180", label: "180 days" },
  { value: "365", label: "1 year" },
];

const getKeyStatus = (item) => {
  if (item.revoked_at) return "revoked";

  if (item.expires_at && new Date(item.expires_at) < new Date()) {
    return "expired";
  }

  return "active";
};

const STATUS_STYLES = {
  active: "bg-green-500/[0.10] text-green-400",
  revoked: "bg-red-500/[0.10] text-red-400",
  expired: "bg-amber-500/[0.10] text-amber-400",
};

export default function APIKeys() {
  const [apiKeys, setApiKeys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [showCreate, setShowCreate] = useState(false);
  const [keyName, setKeyName] = useState("");
  const [expiresInDays, setExpiresInDays] = useState("");
  const [creating, setCreating] = useState(false);

  // The full key is only returned once, right after creation
  const [newKey, setNewKey] = useState(null);

  const [revokingId, setRevokingId] = useState(null);

  // =========================================
  // LOAD KEYS
  // =========================================

  const loadKeys = useCallback(async () => {
    try {
      const data = await apiKeysApi.getApiKeys();
      setApiKeys(Array.isArray(data) ? data : []);
      setLoadError("");
    } catch (error) {
      setLoadError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadKeys();
  }, [loadKeys]);

  // =========================================
  // CREATE API KEY
  // =========================================

  const handleCreateKey = async (e) => {
    e.preventDefault();

    if (!keyName.trim()) {
      toast.error("Please enter a key name.");
      return;
    }

    setCreating(true);

    try {
      const created = await apiKeysApi.createApiKey(
        keyName,
        expiresInDays
      );

      setNewKey(created);
      setKeyName("");
      setExpiresInDays("");
      setShowCreate(false);

      await loadKeys();
      toast.success("API key created.");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setCreating(false);
    }
  };

  // =========================================
  // REVOKE KEY
  // =========================================

  const handleRevoke = async (id) => {
    const confirmed = window.confirm(
      "Revoke this API key? Anything using it will stop working immediately."
    );

    if (!confirmed) return;

    setRevokingId(id);

    try {
      await apiKeysApi.revokeApiKey(id);

      if (newKey && newKey.id === id) {
        setNewKey(null);
      }

      await loadKeys();
      toast.success("API key revoked.");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setRevokingId(null);
    }
  };

  // =========================================
  // COPY KEY
  // =========================================

  const handleCopy = async (key) => {
    const ok = await copyText(key);
    ok
      ? toast.success("API key copied.")
      : toast.error("Unable to copy API key.");
  };

  return (
    <div className="mx-auto max-w-[800px] px-4 py-6 sm:px-7 sm:py-10 text-white">

      {/* =========================================
          HEADER
      ========================================= */}

      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

        <div>
          <h2 className="text-[22px] font-bold tracking-tight sm:text-[26px]">
            API Keys
          </h2>

          <p className="mt-1 text-[14px] text-zinc-500">
            Manage keys for programmatic access to your
            organization.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreate(true)}
          className="
            flex items-center gap-2
            rounded-lg
            bg-cyan-400
            px-4 py-2.5
            text-[13px]
            font-semibold
            text-[#041015]
            transition
            hover:bg-cyan-300
          "
        >
          <Plus size={17} />
          New Key
        </button>

      </div>

      {/* =========================================
          NEWLY CREATED KEY (shown once)
      ========================================= */}

      {newKey && (
        <div className="mb-6 rounded-xl border border-green-500/30 bg-green-500/[0.05] p-5">

          <div className="mb-2 flex items-center gap-2 text-[14px] font-semibold text-green-400">
            <KeyRound size={16} />
            &quot;{newKey.name}&quot; created
          </div>

          <p className="mb-3 flex items-start gap-2 text-[12px] text-amber-400">
            <TriangleAlert size={14} className="mt-0.5 shrink-0" />
            Copy this key now. For security reasons it will not be shown
            again.
          </p>

          <div className="flex items-center gap-2">
            <code className="min-w-0 flex-1 truncate rounded-md bg-[#171719] px-3 py-2 text-[12px] text-zinc-200">
              {newKey.key}
            </code>

            <button
              type="button"
              onClick={() => handleCopy(newKey.key)}
              className="
                flex items-center gap-2
                rounded-lg
                bg-cyan-400
                px-3 py-2
                text-[12px]
                font-semibold
                text-[#041015]
                hover:bg-cyan-300
              "
            >
              <Copy size={14} />
              Copy
            </button>

            <button
              type="button"
              onClick={() => setNewKey(null)}
              className="px-2 text-[12px] text-zinc-400 hover:text-white"
            >
              Dismiss
            </button>
          </div>

        </div>
      )}

      {/* =========================================
          CREATE NEW API KEY
      ========================================= */}

      {showCreate && (
        <div
          className="
            mb-6
            rounded-xl
            border border-cyan-400/30
            bg-[#0d0d10]
            p-5
          "
        >

          <h3 className="mb-4 text-[16px] font-bold">
            Create New API Key
          </h3>

          <form onSubmit={handleCreateKey}>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_200px]">

              <div>
                <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
                  Key Name
                </label>

                <input
                  type="text"
                  maxLength={120}
                  value={keyName}
                  onChange={(e) => setKeyName(e.target.value)}
                  placeholder="e.g. Production Server, Mobile App..."
                  className="
                    h-[46px]
                    w-full
                    rounded-lg
                    border border-white/[0.08]
                    bg-[#171719]
                    px-3
                    text-[14px]
                    text-zinc-100
                    outline-none
                    placeholder:text-zinc-600
                    focus:border-cyan-400/60
                  "
                />
              </div>

              <div>
                <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
                  Expiry
                </label>

                <select
                  value={expiresInDays}
                  onChange={(e) => setExpiresInDays(e.target.value)}
                  className="
                    h-[46px]
                    w-full
                    rounded-lg
                    border border-white/[0.08]
                    bg-[#171719]
                    px-3
                    text-[14px]
                    text-zinc-100
                    outline-none
                    focus:border-cyan-400/60
                  "
                >
                  {EXPIRY_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            <div className="mt-4 flex items-center gap-5">

              <button
                type="submit"
                disabled={creating}
                className="
                  flex items-center gap-2
                  rounded-lg
                  bg-cyan-400
                  px-5 py-2.5
                  text-[13px]
                  font-semibold
                  text-[#041015]
                  transition
                  hover:bg-cyan-300
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                {creating && (
                  <Loader2 size={15} className="animate-spin" />
                )}
                Create Key
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowCreate(false);
                  setKeyName("");
                  setExpiresInDays("");
                }}
                className="
                  text-[13px]
                  font-medium
                  text-zinc-400
                  transition
                  hover:text-white
                "
              >
                Cancel
              </button>

            </div>

          </form>

        </div>
      )}

      {/* =========================================
          API KEY LIST
      ========================================= */}

      <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10]">

        {loading ? (

          <div className="flex min-h-[215px] items-center justify-center text-zinc-500">
            <Loader2 size={22} className="animate-spin" />
          </div>

        ) : loadError ? (

          <div className="flex min-h-[215px] flex-col items-center justify-center px-6 text-center">
            <p className="text-[14px] text-red-400">{loadError}</p>

            <button
              type="button"
              onClick={() => {
                setLoading(true);
                loadKeys();
              }}
              className="mt-3 text-[13px] text-cyan-400 hover:text-cyan-300"
            >
              Try again
            </button>
          </div>

        ) : apiKeys.length === 0 ? (

          <div
            className="
              flex
              min-h-[215px]
              flex-col
              items-center
              justify-center
              px-6
              text-center
            "
          >

            <div className="mb-4 text-zinc-600">
              <KeyRound size={42} strokeWidth={1.5} />
            </div>

            <h3 className="text-[16px] font-semibold text-zinc-300">
              No API keys yet.
            </h3>

            <p className="mt-1 text-[13px] text-zinc-500">
              Create a key to access the API programmatically.
            </p>

          </div>

        ) : (

          <div>

            <div className="border-b border-white/[0.07] px-4 py-4 sm:px-6">
              <h3 className="text-[16px] font-bold">
                API Keys
              </h3>
            </div>

            <div className="divide-y divide-white/[0.06]">

              {apiKeys.map((item) => {
                const status = getKeyStatus(item);

                return (
                  <div
                    key={item.id}
                    className="
                      flex flex-col items-start gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:px-6 sm:py-5
                    "
                  >

                    <div className="min-w-0">

                      <div className="flex items-center gap-3">

                        <div
                          className="
                            flex h-9 w-9
                            shrink-0
                            items-center
                            justify-center
                            rounded-lg
                            bg-cyan-400/[0.10]
                          "
                        >
                          <KeyRound size={17} className="text-cyan-400" />
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2"> <p className="text-[14px] font-semibold"> {item.name}
                            </p>

                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize ${STATUS_STYLES[status]}`}
                            >
                              {status}
                            </span>
                          </div>

                          <p className="mt-1 text-[11px] text-zinc-600">
                            Created {formatDate(item.created_at)}
                            {" · "}
                            {item.last_used_at
                              ? `Last used ${formatDate(item.last_used_at)}`
                              : "Never used"}
                            {item.expires_at &&
                              ` · ${
                                status === "expired" ? "Expired" : "Expires"
                              } ${formatDate(item.expires_at)}`}
                          </p>
                        </div>

                      </div>

                      {/* Only the prefix is retrievable after creation */}

                      <div className="mt-3">
                        <code className="break-all rounded-md bg-[#171719] px-3 py-2 text-[12px] text-zinc-400">
                          {item.prefix}••••••••••••••••
                        </code>
                      </div>

                    </div>

                    {status !== "revoked" && (
                      <button
                        type="button"
                        onClick={() => handleRevoke(item.id)}
                        disabled={revokingId === item.id}
                        className="
                          flex
                          shrink-0
                          items-center
                          gap-2
                          rounded-lg
                          border
                          border-red-500/30
                          px-3 py-2
                          text-[12px]
                          font-medium
                          text-red-400
                          transition
                          hover:bg-red-500/[0.08]
                          disabled:cursor-not-allowed
                          disabled:opacity-50
                        "
                      >
                        {revokingId === item.id ? (
                          <Loader2 size={15} className="animate-spin" />
                        ) : (
                          <Trash2 size={15} />
                        )}
                        Revoke
                      </button>
                    )}

                  </div>
                );
              })}

            </div>

          </div>
        )}

      </div>

    </div>
  );
}