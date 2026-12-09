// export const formatDateTime = (value) => {
//   if (!value) return "—";
//   const date = new Date(value);
//   if (Number.isNaN(date.getTime())) return "—";

//   return date.toLocaleString("en-US", {
//     month: "short",
//     day: "numeric",
//     year: "numeric",
//     hour: "numeric",
//     minute: "2-digit",
//   });
// };

// export const formatDate = (value) => {
//   if (!value) return "—";
//   const date = new Date(value);
//   if (Number.isNaN(date.getTime())) return "—";

//   return date.toLocaleDateString("en-IN", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   });
// };

// export const timeAgo = (value) => {
//   if (!value) return "";
//   const diff = Date.now() - new Date(value).getTime();
//   if (Number.isNaN(diff)) return "";

//   const seconds = Math.max(0, Math.floor(diff / 1000));
//   if (seconds < 60) return "just now";

//   const minutes = Math.floor(seconds / 60);
//   if (minutes < 60) return `${minutes}m ago`;

//   const hours = Math.floor(minutes / 60);
//   if (hours < 24) return `${hours}h ago`;

//   const days = Math.floor(hours / 24);
//   if (days < 30) return `${days}d ago`;

//   const months = Math.floor(days / 30);
//   if (months < 12) return `${months}mo ago`;

//   return `${Math.floor(months / 12)}y ago`;
// };

// /** "Mozilla/5.0 (Windows NT 10.0...) Chrome/120" -> "Chrome on Windows" */
// export const describeUserAgent = (userAgent) => {
//   if (!userAgent) return "Unknown device";

//   const ua = userAgent;

//   let browser = "Browser";
//   if (/Edg\//.test(ua)) browser = "Edge";
//   else if (/OPR\/|Opera/.test(ua)) browser = "Opera";
//   else if (/Chrome\//.test(ua)) browser = "Chrome";
//   else if (/Firefox\//.test(ua)) browser = "Firefox";
//   else if (/Safari\//.test(ua)) browser = "Safari";
//   else if (/axios|node|python|curl|postman/i.test(ua)) browser = "API client";

//   let os = "";
//   if (/Windows/.test(ua)) os = "Windows";
//   else if (/Android/.test(ua)) os = "Android";
//   else if (/iPhone|iPad|iOS/.test(ua)) os = "iOS";
//   else if (/Mac OS X|Macintosh/.test(ua)) os = "macOS";
//   else if (/Linux/.test(ua)) os = "Linux";

//   return os ? `${browser} on ${os}` : browser;
// };

// export const copyText = async (text) => {
//   try {
//     await navigator.clipboard.writeText(text);
//     return true;
//   } catch {
//     return false;
//   }
// };






export const formatDateTime = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

export const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export const timeAgo = (value) => {
  if (!value) return "";
  const diff = Date.now() - new Date(value).getTime();
  if (Number.isNaN(diff)) return "";

  const seconds = Math.max(0, Math.floor(diff / 1000));
  if (seconds < 60) return "just now";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;

  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;

  return `${Math.floor(months / 12)}y ago`;
};

/** "Mozilla/5.0 (Windows NT 10.0...) Chrome/120" -> "Chrome on Windows" */
export const describeUserAgent = (userAgent) => {
  if (!userAgent) return "Unknown device";

  const ua = userAgent;

  let browser = "Browser";
  if (/Edg\//.test(ua)) browser = "Edge";
  else if (/OPR\/|Opera/.test(ua)) browser = "Opera";
  else if (/Chrome\//.test(ua)) browser = "Chrome";
  else if (/Firefox\//.test(ua)) browser = "Firefox";
  else if (/Safari\//.test(ua)) browser = "Safari";
  else if (/axios|node|python|curl|postman/i.test(ua)) browser = "API client";

  let os = "";
  if (/Windows/.test(ua)) os = "Windows";
  else if (/Android/.test(ua)) os = "Android";
  else if (/iPhone|iPad|iOS/.test(ua)) os = "iOS";
  else if (/Mac OS X|Macintosh/.test(ua)) os = "macOS";
  else if (/Linux/.test(ua)) os = "Linux";

  return os ? `${browser} on ${os}` : browser;
};

export const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};