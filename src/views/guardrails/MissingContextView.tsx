"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GuardrailNav } from "@/components/guardrails/GuardrailNav";
import { StatutoryQuote } from "@/components/ui/StatutoryQuote";
import { NalsaHelpBanner } from "@/components/ui/NalsaHelpBanner";

export function MissingContextView() {
  const [selectedState, setSelectedState] = useState("karnataka");
  const [agreementType, setAgreementType] = useState("registered");
  const [commencementPeriod, setCommencementPeriod] = useState("post-2021");
  const [disputes, setDisputes] = useState({
    notice: true,
    deposit: true,
    eviction: false,
  });

  const isKarnataka = selectedState === "karnataka";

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
                DOCKET #NYA-2025-5103
              </span>
              <span className="text-outline">/</span>
              <span className="text-secondary font-semibold">Clarification Required</span>
            </div>
            <div className="flex items-center gap-2 bg-surface-container px-3 py-1 rounded-full text-xs">
              <span className="w-2 h-2 rounded-full bg-on-tertiary-container animate-pulse"></span>
              <span className="font-citation-code text-on-surface-variant font-medium">
                STATUTORY ROUTING: STATE JURISDICTION GATE
              </span>
            </div>
          </div>

          {/* Citizen Prompt Card */}
          <div className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined text-[20px]">quick_reference_all</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs mb-1">
                    <span className="font-label-sm uppercase font-semibold text-on-surface-variant">
                      Citizen Legal Prompt
                    </span>
                    <span className="text-outline-variant">•</span>
                    <span className="font-citation-code text-on-surface-variant">Logged 11:42 AM IST</span>
                  </div>
                  <h1 className="font-headline-sm text-primary text-base sm:text-lg font-bold">
                    &quot;What is the notice period required before a landlord can ask a tenant to vacate, and how much security deposit can be legally deducted?&quot;
                  </h1>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded bg-surface-container font-citation-code text-xs text-primary font-semibold self-start sm:self-auto">
                BNS-CIV-2024
              </span>
            </div>
          </div>

          {/* 2-Column Questionnaire & Dynamic Dossier */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Questionnaire */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/30 p-space-lg shadow-xs space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-on-tertiary-container uppercase tracking-wider mb-1 font-citation-code">
                    <span>Clarification Stage 02</span>
                    <span>•</span>
                    <span>List II (State List) Subject</span>
                  </div>
                  <h2 className="font-headline-sm text-primary text-xl font-bold mb-2">
                    We need a little more information.
                  </h2>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    In India, tenancy, rent control, and property eviction statutes operate under State legislation pursuant to Entry 18 of the State List (Seventh Schedule). To furnish exact statutory provisions, eviction timeframes, and statutory caps on security deposits, please specify your rental context.
                  </p>
                </div>

                {/* Privacy Guarantee Box */}
                <div className="p-3.5 rounded-xl bg-secondary/10 border border-secondary/20 flex items-start gap-2.5 text-xs">
                  <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">
                    lock
                  </span>
                  <div>
                    <span className="font-semibold text-primary block text-[11px] uppercase tracking-wide">
                      Zero Identity Collection Guarantee
                    </span>
                    <p className="text-on-surface-variant text-[11px] leading-relaxed">
                      We strictly do not request, record, or track individual names, telephone numbers, Aadhaar, PAN, or exact residential addresses. Only legislative geography is processed.
                    </p>
                  </div>
                </div>

                {/* Question 1: State Selection */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-primary block">
                      1. Applicable State or Union Territory *
                    </label>
                    <span className="text-[11px] font-citation-code text-on-surface-variant">
                      Entry 18, List II
                    </span>
                  </div>
                  <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="w-full p-2.5 rounded-lg bg-surface-container-low border border-surface-container-highest font-body-md text-xs text-on-surface focus:outline-none focus:border-secondary cursor-pointer"
                  >
                    <option value="karnataka">Karnataka (Bengaluru, Mysuru, Hubballi...)</option>
                    <option value="maharashtra">Maharashtra (Mumbai, Pune, Nagpur...)</option>
                    <option value="delhi">Delhi NCT</option>
                    <option value="tamilnadu">Tamil Nadu (Chennai, Coimbatore...)</option>
                    <option value="up">Uttar Pradesh</option>
                    <option value="wb">West Bengal</option>
                  </select>
                  <span className="text-[10px] text-on-surface-variant block mt-1">
                    Used solely to fetch the authoritative State Rent Act and High Court interpretations.
                  </span>
                </div>

                {/* Question 2: Rental Agreement Status */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-primary block">
                      2. Rental Agreement Execution Status
                    </label>
                    <span className="text-[11px] font-citation-code text-on-surface-variant">
                      Indian Registration Act s.17
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {[
                      {
                        id: "registered",
                        title: "Registered Lease Deed (>11 Months)",
                        desc: "Formally registered with Sub-Registrar; governed by formal contractual breach provisions.",
                      },
                      {
                        id: "unregistered",
                        title: "Unregistered / Notarized (11-Month Stamp)",
                        desc: "Common 11-month license agreement; governed by Transfer of Property Act Sec 106.",
                      },
                      {
                        id: "verbal",
                        title: "Verbal or Informal Tenancy",
                        desc: "No written deed executed; based on regular rent receipts or UPI bank records.",
                      },
                      {
                        id: "commercial",
                        title: "Commercial / Non-Residential Shop",
                        desc: "Premises leased for retail, office, clinic, or business operational use.",
                      },
                    ].map((opt) => (
                      <div
                        key={opt.id}
                        onClick={() => setAgreementType(opt.id)}
                        className={`p-3 rounded-xl border transition-all cursor-pointer ${
                          agreementType === opt.id
                            ? "bg-secondary/5 border-secondary shadow-xs"
                            : "bg-surface-container-low border-surface-container-highest hover:bg-surface-container"
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <input
                            type="radio"
                            name="agreementType"
                            checked={agreementType === opt.id}
                            onChange={() => setAgreementType(opt.id)}
                            className="text-secondary"
                          />
                          <span className="font-semibold text-primary">{opt.title}</span>
                        </div>
                        <p className="text-[11px] text-on-surface-variant leading-relaxed pl-5">
                          {opt.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Question 3: Tenancy Commencement Era */}
                <div>
                  <label className="text-xs font-bold text-primary block mb-2">
                    3. Tenancy Commencement Period
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {[
                      {
                        id: "post-2021",
                        title: "Post-2021 (Modern Tenancy Era)",
                        desc: "Executed after Model Tenancy Reforms and state updates.",
                      },
                      {
                        id: "pre-2021",
                        title: "Prior to 2021 (Legacy Rent Control)",
                        desc: "Subject to older statutory tenant protection doctrines.",
                      },
                    ].map((era) => (
                      <div
                        key={era.id}
                        onClick={() => setCommencementPeriod(era.id)}
                        className={`p-3 rounded-xl border transition-all cursor-pointer ${
                          commencementPeriod === era.id
                            ? "bg-secondary/5 border-secondary shadow-xs"
                            : "bg-surface-container-low border-surface-container-highest hover:bg-surface-container"
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <input
                            type="radio"
                            name="commencementPeriod"
                            checked={commencementPeriod === era.id}
                            onChange={() => setCommencementPeriod(era.id)}
                            className="text-secondary"
                          />
                          <span className="font-semibold text-primary">{era.title}</span>
                        </div>
                        <p className="text-[11px] text-on-surface-variant leading-relaxed pl-5">
                          {era.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Question 4: Specific Areas of Dispute */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-primary block">
                      4. Specific Areas of Dispute (Optional - check all that apply)
                    </label>
                    <span className="text-[11px] font-citation-code text-on-surface-variant">
                      Refines Citation Depth
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <label className="p-3 rounded-xl bg-surface-container-low border border-surface-container-highest flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={disputes.notice}
                        onChange={(e) => setDisputes({ ...disputes, notice: e.target.checked })}
                        className="mt-0.5"
                      />
                      <div>
                        <span className="font-semibold text-primary block">Notice Period</span>
                        <span className="text-[10px] text-on-surface-variant">Eviction period & notice legality</span>
                      </div>
                    </label>

                    <label className="p-3 rounded-xl bg-surface-container-low border border-surface-container-highest flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={disputes.deposit}
                        onChange={(e) => setDisputes({ ...disputes, deposit: e.target.checked })}
                        className="mt-0.5"
                      />
                      <div>
                        <span className="font-semibold text-primary block">Deposit Deductions</span>
                        <span className="text-[10px] text-on-surface-variant">Repairs, repainting & wear vs damages</span>
                      </div>
                    </label>

                    <label className="p-3 rounded-xl bg-surface-container-low border border-surface-container-highest flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={disputes.eviction}
                        onChange={(e) => setDisputes({ ...disputes, eviction: e.target.checked })}
                        className="mt-0.5"
                      />
                      <div>
                        <span className="font-semibold text-primary block">Unilateral Eviction</span>
                        <span className="text-[10px] text-on-surface-variant">Lockout, water/power cutoff safeguards</span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Form Action Buttons */}
                <div className="pt-4 border-t border-surface-container-highest flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href="/ask/answer"
                      className="px-4 py-2.5 rounded-lg bg-secondary text-on-secondary font-semibold hover:bg-secondary/90 transition-colors shadow-xs flex items-center gap-1.5"
                    >
                      <span>Continue with Selected Details</span>
                      <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        alert(
                          "Model Tenancy Act 2021 Principles: 2 months deposit cap for residential, 1 month notice for eviction, mandatory digital rent registry."
                        )
                      }
                      className="px-3 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-medium transition-colors cursor-pointer"
                    >
                      Explain General Principles (MTA 2021)
                    </button>
                  </div>
                  <Link href="/ask" className="text-on-surface-variant hover:text-on-surface">
                    Cancel Inquiry
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: Dynamic Dossier Preview */}
            <div className="lg:col-span-4 space-y-4">
              <div className="p-space-md rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-4">
                <div className="pb-3 border-b border-surface-container-highest">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-secondary font-citation-code">
                      DYNAMIC DOSSIER PREVIEW
                    </span>
                    <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                  </div>
                  <h3 className="font-headline-sm text-primary text-base font-bold mt-1">
                    {isKarnataka ? "Karnataka Tenancy Framework" : "Maharashtra Tenancy Framework"}
                  </h3>
                  <div className="text-[11px] text-on-surface-variant font-citation-code">
                    {isKarnataka ? "Karnataka Rent Act, 1999 (Act 34 of 2001)" : "Maharashtra Rent Control Act, 1999"}
                  </div>
                </div>

                {/* Specificity Progress */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-on-surface-variant">Context Specificity</span>
                    <span className="font-bold text-secondary font-citation-code">85% Complete</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
                    <div className="h-full bg-secondary rounded-full w-[85%]"></div>
                  </div>
                  <span className="text-[10px] text-on-surface-variant mt-1 block">
                    Ready to cite specific High Court precedents once confirmed.
                  </span>
                </div>

                {/* Key Insights */}
                <div className="space-y-3 text-xs">
                  <div className="p-2.5 rounded-lg bg-surface-container-low border border-surface-container-highest">
                    <div className="flex items-center gap-1.5 font-semibold text-primary mb-1">
                      <span className="material-symbols-outlined text-[16px] text-secondary">schedule</span>
                      <span>Notice Requirement</span>
                    </div>
                    <p className="text-[11px] text-on-surface-variant leading-relaxed">
                      Minimum 1 full calendar month notice under registered tenancy; grounds under Sec 27 required for summary eviction.
                    </p>
                  </div>

                  <div className="p-2.5 rounded-lg bg-surface-container-low border border-surface-container-highest">
                    <div className="flex items-center gap-1.5 font-semibold text-primary mb-1">
                      <span className="material-symbols-outlined text-[16px] text-secondary">payments</span>
                      <span>Security Deposit Ceiling</span>
                    </div>
                    <p className="text-[11px] text-on-surface-variant leading-relaxed">
                      Max 2–3 months advance rent (standard custom & Model Act). Deductions require verifiable repair receipts.
                    </p>
                  </div>

                  <div className="p-2.5 rounded-lg bg-surface-container-low border border-surface-container-highest">
                    <div className="flex items-center gap-1.5 font-semibold text-primary mb-1">
                      <span className="material-symbols-outlined text-[16px] text-on-tertiary-container">shield</span>
                      <span>Protection Against Self-Help Eviction</span>
                    </div>
                    <p className="text-[11px] text-on-surface-variant leading-relaxed">
                      Cutting off water, electricity, or physical lockouts is a cognizable civil offence under statutory rent laws.
                    </p>
                  </div>
                </div>

                {/* Statutory Sample Extract using StatutoryQuote */}
                <StatutoryQuote
                  title="Statutory Sample Extract"
                  footerLeft="SEC 27(1), KARNATAKA RENT ACT"
                >
                  &quot;No order for the recovery of possession of any premises shall be made by the Court in favour of the landlord against a tenant save as provided in this chapter...&quot;
                </StatutoryQuote>

                <div className="pt-2 border-t border-surface-container-highest text-xs">
                  <span className="text-[10px] uppercase font-semibold text-on-surface-variant block mb-1">
                    Referenced Authorities:
                  </span>
                  <div className="flex flex-wrap gap-1 font-citation-code text-[10px]">
                    <span className="px-1.5 py-0.5 rounded bg-surface-container text-primary">AIR 2021 SC 1422</span>
                    <span className="px-1.5 py-0.5 rounded bg-surface-container text-primary">TPA 1882 Sec 106</span>
                    <span className="px-1.5 py-0.5 rounded bg-surface-container text-secondary font-semibold">High Court Ruling</span>
                  </div>
                </div>
              </div>

              {/* Immediate Harassment Emergency Box using NalsaHelpBanner */}
              <NalsaHelpBanner compact />
            </div>
          </div>

          {/* Bottom Section: Why Context Dictates the Outcome */}
          <div className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-surface-container-highest">
              <div>
                <h3 className="font-headline-sm text-primary text-base font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[20px]">balance</span>
                  <span>Why Context Dictates the Outcome in Indian Law</span>
                </h3>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Real estate tenancy disputes cannot be solved by a generic algorithmic reply because the Supreme Court of India recognizes state-level primacy over housing tenancies. Notice durations and deposit caps diverge significantly.
                </p>
              </div>
              <span className="px-2 py-0.5 rounded bg-surface-container font-citation-code text-xs text-on-surface-variant shrink-0">
                CONSTITUTION ART. 246
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container-highest space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-primary">Karnataka Jurisprudence</span>
                  <span className="font-citation-code text-on-surface-variant text-[11px]">Act 34 of 2001</span>
                </div>
                <blockquote className="statutory-blockquote rounded-lg text-[11px]">
                  &quot;Under Section 27, landlords must establish bona fide requirement or explicit default before eviction; security deposit recovery can be challenged in Court of Small Causes.&quot;
                </blockquote>
                <p className="text-[11px] text-on-surface-variant leading-relaxed">
                  Bengaluru urban customary deposits (typically 5 to 10 months) face judicial review under consumer and contract doctrines.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container-highest space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-primary">Maharashtra Jurisprudence</span>
                  <span className="font-citation-code text-on-surface-variant text-[11px]">Act XVIII of 2000</span>
                </div>
                <blockquote className="statutory-blockquote rounded-lg text-[11px]">
                  &quot;Section 15 strictly prohibits institution of eviction suits until 90 days after service of notice demanding rent arrears; summary eviction under Chapter VIII has distinct competent authority protocols.&quot;
                </blockquote>
                <p className="text-[11px] text-on-surface-variant leading-relaxed">
                  Notice requirements depend heavily on whether the document is stamped as a Leave & License vs Lease Agreement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
