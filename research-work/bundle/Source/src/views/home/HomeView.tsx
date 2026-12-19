"use client";

import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HomeSearch } from "@/components/home/HomeSearch";
import { NalsaHelpBanner } from "@/components/ui/NalsaHelpBanner";
import { StatutoryQuote } from "@/components/ui/StatutoryQuote";
import { useLanguage } from "@/context/LanguageContext";

export function HomeView() {
  const { t, isHindi } = useLanguage();

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />

      <main className="w-full pt-24 bg-surface min-h-screen flex-1">
        <div className="flex flex-col w-full">
          {/* Subtle Civic Ambient Accents */}
          <div className="relative w-full overflow-hidden">
            <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[980px] h-[480px] bg-gradient-to-b from-primary-fixed/25 via-secondary-fixed/20 to-transparent blur-3xl pointer-events-none -z-10" />
            <div className="absolute top-80 -right-24 w-80 h-80 bg-secondary-container/30 rounded-full blur-2xl pointer-events-none -z-10" />

            {/* HERO SECTION */}
            <section className="max-w-6xl mx-auto px-gutter pt-space-xl pb-space-2xl text-center">
              {/* Main Headline */}
              <h1 className="font-headline-xl text-primary max-w-4xl mx-auto tracking-tight mb-space-md text-3xl sm:text-5xl font-bold leading-tight">
                {t.hero.titlePre}{" "}
                <span className="relative inline-block text-on-tertiary-container drop-shadow-xs">
                  {t.hero.titleHighlight}
                  <svg
                    className="absolute -bottom-2 left-0 w-full h-2 text-on-tertiary-container/30"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 200 8"
                  >
                    <path
                      d="M0 7C50 1 150 1 200 7"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="3"
                    />
                  </svg>
                </span>
              </h1>
              <p className="font-body text-on-surface-variant max-w-2xl mx-auto mb-space-xl text-sm sm:text-base leading-relaxed">
                {isHindi
                  ? "ड्राइविंग दस्तावेज़, हेलमेट और सीट बेल्ट के केंद्रीय नियम समझें। जवाब अंग्रेज़ी, हिन्दी या हिंग्लिश में पढ़ें, साथ में आधिकारिक स्रोत देखें।"
                  : "Understand central rules for driving documents, helmets, and seat belts. Get answers with official sources in English, Hindi, or Hinglish."}
              </p>

              {/* Modularized Interactive Client Search Component */}
              <HomeSearch />
            </section>

            {/* POPULAR LEGAL TOPICS & PROVISIONS */}
            <section className="max-w-6xl mx-auto px-gutter mb-space-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-space-lg gap-3">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-secondary uppercase tracking-widest mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    {t.topics.tag}
                  </div>
                  <h2 className="font-headline-lg text-primary text-2xl font-bold">
                    {t.topics.title}
                  </h2>
                  <p className="font-body text-on-surface-variant text-sm mt-0.5">
                    {t.topics.subtitle}
                  </p>
                </div>
                <Link
                  href="/browse"
                  className="font-label-md text-secondary font-semibold hover:underline flex items-center gap-1 text-sm shrink-0"
                >
                  <span>{t.topics.browseAll}</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {t.topics.items.map((topic, i) => (
                  <Link
                    key={i}
                    href={topic.href}
                    className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/30 hover:border-secondary hover:shadow-md transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary mb-3 group-hover:bg-secondary-container transition-colors">
                        <span className="material-symbols-outlined text-[20px]">
                          {topic.icon}
                        </span>
                      </div>
                      <span className="font-label-sm font-citation-code text-on-surface-variant text-[11px] uppercase tracking-wide block mb-1">
                        {topic.title}
                      </span>
                      <h3 className="font-headline-sm text-primary text-base font-semibold mb-2 leading-snug">
                        {topic.subtitle}
                      </h3>
                      <p className="font-body text-on-surface-variant text-xs leading-relaxed mb-4">
                        {topic.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-surface-container-highest flex items-center justify-between font-citation-code text-xs text-secondary font-medium">
                      <span>{topic.sectionRef}</span>
                      <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                        chevron_right
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* DUAL VERIFICATION ENGINE (Transparent Legal Clarity) */}
            <section className="max-w-6xl mx-auto px-gutter mb-space-2xl">
              <div className="p-space-xl rounded-2xl bg-gradient-to-br from-surface-container-low to-surface-container border border-outline-variant/30 shadow-xs">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 space-y-4">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-highest text-primary font-citation-code text-xs">
                      <span className="material-symbols-outlined text-[14px] text-secondary">
                        verified
                      </span>
                      <span>{t.dualEngine.tag}</span>
                    </div>
                    <h2 className="font-headline-lg text-primary text-2xl sm:text-3xl font-bold">
                      {t.dualEngine.title}
                    </h2>
                    <p className="font-body text-on-surface-variant text-sm leading-relaxed">
                      {t.dualEngine.description}
                    </p>
                    <div className="space-y-2 pt-2">
                      <div className="flex items-center gap-2 text-xs text-on-surface">
                        <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                        <span>{t.dualEngine.bullet1}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-on-surface">
                        <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                        <span>{t.dualEngine.bullet2}</span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-md border border-outline-variant/30">
                      <div className="flex items-center justify-between pb-3 border-b border-surface-container-highest mb-3 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
                          <span className="font-citation-code text-primary font-medium">
                            {t.dualEngine.sampleRuleRef}
                          </span>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-sm uppercase font-semibold text-[10px]">
                          {t.dualEngine.sampleBadge}
                        </span>
                      </div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1 font-label-sm">
                        {t.dualEngine.plainLangHeading}
                      </div>
                      <p className="text-xs text-on-surface mb-3 leading-relaxed">
                        {t.dualEngine.plainLangText}
                      </p>

                      <StatutoryQuote
                        title={t.dualEngine.codifiedHeading}
                        reference={t.dualEngine.codifiedRef}
                        footerLeft={t.dualEngine.codifiedRule}
                        footerRight={t.dualEngine.codifiedGazette}
                      >
                        {t.dualEngine.codifiedQuote}
                      </StatutoryQuote>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="max-w-6xl mx-auto px-gutter mb-space-2xl">
              <div className="text-center mb-space-xl">
                <span className="font-label-sm uppercase tracking-widest text-secondary font-semibold text-xs block mb-1">
                  • {t.howItWorks.tag} •
                </span>
                <h2 className="font-headline-lg text-primary text-2xl sm:text-3xl font-bold">
                  {t.howItWorks.title}
                </h2>
                <p className="font-body text-on-surface-variant text-sm mt-1">
                  {t.howItWorks.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {t.howItWorks.steps.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container font-headline-sm text-xs font-bold flex items-center justify-center">
                          {step.step}
                        </span>
                        <span className="material-symbols-outlined text-secondary text-[22px]">
                          {step.icon}
                        </span>
                      </div>
                      <h3 className="font-headline-sm text-primary text-lg font-bold mb-2">
                        {step.title}
                      </h3>
                      <p className="font-body text-on-surface-variant text-xs leading-relaxed mb-4">
                        {step.description}
                      </p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-surface-container-low text-xs border border-surface-container-highest">
                      <span className="text-[10px] uppercase font-semibold text-on-surface-variant block mb-0.5">
                        {step.exampleLabel}
                      </span>
                      <span className="font-citation-code text-primary font-medium text-[11px]">
                        {step.exampleText}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* WHY NYAYAGUIDE */}
            <section className="max-w-6xl mx-auto px-gutter mb-space-2xl">
              <div className="text-center mb-space-lg">
                <span className="font-label-sm uppercase tracking-widest text-secondary font-semibold text-xs block mb-1">
                  • {t.whyUs.tag} •
                </span>
                <h2 className="font-headline-lg text-primary text-2xl font-bold">
                  {t.whyUs.title}
                </h2>
                <p className="font-body text-on-surface-variant text-sm mt-1">
                  {t.whyUs.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {t.whyUs.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-space-md rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs"
                  >
                    <div className="w-9 h-9 rounded-lg bg-primary-container text-on-primary flex items-center justify-center mb-3">
                      <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                    </div>
                    <h3 className="font-headline-sm text-primary text-base font-semibold mb-1">
                      {item.title}
                    </h3>
                    <p className="font-body text-on-surface-variant text-xs leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* NALSA LEGAL AID BANNER */}
            <section className="max-w-6xl mx-auto px-gutter mb-space-2xl">
              <NalsaHelpBanner />
            </section>

            {/* BROWSE BY CITIZEN SCENARIO */}
            <section className="max-w-6xl mx-auto px-gutter mb-space-2xl">
              <div className="mb-space-lg">
                <h2 className="font-headline-lg text-primary text-2xl font-bold">
                  {t.scenarios.title}
                </h2>
                <p className="font-body text-on-surface-variant text-sm mt-0.5">
                  {t.scenarios.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {t.scenarios.items.map((scen, idx) => (
                  <Link
                    key={idx}
                    href={scen.href}
                    className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/30 hover:border-secondary hover:shadow-md transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="material-symbols-outlined text-secondary text-[20px]">
                          {scen.icon}
                        </span>
                        <span className="font-label-sm font-semibold uppercase text-secondary text-xs">
                          {scen.domain}
                        </span>
                      </div>
                      <h3 className="font-headline-sm text-primary text-lg font-semibold mb-2 group-hover:text-secondary transition-colors">
                        {scen.title}
                      </h3>
                      <p className="font-body text-on-surface-variant text-xs leading-relaxed mb-4">
                        {scen.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-surface-container-highest flex items-center justify-between text-xs">
                      <span className="font-citation-code text-on-surface-variant">
                        {scen.sectionRef}
                      </span>
                      <span className="font-semibold text-secondary flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                        {t.scenarios.readProcedure}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
