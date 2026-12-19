"use client";

import { useLanguage } from "@/context/LanguageContext";

interface PrintButtonProps {
  label?: string;
  className?: string;
}

export function PrintButton({
  label,
  className = "px-2.5 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-medium transition-colors flex items-center gap-1 cursor-pointer text-xs",
}: PrintButtonProps) {
  const { t } = useLanguage();
  const displayLabel = label || t.common.print;

  return (
    <button
      onClick={() => window.print()}
      className={className}
      type="button"
      title={displayLabel}
    >
      <span className="material-symbols-outlined text-[14px]">print</span>
      <span>{displayLabel}</span>
    </button>
  );
}
