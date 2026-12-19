"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

interface CopyButtonProps {
  textToCopy: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}

export function CopyButton({
  textToCopy,
  label,
  copiedLabel,
  className = "px-2.5 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-medium transition-colors flex items-center gap-1 cursor-pointer text-xs",
}: CopyButtonProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const displayLabel = label || t.common.copy;
  const displayCopiedLabel = copiedLabel || t.common.copied;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button onClick={handleCopy} className={className} type="button" title={displayLabel}>
      <span className="material-symbols-outlined text-[14px]">
        {copied ? "check" : "content_copy"}
      </span>
      <span>{copied ? displayCopiedLabel : displayLabel}</span>
    </button>
  );
}
