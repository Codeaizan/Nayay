"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export function HomeSearch() {
  const { t, isHindi } = useLanguage();
  const [question, setQuestion] = useState("");
  const prompt = isHindi ? "ट्रैफिक नियम पूछें" : "Ask about traffic rules";
  const examples = isHindi
    ? ["क्या मैं डिजीलॉकर में अपना ड्राइविंग लाइसेंस दिखा सकता हूँ?", "Peeche seat belt lagani zaroori hai kya?"]
    : ["Can I show my driving licence in DigiLocker?", "Peeche seat belt lagani zaroori hai kya?"];

  return (
    <div className="mx-auto max-w-3xl">
      <form action="/ask" className="flex flex-col gap-space-sm rounded-xl bg-surface-container-lowest p-space-sm shadow-lg sm:flex-row sm:items-center">
        <label className="flex w-full items-center gap-space-sm pl-space-sm">
          <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-[24px] text-secondary">search</span>
          <input aria-label={prompt} name="q" type="text" maxLength={1000}
            className="w-full bg-transparent py-space-sm text-sm text-on-surface placeholder:text-outline sm:text-base"
            placeholder={prompt} value={question} onChange={(event) => setQuestion(event.target.value)} />
        </label>
        <button type="submit" className="flex shrink-0 items-center justify-center gap-space-xs rounded-lg bg-secondary px-space-lg py-2.5 text-sm font-semibold text-on-secondary hover:bg-secondary/90">
          <span>{t.hero.askBtn}</span>
          <span aria-hidden="true" className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </button>
      </form>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-space-xs">
        {examples.map((example) => (
          <button key={example} type="button" onClick={() => setQuestion(example)}
            className="rounded-full border border-surface-container-highest bg-surface-container-low px-3 py-1 text-left text-xs text-on-surface hover:bg-surface-container">
            {example}
          </button>
        ))}
      </div>
    </div>
  );
}
