"use client";

import { useState } from "react";

export function IngestionButton() {
  const [requested, setRequested] = useState(false);

  return (
    <button
      onClick={() => setRequested(true)}
      type="button"
      className={`px-4 py-2 rounded-lg font-semibold text-xs transition-colors flex items-center gap-1.5 cursor-pointer ${
        requested
          ? "bg-secondary-container text-on-secondary-container"
          : "bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface"
      }`}
    >
      <span className="material-symbols-outlined text-[16px]">publish</span>
      <span>{requested ? "Ingestion Request Logged ✓" : "Request Gazette Ingestion"}</span>
    </button>
  );
}
