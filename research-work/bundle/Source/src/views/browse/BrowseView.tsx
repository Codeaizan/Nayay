"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { statutes, jurisdictions, documentTypes, legalCategories } from "@/lib/mock-data";
import { useLanguage } from "@/context/LanguageContext";

export function BrowseView() {
  const { isHindi } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("Motor Vehicles Act");
  const [selectedJurisdiction, setSelectedJurisdiction] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedType, setSelectedType] = useState("all");

  const filteredStatutes = statutes.filter((s) => {
    if (selectedCategory !== "all" && !s.category.toLowerCase().includes(selectedCategory)) {
      return false;
    }
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      return (
        s.title.toLowerCase().includes(q) ||
        s.shortTitle.toLowerCase().includes(q) ||
        s.actNumber.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />

      <main className="w-full pt-24 bg-surface min-h-screen flex-1">
        {/* Page Header & Global Search Section */}
        <section className="w-full bg-surface-container-low/60 pb-space-xl border-b border-surface-container-highest">
          <div className="max-w-7xl mx-auto px-gutter">
            {/* Breadcrumb & Authority Index Stamp */}
            <div className="flex flex-wrap items-center justify-between gap-space-sm pt-space-md mb-space-md text-xs">
              <div className="flex items-center gap-space-xs font-label-sm text-on-surface-variant">
                <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
                  <span className="material-symbols-outlined text-[15px]">home</span>
                  <span>{isHindi ? "मुख्य पृष्ठ" : "Home"}</span>
                </Link>
                <span className="text-outline-variant">/</span>
                <span className="text-secondary font-semibold">
                  {isHindi ? "वैधानिक रिपॉजिटरी" : "Statutory Repository"}
                </span>
                <span className="text-outline-variant">/</span>
                <span className="text-on-surface font-semibold">
                  {isHindi ? "कानून देखें" : "Browse Laws"}
                </span>
              </div>
              <div className="inline-flex items-center gap-space-xs px-space-sm py-1 rounded bg-surface-container text-on-surface-variant font-citation-code">
                <span className="w-2 h-2 rounded-full bg-secondary inline-block animate-pulse"></span>
                <span>
                  {isHindi
                    ? "इंडिया कोड सिंक v4.12 • दैनिक राजपत्र अंतर्ग्रहण सक्रिय"
                    : "India Code Sync v4.12 • Gazette Daily Ingestion Active"}
                </span>
              </div>
            </div>

            {/* Main Headline & Subtitle */}
            <div className="max-w-3xl mb-space-lg">
              <h1 className="font-headline-xl text-primary tracking-tight text-3xl font-bold mb-1">
                {isHindi ? "भारतीय कानून और अधिनियम देखें" : "Explore Indian Laws"}
              </h1>
              <p className="font-body text-on-surface-variant text-sm">
                {isHindi
                  ? "संसद द्वारा पारित केंद्रीय अधिनियम, अधीनस्थ नियम, राजपत्र अधिसूचनाएं और कानूनी संहिताएं — आधिकारिक विधायी राजपत्रों से सत्यापित।"
                  : "Find Central Acts, Subordinate Rules, Gazetted Notifications, and Judicial Codes cross-verified against official legislative gazettes."}
              </p>
            </div>

            {/* Search Input Box */}
            <div className="max-w-4xl bg-surface-container-lowest rounded-xl shadow-md border border-outline-variant/30 p-2 flex flex-col sm:flex-row items-center gap-2">
              <div className="flex items-center gap-2 w-full pl-3">
                <span className="material-symbols-outlined text-secondary text-[22px]">search</span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isHindi
                      ? "अधिनियम, धारा संख्या, कीवर्ड खोजें (उदा. मोटर वाहन, नियम 139, BNS)..."
                      : "Search acts, section numbers, keywords (e.g. Motor Vehicles, Rule 139, BNS)..."
                  }
                  className="w-full bg-transparent border-0 outline-none text-sm text-on-surface placeholder:text-outline py-2 font-body"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="text-on-surface-variant hover:text-on-surface text-sm px-2 cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>
              <button
                type="button"
                className="w-full sm:w-auto px-5 py-2.5 bg-secondary text-on-secondary rounded-lg font-semibold text-xs hover:bg-secondary/90 transition-colors shadow-xs flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
              >
                <span>{isHindi ? "अधिनियम खोजें" : "Search Statutes"}</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>

            {/* Frequent Queries */}
            <div className="flex flex-wrap items-center gap-1.5 mt-3 text-xs">
              <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider font-label-sm mr-1">
                {isHindi ? "अक्सर खोजे जाने वाले:" : "Frequent Queries:"}
              </span>
              {[
                "Motor Vehicles Act, 1988",
                "Rule 139 CMVR",
                "Section 177 MVA",
                "BNS 2023 (Penal Code)",
                "Consumer Protection 2019",
                "RTI Section 4",
              ].map((fq) => (
                <button
                  key={fq}
                  onClick={() => setSearchQuery(fq)}
                  className="px-2.5 py-1 rounded-full bg-surface-container hover:bg-surface-container-high text-primary font-citation-code text-[11px] transition-colors cursor-pointer"
                >
                  {fq}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Directory Layout: Filters Sidebar + Results Grid */}
        <div className="max-w-7xl mx-auto px-gutter py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* ── LEFT FILTERS SIDEBAR ── */}
            <aside className="lg:col-span-3 space-y-6">
              <div className="p-space-md rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-5 text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-surface-container-highest">
                  <div className="flex items-center gap-1.5 font-bold text-primary font-headline-sm text-sm">
                    <span className="material-symbols-outlined text-secondary text-[18px]">filter_list</span>
                    <span>{isHindi ? "कानूनी फ़िल्टर" : "Filter Legislation"}</span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedJurisdiction("all");
                      setSelectedCategory("all");
                      setSelectedType("all");
                      setSearchQuery("");
                    }}
                    className="text-[11px] text-secondary font-semibold hover:underline cursor-pointer"
                  >
                    {isHindi ? "सभी रीसेट करें" : "Reset All"}
                  </button>
                </div>

                {/* JURISDICTION */}
                <div className="space-y-2">
                  <span className="font-bold text-primary block uppercase tracking-wider text-[11px] font-label-sm">
                    {isHindi ? "अधिकार क्षेत्र" : "Jurisdiction"}
                  </span>
                  <div className="space-y-1.5">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="jur"
                          checked={selectedJurisdiction === "all"}
                          onChange={() => setSelectedJurisdiction("all")}
                        />
                        <span className="text-on-surface">
                          {isHindi ? "केंद्रीय (संपूर्ण भारत)" : "Central (All India)"}
                        </span>
                      </div>
                      <span className="font-citation-code text-on-surface-variant text-[11px]">1,840</span>
                    </label>
                    <div className="pl-4 space-y-1 text-on-surface-variant">
                      {jurisdictions.slice(1).map((j) => (
                        <label key={j.value} className="flex items-center justify-between cursor-pointer">
                          <div className="flex items-center gap-2">
                            <input
                              type="radio"
                              name="jur"
                              checked={selectedJurisdiction === j.value}
                              onChange={() => setSelectedJurisdiction(j.value)}
                            />
                            <span>{j.label}</span>
                          </div>
                          <span className="font-citation-code text-[10px]">{j.count}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* DOCUMENT TYPE */}
                <div className="space-y-2 pt-3 border-t border-surface-container-highest">
                  <span className="font-bold text-primary block uppercase tracking-wider text-[11px] font-label-sm">
                    {isHindi ? "दस्तावेज़ का प्रकार" : "Document Type"}
                  </span>
                  <div className="space-y-1.5 text-on-surface-variant">
                    {documentTypes.map((dt) => (
                      <label key={dt.value} className="flex items-center justify-between cursor-pointer">
                        <div className="flex items-center gap-2">
                          <input type="checkbox" defaultChecked />
                          <span className="text-on-surface">{dt.label}</span>
                        </div>
                        <span className="font-citation-code text-[10px]">{dt.count}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* LEGAL CATEGORY */}
                <div className="space-y-2 pt-3 border-t border-surface-container-highest">
                  <span className="font-bold text-primary block uppercase tracking-wider text-[11px] font-label-sm">
                    {isHindi ? "कानूनी श्रेणी" : "Legal Category"}
                  </span>
                  <div className="space-y-1.5 text-on-surface-variant">
                    {legalCategories.map((cat) => (
                      <label key={cat.value} className="flex items-center justify-between cursor-pointer">
                        <div className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="cat"
                            checked={selectedCategory === cat.value}
                            onChange={() => setSelectedCategory(cat.value)}
                          />
                          <span className="text-on-surface">{cat.label}</span>
                        </div>
                        <span className="font-citation-code text-[10px]">{cat.count}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Fundamental Law Callout */}
              <div className="p-space-md rounded-xl bg-primary text-on-primary shadow-xs space-y-2.5 text-xs">
                <div className="flex items-center gap-1.5 text-secondary-fixed font-citation-code text-[10px] uppercase font-semibold">
                  <span className="material-symbols-outlined text-[16px]">menu_book</span>
                  <span>{isHindi ? "मूल कानून" : "Fundamental Law"}</span>
                </div>
                <h4 className="font-headline-sm text-sm font-bold text-white">
                  {isHindi ? "भारत का संविधान" : "The Constitution of India"}
                </h4>
                <p className="text-on-primary-container text-[11px] leading-relaxed">
                  {isHindi
                    ? "सभी 106 संवैधानिक संशोधनों, मौलिक अधिकारों (भाग III) और संघ/राज्य सूचियों के साथ अनुक्रमित।"
                    : "Indexed with all 106 Constitutional Amendments, Fundamental Rights (Part III), and Union/State Lists."}
                </p>
                <Link
                  href="/browse"
                  className="text-secondary-fixed font-semibold hover:underline flex items-center gap-1 text-[11px] pt-1"
                >
                  <span>{isHindi ? "संवैधानिक संहिता पढ़ें" : "Read Constitutional Codex"}</span>
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </Link>
              </div>
            </aside>

            {/* ── RIGHT LISTINGS CONTENT ── */}
            <div className="lg:col-span-9 space-y-4">
              {/* Results Topbar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-primary">
                    {filteredStatutes.length} {isHindi ? "अधिनियम प्राप्त हुए" : "Statutes Found"}
                  </span>
                  <span className="text-outline-variant">•</span>
                  <span className="text-on-surface-variant">
                    {isHindi
                      ? "e-Gazette और इंडिया कोड रिपॉजिटरी द्वारा सत्यापित"
                      : "Verified via e-Gazette & India Code Repository"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-on-surface-variant">{isHindi ? "क्रम:" : "Sort:"}</span>
                  <select className="bg-surface-container-low border border-surface-container-highest rounded-md px-2 py-1 text-xs text-on-surface focus:outline-none">
                    <option>{isHindi ? "प्रासंगिकता (डिफ़ॉल्ट)" : "Relevance (Default)"}</option>
                    <option>{isHindi ? "हाल ही में पारित" : "Recently Enacted"}</option>
                    <option>{isHindi ? "वर्णमाला अनुसार" : "Alphabetical"}</option>
                  </select>
                </div>
              </div>

              {/* Statute Cards */}
              <div className="space-y-4">
                {/* Card 1: Motor Vehicles Act 1988 */}
                <div className="p-space-lg rounded-xl bg-surface-container-lowest border-2 border-secondary/30 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-surface-container-highest text-xs">
                    <div className="flex flex-wrap items-center gap-1.5 font-citation-code text-[11px]">
                      <span className="px-2 py-0.5 rounded bg-primary text-on-primary font-bold">
                        {isHindi ? "केंद्रीय अधिनियम" : "Central Act"}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-semibold">
                        {isHindi ? "लागू • संशोधित 2019" : "In Force • Amended 2019"}
                      </span>
                      <span className="text-on-surface-variant">Act No. 59 of 1988</span>
                      <span className="px-1.5 py-0.2 rounded bg-tertiary-fixed text-on-tertiary-fixed font-semibold">
                        {isHindi ? "संहिताबद्ध" : "Demo Data • Codified"}
                      </span>
                    </div>
                    <span className="text-on-surface-variant font-citation-code text-[11px]">
                      {isHindi ? "सत्यापित: 12 अप्रैल 2025" : "Verified: 12 April 2025"}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-headline-sm text-primary text-lg font-bold">
                      {isHindi
                        ? "मोटर वाहन अधिनियम, 1988 (1988 का अधिनियम सं. 59)"
                        : "Motor Vehicles Act, 1988 (Act No. 59 of 1988)"}
                    </h2>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      Ministry of Road Transport and Highways (MoRTH) & Legislative Department
                    </p>
                  </div>

                  {/* Quantitative Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-2.5 rounded-lg bg-surface-container-low text-xs font-citation-code">
                    <div>
                      <span className="text-[10px] text-on-surface-variant uppercase block">
                        {isHindi ? "अनुक्रमित धाराएं" : "Indexed Sections"}
                      </span>
                      <span className="font-bold text-primary">217 {isHindi ? "धाराएं" : "Sections"}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-on-surface-variant uppercase block">
                        {isHindi ? "अध्याय विभाजन" : "Structural Divisions"}
                      </span>
                      <span className="font-bold text-primary">14 {isHindi ? "अध्याय" : "Chapters"}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-on-surface-variant uppercase block">
                        {isHindi ? "वैधानिक अनुसूचियां" : "Statutory Schedules"}
                      </span>
                      <span className="font-bold text-primary">2 {isHindi ? "अनुसूचियां" : "Schedules"}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-on-surface-variant uppercase block">
                        {isHindi ? "संहिता स्थिति" : "Concordance Status"}
                      </span>
                      <span className="font-bold text-secondary">✓ 100% {isHindi ? "सत्यापित" : "Codified"}</span>
                    </div>
                  </div>

                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {isHindi
                      ? "सड़क परिवहन लाइसेंसिंग, वाहन फिटनेस पंजीकरण, गति सीमा, अनिवार्य सुरक्षा मानकों, 2019 के संशोधित जुर्माना ढांचे और अनिवार्य तृतीय-पक्ष बीमा को नियंत्रित करने वाला व्यापक संसदीय कानून।"
                      : "Comprehensive parliamentary legislation governing road transport licensing, vehicle fitness registration, speed limits, mandatory safety standards, the revised 2019 penalty structure, and compulsory third-party vehicle insurance."}
                  </p>

                  {/* Frequently Cited Sections */}
                  <div className="p-3 rounded-lg bg-surface-container-low border border-surface-container-highest space-y-1.5 text-xs">
                    <span className="text-[10px] uppercase font-bold text-on-surface-variant block font-label-sm">
                      {isHindi ? "ट्रैफिक पुलिस चेकिंग में अक्सर उद्धृत धाराएं:" : "FREQUENTLY CITED SECTIONS IN TRAFFIC POLICE ENCOUNTERS:"}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-citation-code text-[11px]">
                      <div className="p-1.5 rounded bg-surface-container-lowest text-primary">
                        <strong>Sec 130</strong> {isHindi ? "मांगने पर लाइसेंस प्रस्तुत करना" : "Production of licence on demand"}
                      </div>
                      <div className="p-1.5 rounded bg-surface-container-lowest text-primary">
                        <strong>Sec 177</strong> {isHindi ? "सामान्य यातायात अपराध जुर्माना" : "General penalty for offences"}
                      </div>
                      <div className="p-1.5 rounded bg-surface-container-lowest text-primary">
                        <strong>Sec 185</strong> {isHindi ? "शराब पीकर वाहन चलाने पर रोक" : "Breath analysis & DUI thresholds"}
                      </div>
                      <div className="p-1.5 rounded bg-surface-container-lowest text-primary">
                        <strong>Sec 206(4)</strong> {isHindi ? "लाइसेंस जब्ती की शर्तें" : "Impounding conditions & seizure"}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center justify-between pt-2 border-t border-surface-container-highest gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <a
                        href="https://www.indiacode.nic.in"
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-medium flex items-center gap-1 transition-colors"
                      >
                        <span className="material-symbols-outlined text-[14px]">picture_as_pdf</span>
                        <span>{isHindi ? "आधिकारिक राजपत्र PDF" : "Official Gazette PDF"}</span>
                      </a>
                      <button
                        onClick={() => alert(isHindi ? "अधिनियम ऑफलाइन अध्ययन के लिए सहेजा गया।" : "Act bookmarked for offline study.")}
                        className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-medium flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[14px]">bookmark</span>
                        <span>{isHindi ? "बुकमार्क करें" : "Bookmark Act"}</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        href="/browse/motor-vehicles-act-1988"
                        className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-semibold transition-colors flex items-center gap-1"
                      >
                        <span>{isHindi ? "सभी 217 धाराएं देखें" : "View 217 Sections"}</span>
                        <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                      </Link>
                      <Link
                        href="/ask?topic=mva-1988"
                        className="px-3 py-1.5 rounded-lg bg-secondary text-on-secondary font-semibold hover:bg-secondary/90 transition-colors flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
                        <span>{isHindi ? "AI से इस कानून के बारे में पूछें" : "Ask AI About This Law"}</span>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Card 2: Central Motor Vehicles Rules 1989 (CMVR) */}
                <div className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-surface-container-highest text-xs">
                    <div className="flex items-center gap-1.5 font-citation-code text-[11px]">
                      <span className="px-2 py-0.5 rounded bg-surface-container text-primary font-bold">
                        {isHindi ? "अधीनस्थ नियम" : "Subordinate Rules"}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-semibold">
                        {isHindi ? "लागू • संशोधित 2024" : "In Force • Amended 2024"}
                      </span>
                      <span className="px-1.5 py-0.2 rounded bg-tertiary-fixed text-on-tertiary-fixed font-semibold">
                        {isHindi ? "संहिताबद्ध" : "Demo Data • Codified"}
                      </span>
                    </div>
                    <span className="text-on-surface-variant font-citation-code text-[11px]">
                      {isHindi ? "सत्यापित: 02 मई 2025" : "Verified: 02 May 2025"}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-headline-sm text-primary text-base font-bold">
                      {isHindi
                        ? "केंद्रीय मोटर वाहन नियम, 1989 (CMVR)"
                        : "Central Motor Vehicles Rules, 1989 (CMVR)"}
                    </h3>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      Ministry of Road Transport and Highways (MoRTH)
                    </p>
                  </div>

                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {isHindi
                      ? "ड्राइविंग टेस्ट, वाहन फिटनेस प्रमाण पत्र, प्रदूषण नियंत्रण (PUC) मानक, डिजिलॉकर के माध्यम से इलेक्ट्रॉनिक दस्तावेज़ प्रस्तुति की प्रक्रियात्मक संहिता।"
                      : "The technical procedural codex defining driver examination testing, fitness certificates, Pollution Under Control (PUC) standards, electronic document presentation mandates via DigiLocker, and commercial vehicle tracking equipment."}
                  </p>

                  <div className="p-3 rounded-lg bg-surface-container-low border border-surface-container-highest space-y-1 text-xs">
                    <span className="text-[10px] uppercase font-bold text-on-surface-variant block font-label-sm">
                      {isHindi ? "प्रमुख नागरिक संचालन प्रावधान:" : "CRITICAL CITIZEN OPERATIONAL PROVISIONS:"}
                    </span>
                    <div className="space-y-1 font-citation-code text-[11px] text-primary">
                      <div>
                        • <strong>Rule 139</strong> {isHindi ? "डिजिलॉकर / mParivahan डिजिटल मान्यता" : "Digital document parity via DigiLocker / mParivahan"}
                      </div>
                      <div>
                        • <strong>Rule 115</strong> {isHindi ? "उत्सर्जन एवं पीयूसी प्रमाणन प्रोटोकॉल" : "Emission & PUC Certification Protocols"}
                      </div>
                      <div>
                        • <strong>Rule 125</strong> {isHindi ? "सीट बेल्ट, बाल सुरक्षा एवं हेलमेट नियम" : "Safety belts, child restraints & helmets"}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-surface-container-highest text-xs">
                    <span className="font-citation-code text-on-surface-variant">
                      178 {isHindi ? "संहिताबद्ध नियम • 8 अनुसूचियां" : "Codified Rules • 8 Technical Schedules"}
                    </span>
                    <Link
                      href="/ask?q=Central%20Motor%20Vehicles%20Rules%20Rule%20139"
                      className="px-3 py-1.5 rounded-lg bg-secondary text-on-secondary font-semibold hover:bg-secondary/90 transition-colors flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
                      <span>{isHindi ? "AI से CMVR के बारे में पूछें" : "Ask AI About CMVR"}</span>
                    </Link>
                  </div>
                </div>

                {/* Card 3: Bharatiya Nyaya Sanhita 2023 */}
                <div className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-surface-container-highest text-xs">
                    <div className="flex items-center gap-1.5 font-citation-code text-[11px]">
                      <span className="px-2 py-0.5 rounded bg-primary text-on-primary font-bold">
                        {isHindi ? "केंद्रीय आपराधिक संहिता" : "Central Criminal Code"}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-semibold">
                        {isHindi ? "1 जुलाई 2024 से प्रभावी" : "In Force w.e.f. 1 July 2024"}
                      </span>
                      <span className="text-on-surface-variant">Act No. 45 of 2023</span>
                    </div>
                    <span className="text-on-surface-variant font-citation-code text-[11px]">
                      {isHindi ? "सत्यापित: 10 मई 2025" : "Verified: 10 May 2025"}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-headline-sm text-primary text-base font-bold">
                      {isHindi
                        ? "भारतीय न्याय संहिता, 2023 (BNS)"
                        : "Bharatiya Nyaya Sanhita, 2023 (BNS)"}
                    </h3>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      Ministry of Home Affairs / Parliament of India
                    </p>
                  </div>

                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {isHindi
                      ? "औपनिवेशिक भारतीय दंड संहिता (IPC 1860) का स्थान लेने वाली आधुनिक संहिता। लापरवाही से वाहन चलाने (धारा 281 BNS, पूर्व में IPC 279) और सामुदायिक सेवा दंड का प्रावधान।"
                      : "The comprehensive codification replacing the colonial Indian Penal Code, 1860. Features cross-mapped concordance tables for rash and negligent driving (Section 281 BNS, previously Sec 279 IPC) and modern community service penalties."}
                  </p>

                  <div className="p-2.5 rounded-lg bg-surface-container-low font-citation-code text-xs text-on-surface-variant flex items-center justify-between">
                    <span>{isHindi ? "IPC 1860 से BNS 2023 परिवर्तन तालिका सक्रिय:" : "IPC 1860 to BNS 2023 Concordance Active:"}</span>
                    <span className="text-secondary font-bold">IPC Sec 279 → BNS Sec 281</span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-surface-container-highest text-xs">
                    <span className="font-citation-code text-on-surface-variant">
                      358 {isHindi ? "धाराएं • 20 अध्याय" : "Sections • 20 Chapters • Cross-Mapped to IPC 1860"}
                    </span>
                    <Link
                      href="/ask?q=Bharatiya%20Nyaya%20Sanhita%20Section%20281"
                      className="px-3 py-1.5 rounded-lg bg-secondary text-on-secondary font-semibold hover:bg-secondary/90 transition-colors flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
                      <span>{isHindi ? "AI से BNS के बारे में पूछें" : "Ask AI About BNS"}</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Ingestion Request Banner */}
              <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container-highest flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <h4 className="font-bold text-primary mb-0.5">
                    {isHindi
                      ? "कोई राज्य कानून या स्थानीय उप-नियम नहीं मिला?"
                      : "Looking for a state enactment or municipal bye-law not indexed yet?"}
                  </h4>
                  <p className="text-on-surface-variant">
                    {isHindi
                      ? "नागरिक और अधिवक्ता आधिकारिक इंडिया कोड या राज्य राजपत्र लिंक सबमिट कर सकते हैं।"
                      : "Citizens and legal practitioners can submit official India Code or State Gazette URLs for expedited AI parsing and concordance indexing."}
                  </p>
                </div>
                <button
                  onClick={() => alert(isHindi ? "राजपत्र अंतर्ग्रहण फॉर्म: राज्य राजपत्र URL दर्ज करें।" : "Gazette ingestion form: Enter State gazette URL for indexing.")}
                  className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-semibold transition-colors shrink-0 shadow-2xs cursor-pointer"
                >
                  {isHindi ? "अंतर्ग्रहण अनुरोध करें" : "Request Ingestion"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
