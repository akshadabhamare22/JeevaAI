import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Sub-files of this module
import SuggestionsList from "./SuggestionsList";
import SuggestionReview from "./SuggestionReview";

// Used from Call History (Calls.jsx imports it directly)
export { default as CallFeedbackModal } from "./CallFeedbackModal";

// ============================================================
// MAIN SELF LEARNING ROUTER
// App.jsx imports only this file.
// ============================================================

export default function SelfLearning() {
  return (
    <Routes>
      <Route index element={<SuggestionsList />} />

      <Route path=":id" element={<SuggestionReview />} />

      <Route
        path="*"
        element={<Navigate to="/self-learning" replace />}
      />
    </Routes>
  );
}
