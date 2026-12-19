"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { useLanguage } from "@/context/LanguageContext";
import "./chat.css";

export type Detail = "incident_date" | "document_format";
type AnswerLanguage = "en" | "hi" | "hinglish";
type LanguageChoice = AnswerLanguage | "auto";

type Source = {
  id: string;
  citation: string;
  title: string;
  url: string;
  effective_from: string | null;
  excerpt: string;
  summary: string;
  snapshot_only?: boolean;
};

export type Result = {
  status: "answered" | "needs_context" | "insufficient_evidence";
  language: AnswerLanguage;
  message: string;
  missing: Detail[];
  mode: "model" | "evidence" | null;
  as_of: string | null;
  sources: Source[];
  explanation?: { source_id: string; text: string } | null;
};

type Query = { question: string; language: LanguageChoice } & Partial<Record<Detail, string>>;
type Turn = {
  id: string;
  query: Query;
  userText: string;
} & ({ state: "pending" | "failed" } | { state: "complete"; answer: Result });
type Chat = { id: string; title: string; turns: Turn[] };

export type AnswerLabels = Record<Result["status"] | Detail | "formatPlaceholder" | "digital_validated" |
  "digital_unconfirmed" | "physical" | "sources" | "effectiveFrom" | "asOf" | "evidence", string>;

const text = {
  en: {
    newChat: "New chat", recent: "Recent in this session", title: "What’s your traffic question?",
    description: "Ask about Indian traffic rules in English, Hindi or Hinglish.",
    placeholder: "Ask about Indian traffic rules…", send: "Send", answerLanguage: "Answer language",
    auto: "Auto", search: "Checking the legal sources…", retry: "Retry",
    serviceError: "Couldn’t reach the legal search service.",
    details: "Send details", you: "You", general: "General legal information. Leave out personal identifiers.",
    topics: [
      ["Driving documents", "Can I show my driving licence in DigiLocker?"],
      ["Motorcycle safety", "Does the motorcycle passenger need a helmet?"],
      ["Seat belts", "Do rear-seat passengers need to wear a seat belt?"],
      ["Vehicle insurance", "Is third-party motor insurance mandatory?"],
    ],
  },
  hi: {
    newChat: "नई बातचीत", recent: "इस सत्र की बातचीत", title: "यातायात नियमों पर आपका सवाल क्या है?",
    description: "भारतीय यातायात नियमों के बारे में अंग्रेज़ी, हिन्दी या हिंग्लिश में पूछें।",
    placeholder: "भारतीय यातायात नियमों पर सवाल पूछें…", send: "भेजें", answerLanguage: "जवाब की भाषा",
    auto: "अपने आप", search: "कानूनी स्रोतों की जाँच हो रही है…", retry: "फिर कोशिश करें",
    serviceError: "कानूनी खोज सेवा से संपर्क नहीं हो सका।",
    details: "जानकारी भेजें", you: "आप", general: "सामान्य कानूनी जानकारी। निजी पहचान की जानकारी न लिखें।",
    topics: [
      ["ड्राइविंग दस्तावेज़", "क्या मैं डिजीलॉकर में अपना ड्राइविंग लाइसेंस दिखा सकता हूँ?"],
      ["मोटरसाइकिल सुरक्षा", "क्या मोटरसाइकिल के पीछे बैठने वाले को भी हेलमेट पहनना पड़ता है?"],
      ["सीट बेल्ट", "क्या पिछली सीट पर सीट बेल्ट पहननी पड़ती है?"],
      ["वाहन बीमा", "क्या तृतीय-पक्ष बीमा ज़रूरी है?"],
    ],
  },
};

export function ChatWorkspace({ initialQuestion, answerCopy }: {
  initialQuestion: string;
  answerCopy: Record<AnswerLanguage, AnswerLabels>;
}) {
  const { language, toggleLanguage, t } = useLanguage();
  const ui = text[language];
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draft, setDraft] = useState(initialQuestion);
  const [choice, setChoice] = useState<LanguageChoice>("auto");
  const [showRecent, setShowRecent] = useState(false);
  const input = useRef<HTMLTextAreaElement>(null);
  const scrollArea = useRef<HTMLDivElement>(null);
  const latest = useRef<HTMLDivElement>(null);
  const inFlight = useRef(new Set<string>());
  const chat = chats.find((item) => item.id === activeId);
  const last = chat?.turns.at(-1);
  const busy = last?.state === "pending";

  useEffect(() => {
    if (latest.current) {
      scrollArea.current?.scrollTo({ top: latest.current.offsetTop - 24 });
    }
  }, [activeId, last?.id]);

  useEffect(() => {
    if (!input.current) return;
    input.current.style.height = "auto";
    input.current.style.height = Math.min(input.current.scrollHeight, 156) + "px";
  }, [draft, activeId]);

  async function send(query: Query, userText: string, retryId?: string) {
    const id = activeId ?? crypto.randomUUID();
    if (inFlight.current.has(id)) return;
    inFlight.current.add(id);
    const turn: Turn = { id: retryId ?? crypto.randomUUID(), query, userText, state: "pending" };
    function update(next: Turn) {
      setChats((items) => items.map((item) => item.id === id ? {
        ...item, turns: item.turns.map((previous) => previous.id === turn.id ? next : previous),
      } : item));
    }
    if (retryId) {
      update(turn);
    } else if (activeId) {
      setChats((items) => items.map((item) => item.id === id ? { ...item, turns: [...item.turns, turn] } : item));
    } else {
      setChats((items) => [{ id, title: query.question, turns: [turn] }, ...items]);
      setActiveId(id);
    }
    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(query),
      });
      if (!response.ok) throw new Error("Search failed");
      const answer: Result = await response.json();
      update({ ...turn, state: "complete", answer });
    } catch {
      update({ ...turn, state: "failed" });
    } finally {
      inFlight.current.delete(id);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = draft.trim();
    if (!question || busy) return;
    setDraft("");
    void send({ question, language: choice }, question);
  }

  function handleKeyboard(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  }

  function selectChat(id: string | null) {
    setActiveId(id);
    setDraft("");
    setShowRecent(false);
    input.current?.focus();
  }

  const composer = (
    <form className="ng-chat-composer" onSubmit={submit}>
      <textarea ref={input} aria-label={ui.placeholder} rows={1} maxLength={1000} value={draft}
        placeholder={ui.placeholder} onChange={(event) => setDraft(event.target.value)} onKeyDown={handleKeyboard} />
      <div className="ng-chat-composerBar">
        <label className="ng-chat-language">
          <span>{ui.answerLanguage}</span>
          <select value={choice} onChange={(event) => setChoice(event.target.value as LanguageChoice)}>
            <option value="auto">{ui.auto}</option>
            <option value="en" lang="en">English</option>
            <option value="hi" lang="hi">हिन्दी</option>
            <option value="hinglish" lang="hi-Latn">Hinglish</option>
          </select>
        </label>
        <button type="submit" className="ng-chat-send" disabled={busy || !draft.trim()} aria-label={ui.send} title={ui.send}>
          <span aria-hidden="true">↑</span>
        </button>
      </div>
    </form>
  );

  return (
    <div className="ng-chat-workspace">
      <aside className="ng-chat-rail">
        <div className="ng-chat-railTop">
          <Link href="/" className="ng-chat-brand"><Mark />{t.nav.brandName}</Link>
          <button type="button" className="ng-chat-newChat" onClick={() => selectChat(null)}>
            <span aria-hidden="true">＋</span> {ui.newChat}
          </button>
          {chats.length > 0 && (
            <button type="button" className="ng-chat-recentToggle" aria-expanded={showRecent}
              aria-controls="ask-chat-history" onClick={() => setShowRecent(!showRecent)}>
              {ui.recent} <span aria-hidden="true">⌄</span>
            </button>
          )}
        </div>
        {chats.length > 0 && (
          <nav id="ask-chat-history" aria-label={ui.recent} className="ng-chat-history" data-expanded={showRecent}>
            <p>{ui.recent}</p>
            {chats.map((item) => (
              <button type="button" key={item.id} title={item.title} aria-current={item.id === activeId ? "true" : undefined}
                onClick={() => selectChat(item.id)}>{item.title}</button>
            ))}
          </nav>
        )}
        <div className="ng-chat-railFoot">
          <Link href="/browse">{t.nav.browse} <span aria-hidden="true">↗</span></Link>
          <button type="button" onClick={toggleLanguage} lang={language === "hi" ? "en" : "hi"}>
            {language === "hi" ? "English" : "हिन्दी"}
          </button>
        </div>
      </aside>
      <main className="ng-chat-main">
        {chat ? (
          <>
            <div className="ng-chat-thread" ref={scrollArea} tabIndex={0} aria-label={t.nav.ask}>
              <h1 className="sr-only">{chat.title}</h1>
              <div className="ng-chat-column">
                {chat.turns.map((turn) => (
                  <div className="ng-chat-turn" key={turn.id} ref={turn.id === last?.id ? latest : undefined}>
                    <div className="ng-chat-user"><span className="sr-only">{ui.you} </span>{turn.userText}</div>
                    <div className="ng-chat-reply">
                      <div className="ng-chat-byline"><Mark />{t.nav.brandName}</div>
                      {turn.state === "pending" && <p role="status" className="ng-chat-waiting">{ui.search}</p>}
                      {turn.state === "failed" && (
                        <div role="alert" className="ng-chat-failure">{ui.serviceError}{" "}
                          <button type="button" onClick={() => void send(turn.query, turn.userText, turn.id)}>{ui.retry}</button>
                        </div>
                      )}
                      {turn.state === "complete" && (
                        <Answer answer={turn.answer} labels={answerCopy[turn.answer.language]} sendLabel={ui.details}
                          showDetails={turn.id === last?.id}
                          onDetails={(fields, display) => void send({ ...turn.query, ...fields }, display)} />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="ng-chat-dock">
              <div className="ng-chat-column">{composer}<p className="ng-chat-disclosure">{ui.general}</p></div>
            </div>
          </>
        ) : (
          <div className="ng-chat-empty">
            <div className="ng-chat-column">
              <div className="ng-chat-intro">
                <Mark />
                <h1>{ui.title}</h1>
                <p>{ui.description}</p>
              </div>
              {composer}
              <div className="ng-chat-suggestions">
                {ui.topics.map(([topic, prompt]) => (
                  <button type="button" key={topic} onClick={() => { setDraft(prompt); input.current?.focus(); }}>
                    <strong>{topic}</strong><span>{prompt}</span><i aria-hidden="true">↗</i>
                  </button>
                ))}
              </div>
              <p className="ng-chat-disclosure">{ui.general}</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function Mark() {
  return <span className="ng-chat-mark" aria-hidden="true"><span>⚖</span></span>;
}

function Answer({ answer, labels, sendLabel, showDetails, onDetails }: {
  answer: Result;
  labels: AnswerLabels;
  sendLabel: string;
  showDetails: boolean;
  onDetails: (fields: Partial<Record<Detail, string>>, display: string) => void;
}) {
  const sourcePanel = useRef<HTMLDetailsElement>(null);
  const sourceRows = useRef(new Map<string, HTMLAnchorElement>());
  const explanation = answer.explanation;
  const primary = answer.sources.findIndex((source) => source.id === explanation?.source_id);

  function citation(source: Source, index: number) {
    return <button type="button" className="ng-chat-citation" aria-label={source.citation} title={source.citation}
      onClick={() => {
        if (sourcePanel.current) sourcePanel.current.open = true;
        sourceRows.current.get(source.id)?.focus();
      }}>{index + 1}</button>;
  }

  function submitDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const values: Partial<Record<Detail, string>> = {};
    const display = answer.missing.map((key) => {
      const value = String(fields.get(key) ?? "");
      values[key] = value;
      const label = labels[value as keyof AnswerLabels] ?? value;
      return labels[key] + " — " + label;
    });
    onDetails(values, display.join("\n"));
  }

  return (
    <section className="ng-chat-answer" lang={answer.language === "hinglish" ? "hi-Latn" : answer.language}
      aria-live="polite">
      {answer.status !== "answered" && <h2>{labels[answer.status]}</h2>}
      <p className={answer.status === "answered" ? "ng-chat-answerNote" : undefined}>{answer.message}</p>
      {explanation && primary >= 0 && (
        <p className="ng-chat-lead">{explanation.text} {citation(answer.sources[primary], primary)}</p>
      )}
      {answer.sources.map((source, index) => (
        <div className="my-3" key={source.id}>
          <p>{source.summary} {citation(source, index)}</p>
          {source.snapshot_only && source.excerpt && (
            <blockquote lang="en" className="mt-1 border-l-2 border-emerald-900/20 pl-3 text-sm text-emerald-950/75">{source.excerpt}</blockquote>
          )}
        </div>
      ))}
      {answer.sources.length > 0 && (
        <details ref={sourcePanel} className="ng-chat-sources">
          <summary>{labels.sources} <span>{answer.sources.length}</span></summary>
          <ul>
            {answer.sources.map((source, index) => (
              <li key={source.id}>
                <a ref={(node) => {
                  if (node) sourceRows.current.set(source.id, node);
                  else sourceRows.current.delete(source.id);
                }} href={source.url} lang="en" target="_blank" rel="noreferrer">
                  {index + 1}. {source.citation} <span aria-hidden="true">↗</span>
                </a>
                <p lang="en">{source.title}</p>
                {source.excerpt && <blockquote lang="en">{source.excerpt}</blockquote>}
                {source.effective_from && <small>{labels.effectiveFrom} {source.effective_from}</small>}
              </li>
            ))}
          </ul>
          {answer.as_of && <small>{labels.asOf} {answer.as_of}. {answer.mode === "evidence" && labels.evidence}</small>}
        </details>
      )}
      {showDetails && answer.status === "needs_context" && answer.missing.length > 0 && (
        <form className="ng-chat-followUp" onSubmit={submitDetails}>
          {answer.missing.includes("incident_date") && (
            <label>{labels.incident_date}<input type="date" name="incident_date" required /></label>
          )}
          {answer.missing.includes("document_format") && (
            <label>{labels.document_format}
              <select name="document_format" required defaultValue="">
                <option value="">{labels.formatPlaceholder}</option>
                <option value="digital_validated">{labels.digital_validated}</option>
                <option value="digital_unconfirmed">{labels.digital_unconfirmed}</option>
                <option value="physical">{labels.physical}</option>
              </select>
            </label>
          )}
          <button type="submit">{sendLabel}</button>
        </form>
      )}
    </section>
  );
}
