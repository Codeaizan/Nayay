"use client";

import { useLanguage } from "@/context/LanguageContext";

interface LanguageSwitcherProps {
  className?: string;
  variant?: "toggle" | "badge" | "select";
}

export function LanguageSwitcher({
  className = "",
  variant = "toggle",
}: LanguageSwitcherProps) {
  const { language, setLanguage, toggleLanguage, isHindi } = useLanguage();

  if (variant === "select") {
    return (
      <div className={`flex items-center bg-surface-container-low rounded-lg px-2.5 py-1 border border-surface-container-highest ${className}`}>
        <span className="material-symbols-outlined text-secondary text-[16px] mr-1.5 shrink-0">
          translate
        </span>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value as "en" | "hi")}
          aria-label="Select language / भाषा चुनें"
          className="bg-transparent font-label-md text-xs text-on-surface font-semibold focus:outline-none cursor-pointer"
        >
          <option value="en">English (EN)</option>
          <option value="hi">हिन्दी (Hindi)</option>
        </select>
      </div>
    );
  }

  if (variant === "badge") {
    return (
      <button
        type="button"
        onClick={toggleLanguage}
        title={isHindi ? "Switch to English" : "हिन्दी में बदलें"}
        aria-label={isHindi ? "Switch to English" : "हिन्दी में बदलें"}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer border ${
          isHindi
            ? "bg-secondary text-on-secondary border-secondary shadow-xs"
            : "bg-surface-container text-primary border-surface-container-highest hover:bg-surface-container-high"
        } ${className}`}
      >
        <span className="material-symbols-outlined text-[15px]">translate</span>
        <span>{isHindi ? "English" : "हिन्दी"}</span>
      </button>
    );
  }

  // Default "toggle" pill: shows [EN | हिं] with the active one highlighted
  return (
    <div
      role="group"
      aria-label="Language selector / भाषा चयन"
      className={`inline-flex items-center rounded-lg bg-surface-container p-0.5 border border-outline-variant/30 text-xs font-semibold shadow-2xs ${className}`}
    >
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all cursor-pointer ${
          language === "en"
            ? "bg-secondary text-on-secondary shadow-xs font-bold"
            : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest"
        }`}
      >
        <span>EN</span>
        <span className="text-[10px] opacity-80 hidden sm:inline">English</span>
      </button>
      <button
        type="button"
        onClick={() => setLanguage("hi")}
        aria-pressed={language === "hi"}
        className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all cursor-pointer ${
          language === "hi"
            ? "bg-secondary text-on-secondary shadow-xs font-bold"
            : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest"
        }`}
      >
        <span className="font-hindi">हिं</span>
        <span className="text-[10px] opacity-80 hidden sm:inline">हिन्दी</span>
      </button>
    </div>
  );
}
