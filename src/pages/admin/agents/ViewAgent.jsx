

import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Bot,
  Calendar,
  Clock,
  Loader2,
  Pencil,
  RefreshCw,
  AlertCircle,
  Phone,
  Brain,
  Globe,
} from "lucide-react";
import { toast } from "react-toastify";

import agentsApi, { getApiError } from "./agentsApi";

// Format date.
const formatDate = (value) => {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not available";
  }

  return date.toLocaleString();
};

// Format values.
const displayValue = (value) => {
  if (value === null || value === undefined || value === "") {
    return "Not configured";
  }

  if (typeof value === "boolean") {
    return value ? "Enabled" : "Disabled";
  }

  if (Array.isArray(value) && value.length === 0) {
    return "None configured";
  }

  if (typeof value === "object") {
    return JSON.stringify(value, null, 2);
  }

  return String(value);
};

// Detail card.
const Detail = ({ label, value }) => (
  <div className="min-w-0 rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-white/[0.07] dark:bg-[#0b0c0e]">
    <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
      {label}
    </p>

    <p className="mt-1 break-words text-xs font-medium text-zinc-800 dark:text-zinc-200">
      {displayValue(value)}
    </p>
  </div>
);

// JSON configuration section.
const JsonSection = ({ title, value }) => {
  const hasData =
    value !== null &&
    value !== undefined &&
    (
      (Array.isArray(value) && value.length > 0) ||
      (
        typeof value === "object" &&
        !Array.isArray(value) &&
        Object.keys(value).length > 0
      )
    );

  return (
    <section className="min-w-0 rounded-xl border border-zinc-200 bg-white p-4 dark:border-white/[0.07] dark:bg-[#111315]">
      <h3 className="mb-3 text-sm font-bold">
        {title}
      </h3>

      {hasData ? (
        <pre className="max-h-[360px] overflow-auto whitespace-pre-wrap break-words rounded-lg bg-zinc-50 p-3 text-[11px] leading-relaxed text-zinc-700 dark:bg-[#0b0c0e] dark:text-zinc-300">
          {JSON.stringify(value, null, 2)}
        </pre>
      ) : (
        <p className="text-xs text-zinc-500">
          No configuration saved.
        </p>
      )}
    </section>
  );
};

const ViewAgent = ({ agentId, onBack }) => {
  const params = useParams();
  const navigate = useNavigate();

  // Supports in-page and route-based rendering.
  const id = agentId || params.id;

  const [agent, setAgent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // Back navigation.
  const handleBack = () => {
    if (typeof onBack === "function") {
      onBack();
    } else {
      navigate("/agents");
    }
  };

  // GET /agents/{agent_id}
  const fetchAgent = useCallback(async () => {
    if (!id) {
      setAgent(null);
      setError("Agent ID is missing.");
      setLoading(false);
      setRefreshing(false);
      return;
    }

    setError("");

    try {
      const response = await agentsApi.getById(id);

      // Backend returns the agent object directly.
      // Also supports an Axios-style nested data response
      // if the API helper is changed in the future.
      const agentData =
        response && response.data
          ? response.data
          : response;

      if (
        !agentData ||
        typeof agentData !== "object" ||
        !agentData.id
      ) {
        throw new Error(
          "Invalid agent details received from the server."
        );
      }

      setAgent(agentData);
    } catch (err) {
      const message = getApiError(err);

      setAgent(null);
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [id]);

  // Load when selected agent ID changes.
  useEffect(() => {
    setLoading(true);
    fetchAgent();
  }, [fetchAgent]);

  // Refresh.
  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchAgent();
  };

  // Edit.
  const handleEdit = () => {
    if (!agent || !agent.id) {
      toast.error("Agent ID is missing.");
      return;
    }

    navigate(
      `/agents/create?edit=${encodeURIComponent(agent.id)}`
    );
  };

  // Loading screen.
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-2 bg-zinc-50 text-sm text-zinc-500 dark:bg-[#08090B]">
        <Loader2 size={18} className="animate-spin" />
        Loading agent details...
      </div>
    );
  }

  // Error screen.
  if (error || !agent) {
    return (
      <div className="min-h-screen bg-zinc-50 p-5 dark:bg-[#08090B]">
        <div className="mx-auto max-w-3xl rounded-xl border border-red-500/20 bg-white p-6 dark:bg-[#111315]">
          <AlertCircle
            size={22}
            className="mb-3 text-red-500"
          />

          <h2 className="text-sm font-bold">
            Unable to load agent
          </h2>

          <p className="mt-2 text-xs text-zinc-500">
            {error || "Agent details were not returned by the API."}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"
            >
              {refreshing ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                <RefreshCw size={13} />
              )}
              Retry
            </button>

            <button
              onClick={handleBack}
              className="rounded-lg border border-zinc-200 px-4 py-2 text-xs font-semibold dark:border-white/10"
            >
              Back to Agents
            </button>
          </div>
        </div>
      </div>
    );
  }

  const metadata = agent.agent_metadata || {};

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-5 text-zinc-900 dark:bg-[#08090B] dark:text-zinc-100 sm:px-6">
      <div className="mx-auto max-w-[1200px]">

        {/* Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-xs font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
          >
            <ArrowLeft size={15} />
            Back to Agents
          </button>

          <div className="flex gap-2">
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold disabled:opacity-50 dark:border-white/10 dark:bg-[#111315]"
            >
              {refreshing ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                <RefreshCw size={13} />
              )}
              Refresh
            </button>

            <button
              onClick={handleEdit}
              className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-white hover:bg-cyan-400"
            >
              <Pencil size={13} />
              Edit Agent
            </button>
          </div>
        </div>

        {/* Agent overview */}
        <div className="mb-5 rounded-xl border border-zinc-200 bg-white p-5 dark:border-white/[0.07] dark:bg-[#111315]">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-500">
                <Bot size={24} />
              </div>

              <div className="min-w-0">
                <h1 className="break-words text-xl font-bold">
                  {agent.name || "Unnamed Agent"}
                </h1>

                <p className="mt-1 break-all text-[11px] text-zinc-500">
                  ID: {agent.id}
                </p>
              </div>
            </div>

            <span
              className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                String(agent.status).toLowerCase() === "active"
                  ? "bg-emerald-500/10 text-emerald-500"
                  : "bg-zinc-500/10 text-zinc-500"
              }`}
            >
              {agent.status || "unknown"}
            </span>
          </div>

          {/* Main details */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Detail label="Agent Name" value={agent.name} />
            <Detail label="Agent ID" value={agent.id} />
            <Detail label="Status" value={agent.status} />
            <Detail label="Client ID" value={agent.client_id} />
            <Detail label="LLM Model" value={agent.llm_model} />
            <Detail label="Voice ID" value={agent.voice} />
            <Detail label="Timezone" value={agent.timezone} />
            <Detail label="Total Calls" value={agent.total_calls} />
            <Detail label="Memory" value={agent.memory_enabled} />
            <Detail label="Emotion" value={agent.emotion} />
            <Detail label="Accent" value={agent.accent} />
          </div>
        </div>

        {/* Dates */}
        <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Detail
            label="Created At"
            value={formatDate(agent.created_at)}
          />

          <Detail
            label="Updated At"
            value={formatDate(agent.updated_at)}
          />
        </div>

        {/* Welcome message */}
        <div className="mb-5 rounded-xl border border-zinc-200 bg-white p-4 dark:border-white/[0.07] dark:bg-[#111315]">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold">
            <Calendar size={15} className="text-cyan-500" />
            Welcome Message
          </h3>

          <p className="whitespace-pre-wrap text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
            {agent.welcome_message || "No welcome message configured."}
          </p>
        </div>

        {/* System prompt */}
        <div className="mb-5 rounded-xl border border-zinc-200 bg-white p-4 dark:border-white/[0.07] dark:bg-[#111315]">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold">
            <Brain size={15} className="text-cyan-500" />
            System Prompt
          </h3>

          <p className="whitespace-pre-wrap text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
            {agent.system_prompt || "No system prompt configured."}
          </p>
        </div>

        {/* Functions and integrations */}
        <div className="mb-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <JsonSection
            title="Functions"
            value={agent.functions}
          />

          <JsonSection
            title="Calendars"
            value={agent.calendars}
          />

          <JsonSection
            title="Knowledge Base"
            value={agent.knowledge_base}
          />

          <JsonSection
            title="CRM Sync"
            value={agent.crm_sync}
          />
        </div>

        {/* Speech and call configuration */}
        <div className="mb-5">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold">
            <Globe size={17} className="text-cyan-500" />
            Voice & Call Configuration
          </h2>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <JsonSection
              title="Speech Settings"
              value={agent.speech_settings}
            />

            <JsonSection
              title="Call Settings"
              value={agent.call_settings}
            />
          </div>
        </div>

        {/* Post call and webhook configuration */}
        <div className="mb-5">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold">
            <Phone size={17} className="text-cyan-500" />
            Post-Call & Webhook Configuration
          </h2>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <JsonSection
              title="Post-Call Data Extraction"
              value={agent.post_call_data_extraction}
            />

            <JsonSection
              title="Webhook Settings"
              value={agent.webhook_settings}
            />
          </div>
        </div>

        {/* Other configuration */}
        <div className="mb-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <JsonSection
            title="Prompt Variables"
            value={agent.prompt_variables}
          />

          <JsonSection
            title="Agent Metadata"
            value={metadata}
          />
        </div>

      </div>
    </div>
  );
};

export default ViewAgent;
