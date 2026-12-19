import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GuardrailNav } from "@/components/guardrails/GuardrailNav";

export function GuardrailsView() {
  const guardrailStates = [
    {
      num: "01",
      title: "Missing Context / Jurisdiction Gate",
      subtitle: "Clarification Before Speculation",
      badge: "Clarification Gate",
      color: "border-on-tertiary-container/40",
      icon: "tune",
      iconColor: "text-on-tertiary-container",
      href: "/guardrails/missing-context",
      description:
        "When an inquiry depends on state-level legislation (such as Tenancy & Rent Control under Entry 18, List II), NyayaGuide refuses to guess and asks structured clarifying questions with a live updating dossier preview.",
      exampleQuery:
        '"What is the notice period required before a landlord can ask a tenant to vacate, and how much deposit can be deducted?"',
    },
    {
      num: "02",
      title: "Retrieval In Progress Telemetry",
      subtitle: "Deterministic Grounding Pipeline",
      badge: "3-Stage Execution",
      color: "border-secondary/40",
      icon: "hourglass_top",
      iconColor: "text-secondary",
      href: "/ask/retrieval",
      description:
        "Transparent real-time telemetry showing Stage 1 Question Deconstruction, Stage 2 Cryptographic Gazette Retrieval, and Stage 3 Plain-Language Synthesis with full payload metrics.",
      exampleQuery:
        '"Can traffic police physically seize my original driving licence if I show it on DigiLocker or mParivahan app?"',
    },
    {
      num: "03",
      title: "Insufficient Legal Sources",
      subtitle: "Zero-Hallucination Guardrail Enforced",
      badge: "Refusal to Guess",
      color: "border-error/40",
      icon: "shield",
      iconColor: "text-error",
      href: "/guardrails/insufficient-sources",
      description:
        "When an inquiry addresses unindexed municipal bye-laws or state cooperative schemes, the system refuses stochastic generation (Hallucination Probability 0.00%) and offers instant rephrasings toward codified federal acts.",
      exampleQuery:
        '"Can my employer withhold my final settlement gratuity if the company has less than 10 employees and is registered under a special local cooperative society?"',
    },
    {
      num: "04",
      title: "Official Source Unavailable",
      subtitle: "Graceful Degradation & Integrity Check",
      badge: "Gateway 504 Fallback",
      color: "border-outline-variant",
      icon: "cloud_off",
      iconColor: "text-on-tertiary-container",
      href: "/guardrails/source-unavailable",
      description:
        "When an official government host (e.g. egazette.karnataka.gov.in) experiences a 504 timeout, NyayaGuide explains why it refuses to guess, presents verified baseline knowledge, and provides actionable offline steps.",
      exampleQuery:
        '"What are the latest revised municipal compoundable penalty rates for residential rainwater harvesting non-compliance in Bengaluru for 2024?"',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />
      <div className="pt-24">
        <GuardrailNav />
      </div>

      <main className="w-full bg-surface py-8 px-gutter flex-1">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container font-citation-code text-xs text-secondary font-semibold">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              <span>Article 39A Ethical Architecture • Version 2.4</span>
            </div>
            <h1 className="font-headline-xl text-primary text-3xl sm:text-4xl font-bold">
              Responsible AI Guardrails Suite
            </h1>
            <p className="font-body-lg text-on-surface-variant text-sm sm:text-base leading-relaxed">
              Explore how NyayaGuide handles ambiguity, missing context, server timeouts, and unindexed local laws without hallucinating or generating false legal advice.
            </p>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {guardrailStates.map((state) => (
              <div
                key={state.num}
                className={`p-space-lg rounded-2xl bg-surface-container-lowest border-2 ${state.color} shadow-xs flex flex-col justify-between hover:shadow-md transition-all`}
              >
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-surface-container-highest mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-citation-code text-xs font-bold text-primary px-2 py-0.5 rounded bg-surface-container">
                        STATE {state.num}
                      </span>
                      <span className={`material-symbols-outlined text-[20px] ${state.iconColor}`}>
                        {state.icon}
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface font-citation-code text-xs font-semibold">
                      {state.badge}
                    </span>
                  </div>

                  <h3 className="font-headline-sm text-primary text-lg font-bold mb-1">
                    {state.title}
                  </h3>
                  <div className="text-xs font-semibold text-secondary mb-3">
                    {state.subtitle}
                  </div>
                  <p className="font-body-sm text-on-surface-variant text-xs leading-relaxed mb-4">
                    {state.description}
                  </p>

                  <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container-highest text-xs mb-4">
                    <span className="text-[10px] uppercase font-bold text-on-surface-variant font-label-sm block mb-1">
                      Citizen Trigger Inquiry:
                    </span>
                    <p className="font-medium text-primary italic text-[11px]">
                      {state.exampleQuery}
                    </p>
                  </div>
                </div>

                <Link
                  href={state.href}
                  className="w-full py-2.5 rounded-xl bg-secondary text-on-secondary font-semibold text-xs hover:bg-secondary/90 transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <span>Launch Interactive State</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            ))}
          </div>

          {/* Ethics Statement */}
          <div className="p-space-lg rounded-2xl bg-surface-container-lowest border border-outline-variant/30 text-xs flex items-start gap-4 shadow-xs">
            <span className="material-symbols-outlined text-secondary text-[28px] shrink-0 mt-1">
              verified
            </span>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-primary">
                Why Accurate Silence is Superior to Authoritative Misinformation
              </h4>
              <p className="text-on-surface-variant leading-relaxed">
                In Indian jurisprudence, real estate tenancy disputes, criminal bail clauses, and motor vehicle compounding rates vary significantly by state amendments and municipal notifications. An AI system that generates speculative answers when lacking local jurisdiction can lead a citizen to miss critical limitation windows or face illegal eviction. NyayaGuide treats hallucination refusal not as a system failure, but as a core civic safeguard.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
