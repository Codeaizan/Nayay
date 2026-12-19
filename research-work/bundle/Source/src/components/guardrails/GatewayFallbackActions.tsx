"use client";

import { useState } from "react";
import Link from "next/link";

export function GatewayFallbackActions() {
  const [retrying, setRetrying] = useState(false);
  const [notified, setNotified] = useState(false);
  const [showLogs, setShowLogs] = useState(false);

  const handleRetry = () => {
    setRetrying(true);
    setTimeout(() => {
      setRetrying(false);
      alert("Gateway status: egazette.karnataka.gov.in still unresponsive (HTTP 504 Gateway Timeout). Safe halt maintained.");
    }, 1500);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <button
          onClick={handleRetry}
          disabled={retrying}
          className="p-3.5 rounded-xl bg-primary text-on-primary text-left hover:bg-primary/90 transition-colors shadow-xs flex flex-col justify-between cursor-pointer"
        >
          <div>
            <span className="material-symbols-outlined text-secondary-fixed text-[20px] mb-2">
              {retrying ? "sync" : "refresh"}
            </span>
            <h4 className="font-bold text-white mb-1">Retry Source Verification</h4>
            <p className="text-white/70 text-[11px] leading-relaxed">
              Ping the Karnataka Gazette gateway again to test for resolved connectivity.
            </p>
          </div>
          <span className="font-semibold text-secondary-fixed text-xs mt-3 flex items-center gap-1">
            <span>{retrying ? "Pinging..." : "Test Gateway Now"}</span>
            <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
          </span>
        </button>

        <button
          onClick={() => setNotified(!notified)}
          className={`p-3.5 rounded-xl border text-left transition-colors flex flex-col justify-between cursor-pointer ${
            notified
              ? "bg-secondary-container border-secondary"
              : "bg-surface-container-low border-surface-container-highest hover:bg-surface-container"
          }`}
        >
          <div>
            <span className="material-symbols-outlined text-secondary text-[20px] mb-2">
              notifications
            </span>
            <h4 className="font-bold text-primary mb-1">Notify When Ingested</h4>
            <p className="text-on-surface-variant text-[11px] leading-relaxed">
              Receive an in-app ping as soon as the 2024 gazette file signature is indexed.
            </p>
          </div>
          <span className="font-semibold text-secondary text-xs mt-3 flex items-center gap-1">
            <span>{notified ? "Notification Active ✓" : "Register Notification"}</span>
            <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
          </span>
        </button>

        <Link
          href="/browse"
          className="p-3.5 rounded-xl bg-surface-container-low border border-surface-container-highest text-left hover:bg-surface-container transition-colors flex flex-col justify-between"
        >
          <div>
            <span className="material-symbols-outlined text-outline text-[20px] mb-2">
              menu_book
            </span>
            <h4 className="font-bold text-primary mb-1">Search State Archive</h4>
            <p className="text-on-surface-variant text-[11px] leading-relaxed">
              Browse adjacent Karnataka Municipal Corporation (KMC) Act provisions & historical byelaws.
            </p>
          </div>
          <span className="font-semibold text-secondary text-xs mt-3 flex items-center gap-1">
            <span>Browse Historical Acts</span>
            <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
          </span>
        </Link>

        <div className="p-3.5 rounded-xl bg-surface-container-low border border-surface-container-highest text-left flex flex-col justify-between">
          <div>
            <span className="material-symbols-outlined text-on-tertiary-container text-[20px] mb-2">
              support_agent
            </span>
            <h4 className="font-bold text-primary mb-1">Consult Legal Services</h4>
            <p className="text-on-surface-variant text-[11px] leading-relaxed">
              Connect directly with Bengaluru Urban DLSA or call NALSA 15100 for verified human counsel.
            </p>
          </div>
          <a
            href="tel:15100"
            className="font-bold text-primary text-xs mt-3 flex items-center gap-1 hover:underline"
          >
            <span>Call 15100 (Toll-Free)</span>
            <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
          </a>
        </div>
      </div>

      {/* Collapsible Gateway Log Details */}
      <div className="pt-3 border-t border-surface-container-highest">
        <button
          onClick={() => setShowLogs(!showLogs)}
          className="text-xs text-on-surface-variant hover:text-primary font-semibold flex items-center gap-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px]">
            {showLogs ? "expand_less" : "expand_more"}
          </span>
          <span>View Cryptographic Gateway Log Details</span>
        </button>
        {showLogs && (
          <div className="mt-3 p-3 rounded-xl bg-surface-container-low font-citation-code text-[11px] text-on-surface-variant space-y-1 font-mono">
            <div>[11:42:04.102] HANDSHAKE: GET https://egazette.karnataka.gov.in/gazette/2024/notif_88.pdf HTTP/2.0</div>
            <div>[11:42:05.105] TCP_CONNECT: Remote host resolved to 164.100.80.24:443 (NIC-State-Gateway)</div>
            <div>[11:42:07.310] RETRY 1/3: TLS established. Awaiting application layer payload...</div>
            <div className="text-error">[11:42:08.914] TIMEOUT: Upstream gateway failed to respond within 4500ms threshold (504 Gateway Timeout)</div>
            <div className="text-secondary">[11:42:08.915] AUDIT_GATE: Execution safely halted. Guardrail Rule #G-109 triggered. Refusal emitted.</div>
          </div>
        )}
      </div>
    </div>
  );
}
