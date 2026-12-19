"use client";

import { useState } from "react";
import Link from "next/link";
import { sampleSection } from "@/lib/mock-data";
import { CopyButton } from "@/components/ui/CopyButton";
import { PrintButton } from "@/components/ui/PrintButton";

export function StatuteReader() {
  const [fontSize, setFontSize] = useState<"normal" | "large" | "small">("normal");
  const [isSerif, setIsSerif] = useState(true);
  const [activeSection, setActiveSection] = useState("130");
  const [searchFilter, setSearchFilter] = useState("");

  const sectionsList = [
    { num: "128", title: "Safety measures for pillion riders", chapter: "VIII" },
    { num: "129", title: "Wearing of protective headgear (Helmets)", chapter: "VIII" },
    { num: "130", title: "Duty to produce licence and certificate of registration", chapter: "VIII", active: true },
    { num: "134", title: "Duty of driver in case of accident and injury", chapter: "VIII" },
    { num: "134A", title: "Protection of Good Samaritans", chapter: "VIII", badge: "2019" },
    { num: "177", title: "General provision for punishment of offences", chapter: "XIII" },
    { num: "185", title: "Driving by a drunken person or by a person under drug influence", chapter: "XIII" },
    { num: "206", title: "Power of police officer to impound document", chapter: "XIII" },
  ];

  const filteredSections = sectionsList.filter(
    (s) => s.num.includes(searchFilter) || s.title.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* ── LEFT COLUMN: TABLE OF PROVISIONS ── */}
      <aside className="lg:col-span-3 space-y-4">
        <div className="p-space-md rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-3 text-xs">
          <div className="flex items-center justify-between pb-2 border-b border-surface-container-highest">
            <span className="font-bold text-primary uppercase tracking-wider font-label-sm">
              Table of Provisions
            </span>
            <span className="font-citation-code text-on-surface-variant text-[10px]">Ctrl+K</span>
          </div>

          <div className="relative">
            <span className="material-symbols-outlined absolute left-2 top-2 text-outline text-[16px]">
              search
            </span>
            <input
              type="text"
              placeholder="Filter section, e.g. 130, 185..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full pl-7 pr-2 py-1.5 rounded-lg bg-surface-container-low border border-surface-container-highest text-xs text-on-surface focus:outline-none"
            />
          </div>

          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
            <div>
              <span className="font-semibold text-on-surface-variant uppercase text-[10px] block mb-1">
                Chapter VIII: Control of Traffic (112-138)
              </span>
              <div className="space-y-1">
                {filteredSections.map((sec) => (
                  <button
                    key={sec.num}
                    onClick={() => setActiveSection(sec.num)}
                    className={`w-full text-left p-2 rounded-lg transition-colors flex items-center justify-between cursor-pointer ${
                      activeSection === sec.num
                        ? "bg-secondary text-on-secondary font-semibold shadow-2xs"
                        : "hover:bg-surface-container text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    <div className="truncate pr-1">
                      <span className="font-bold mr-1">Sec {sec.num}.</span>
                      <span>{sec.title}</span>
                    </div>
                    {sec.badge && (
                      <span className="px-1.5 py-0.2 rounded bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold shrink-0">
                        {sec.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-surface-container-highest space-y-1 text-on-surface-variant">
              <div className="p-1.5 flex justify-between">
                <span>Chapter I: Preliminary</span>
                <span className="font-citation-code">1-2</span>
              </div>
              <div className="p-1.5 flex justify-between">
                <span>Chapter II: Drivers Licensing</span>
                <span className="font-citation-code">3-28</span>
              </div>
              <div className="p-1.5 flex justify-between">
                <span>Chapter IV: Vehicle Registration</span>
                <span className="font-citation-code">39-65</span>
              </div>
              <div className="p-1.5 flex justify-between">
                <span>Chapter XIII: Offences & Penalties</span>
                <span className="font-citation-code">177-210</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-surface-container-highest flex items-center justify-between text-[11px] font-citation-code text-on-surface-variant">
            <span>Gazette Live Sync:</span>
            <span className="text-secondary font-bold">MVA-1988-V2.1</span>
          </div>
        </div>
      </aside>

      {/* ── CENTER COLUMN: STATUTORY READER MODE ── */}
      <div className="lg:col-span-6 space-y-4">
        <div className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-6">
          {/* Reader Controls Toolbar */}
          <div className="flex flex-wrap items-center justify-between pb-3 border-b border-surface-container-highest gap-2 text-xs">
            <div className="flex items-center gap-1 text-primary font-semibold">
              <span className="material-symbols-outlined text-[16px] text-secondary">menu_book</span>
              <span>Statutory Reader Mode</span>
            </div>

            <div className="flex items-center gap-2">
              {/* Font Size Toggles */}
              <div className="flex items-center bg-surface-container rounded-md p-0.5">
                <button
                  onClick={() => setFontSize("small")}
                  className={`px-2 py-0.5 text-xs rounded cursor-pointer ${fontSize === "small" ? "bg-white font-bold shadow-2xs" : ""}`}
                >
                  A-
                </button>
                <button
                  onClick={() => setFontSize("normal")}
                  className={`px-2 py-0.5 text-xs rounded cursor-pointer ${fontSize === "normal" ? "bg-white font-bold shadow-2xs" : ""}`}
                >
                  A
                </button>
                <button
                  onClick={() => setFontSize("large")}
                  className={`px-2 py-0.5 text-xs rounded cursor-pointer ${fontSize === "large" ? "bg-white font-bold shadow-2xs" : ""}`}
                >
                  A+
                </button>
              </div>

              {/* Font Family Toggle */}
              <button
                onClick={() => setIsSerif(!isSerif)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  isSerif ? "bg-secondary text-on-secondary" : "bg-surface-container text-primary"
                }`}
              >
                {isSerif ? "Serif" : "Sans"}
              </button>

              <CopyButton
                textToCopy={typeof document !== "undefined" ? document.getElementById("statute-content")?.innerText || "" : ""}
                label="Copy"
              />
              <PrintButton label="Print" />
            </div>
          </div>

          {/* Section Header */}
          <div>
            <div className="text-xs uppercase font-semibold text-on-surface-variant tracking-wider font-citation-code mb-1">
              CHAPTER {sampleSection.chapter} — {sampleSection.chapterTitle}
            </div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 rounded bg-primary text-on-primary font-bold font-citation-code text-sm">
                Section {sampleSection.number}
              </span>
              <h2 className="font-headline-sm text-primary text-xl font-bold">
                {sampleSection.title}
              </h2>
            </div>
            <div className="text-xs text-on-surface-variant font-citation-code">
              Amended by Motor Vehicles (Amendment) Act 32 of 2019, sec. 45 (w.e.f. 01-09-2019)
            </div>
          </div>

          {/* Verbatim Codified Body */}
          <div
            id="statute-content"
            className={`leading-relaxed space-y-4 text-on-surface ${
              isSerif ? "font-statutory" : "font-body"
            } ${
              fontSize === "large"
                ? "text-base"
                : fontSize === "small"
                ? "text-xs"
                : "text-sm"
            }`}
            dangerouslySetInnerHTML={{ __html: sampleSection.contentHtml }}
          />

          {/* Legislative Annotations & Footnotes */}
          <div className="pt-4 border-t border-surface-container-highest space-y-2 text-xs font-citation-code">
            <span className="text-[10px] uppercase font-bold text-on-surface-variant block">
              LEGISLATIVE ANNOTATIONS & FOOTNOTES
            </span>
            <ol className="list-decimal pl-4 space-y-1.5 text-on-surface-variant text-[11px] leading-relaxed">
              {sampleSection.annotations.map((ann, i) => (
                <li key={i}>{ann}</li>
              ))}
            </ol>
          </div>

          {/* Section Navigation Buttons */}
          <div className="pt-4 border-t border-surface-container-highest flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <button
              onClick={() => setActiveSection("129")}
              className="p-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary flex items-center gap-1.5 cursor-pointer w-full sm:w-auto"
            >
              <span className="material-symbols-outlined text-[16px]">arrow_back</span>
              <span>Sec 129. Protective Headgear</span>
            </button>
            <button
              onClick={() => setActiveSection("131")}
              className="p-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary flex items-center gap-1.5 cursor-pointer w-full sm:w-auto"
            >
              <span>Sec 131. Unguarded Railway Level Crossings</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── RIGHT COLUMN: NYAYAGUIDE AI SYNTHESIS ── */}
      <aside className="lg:col-span-3 space-y-4">
        <div className="p-space-md rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-4 text-xs">
          <div className="pb-2 border-b border-surface-container-highest flex items-center justify-between">
            <div className="flex items-center gap-1.5 font-bold text-primary font-headline-sm text-sm">
              <span className="material-symbols-outlined text-secondary text-[18px]">auto_awesome</span>
              <span>NyayaGuide Synthesis</span>
            </div>
            <span className="px-2 py-0.5 rounded bg-primary text-on-primary font-citation-code text-[10px]">
              AI Assistant
            </span>
          </div>

          <p className="text-on-surface leading-relaxed text-xs">
            Section 130 obligates vehicle operators to produce their Driving Licence and Registration Certificate upon demand by a uniformed police officer, but explicitly validates digital credentials via official government portals.
          </p>

          {/* Citizen Protections */}
          <div className="space-y-2 pt-2 border-t border-surface-container-highest">
            <span className="font-bold text-primary uppercase text-[10px] tracking-wide block font-label-sm">
              YOUR ESSENTIAL CITIZEN PROTECTIONS
            </span>
            <div className="space-y-2 text-[11px] text-on-surface-variant">
              <div className="p-2 rounded bg-surface-container-low">
                <strong className="text-primary block">DigiLocker / mParivahan:</strong>
                Sub-section (4) renders electronic records fully equivalent to original documents.
              </div>
              <div className="p-2 rounded bg-surface-container-low">
                <strong className="text-primary block">15-Day Grace:</strong>
                Under proviso to Sec 130(1), you may produce physical documents within 15 days if not present on spot.
              </div>
              <div className="p-2 rounded bg-surface-container-low">
                <strong className="text-primary block">Uniform Condition:</strong>
                Only police personnel in valid uniform can lawfully demand inspection.
              </div>
            </div>
          </div>

          {/* AI Actions */}
          <div className="space-y-2 pt-2 border-t border-surface-container-highest">
            <Link
              href="/ask?q=Explain%20Section%20130%20of%20Motor%20Vehicles%20Act%20in%20simple%20language"
              className="w-full py-2 px-3 rounded-lg bg-secondary text-on-secondary font-semibold text-center block hover:bg-secondary/90 transition-colors shadow-2xs"
            >
              ✦ Explain in Simple Language
            </Link>
            <Link
              href="/ask?q=What%20are%20the%20penalties%20for%20violating%20Section%20130%20Motor%20Vehicles%20Act"
              className="w-full py-2 px-3 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-semibold text-center block transition-colors"
            >
              Ask Question About Sec 130
            </Link>
          </div>

          {/* Legislative Evolution Timeline */}
          <div className="space-y-2 pt-2 border-t border-surface-container-highest">
            <span className="font-bold text-primary uppercase text-[10px] tracking-wide block font-label-sm">
              LEGISLATIVE EVOLUTION
            </span>
            <div className="space-y-2 text-[11px] font-citation-code">
              <div className="flex items-start gap-2">
                <span className="w-2 h-2 rounded-full bg-primary mt-1 shrink-0"></span>
                <div>
                  <strong>Act 59 of 1988:</strong> Enacted by Parliament replacing 1939 statute.
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-2 h-2 rounded-full bg-primary mt-1 shrink-0"></span>
                <div>
                  <strong>Act 54 of 1994:</strong> Proviso insertion; postal transmission procedure.
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary mt-1 shrink-0"></span>
                <div>
                  <strong className="text-secondary">Act 32 of 2019:</strong> Digitization Reform; Sub-sec (4) declaring digital parity.
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-2 h-2 rounded-full bg-on-tertiary-container mt-1 shrink-0"></span>
                <div>
                  <strong>Rule 139 CMVR:</strong> MoRTH Notification G.S.R. 1081(E).
                </div>
              </div>
            </div>
          </div>

          {/* Official Source */}
          <div className="p-2.5 rounded-lg bg-secondary/5 border border-secondary/20 space-y-1">
            <div className="flex items-center gap-1 font-semibold text-secondary">
              <span className="material-symbols-outlined text-[14px]">verified</span>
              <span>Authentic Legislative Source</span>
            </div>
            <p className="text-[10px] text-on-surface-variant leading-relaxed">
              Text verified directly against Part II, Section 1, Extraordinary Gazette of India.
            </p>
            <a
              href="https://www.indiacode.nic.in"
              target="_blank"
              rel="noreferrer"
              className="text-[11px] text-secondary font-semibold hover:underline block pt-0.5"
            >
              Open India Code record ↗
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
