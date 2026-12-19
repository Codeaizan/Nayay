import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GuardrailNav } from "@/components/guardrails/GuardrailNav";
import { StatutoryQuote } from "@/components/ui/StatutoryQuote";
import { GatewayFallbackActions } from "@/components/guardrails/GatewayFallbackActions";

export function SourceUnavailableView() {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />
      <div className="pt-24">
        <GuardrailNav />
      </div>

      <main className="w-full bg-surface py-6 px-gutter flex-1">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Top Breadcrumb & Status */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-1.5 font-label-md text-on-surface-variant">
              <Link href="/ask" className="hover:text-primary transition-colors">
                Ask NyayaGuide
              </Link>
              <span className="text-outline">/</span>
              <span className="font-citation-code px-2 py-0.5 rounded bg-surface-container text-on-surface">
                DOCKET #NYA-2025-5205
              </span>
              <span className="text-outline">/</span>
              <span className="text-on-tertiary-container font-semibold flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">cloud_off</span>
                <span>Source Verification Interrupted</span>
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs font-citation-code">
              <span className="px-2.5 py-0.5 rounded bg-surface-container text-on-surface-variant">
                CIVIC-VERIFY ENGINE 4.8
              </span>
              <span className="px-2.5 py-0.5 rounded bg-tertiary-container/10 text-on-tertiary-container font-semibold">
                Deterministic Proof Pipeline v2.4
              </span>
            </div>
          </div>

          {/* Citizen Inquiry Card */}
          <div className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-label-sm uppercase font-semibold text-on-surface-variant">
                Citizen Submitted Inquiry • Bengaluru Municipal Ward 150
              </span>
              <span className="font-citation-code text-on-surface-variant text-[11px]">
                DOCKET LOGGED: 24-MAY-2025 11:42:08 IST
              </span>
            </div>
            <h1 className="font-headline-sm text-primary text-base sm:text-lg font-bold">
              &quot;What are the latest revised municipal compoundable penalty rates for residential rainwater harvesting non-compliance in Bengaluru for 2024?&quot;
            </h1>
          </div>

          {/* Alert Card: Checkpoint Unmet */}
          <div className="p-space-lg rounded-2xl bg-surface-container-lowest border-2 border-on-tertiary-container/40 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-surface-container-highest">
              <div className="flex items-center gap-2 text-xs font-citation-code text-on-tertiary-container font-semibold uppercase tracking-wider">
                <span className="material-symbols-outlined text-[18px]">lock_reset</span>
                <span>CRYPTOGRAPHIC CHECKPOINT UNMET • GUARDRAIL RULE #G-109</span>
              </div>
              <span className="text-[11px] font-citation-code text-on-surface-variant">
                Zero-Hallucination Policy Active
              </span>
            </div>

            <div>
              <h2 className="font-headline-lg text-primary text-xl sm:text-2xl font-bold mb-2">
                Official source document could not be retrieved or verified.
              </h2>
              <p className="font-body-md text-on-surface-variant text-sm leading-relaxed max-w-4xl">
                NyayaGuide does not provide a definitive legal answer without verifiable primary evidence. The official source repository for this specific local municipal notification is currently inaccessible or lacks cryptographic validation.
              </p>
            </div>

            {/* Diagnostic Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 text-xs font-citation-code">
              <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container-highest space-y-1">
                <span className="text-[10px] text-on-surface-variant block uppercase font-semibold">
                  Document Target
                </span>
                <span className="font-bold text-primary block text-[11px]">
                  BBMP Building Bye-laws & Rainwater Harvesting Amendment Gazette Notification 2024
                </span>
                <span className="text-[10px] text-on-surface-variant block">
                  REF: KA-MUNI-BLR-2024-NOTIF-88
                </span>
              </div>

              <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container-highest space-y-1">
                <span className="text-[10px] text-on-surface-variant block uppercase font-semibold">
                  Gateway Status
                </span>
                <span className="font-bold text-error block text-[11px]">
                  State Gazette server (egazette.karnataka.gov.in) timed out with HTTP 504.
                </span>
                <span className="text-[10px] text-error/80 block">
                  ERROR: SIG_VERIFY_TIMEOUT_SOCKET_DROP
                </span>
              </div>

              <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container-highest space-y-1">
                <span className="text-[10px] text-on-surface-variant block uppercase font-semibold">
                  Integrity Audit
                </span>
                <span className="font-bold text-on-tertiary-container block text-[11px]">
                  Primary PDF signature digest could not be fetched from Karnataka Urban Development Dept repository.
                </span>
                <span className="text-[10px] text-on-surface-variant block">
                  CERT STATUS: UNVERIFIED (HALTED)
                </span>
              </div>
            </div>

            {/* Gateway Request Telemetry Pathway Flow */}
            <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container-highest space-y-2">
              <div className="flex items-center justify-between text-xs font-citation-code text-on-surface-variant">
                <span className="font-semibold text-primary">GATEWAY REQUEST TELEMETRY PATHWAY</span>
                <span>Total Duration: 4,812 ms</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-citation-code pt-1">
                <div className="flex items-center gap-1.5 p-2 rounded bg-surface-container-lowest text-secondary font-semibold">
                  <span className="material-symbols-outlined text-[14px]">person</span>
                  <span>Citizen Query (Port 443 OK)</span>
                </div>
                <span className="text-outline">→</span>
                <div className="flex items-center gap-1.5 p-2 rounded bg-surface-container-lowest text-secondary font-semibold">
                  <span className="material-symbols-outlined text-[14px]">security</span>
                  <span>Nyaya Guardrail (Passed 0ms)</span>
                </div>
                <span className="text-outline">→</span>
                <div className="flex items-center gap-1.5 p-2 rounded bg-surface-container-lowest text-secondary font-semibold">
                  <span className="material-symbols-outlined text-[14px]">hub</span>
                  <span>Civic Gateway (Relayed 110ms)</span>
                </div>
                <span className="text-outline">→</span>
                <div className="flex items-center gap-1.5 p-2 rounded bg-error-container/20 text-error font-bold">
                  <span className="material-symbols-outlined text-[14px]">cloud_off</span>
                  <span>egazette.kar.gov.in (504 Timeout)</span>
                </div>
                <span className="text-outline">→</span>
                <div className="flex items-center gap-1.5 p-2 rounded bg-surface-container-lowest text-on-surface-variant font-semibold">
                  <span className="material-symbols-outlined text-[14px]">pan_tool</span>
                  <span>Statutory Response (Halted Safely)</span>
                </div>
              </div>
            </div>
          </div>

          {/* 2 Columns: Why We Refuse to Guess vs What We Do Know */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Why NyayaGuide Refuses to Guess */}
            <div className="lg:col-span-6 space-y-4">
              <div className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-3 text-xs">
                <div className="flex items-center gap-2 pb-2 border-b border-surface-container-highest">
                  <span className="material-symbols-outlined text-secondary text-[20px]">balance</span>
                  <h3 className="font-headline-sm text-primary text-base font-bold">
                    Why NyayaGuide Refuses to Guess
                  </h3>
                </div>

                <p className="text-on-surface-variant leading-relaxed">
                  In administrative and municipal jurisprudence, compounding penalty rates, retrospective effective dates, and monthly surcharge percentage caps are strictly defined by Gazette notifications.
                </p>

                <div className="p-3 rounded-lg bg-surface-container-low border border-surface-container-highest space-y-1">
                  <span className="text-[10px] font-bold text-on-tertiary-container uppercase tracking-wide">
                    Risk of LLM Estimation
                  </span>
                  <p className="text-[11px] text-on-surface-variant leading-relaxed">
                    Generative models often hallucinate old penalty slabs (such as outdated 2011 BWSSB tariff structures) or mix up residential and commercial compounding slabs. Presenting an assumed figure could cause a citizen legal prejudice or unexpected municipal recovery notices.
                  </p>
                </div>

                <p className="text-primary font-medium italic pt-1">
                  &quot;NyayaGuide adheres to Article 39A accessibility ethics: Accurate silence is superior to authoritative misinformation.&quot;
                </p>

                <div className="pt-2 border-t border-surface-container-highest flex items-center justify-between font-citation-code text-[11px] text-on-surface-variant">
                  <span>Compliance: BCI Information Ethics Protocol 2024-C</span>
                  <span className="text-secondary font-semibold">Strict Zero-Guess</span>
                </div>
              </div>
            </div>

            {/* Right: What We Do Know (Verified Baseline) */}
            <div className="lg:col-span-6 space-y-4">
              <div className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-3 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-surface-container-highest">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-[20px]">school</span>
                    <h3 className="font-headline-sm text-primary text-base font-bold">
                      What We Do Know (Verified Baseline)
                    </h3>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-surface-container font-citation-code text-[10px] text-on-surface-variant uppercase font-semibold">
                    Educational Reference Only
                  </span>
                </div>

                <p className="text-on-surface-variant leading-relaxed">
                  While local 2024 Bengaluru municipal penalty compounding rates cannot be certified today, the overarching mandatory framework under national guidelines is verifiable:
                </p>

                <StatutoryQuote
                  footerLeft="Model Building Bye-Laws, Chapter 10, Sec 10.2(a)"
                  footerRight="MoHUA Central Archive"
                >
                  &quot;Provision for Rainwater Harvesting shall be mandatory for all plots having an area of 100 sq.m and above. Penal compounding fees for non-compliance shall be levied as a progressive percentage of the building layout sanction fee or water supply tariff differential as gazetted by the competent State Authority.&quot;
                </StatutoryQuote>

                <p className="text-[11px] text-on-surface-variant">
                  <strong>Notice:</strong> Central bye-laws do not establish the monetary penalty amount for BBMP. Local rates must be extracted directly from the state gazette.
                </p>

                <div className="pt-2 border-t border-surface-container-highest flex items-center justify-between font-citation-code text-[11px]">
                  <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-semibold">
                    CENTRAL STATUTE ACTIVE
                  </span>
                  <span className="text-on-surface-variant">Doc ID: MOHUA-MBBL-2016-REV</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Actions & Next Steps */}
          <div className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-4">
            <div>
              <h3 className="font-headline-sm text-primary text-base font-bold">
                Recommended Actions & Next Steps
              </h3>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Choose how you would like to proceed while our civic crawler re-attempts document handshake with the Karnataka Gazette repository:
              </p>
            </div>

            <GatewayFallbackActions />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
