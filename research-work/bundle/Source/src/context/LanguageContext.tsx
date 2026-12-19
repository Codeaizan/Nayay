"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { translations, Language, TranslationSchema } from "@/lib/translations";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: TranslationSchema;
  isHindi: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = "nyayaguide_locale";
const LOCALE_CHANGE = "nyayaguide:locale";
let temporaryLanguage: Language | undefined;

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(LOCALE_CHANGE, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(LOCALE_CHANGE, onChange);
  };
}

function getLanguage(): Language {
  if (temporaryLanguage) return temporaryLanguage;
  try {
    return localStorage.getItem(STORAGE_KEY) === "hi" ? "hi" : "en";
  } catch {
    return "en";
  }
}

function getServerLanguage(): Language {
  return "en";
}

function setLanguage(lang: Language) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
    temporaryLanguage = undefined;
  } catch {
    temporaryLanguage = lang;
  }
  window.dispatchEvent(new Event(LOCALE_CHANGE));
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(subscribe, getLanguage, getServerLanguage);
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    const nextLang = language === "en" ? "hi" : "en";
    setLanguage(nextLang);
  };

  const currentTranslations = translations[language] || translations.en;

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t: currentTranslations,
        isHindi: language === "hi",
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) {
    // Fallback for SSR or usage outside provider
    return {
      language: "en",
      setLanguage: () => {},
      toggleLanguage: () => {},
      t: translations.en,
      isHindi: false,
    };
  }
  return context;
}
