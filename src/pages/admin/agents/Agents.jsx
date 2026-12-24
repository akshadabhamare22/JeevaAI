

// import React, { useCallback, useEffect, useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Plus,
//   Search,
//   RefreshCw,
//   Bot,
//   Pencil,
//   Trash2,
//   Eye,
//   Power,
//   Loader2,
//   AlertCircle,
//   X,
// } from "lucide-react";
// import { toast } from "react-toastify";

// import ThemeToggle from "../../../components/ThemeToggle";
// import agentsApi, { getApiError } from "./agentsApi";
// import DeleteAgent from "./DeleteAgent";
// import ViewAgent from "./ViewAgent";
// const Agents = () => {
//   const navigate = useNavigate();

//   const [agents, setAgents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [error, setError] = useState("");
//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState("all");
//   const [view, setView] = useState("grid");
//   const [deleteAgent, setDeleteAgent] = useState(null);
//   const [deleting, setDeleting] = useState(false);
//   const [statusUpdating, setStatusUpdating] = useState(null);
//   const [viewingAgentId, setViewingAgentId] = useState(null);

//   // const fetchAgents = useCallback(async (showLoader = true) => {
//   //   if (showLoader) setLoading(true);
//   //   setError("");

//   //   try {
//   //     const params = {};

//   //     if (filter === "active") params.status = "active";
//   //     if (filter === "inactive") params.status = "inactive";

//   //     const data = await agentsApi.getAll(params);
//   //     const records = Array.isArray(data) ? data : data?.items || [];

//   //     setAgents(records);
//   //   } catch (err) {
//   //     const message = getApiError(err);
//   //     setError(message);
//   //     toast.error(message);
//   //   } finally {
//   //     setLoading(false);
//   //     setRefreshing(false);
//   //   }
//   // }, [filter]);


  
// const fetchAgents = useCallback(async (showLoader = true) => {
//     if (showLoader) setLoading(true);
//     setError("");

//     try {
//         const params = {};

//         if (filter === "active") params.status = "active";
//         if (filter === "inactive") params.status = "inactive";

//         const data = await agentsApi.getAll(params);

//         const records = Array.isArray(data)
//             ? data
//             : data && Array.isArray(data.items)
//                 ? data.items
//                 : [];

//         // The list endpoint returns summary fields.
//         // Fetch full details to display model and voice.
//         const detailedRecords = await Promise.all(
//             records.map(async function (agent) {
//                 try {
//                     return await agentsApi.getById(agent.id);
//                 } catch (detailError) {
//                     console.error(
//                         "Unable to load agent details:",
//                         agent.id,
//                         detailError
//                     );

//                     return agent;
//                 }
//             })
//         );

//         setAgents(detailedRecords);
//     } catch (err) {
//         const message = getApiError(err);
//         setError(message);
//         toast.error(message);
//     } finally {
//         setLoading(false);
//         setRefreshing(false);
//     }
// }, [filter]);



//   useEffect(() => {
//     fetchAgents();
//   }, [fetchAgents]);

//   const filteredAgents = useMemo(() => {
//     const query = search.trim().toLowerCase();

//     if (!query) return agents;

//     return agents.filter((agent) =>
//       [
//         agent.name,
//         agent.id,
//         agent.status,
//         agent.llm_model,
//         agent.voice,
//         agent.system_prompt,
//       ]
//         .filter(Boolean)
//         .join(" ")
//         .toLowerCase()
//         .includes(query)
//     );
//   }, [agents, search]);

//   const handleRefresh = () => {
//     setRefreshing(true);
//     fetchAgents(false);
//   };

//   const handleStatusToggle = async (agent) => {
//     const nextStatus =
//       String(agent.status).toLowerCase() === "active"
//         ? "inactive"
//         : "active";

//     setStatusUpdating(agent.id);

//     try {
//       await agentsApi.updateStatus(agent.id, nextStatus);

//       setAgents((previous) =>
//         previous.map((item) =>
//           item.id === agent.id
//             ? { ...item, status: nextStatus }
//             : item
//         )
//       );

//       toast.success(
//         nextStatus === "active"
//           ? "Agent activated successfully"
//           : "Agent paused successfully"
//       );
//     } catch (err) {
//       toast.error(getApiError(err));
//     } finally {
//       setStatusUpdating(null);
//     }
//   };

//   const handleDelete = async () => {
//     if (!deleteAgent?.id) return;

//     setDeleting(true);

//     try {
//       await agentsApi.delete(deleteAgent.id);

//       setAgents((previous) =>
//         previous.filter((agent) => agent.id !== deleteAgent.id)
//       );

//       toast.success("Agent deleted successfully");
//       setDeleteAgent(null);
//     } catch (err) {
//       toast.error(getApiError(err));
//     } finally {
//       setDeleting(false);
//     }
//   };

//   const isActive = (status) =>
//     String(status).toLowerCase() === "active";

//   return (
//     <div className="min-h-screen bg-zinc-50 px-4 py-5 text-zinc-900 dark:bg-[#08090B] dark:text-zinc-100 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-[1500px]">
//         <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//           <div>
//             <div className="flex items-center gap-2">
//               <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
//                 <Bot size={21} />
//               </div>
//               <div>
//                 <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
//                   AI Agents
//                 </h1>
//                 <p className="mt-0.5 text-xs text-zinc-500">
//                   Create, manage and monitor your AI agents
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* <div className="flex items-center gap-2">
//             <ThemeToggle />
//             <button
//               onClick={handleRefresh}
//               disabled={refreshing}
//               className="flex h-10 items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-semibold hover:bg-zinc-50 disabled:opacity-50 dark:border-white/10 dark:bg-[#111315] dark:hover:bg-white/5"
//             >
//               <RefreshCw
//                 size={14}
//                 className={refreshing ? "animate-spin" : ""}
//               />
//               Refresh
//             </button>

//             <button
//               onClick={() => navigate("/agents/create")}
//               className="flex h-10 items-center gap-2 rounded-lg bg-cyan-500 px-4 text-xs font-semibold text-white transition hover:bg-cyan-400"
//             >
//               <Plus size={15} />
//               Create Agent
//             </button>
//           </div> */}
//         </div>

//         <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
//           {[
//             {
//               label: "Agents loaded",
//               value: agents.length,
//             },
//             {
//               label: "Active",
//               value: agents.filter((a) => isActive(a.status)).length,
//             },
//             {
//               label: "Inactive",
//               value: agents.filter((a) => !isActive(a.status)).length,
//             },
//           ].map((item) => (
//             <div
//               key={item.label}
//               className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-white/[0.07] dark:bg-[#111315]"
//             >
//               <p className="text-xs text-zinc-500">{item.label}</p>
//               <p className="mt-2 text-2xl font-bold tabular-nums">
//                 {item.value}
//               </p>
//             </div>
//           ))}
//         </div>

//         <div className="mb-5 flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-3 dark:border-white/[0.07] dark:bg-[#111315] sm:flex-row sm:items-center">
//           <div className="relative flex-1">
//             <Search
//               size={15}
//               className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
//             />
//             <input
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Search by name, ID, model or voice..."
//               className="h-10 w-full rounded-lg border border-zinc-200 bg-zinc-50 pl-9 pr-9 text-xs outline-none focus:border-cyan-500 dark:border-white/10 dark:bg-[#0b0c0e]"
//             />
//             {search && (
//               <button
//                 onClick={() => setSearch("")}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400"
//               >
//                 <X size={14} />
//               </button>
//             )}
//           </div>

//           <div className="flex items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-[#08090B]">
//             {["all", "active", "inactive"].map((item) => (
//               <button
//                 key={item}
//                 onClick={() => setFilter(item)}
//                 className={`rounded-md px-3 py-2 text-[11px] font-semibold capitalize transition ${
//                   filter === item
//                     ? "bg-white text-zinc-900 shadow-sm dark:bg-[#25282c] dark:text-white"
//                     : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
//                 }`}
//               >
//                 {item}
//               </button>
//             ))}
//           </div>

//           <div className="flex rounded-lg bg-zinc-100 p-1 dark:bg-[#08090B]">
//             <button
//               onClick={() => setView("grid")}
//               className={`rounded-md px-3 py-2 text-[11px] ${
//                 view === "grid"
//                   ? "bg-white font-semibold shadow-sm dark:bg-[#25282c]"
//                   : "text-zinc-500"
//               }`}
//             >
//               Grid
//             </button>
//             <button
//               onClick={() => setView("list")}
//               className={`rounded-md px-3 py-2 text-[11px] ${
//                 view === "list"
//                   ? "bg-white font-semibold shadow-sm dark:bg-[#25282c]"
//                   : "text-zinc-500"
//               }`}
//             >
//               List
//             </button>
//           </div>
//         </div>

//         {error && (
//           <div className="mb-4 flex items-start gap-2 rounded-lg border border-red-500/20 bg-red-500/5 p-3 text-xs text-red-500">
//             <AlertCircle size={15} className="mt-0.5 shrink-0" />
//             {error}
//           </div>
//         )}

//         {loading ? (
//           <div className="flex min-h-[280px] items-center justify-center gap-2 text-sm text-zinc-500">
//             <Loader2 size={18} className="animate-spin" />
//             Loading agents...
//           </div>
//         ) : filteredAgents.length === 0 ? (
//           <div className="rounded-xl border border-dashed border-zinc-300 px-5 py-16 text-center dark:border-white/10">
//             <Bot size={32} className="mx-auto mb-3 text-zinc-400" />
//             <h3 className="text-sm font-semibold">No agents found</h3>
//             <p className="mt-1 text-xs text-zinc-500">
//               {search
//                 ? "Try another search term."
//                 : "Create your first AI agent to get started."}
//             </p>
//             {!search && (
//               <button
//                 onClick={() => navigate("/agents/create")}
//                 className="mt-4 rounded-lg bg-cyan-500 px-4 py-2.5 text-xs font-semibold text-white"
//               >
//                 Create Agent
//               </button>
//             )}
//           </div>
//         ) : (
//           <div
//             className={
//               view === "grid"
//                 ? "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
//                 : "space-y-3"
//             }
//           >
//             {filteredAgents.map((agent) => (
//               <div
//                 key={agent.id}
//                 className={`rounded-xl border border-zinc-200 bg-white p-4 transition hover:border-cyan-500/30 dark:border-white/[0.07] dark:bg-[#111315] ${
//                   view === "list" ? "flex flex-col gap-4 sm:flex-row sm:items-center" : ""
//                 }`}
//               >
//                 <div className="flex min-w-0 flex-1 items-start gap-3">
//                   <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
//                     <Bot size={20} />
//                   </div>

//                   <div className="min-w-0 flex-1">
//                     <div className="flex flex-wrap items-center gap-2">
//                       <h3 className="truncate text-sm font-bold">
//                         {agent.name || "Unnamed Agent"}
//                       </h3>
//                       <span
//                         className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
//                           isActive(agent.status)
//                             ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
//                             : "bg-zinc-500/10 text-zinc-500"
//                         }`}
//                       >
//                         {agent.status || "unknown"}
//                       </span>
//                     </div>

//                     <p className="mt-1 truncate text-[11px] text-zinc-500">
//                       {agent.llm_model || "Model not specified"}
//                     </p>
//                     <p className="mt-1 truncate text-[11px] text-zinc-500">
//                       Voice: {agent.voice || "Not specified"}
//                     </p>
//                     <p className="mt-2 text-[10px] text-zinc-400">
//                       Calls: {agent.total_calls ?? 0}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-3 dark:border-white/[0.06] sm:mt-0 sm:border-0 sm:pt-0">
//                   <button
//   title="View agent"
//   onClick={() => setViewingAgentId(agent.id)}
//   className="flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 text-[11px] hover:bg-zinc-50 dark:border-white/10 dark:hover:bg-white/5"
// >
//   <Eye size={13} /> View
// </button>

//                   <button
//                     title="Edit agent"
//                     onClick={() =>
//                       navigate(`/agents/create?edit=${agent.id}`)
//                     }
//                     className="flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 text-[11px] hover:bg-zinc-50 dark:border-white/10 dark:hover:bg-white/5"
//                   >
//                     <Pencil size={13} /> Edit
//                   </button>

//                   <button
//                     title={isActive(agent.status) ? "Pause agent" : "Activate agent"}
//                     disabled={statusUpdating === agent.id}
//                     onClick={() => handleStatusToggle(agent)}
//                     className="flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 text-[11px] hover:bg-zinc-50 disabled:opacity-50 dark:border-white/10 dark:hover:bg-white/5"
//                   >
//                     {statusUpdating === agent.id ? (
//                       <Loader2 size={13} className="animate-spin" />
//                     ) : (
//                       <Power size={13} />
//                     )}
//                     {isActive(agent.status) ? "Pause" : "Activate"}
//                   </button>

//                   <button
//                     title="Delete agent"
//                     onClick={() => setDeleteAgent(agent)}
//                     className="flex h-8 items-center gap-1.5 rounded-lg border border-red-500/20 px-2.5 text-[11px] text-red-500 hover:bg-red-500/5"
//                   >
//                     <Trash2 size={13} /> Delete
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {deleteAgent && (
//         <DeleteAgent
//           agent={deleteAgent}
//           loading={deleting}
//           onClose={() => !deleting && setDeleteAgent(null)}
//           onConfirm={handleDelete}
//         />
//       )}
//     </div>
//   );
// };

// export default Agents;


import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Bot,
  Pencil,
  Trash2,
  Eye,
  Power,
  Loader2,
  AlertCircle,
  X,
} from "lucide-react";
import { toast } from "react-toastify";
 
import agentsApi, { getApiError } from "./agentsApi";
import DeleteAgent from "./DeleteAgent";
import ViewAgent from "./ViewAgent";

const Agents = () => {
  const navigate = useNavigate();

  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [view, setView] = useState("grid");
  const [deleteAgent, setDeleteAgent] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [statusUpdating, setStatusUpdating] = useState(null);
  const [viewingAgentId, setViewingAgentId] = useState(null);

  // Fetch agents from backend.
  const fetchAgents = useCallback(async (showLoader = true) => {
    if (showLoader) {
      setLoading(true);
    }

    setError("");

    try {
      const params = {};

      if (filter === "active") {
        params.status = "active";
      }

      if (filter === "inactive") {
        params.status = "inactive";
      }

      const data = await agentsApi.getAll(params);

      const records = Array.isArray(data)
        ? data
        : data && Array.isArray(data.items)
          ? data.items
          : [];

      // Fetch complete details for model and voice.
      const detailedRecords = await Promise.all(
        records.map(async (agent) => {
          try {
            const details = await agentsApi.getById(agent.id);

            return details && details.id
              ? details
              : agent;
          } catch (detailError) {
            console.error(
              "Unable to load agent details:",
              agent.id,
              detailError
            );

            return agent;
          }
        })
      );

      setAgents(detailedRecords);
    } catch (err) {
      const message = getApiError(err);

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchAgents();
  }, [fetchAgents]);

  // Search agents.
  const filteredAgents = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return agents;
    }

    return agents.filter((agent) => {
      const searchableValues = [
        agent.name,
        agent.id,
        agent.status,
        agent.llm_model,
        agent.voice,
        agent.system_prompt,
      ];

      return searchableValues
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [agents, search]);

  // Refresh list.
  const handleRefresh = () => {
    setRefreshing(true);
    fetchAgents(false);
  };

  // Check agent status.
  const isActive = (status) => {
    return String(status).toLowerCase() === "active";
  };

  // Activate / deactivate agent.
  const handleStatusToggle = async (agent) => {
    const nextStatus = isActive(agent.status)
      ? "inactive"
      : "active";

    setStatusUpdating(agent.id);

    try {
      await agentsApi.updateStatus(agent.id, nextStatus);

      setAgents((previous) =>
        previous.map((item) =>
          item.id === agent.id
            ? { ...item, status: nextStatus }
            : item
        )
      );

      toast.success(
        nextStatus === "active"
          ? "Agent activated successfully"
          : "Agent paused successfully"
      );
    } catch (err) {
      toast.error(
        getApiError(err) || "Unable to update agent status"
      );
    } finally {
      setStatusUpdating(null);
    }
  };

  // Delete agent.
const handleDelete = async () => {
  if (!deleteAgent || !deleteAgent.id) {
    return;
  }

  setDeleting(true);

  try {
    await agentsApi.delete(deleteAgent.id);

    setAgents((previous) =>
      previous.filter(
        (agent) => agent.id !== deleteAgent.id
      )
    );

    toast.success("Agent deleted successfully");
    setDeleteAgent(null);

  } catch (err) {
    console.error("Agent delete error:", err);
    console.error("Backend response:", err.response);

    var message = getApiError(err);

    if (
      message.toLowerCase().includes(
        "cannot delete an agent with call history"
      )
    ) {
      toast.error(
        "This agent has call history and cannot be deleted. Please deactivate it instead."
      );
    } else {
      toast.error(message);
    }

  } finally {
    setDeleting(false);
  }
};

  // Open agent details.
  const handleViewAgent = (agent) => {
    if (!agent || !agent.id) {
      toast.error("Agent ID is missing");
      return;
    }

    setViewingAgentId(agent.id);
  };

  // Return from ViewAgent.
  const handleBackFromView = () => {
    setViewingAgentId(null);
  };

  // Render ViewAgent directly.
  if (viewingAgentId) {
    return (
      <ViewAgent
        agentId={viewingAgentId}
        onBack={handleBackFromView}
      />
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-5 text-zinc-900 dark:bg-[#08090B] dark:text-zinc-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1500px]">

        {/* Header */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
              <Bot size={21} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
                AI Agents
              </h1>

              <p className="mt-0.5 text-xs text-zinc-500">
                Create, manage and monitor your AI agents
              </p>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              label: "Agents loaded",
              value: agents.length,
            },
            {
              label: "Active",
              value: agents.filter((agent) =>
                isActive(agent.status)
              ).length,
            },
            {
              label: "Inactive",
              value: agents.filter(
                (agent) => !isActive(agent.status)
              ).length,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-white/[0.07] dark:bg-[#111315]"
            >
              <p className="text-xs text-zinc-500">
                {item.label}
              </p>

              <p className="mt-2 text-2xl font-bold tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Search, filters and view options */}
        <div className="mb-5 flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-3 dark:border-white/[0.07] dark:bg-[#111315] sm:flex-row sm:items-center">

          <div className="relative flex-1">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
            />

            <input
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search by name, ID, model or voice..."
              className="h-10 w-full rounded-lg border border-zinc-200 bg-zinc-50 pl-9 pr-9 text-xs outline-none focus:border-cyan-500 dark:border-white/10 dark:bg-[#0b0c0e]"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400"
                title="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Status filter */}
          <div className="flex items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-[#08090B]">
            {["all", "active", "inactive"].map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-md px-3 py-2 text-[11px] font-semibold capitalize transition ${
                  filter === item
                    ? "bg-white text-zinc-900 shadow-sm dark:bg-[#25282c] dark:text-white"
                    : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Grid / List */}
          <div className="flex rounded-lg bg-zinc-100 p-1 dark:bg-[#08090B]">
            <button
              onClick={() => setView("grid")}
              className={`rounded-md px-3 py-2 text-[11px] ${
                view === "grid"
                  ? "bg-white font-semibold shadow-sm dark:bg-[#25282c]"
                  : "text-zinc-500"
              }`}
            >
              Grid
            </button>

            <button
              onClick={() => setView("list")}
              className={`rounded-md px-3 py-2 text-[11px] ${
                view === "list"
                  ? "bg-white font-semibold shadow-sm dark:bg-[#25282c]"
                  : "text-zinc-500"
              }`}
            >
              List
            </button>
          </div>

          {/* Refresh */}
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex h-10 items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-semibold hover:bg-zinc-50 disabled:opacity-50 dark:border-white/10 dark:bg-[#111315] dark:hover:bg-white/5"
          >
            <Loader2
              size={14}
              className={refreshing ? "animate-spin" : "hidden"}
            />

            <span className={refreshing ? "hidden" : ""}>
              Refresh
            </span>
          </button>
        </div>

        {/* API error */}
        {error && (
          <div className="mb-4 flex items-start gap-2 rounded-lg border border-red-500/20 bg-red-500/5 p-3 text-xs text-red-500">
            <AlertCircle
              size={15}
              className="mt-0.5 shrink-0"
            />
            {error}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="flex min-h-[280px] items-center justify-center gap-2 text-sm text-zinc-500">
            <Loader2 size={18} className="animate-spin" />
            Loading agents...
          </div>
        ) : filteredAgents.length === 0 ? (

          /* Empty state */
          <div className="rounded-xl border border-dashed border-zinc-300 px-5 py-16 text-center dark:border-white/10">
            <Bot
              size={32}
              className="mx-auto mb-3 text-zinc-400"
            />

            <h3 className="text-sm font-semibold">
              No agents found
            </h3>

            <p className="mt-1 text-xs text-zinc-500">
              {search
                ? "Try another search term."
                : "Create your first AI agent to get started."}
            </p>

            {!search && (
              <button
                onClick={() => navigate("/agents/create")}
                className="mt-4 rounded-lg bg-cyan-500 px-4 py-2.5 text-xs font-semibold text-white"
              >
                Create Agent
              </button>
            )}
          </div>
        ) : (

          /* Agent cards */
          <div
            className={
              view === "grid"
                ? "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
                : "space-y-3"
            }
          >
            {filteredAgents.map((agent) => (
              <div
                key={agent.id}
                className={`rounded-xl border border-zinc-200 bg-white p-4 transition hover:border-cyan-500/30 dark:border-white/[0.07] dark:bg-[#111315] ${
                  view === "list"
                    ? "flex flex-col gap-4 sm:flex-row sm:items-center"
                    : ""
                }`}
              >
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                    <Bot size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate text-sm font-bold">
                        {agent.name || "Unnamed Agent"}
                      </h3>

                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          isActive(agent.status)
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "bg-zinc-500/10 text-zinc-500"
                        }`}
                      >
                        {agent.status || "unknown"}
                      </span>
                    </div>

                    <p className="mt-1 truncate text-[11px] text-zinc-500">
                      {agent.llm_model || "Model not specified"}
                    </p>

                    <p className="mt-1 truncate text-[11px] text-zinc-500">
                      Voice: {agent.voice || "Not specified"}
                    </p>

                    <p className="mt-2 text-[10px] text-zinc-400">
                      Calls: {agent.total_calls || 0}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-3 dark:border-white/[0.06] sm:mt-0 sm:border-0 sm:pt-0">

                  {/* View */}
                  <button
                    title="View agent"
                    onClick={() => handleViewAgent(agent)}
                    className="flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 text-[11px] hover:bg-zinc-50 dark:border-white/10 dark:hover:bg-white/5"
                  >
                    <Eye size={13} />
                    View
                  </button>

                  {/* Edit */}
                  <button
                    title="Edit agent"
                    onClick={() =>
                      navigate(
                        `/agents/create?edit=${encodeURIComponent(agent.id)}`
                      )
                    }
                    className="flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 text-[11px] hover:bg-zinc-50 dark:border-white/10 dark:hover:bg-white/5"
                  >
                    <Pencil size={13} />
                    Edit
                  </button>

                  {/* Activate / Pause */}
                  <button
                    title={
                      isActive(agent.status)
                        ? "Pause agent"
                        : "Activate agent"
                    }
                    disabled={statusUpdating === agent.id}
                    onClick={() => handleStatusToggle(agent)}
                    className="flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 text-[11px] hover:bg-zinc-50 disabled:opacity-50 dark:border-white/10 dark:hover:bg-white/5"
                  >
                    {statusUpdating === agent.id ? (
                      <Loader2
                        size={13}
                        className="animate-spin"
                      />
                    ) : (
                      <Power size={13} />
                    )}

                    {isActive(agent.status)
                      ? "Pause"
                      : "Activate"}
                  </button>

                  {/* Delete */}
                  <button
                    title={
                      Number(agent.total_calls || 0) > 0
                        ? "Agent has call history and cannot be deleted"
                        : "Delete agent"
                    }
                    onClick={() => setDeleteAgent(agent)}
                    className="flex h-8 items-center gap-1.5 rounded-lg border border-red-500/20 px-2.5 text-[11px] text-red-500 hover:bg-red-500/5"
                  >
                    <Trash2 size={13} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete confirmation modal */}
      {deleteAgent && (
        <DeleteAgent
          agent={deleteAgent}
          loading={deleting}
          onClose={() => {
            if (!deleting) {
              setDeleteAgent(null);
            }
          }}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
};

export default Agents;
