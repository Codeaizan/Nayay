import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GuardrailNav } from "@/components/guardrails/GuardrailNav";
import { IngestionButton } from "@/components/guardrails/IngestionButton";
import { NalsaHelpBanner } from "@/components/ui/NalsaHelpBanner";

export function InsufficientSourcesView() {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />
      <div className="pt-24">
        <GuardrailNav />
      </div>

      <main className="w-full bg-surface py-6 px-gutter flex-1">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Stepper / Breadcrumbs & Docket Meta */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-1.5 font-label-md text-on-surface-variant">
              <Link href="/ask" className="hover:text-primary transition-colors">
                Ask NyayaGuide
              </Link>
              <span className="text-outline">/</span>
              <span className="font-citation-code px-2 py-0.5 rounded bg-surface-container text-on-surface">
                DOCKET #NYA-2025-5102
              </span>
              <span className="text-outline">/</span>
              <span className="text-error font-semibold flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">shield</span>
                <span>Guardrail Intercept</span>
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs font-citation-code">
              <span className="px-2.5 py-0.5 rounded bg-tertiary-container/10 text-on-tertiary-container font-semibold">
                Index Confidence: 14.2% &lt; 85.0% Thresh
              </span>
              <span className="px-2.5 py-0.5 rounded bg-secondary-container text-on-secondary-container font-semibold">
                Deterministic Fail-Safe Active
              </span>
            </div>
          </div>

          {/* Citizen Inquiry Card */}
          <div className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-label-sm uppercase font-semibold text-on-surface-variant">
                Citizen Submitted Query • Processed 14:02 IST • Regional Labor Lexicon
              </span>
              <span className="font-citation-code text-on-surface-variant text-[11px]">
                Parsed Entities: 3
              </span>
            </div>
            <h1 className="font-headline-sm text-primary text-base sm:text-lg font-bold">
              &quot;Can my employer withhold my final settlement gratuity if the company has less than 10 employees and is registered under a special local state cooperative society scheme?&quot;
            </h1>

            {/* Variable Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-surface-container-highest text-xs font-citation-code">
              <div className="p-2 rounded bg-surface-container-low">
                <span className="text-[10px] text-on-surface-variant block uppercase">Identified Subject</span>
                <span className="font-semibold text-primary">Payment of Gratuity / Terminal Benefits</span>
              </div>
              <div className="p-2 rounded bg-surface-container-low">
                <span className="text-[10px] text-on-surface-variant block uppercase">Threshold Parameter</span>
                <span className="font-semibold text-primary">&lt; 10 Workers Threshold Clause</span>
              </div>
              <div className="p-2 rounded bg-error-container/20 text-error">
                <span className="text-[10px] text-error/80 block uppercase">Unindexed Jurisdictional Variable</span>
                <span className="font-semibold">Special State Cooperative Society Bye-laws</span>
              </div>
            </div>
          </div>

          {/* Guardrail Enforced Alert Container */}
          <div className="p-space-lg rounded-2xl bg-surface-container-lowest border-2 border-on-tertiary-container/40 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-xs font-citation-code text-on-tertiary-container font-semibold uppercase tracking-wider">
              <span className="material-symbols-outlined text-[18px]">gavel</span>
              <span>ZERO-HALLUCINATION GUARDRAIL ENFORCED • PROTOCOL: SEC-AI-VER-04</span>
            </div>

            <h2 className="font-headline-lg text-primary text-2xl font-bold">
              We could not find sufficient verified legal information to answer this question.
            </h2>

            <p className="font-body-md text-on-surface-variant text-sm leading-relaxed max-w-4xl">
              NyayaGuide&apos;s verified legislative corpus indexes all <strong>Central Parliamentary Acts</strong>, <strong>Gazetted Subordinate Rules</strong>, and <strong>Codified National Codes</strong>. However, our database does not yet contain authoritative gazette records for specialized municipal bye-laws or regional state cooperative society exemptions.
            </p>

            <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container-highest flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5">
                <span className="font-bold text-primary block uppercase tracking-wide font-label-sm">
                  Civic AI Responsibility Standard
                </span>
                <p className="text-on-surface-variant text-[11px] leading-relaxed">
                  Rather than generating probabilistic guesses, inferred summaries, or hypothetical advice on unverified local statutes, NyayaGuide strictly refuses synthesis. Accuracy in statutory rights protects citizens from irreversible legal missteps.
                </p>
              </div>
              <div className="px-3 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-citation-code font-bold text-xs whitespace-nowrap self-start sm:self-auto">
                ✓ Hallucination Probability: 0.00%
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <Link
                href="/browse"
                className="px-4 py-2 rounded-lg bg-primary text-on-primary font-semibold text-xs hover:bg-primary/90 transition-colors flex items-center gap-1.5 shadow-xs"
              >
                <span className="material-symbols-outlined text-[16px]">menu_book</span>
                <span>Browse Laws Directory</span>
              </Link>
              <Link
                href="/ask"
                className="px-4 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-semibold text-xs transition-colors flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px]">edit</span>
                <span>Rephrase or Generalize Question</span>
              </Link>
              <IngestionButton />
            </div>
          </div>

          {/* 2 Columns: Related Verified Statutes vs One-Click Rephrasings */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Related Central Statutes */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-headline-sm text-primary text-base font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[18px]">verified</span>
                  <span>Related Central Statutes That ARE Verified</span>
                </h3>
                <span className="text-xs font-citation-code text-on-surface-variant">3 Statutes Online</span>
              </div>

              <div className="space-y-3">
                {/* Statute 1 */}
                <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-citation-code text-[11px] font-semibold">
                      ACT NO. 39 OF 1972
                    </span>
                    <Link href="/browse" className="text-secondary font-semibold hover:underline text-[11px]">
                      Read Code →
                    </Link>
                  </div>
                  <h4 className="font-headline-sm text-primary text-sm font-bold">
                    Payment of Gratuity Act, 1972 (§ 4 & Applicability Limits)
                  </h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Covers establishments with 10 or more employees on any day of the preceding 12 months. Mandates conditions under which continuous service grants statutory claims, and exceptions regarding forfeiture for wilful damage or misconduct.
                  </p>
                  <div className="p-2 rounded bg-surface-container-low text-[11px] font-citation-code text-on-surface-variant">
                    Key test: Once applicable, the Act continues to apply even if headcount later falls under 10.
                  </div>
                </div>

                {/* Statute 2 */}
                <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2 py-0.5 rounded bg-surface-container text-primary font-citation-code text-[11px] font-semibold">
                      ACT NO. 35 OF 2020
                    </span>
                    <Link href="/browse" className="text-secondary font-semibold hover:underline text-[11px]">
                      Read Code →
                    </Link>
                  </div>
                  <h4 className="font-headline-sm text-primary text-sm font-bold">
                    Code on Social Security, 2020 (Terminal Benefits Framework)
                  </h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Consolidates 9 central labor enactments, introducing modernized provisions for fixed-term employees, establishment thresholds, and digital grievance mechanisms across service sectors.
                  </p>
                </div>

                {/* Statute 3 */}
                <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2 py-0.5 rounded bg-surface-container text-primary font-citation-code text-[11px] font-semibold">
                      ACT NO. 39 OF 2002
                    </span>
                    <Link href="/browse" className="text-secondary font-semibold hover:underline text-[11px]">
                      Read Code →
                    </Link>
                  </div>
                  <h4 className="font-headline-sm text-primary text-sm font-bold">
                    Multi-State Co-operative Societies Act, 2002
                  </h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Clarifies when federal cooperative entities are bound by general industrial employment legislation versus individual state registrar regulations.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Instant One-Click Rephrasings */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-space-md rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-4">
                <div className="pb-2 border-b border-surface-container-highest">
                  <h3 className="font-headline-sm text-primary text-base font-bold flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-secondary text-[18px]">lightbulb</span>
                    <span>Instant One-Click Rephrasings</span>
                  </h3>
                  <p className="text-[11px] text-on-surface-variant mt-0.5">
                    By decoupling your query from local state bye-laws and focusing on codified Central Acts, NyayaGuide can instantly retrieve statutory answers:
                  </p>
                </div>

                <div className="space-y-2.5">
                  {[
                    {
                      q: "Does the Payment of Gratuity Act apply if staff drops below 10?",
                      target: "Targets Section 1(3)(b) Precedents",
                    },
                    {
                      q: "Under what grounds can an employer lawfully forfeit accrued gratuity?",
                      target: "Targets Section 4(6) Forfeiture Rules",
                    },
                    {
                      q: "What is the limitation period for filing Form N before the Controlling Authority?",
                      target: "Targets Central Rule 10 Enforcement",
                    },
                  ].map((item, i) => (
                    <Link
                      key={i}
                      href={`/ask?q=${encodeURIComponent(item.q)}`}
                      className="p-3 rounded-xl bg-surface-container-low hover:bg-surface-container text-left transition-colors block group border border-surface-container-highest"
                    >
                      <div className="flex items-center justify-between text-xs text-primary font-semibold group-hover:text-secondary mb-1">
                        <span>→ &quot;{item.q}&quot;</span>
                        <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                      </div>
                      <span className="font-citation-code text-[10px] text-on-surface-variant">
                        {item.target}
                      </span>
                    </Link>
                  ))}
                </div>

                {/* Corpus Gap Telemetry */}
                <div className="pt-3 border-t border-surface-container-highest space-y-2 text-xs">
                  <span className="text-[10px] uppercase font-bold text-on-surface-variant block font-label-sm">
                    CORPUS GAP TELEMETRY
                  </span>
                  <div className="space-y-1.5 text-[11px] font-citation-code">
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Central Union Acts</span>
                      <span className="text-secondary font-bold">100% Indexed (Verified)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Subordinate Central Rules</span>
                      <span className="text-secondary font-bold">96.8% Indexed</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">State Cooperative Schemes</span>
                      <span className="text-on-tertiary-container font-bold">Pending Digital Gazette</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reusable NALSA Banner */}
              <NalsaHelpBanner compact />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
