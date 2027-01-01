/*
 * Static Demo Leads preview fixtures.
 *
 * This file uses fictional sample records only.
 * No localStorage, sessionStorage, IndexedDB,
 * cookies, or backend API calls.
 *
 * Replace with the official Demo Leads API
 * when backend integration begins.
 */

export const SAMPLE_DEMO_LEADS = [
  {
    id: "lead-demo-1008",
    email: "visitor01@example.test",
    phone_number: "+919000000001",
    voice_id: "anika",
    voice_name: "Kaira",
    language: "english",
    created_at: "2026-12-31T05:18:00.000Z",
    status: "started",
    session_id: "demo-preview-1008",
  },
  {
    id: "lead-demo-1007",
    email: "visitor02@example.test",
    phone_number: "+919000000002",
    voice_id: "vinayak",
    voice_name: "Sidharth",
    language: "hindi",
    created_at: "2026-12-31T04:52:00.000Z",
    status: "submitted",
    session_id: null,
  },
  {
    id: "lead-demo-1006",
    email: "visitor03@example.test",
    phone_number: "+919000000003",
    voice_id: "anika",
    voice_name: "Kaira",
    language: "marathi",
    created_at: "2026-12-30T13:35:00.000Z",
    status: "failed",
    session_id: null,
  },
  {
    id: "lead-demo-1005",
    email: "visitor04@example.test",
    phone_number: "+919000000004",
    voice_id: "vinayak",
    voice_name: "Sidharth",
    language: "hinglish",
    created_at: "2026-12-30T11:12:00.000Z",
    status: "started",
    session_id: "demo-preview-1005",
  },
  {
    id: "lead-demo-1004",
    email: "visitor05@example.test",
    phone_number: "+919000000005",
    voice_id: "anika",
    voice_name: "Kaira",
    language: "english",
    created_at: "2026-12-29T09:44:00.000Z",
    status: "started",
    session_id: "demo-preview-1004",
  },
  {
    id: "lead-demo-1003",
    email: "visitor06@example.test",
    phone_number: "+919000000006",
    voice_id: "vinayak",
    voice_name: "Sidharth",
    language: "hindi",
    created_at: "2026-12-28T15:21:00.000Z",
    status: "submitted",
    session_id: null,
  },
  {
    id: "lead-demo-1002",
    email: "visitor07@example.test",
    phone_number: "+919000000007",
    voice_id: "anika",
    voice_name: "Kaira",
    language: "marathi",
    created_at: "2026-12-27T08:07:00.000Z",
    status: "started",
    session_id: "demo-preview-1002",
  },
  {
    id: "lead-demo-1001",
    email: "visitor08@example.test",
    phone_number: "+919000000008",
    voice_id: "vinayak",
    voice_name: "Sidharth",
    language: "english",
    created_at: "2026-12-26T06:30:00.000Z",
    status: "started",
    session_id: "demo-preview-1001",
  },
];

/**
 * Returns a copy of the static demo leads.
 * Keeps the original sample data unchanged.
 */
export const getDemoLeads = () => {
  return SAMPLE_DEMO_LEADS.map((lead) => ({
    ...lead,
  }));
};

/**
 * Returns demo lead statistics.
 */
export const getDemoLeadStats = () => {
  const leads = SAMPLE_DEMO_LEADS;

  return {
    total: leads.length,

    started: leads.filter(
      (lead) => lead.status === "started"
    ).length,

    submitted: leads.filter(
      (lead) => lead.status === "submitted"
    ).length,

    failed: leads.filter(
      (lead) => lead.status === "failed"
    ).length,
  };
};