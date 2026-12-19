"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

interface DocketHeaderProps {
  docketNumber: string;
  topic?: string;
  jurisdiction?: string;
  enacted?: string;
  badge?: string;
  timestamp?: string;
  question: string;
  backHref?: string;
  backLabel?: string;
}

export function DocketHeader({
  docketNumber,
  topic,
  jurisdiction,
  enacted,
  badge = "SAMPLE EDUCATIONAL CONTENT",
  timestamp,
  question,
  backHref,
  backLabel,
}: DocketHeaderProps) {
  const { t, isHindi } = useLanguage();

  return (
    <div className="space-y-4">
      {backHref && (
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-1.5 text-on-surface-variant font-label-md">
            <Link href="/ask" className="hover:text-primary transition-colors">
              {t.nav.ask}
            </Link>
            <span className="text-outline">/</span>
            <span className="text-on-surface">{t.common.docket}</span>
            <span className="text-outline">/</span>
            <span className="text-secondary font-semibold">{topic || docketNumber}</span>
          </div>
          <Link
            href={backHref}
            className="text-secondary font-semibold hover:underline flex items-center gap-1 text-xs"
          >
            <span className="material-symbols-outlined text-[14px]">arrow_back</span>
            <span>{backLabel || t.common.back}</span>
          </Link>
        </div>
      )}

      <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2 font-citation-code">
            <span className="px-2 py-0.5 rounded bg-surface-container text-primary font-bold">
              {t.common.docket} #{docketNumber}
            </span>
            {jurisdiction && (
              <>
                <span className="text-outline-variant">•</span>
                <span className="text-on-surface-variant">
                  {t.common.jurisdiction}: {jurisdiction}
                </span>
              </>
            )}
            {enacted && (
              <>
                <span className="text-outline-variant">•</span>
                <span className="text-on-surface-variant">
                  {t.common.enacted}: {enacted}
                </span>
              </>
            )}
            {timestamp && (
              <>
                <span className="text-outline-variant">•</span>
                <span className="text-on-surface-variant">{timestamp}</span>
              </>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-semibold text-[11px]">
              {t.common.verifiedGrounded}
            </span>
            <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant text-[11px] font-citation-code">
              {badge}
            </span>
          </div>
        </div>

        <div>
          <span className="text-[10px] uppercase font-semibold text-on-surface-variant font-label-sm block">
            {t.common.citizenInquiry}
          </span>
          <h1 className="font-headline-sm text-primary text-base sm:text-lg font-bold mt-0.5">
            &quot;{question}&quot;
          </h1>
        </div>
      </div>
    </div>
  );
}
