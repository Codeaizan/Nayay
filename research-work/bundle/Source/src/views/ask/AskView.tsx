"use client";

import { useState, type FormEvent } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { useLanguage } from "@/context/LanguageContext";

type Detail = "incident_date" | "document_format";
type AnswerLanguage = "en" | "hi" | "hinglish";
type LanguageChoice = AnswerLanguage | "auto";

type Source = {
  id: string;
  citation: string;
  title: string;
  url: string;
  jurisdiction: string;
  effective_from: string | null;
  excerpt: string;
  summary: string;
};

type Result = {
  status: "answered" | "needs_context" | "insufficient_evidence";
  language: AnswerLanguage;
  message: string;
  missing: Detail[];
  mode: "model" | "evidence" | null;
  as_of: string | null;
  sources: Source[];
};

const copy = {
  en: {
    description: "Ask about driving documents, motorcycle helmets, or seat belts in English, Hindi, or Hinglish.",
    question: "Your question",
    placeholder: "Can I show a driving licence from DigiLocker during a traffic stop?",
    examples: [
      "Can I show my driving licence in DigiLocker?",
      "Does the motorcycle passenger need a helmet?",
      "Peeche seat belt lagani zaroori hai kya?",
      "Traffic police took my driving licence. What rule applies?",
      "What is the fine for jumping a red light?",
    ],
    answerLanguage: "Answer language",
    matchQuestion: "Match my question",
    ask: "Find the rule",
    searching: "Checking the indexed sources…",
    answered: "Answer",
    needs_context: "More details needed",
    insufficient_evidence: "Insufficient evidence",
    incident_date: "Date of the incident",
    document_format: "How was the document shown?",
    formatPlaceholder: "Select a document format",
    digital_validated: "Electronic document, validated by the officer",
    digital_unconfirmed: "Electronic document, validation unknown or incomplete",
    physical: "Physical document only",
    unavailable: "The legal search service is unavailable. Try again once it is running.",
    sources: "Sources used",
    effectiveFrom: "Effective from",
    asOf: "Date assessed",
    evidence: "Showing source summaries directly.",
    general: "Please leave out licence numbers and other personal identifiers.",
  },
  hi: {
    description: "ड्राइविंग दस्तावेज़, मोटरसाइकिल हेलमेट या सीट बेल्ट के नियम अंग्रेज़ी, हिन्दी या हिंग्लिश में पूछें।",
    question: "आपका सवाल",
    placeholder: "क्या मैं ट्रैफिक जाँच के दौरान डिजीलॉकर का ड्राइविंग लाइसेंस दिखा सकता हूँ?",
    examples: [
      "क्या मैं डिजीलॉकर में अपना ड्राइविंग लाइसेंस दिखा सकता हूँ?",
      "क्या मोटरसाइकिल पर पीछे बैठने वाले को भी हेलमेट पहनना पड़ता है?",
      "Peeche seat belt lagani zaroori hai kya?",
      "ट्रैफिक पुलिस ने मेरा ड्राइविंग लाइसेंस जब्त किया। कौन सा नियम लागू है?",
      "लाल बत्ती पार करने का जुर्माना क्या है?",
    ],
    answerLanguage: "जवाब की भाषा",
    matchQuestion: "सवाल की भाषा",
    ask: "नियम खोजें",
    searching: "सूचीबद्ध स्रोतों की जाँच हो रही है…",
    answered: "जवाब",
    needs_context: "और जानकारी चाहिए",
    insufficient_evidence: "पर्याप्त स्रोत नहीं मिले",
    incident_date: "घटना की तारीख",
    document_format: "दस्तावेज़ कैसे दिखाया गया था?",
    formatPlaceholder: "दस्तावेज़ का रूप चुनें",
    digital_validated: "इलेक्ट्रॉनिक दस्तावेज़, अधिकारी ने जाँच की",
    digital_unconfirmed: "इलेक्ट्रॉनिक दस्तावेज़, जाँच अधूरी या अज्ञात है",
    physical: "केवल भौतिक दस्तावेज़",
    unavailable: "कानूनी खोज सेवा उपलब्ध नहीं है। सेवा चालू होने पर फिर कोशिश करें।",
    sources: "इस्तेमाल किए गए स्रोत",
    effectiveFrom: "इस तारीख से प्रभावी",
    asOf: "जिस तारीख के आधार पर जाँच हुई",
    evidence: "स्रोतों के सारांश सीधे दिखाए जा रहे हैं।",
    general: "कृपया लाइसेंस नंबर या अन्य निजी पहचान की जानकारी न लिखें।",
  },
  hinglish: {
    answered: "Jawaab",
    needs_context: "Aur details chahiye",
    insufficient_evidence: "Kaafi sources nahi mile",
    incident_date: "Incident ki date",
    document_format: "Document kaise dikhaya gaya tha?",
    formatPlaceholder: "Document ka format chunen",
    digital_validated: "Electronic document, officer ne verify kiya",
    digital_unconfirmed: "Electronic document, verification confirm nahi hai",
    physical: "Sirf paper document",
    sources: "Is jawaab ke sources",
    effectiveFrom: "Is date se lagu",
    asOf: "Is date ke liye check kiya",
    evidence: "Source summaries seedhe dikhayi ja rahi hain.",
  },
};

const fieldClass = "block w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-secondary";

export function AskView({ initialQuestion }: { initialQuestion: string }) {
  const { language, t } = useLanguage();
  const labels = copy[language];
  const [question, setQuestion] = useState(initialQuestion);
  const [answerChoice, setAnswerChoice] = useState<LanguageChoice>("auto");
  const [details, setDetails] = useState<Detail[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const answerLabels = copy[result?.language ?? language];
  const answerLang = result?.language === "hinglish" ? "hi-Latn" : result?.language;
  const [searching, setSearching] = useState(false);
  const [failed, setFailed] = useState(false);

  function changeQuestion(text: string) {
    setQuestion(text);
    setResult(null);
    setFailed(false);
    setDetails([]);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!question.trim() || searching) return;

    const fields = new FormData(event.currentTarget);
    setSearching(true);
    setResult(null);
    setFailed(false);
    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          language: answerChoice,
          incident_date: fields.get("incident_date") || null,
          document_format: fields.get("document_format") || null,
        }),
      });
      if (!response.ok) throw new Error("Search failed");

      const answer: Result = await response.json();
      setResult(answer);
      setDetails((previous) => [...new Set([...previous, ...answer.missing])]);
    } catch {
      setFailed(true);
    } finally {
      setSearching(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Header />
      <main className="mx-auto w-full max-w-4xl flex-1 px-gutter pb-16 pt-32">
        <div className="mb-6">
          <h1 className="font-headline-xl text-3xl font-bold tracking-tight text-primary">{t.nav.ask}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-on-surface-variant">{labels.description}</p>
        </div>

        <form onSubmit={submit} className="space-y-4 rounded-xl border border-outline-variant/50 bg-surface-container-lowest p-5 shadow-xs">
          <label htmlFor="traffic-question" className="block text-sm font-semibold text-primary">{labels.question}</label>
          <textarea
            id="traffic-question"
            rows={4}
            maxLength={1000}
            required
            disabled={searching}
            className={fieldClass}
            value={question}
            onChange={(event) => changeQuestion(event.target.value)}
            placeholder={labels.placeholder}
          />
          <label className="block max-w-xs space-y-2 text-sm font-semibold text-primary">
            <span>{labels.answerLanguage}</span>
            <select className={fieldClass} value={answerChoice} disabled={searching}
              onChange={(event) => {
                setAnswerChoice(event.target.value as LanguageChoice);
                setResult(null);
              }}>
              <option value="auto">{labels.matchQuestion}</option>
              <option value="en" lang="en">English</option>
              <option value="hi" lang="hi">हिन्दी</option>
              <option value="hinglish" lang="hi-Latn">Hinglish (Roman Hindi)</option>
            </select>
          </label>
          {details.length > 0 && (
            <div lang={answerLang} className="grid gap-4 sm:grid-cols-2">
              {details.includes("incident_date") && (
                <label className="space-y-2 text-sm font-semibold text-primary">
                  <span>{answerLabels.incident_date}</span>
                  <input type="date" name="incident_date" required disabled={searching} className={fieldClass} />
                </label>
              )}
              {details.includes("document_format") && (
                <label className="space-y-2 text-sm font-semibold text-primary">
                  <span>{answerLabels.document_format}</span>
                  <select name="document_format" required disabled={searching} className={fieldClass} defaultValue="">
                    <option value="">{answerLabels.formatPlaceholder}</option>
                    <option value="digital_validated">{answerLabels.digital_validated}</option>
                    <option value="digital_unconfirmed">{answerLabels.digital_unconfirmed}</option>
                    <option value="physical">{answerLabels.physical}</option>
                  </select>
                </label>
              )}
            </div>
          )}
          <p className="text-xs leading-relaxed text-on-surface-variant">{labels.general}</p>
          <button type="submit" disabled={searching || !question.trim()}
            className="rounded-lg bg-secondary px-4 py-2 text-sm font-semibold text-on-secondary disabled:opacity-60">
            {labels.ask}
          </button>
          {searching && <p role="status" className="text-sm text-on-surface-variant">{labels.searching}</p>}
        </form>

        <div className="mt-4 flex flex-wrap gap-2">
          {labels.examples.map((example) => (
            <button type="button" key={example} disabled={searching} onClick={() => changeQuestion(example)}
              className="rounded-full border border-outline-variant/50 bg-surface-container-low px-3 py-1.5 text-left text-xs text-primary hover:border-secondary">
              {example}
            </button>
          ))}
        </div>

        {failed && <p className="mt-6 rounded-lg bg-error-container p-4 text-sm text-on-error-container" role="alert">{labels.unavailable}</p>}
        {result && (
          <section lang={answerLang} aria-live="polite" className="mt-6 rounded-xl border border-outline-variant/50 bg-surface-container-lowest p-5">
            <h2 className="text-lg font-bold text-primary">{answerLabels[result.status]}</h2>
            <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">{result.message}</p>
            {result.status === "answered" && (
              <>
                <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-on-surface">
                  {result.sources.map((source, index) => (
                    <li key={source.id}>
                      {source.summary}{" "}
                      <a className="font-semibold text-secondary underline" href={"#source-" + source.id} aria-label={source.citation}>
                        [{index + 1}]
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-on-surface-variant">
                  {answerLabels.asOf} {result.as_of}. {result.mode === "evidence" && answerLabels.evidence}
                </p>
                <h3 id="sources" className="mt-6 scroll-mt-28 text-base font-bold text-primary">{answerLabels.sources}</h3>
                <ol className="mt-3 space-y-3">
                  {result.sources.map((source, index) => (
                    <li className="scroll-mt-28 rounded-lg border border-outline-variant/40 p-3 text-sm" id={"source-" + source.id} key={source.id}>
                      <strong lang="en" className="text-primary">[{index + 1}] {source.title}</strong>
                      <p lang="en" className="mt-1">
                        <a className="text-secondary underline" href={source.url} target="_blank" rel="noreferrer">{source.citation}</a>
                      </p>
                      {source.excerpt && <blockquote lang="en" className="mt-2 border-l-2 border-secondary pl-3">{source.excerpt}</blockquote>}
                      {source.effective_from && <p className="mt-2 text-xs text-on-surface-variant">{answerLabels.effectiveFrom} {source.effective_from}</p>}
                    </li>
                  ))}
                </ol>
              </>
            )}
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
