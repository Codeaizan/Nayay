"use client";

import { useLanguage } from "@/context/LanguageContext";

interface NalsaHelpBannerProps {
  compact?: boolean;
  className?: string;
}

export function NalsaHelpBanner({ compact = false, className = "" }: NalsaHelpBannerProps) {
  const { t } = useLanguage();

  if (compact) {
    return (
      <div className={`p-4 rounded-xl bg-primary text-on-primary shadow-xs space-y-2 text-xs ${className}`}>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary-fixed text-[20px]">
            support_agent
          </span>
          <div>
            <h4 className="font-bold text-white text-xs">{t.nalsa.compactTitle}</h4>
            <span className="text-[10px] text-secondary-fixed font-citation-code">
              ARTICLE 39A CONSTITUTIONAL MANDATE
            </span>
          </div>
        </div>
        <p className="text-on-primary-container text-[11px] leading-relaxed">
          {t.nalsa.compactDesc}
        </p>
        <div className="pt-2 border-t border-white/10 flex items-center justify-between">
          <a
            href="tel:15100"
            className="px-3 py-1.5 rounded-lg bg-secondary text-on-secondary font-bold text-xs hover:bg-secondary/90 transition-colors"
          >
            {t.nalsa.freeTollFree}
          </a>
          <a
            href="https://nalsa.gov.in"
            target="_blank"
            rel="noreferrer"
            className="text-[11px] text-secondary-fixed hover:underline flex items-center gap-1"
          >
            <span>{t.nalsa.portalLink}</span>
            <span className="material-symbols-outlined text-[12px]">open_in_new</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={`rounded-2xl bg-primary text-on-primary p-space-xl shadow-lg flex flex-col md:flex-row items-center justify-between gap-6 ${className}`}>
      <div className="max-w-xl">
        <div className="inline-flex items-center gap-1 text-xs text-on-primary-container font-citation-code uppercase tracking-wider mb-2">
          <span className="material-symbols-outlined text-[16px] text-secondary-fixed">balance</span>
          <span>{t.nalsa.tag}</span>
        </div>
        <h3 className="font-headline-lg text-2xl font-bold mb-2">
          {t.nalsa.title}
        </h3>
        <p className="text-xs text-on-primary-container leading-relaxed">
          {t.nalsa.description}
        </p>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
        <div className="bg-primary-container/80 p-3 rounded-xl border border-white/10 text-center sm:text-left">
          <span className="text-[10px] text-on-primary-container uppercase font-semibold block">
            {t.nalsa.helplineTitle}
          </span>
          <a
            href="tel:15100"
            className="text-2xl font-bold text-secondary-fixed font-citation-code hover:underline"
          >
            {t.nalsa.helplinePhone}
          </a>
          <span className="text-[10px] text-on-primary-container block">{t.nalsa.helplineSub}</span>
        </div>
        <a
          href="https://nalsa.gov.in"
          target="_blank"
          rel="noreferrer"
          className="px-space-lg py-3 rounded-xl bg-secondary text-on-secondary font-semibold text-sm hover:bg-secondary/90 transition-colors shadow-xs flex items-center gap-1.5"
        >
          <span>{t.nalsa.applyBtn}</span>
          <span className="material-symbols-outlined text-[16px]">open_in_new</span>
        </a>
      </div>
    </div>
  );
}
