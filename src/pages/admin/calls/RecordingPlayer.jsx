import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, Loader2, Play } from "lucide-react";

import callsApi, {
  getCallsApiError,
  resolveRecordingUrl,
} from "./callsApi";

const AUDIO_ERRORS = {
  1: "Playback was aborted.",
  2: "Network error: the file may be missing (404) or access is denied (401/403).",
  3: "The audio file could not be decoded.",
  4: "The audio format or URL is not supported. Check that the backend serves this file.",
};

export default function RecordingPlayer({ recordingUrl }) {
  const [src, setSrc] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const blobUrlRef = useRef(null);
  const triedBlobRef = useRef(false);

  const resolvedUrl = resolveRecordingUrl(recordingUrl);

  const revokeBlob = () => {
    if (blobUrlRef.current) {
      window.URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = null;
    }
  };

  // Set the direct URL first
  useEffect(() => {
    revokeBlob();
    triedBlobRef.current = false;
    setError("");

    if (!recordingUrl) {
      setSrc("");
      return undefined;
    }

    if (!resolvedUrl) {
      setSrc("");
      setError(
        "Recording URL is not browser-playable (s3:// or gs://). The backend must return an http(s) URL."
      );
      return undefined;
    }

    setSrc(resolvedUrl);

    return () => revokeBlob();
  }, [recordingUrl, resolvedUrl]);

  // If direct loading fails, retry once through the authenticated API
  const handleError = async (event) => {
    const code = event?.currentTarget?.error?.code;
    const message = AUDIO_ERRORS[code] || "Recording could not be loaded.";

    if (triedBlobRef.current) {
      setError(`${message} (${resolvedUrl})`);
      return;
    }

    triedBlobRef.current = true;

    try {
      setLoading(true);
      setError("");

      const blob = await callsApi.getRecordingBlob(recordingUrl);

      revokeBlob();

      const objectUrl = window.URL.createObjectURL(blob);
      blobUrlRef.current = objectUrl;

      setSrc(objectUrl);
    } catch (err) {
      setError(`${message} ${getCallsApiError(err)} (${resolvedUrl})`);
    } finally {
      setLoading(false);
    }
  };

  if (!recordingUrl) {
    return (
      <p className="text-sm text-zinc-500">
        Recording is not available for this call.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {loading && (
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <Loader2 size={14} className="animate-spin" />
          Loading recording...
        </div>
      )}

      {src && (
        <audio
          key={src}
          controls
          preload="metadata"
          className="w-full"
          src={src}
          onError={handleError}
          onLoadedMetadata={() => setError("")}
        >
          Your browser does not support audio playback.
        </audio>
      )}

      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-red-500/20 bg-red-500/[0.06] p-3 text-xs text-red-600 dark:text-red-400">
          <AlertCircle size={14} className="mt-0.5 shrink-0" />
          <span className="break-all">{error}</span>
        </div>
      )}

      {resolvedUrl && (
        <a
          href={resolvedUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-xs font-medium text-cyan-600 hover:text-cyan-500 dark:text-cyan-400"
        >
          <Play size={13} />
          Open Recording
        </a>
      )}
    </div>
  );
}