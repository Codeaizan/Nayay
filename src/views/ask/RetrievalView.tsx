"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GuardrailNav } from "@/components/guardrails/GuardrailNav";

export function RetrievalView() {
  const [elapsed, setElapsed] = useState(9.32);
  const [stage2Done, setStage2Done] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsed((prev) => +(prev + 0.1).toFixed(2));
    }, 100);
    const stageTimer = setTimeout(() => {
      setStage2Done(true);
    }, 3000);
    return () => {
      clearInterval(timer);
      clearTimeout(stageTimer);
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />
      <div className="pt-24">
        <GuardrailNav />
      </div>

      <main className="w-full bg-surface py-6 px-gutter flex-1">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Breadcrumb & Pipeline Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-1.5 font-label-md text-on-surface-variant">
              <Link href="/ask" className="hover:text-primary transition-colors">
                Ask NyayaGuide
              </Link>
              <span className="text-outline">/</span>
              <span className="font-citation-code px-2 py-0.5 rounded bg-surface-container text-primary font-semibold">
                DOCKET #NYA-2025-5104
              </span>
              <span className="text-outline">/</span>
              <span className="text-secondary font-semibold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                Processing Statutory Query
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-surface-container font-citation-code text-on-surface-variant">
                Constitutional Article 39A Pipeline
              </span>
              <span className="px-2.5 py-1 rounded-full bg-primary text-on-primary font-citation-code font-semibold">
                00:{elapsed < 10 ? `0${elapsed}` : elapsed}s ELAPSED
              </span>
            </div>
          </div>

          {/* Citizen Submitted Inquiry Box */}
          <div className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined text-[20px]">quick_reference_all</span>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs mb-1">
                    <span className="font-label-sm uppercase font-semibold text-on-surface-variant">
                      Citizen Submitted Inquiry
                    </span>
                    <span className="text-outline-variant">•</span>
                    <span className="text-on-surface-variant">Origin: Citizen Web Node (Bengaluru)</span>
                    <span className="text-outline-variant">•</span>
                    <span className="px-1.5 py-0.2 rounded bg-surface-container font-citation-code text-[11px]">
                      English (IN)
                    </span>
                  </div>
                  <h2 className="font-headline-sm text-primary text-base font-bold">
                    &quot;Can traffic police physically seize my original driving licence if I show it on DigiLocker or mParivahan app?&quot;
                  </h2>
                  <div className="flex flex-wrap items-center gap-1.5 mt-3 text-xs font-citation-code text-on-surface-variant">
                    <span className="text-secondary font-semibold">Extracted Domain Tags:</span>
                    <span className="px-2 py-0.5 rounded bg-surface-container text-primary">
                      Motor Vehicles Act 1988
                    </span>
                    <span className="px-2 py-0.5 rounded bg-surface-container text-primary">
                      Information Technology Act 2000 §4
                    </span>
                    <span className="px-2 py-0.5 rounded bg-surface-container text-primary">
                      Police Executive Discretion
                    </span>
                    <span className="px-2 py-0.5 rounded bg-surface-container text-primary">
                      MoRTH Advisory Circ. 2018
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                <Link
                  href="/ask/answer"
                  className="px-3 py-1.5 rounded-lg bg-secondary text-on-secondary text-xs font-semibold hover:bg-secondary/90 transition-colors flex items-center gap-1 shadow-xs"
                >
                  <span>Skip to Verified Answer</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Main 2-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Grounding Execution Sequence */}
            <div className="lg:col-span-7 space-y-4">
              <div className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-surface-container-highest mb-4">
                  <div>
                    <h3 className="font-headline-sm text-primary text-base font-bold flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-[20px]">
                        account_tree
                      </span>
                      <span>Grounding Execution Sequence</span>
                    </h3>
                    <p className="text-xs text-on-surface-variant">
                      Three-tier deterministic verification (No predictive stochastic generation)
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-citation-code text-xs font-semibold">
                    {stage2Done ? "STAGE 3 OF 3 QUEUED" : "STAGE 2 OF 3 ACTIVE"}
                  </span>
                </div>

                {/* Stage 1 */}
                <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container-highest mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-secondary text-on-secondary text-xs flex items-center justify-center font-bold">
                        ✓
                      </span>
                      <span className="font-headline-sm text-sm font-bold text-primary">
                        STAGE 1 • Understanding question
                      </span>
                    </div>
                    <span className="font-citation-code text-xs text-secondary font-semibold">
                      COMPLETED • 420ms
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant mb-2">
                    Deconstructed natural citizen language into strict jurisprudence entities and statutory references:
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs font-citation-code">
                    <div className="p-2 rounded bg-surface-container-lowest text-primary">
                      ▷ MVA 1988 §130 (Production of DL)
                    </div>
                    <div className="p-2 rounded bg-surface-container-lowest text-primary">
                      ▷ IT Act 2000 §4 (Legal status of digital)
                    </div>
                    <div className="p-2 rounded bg-surface-container-lowest text-primary">
                      ▷ CMVR 1989 Rule 139 (Digital display)
                    </div>
                    <div className="p-2 rounded bg-surface-container-lowest text-primary">
                      ▷ MVA §206(4) (Physical Seizure power)
                    </div>
                  </div>
                </div>

                {/* Stage 2 */}
                <div className="p-4 rounded-xl bg-surface-container-low border-2 border-secondary/40 mb-3 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-secondary text-on-secondary text-xs flex items-center justify-center font-bold">
                        {stage2Done ? "✓" : "2"}
                      </span>
                      <span className="font-headline-sm text-sm font-bold text-primary">
                        STAGE 2 • Searching legal sources
                      </span>
                    </div>
                    <span className="font-citation-code text-xs text-secondary font-semibold flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                      <span>{stage2Done ? "SYNC COMPLETE" : "IN-FLIGHT"}</span>
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant mb-3">
                    Executing verified cryptographic retrievals across institutional repositories. Awaiting final response packet from India Code Gazette parser.
                  </p>
                  <div className="space-y-1.5 text-xs">
                    <div className="p-2 rounded bg-surface-container-lowest flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[16px] text-primary">account_balance</span>
                        <span>India Code Statutory Archive (legislation.gov.in)</span>
                      </span>
                      <span className="font-citation-code text-secondary font-semibold">✓ Synced</span>
                    </div>
                    <div className="p-2 rounded bg-surface-container-lowest flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[16px] text-primary">directions_car</span>
                        <span>MoRTH Central Motor Vehicles Rules (CMVR) 1989</span>
                      </span>
                      <span className="font-citation-code text-secondary font-semibold">✓ Synced</span>
                    </div>
                    <div className="p-2 rounded bg-surface-container-lowest flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[16px] text-secondary">newspaper</span>
                        <span>Official e-Gazette Notification GSR 1081(E)</span>
                      </span>
                      <span className="font-citation-code text-on-tertiary-container font-semibold animate-pulse">
                        {stage2Done ? "✓ Parsed" : "Reading §Rule 139..."}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 pt-2 border-t border-surface-container-highest flex items-center justify-between text-xs text-on-surface-variant font-citation-code">
                    <span>Grounding Sources Queried</span>
                    <span className="font-bold text-primary">{stage2Done ? "4 of 4" : "3 of 4"} official feeds parsed</span>
                  </div>
                </div>

                {/* Stage 3 */}
                <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container-highest opacity-80">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-surface-container-highest text-on-surface-variant text-xs flex items-center justify-center font-bold">
                        3
                      </span>
                      <span className="font-headline-sm text-sm font-bold text-on-surface-variant">
                        STAGE 3 • Preparing plain-language civic summary
                      </span>
                    </div>
                    <span className="font-citation-code text-xs text-outline font-medium">QUEUED</span>
                  </div>
                  <p className="text-xs text-on-surface-variant">
                    Awaiting Gazette ingestion to reconcile Section 4 of IT Act 2000 against Section 206(4) impoundment conditions before generating final bilingual layperson advisory.
                  </p>
                </div>
              </div>

              {/* Responsible AI Guarantees Callout */}
              <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 flex items-start gap-3 text-xs">
                <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                  verified_user
                </span>
                <div>
                  <h4 className="font-semibold text-primary uppercase tracking-wide font-label-sm mb-0.5">
                    Responsible AI Grounding Guarantees
                  </h4>
                  <p className="text-on-surface-variant leading-relaxed">
                    NyayaGuide synthesizes responses exclusively from enacted statutes and verified official gazettes. We do not generate judicial answers from unverified internet blogs, predictive probabilities, or forum discussions. If an exact match cannot be grounded, the system defaults to safe statutory disclaimers.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Telemetry Log & Matched Provisions */}
            <div className="lg:col-span-5 space-y-4">
              {/* Live Telemetry Log Terminal */}
              <div className="rounded-xl bg-[#0d1624] text-white p-4 shadow-md font-citation-code text-xs border border-white/10">
                <div className="flex items-center justify-between pb-2 border-b border-white/10 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-secondary-fixed animate-pulse"></span>
                    <span className="font-semibold text-secondary-fixed">LIVE GROUNDING TELEMETRY LOG</span>
                  </div>
                  <span className="text-[10px] text-white/50">STREAMING</span>
                </div>

                <div className="space-y-1.5 text-[11px] text-white/80 leading-relaxed font-mono">
                  <div className="text-white/40">[00:03.22] QUERY: Validating IT Act 2000 §4 (Electronic form deemed original)</div>
                  <div className="text-white/40">[00:03.95] EXCEPTION_ANALYSIS: Evaluating MVA §206(4) police physical impound provisions...</div>
                  <div className="text-secondary-fixed">[00:04.70] RUNNING: Cross-referencing GSR 1081(E) digital inspection compliance...</div>
                  <div className="text-white/60">[00:05.18] MoRTH Advisory Circular RT-11036/64/2017 text extracted without errors</div>
                  <div className="text-white/90">[00:05.62] Rule 139 CMVR compliance status: VALID_EQUIVALENCE confirmed</div>
                </div>

                <div className="mt-4 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-white/50">
                  <span>Payload: 42.8 KB</span>
                  <span>Latency: 48ms</span>
                  <Link href="/ask/sources" className="text-secondary-fixed hover:underline">
                    View Full Diagnostic Docket ↗
                  </Link>
                </div>
              </div>

              {/* Matched Statutory Provisions Preview */}
              <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-surface-container-highest">
                  <span className="font-headline-sm text-sm font-bold text-primary flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-secondary text-[16px]">menu_book</span>
                    <span>Matched Statutory Provisions</span>
                  </span>
                  <span className="text-xs font-citation-code text-on-surface-variant">2 Cited</span>
                </div>

                <div className="statutory-blockquote rounded-lg text-xs">
                  <div className="flex items-center justify-between mb-1 font-citation-code text-[11px] text-on-surface-variant not-italic">
                    <span className="font-bold text-primary">RULE 139, CMVR (AMENDED 2020)</span>
                    <span className="text-secondary font-semibold">Valid Electronic Proof</span>
                  </div>
                  <p className="italic text-on-surface">
                    &quot;The driver or conductor may produce the certificate of registration, insurance, fitness, and permit, the driving licence... in physical or electronic form through the IT platform.&quot;
                  </p>
                  <div className="mt-1 text-[10px] font-citation-code text-on-surface-variant not-italic">
                    Gazette G.S.R. 575(E) • Equal to Physical Original
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-surface-container-low border border-surface-container-highest text-xs">
                  <div className="flex items-center justify-between mb-1 font-citation-code text-[11px] text-on-surface-variant">
                    <span className="font-bold text-primary">MVA 1988 §206(4) EXCEPTION</span>
                    <span className="text-on-tertiary-container font-semibold">Seizure Qualifier</span>
                  </div>
                  <p className="text-on-surface-variant italic">
                    &quot;A police officer or other authorized person may impound the licence if there is reason to believe the driver has committed specified serious offences (drink-and-drive, red light evasion, rash driving)...&quot;
                  </p>
                  <div className="mt-1 text-[10px] font-citation-code text-on-surface-variant">
                    Section 206 Sub-clause (4) Electronic e-Challan endorsement required
                  </div>
                </div>

                {/* Determinism Index */}
                <div className="pt-2 border-t border-surface-container-highest flex items-center justify-between text-xs">
                  <span className="font-label-sm font-semibold text-primary">Determinism Index</span>
                  <div className="flex items-center gap-1">
                    <span className="font-citation-code text-secondary font-bold">Direct codified match: High</span>
                    <div className="flex gap-0.5">
                      <span className="w-1.5 h-3 bg-secondary rounded-xs"></span>
                      <span className="w-1.5 h-3 bg-secondary rounded-xs"></span>
                      <span className="w-1.5 h-3 bg-secondary rounded-xs"></span>
                      <span className="w-1.5 h-3 bg-secondary rounded-xs"></span>
                      <span className="w-1.5 h-3 bg-secondary rounded-xs"></span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Roadside Help Box */}
              <div className="p-4 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-between gap-3 text-xs">
                <div>
                  <h5 className="font-bold text-primary mb-0.5">Experiencing an immediate roadside spot challenge?</h5>
                  <p className="text-on-surface-variant">
                    MoRTH circular specifies showing DL on DigiLocker / mParivahan has same force under Section 4 IT Act.
                  </p>
                </div>
                <a
                  href="tel:15100"
                  className="px-3 py-1.5 rounded-lg bg-secondary text-on-secondary font-semibold shrink-0 hover:bg-secondary/90 transition-colors"
                >
                  DLSA Helpline 15100
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
