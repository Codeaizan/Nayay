"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";

type Row = {
  id: string; title: string; citation: string; url: string; jurisdiction: string; instrument: string;
  kind: string; number: string; effective_from: string | null; effective_to: string | null; en: string;
  snapshot_only?: boolean;
  excerpt?: string;
};
type Coverage = { name: string; count: number; url: string };
type Provision = { key: string; title: string; page: number; text: string };
type Library = { rows: Row[]; coverage: Coverage[] };
type Draft = { draftId: string; provisions: Provision[] };

const field = "block w-full rounded-lg border border-emerald-900/20 bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-emerald-700";
const action = "rounded-lg bg-emerald-900 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-50";
const panel = "rounded-2xl border border-emerald-900/15 bg-white p-5 shadow-sm sm:p-6";
const order = ["section", "rule", "regulation", "guidance"];
const numeric = new Intl.Collator("en", { numeric: true });
const central = "India (central)";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="space-y-1.5 text-sm font-semibold">{label}{children}</label>;
}

function instrumentKey(value: string) {
  const key = value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (key === "the-motor-vehicles-act-1988" || key === "motor-vehicle-act-1988") return "motor-vehicles-act-1988";
  return key === "the-central-motor-vehicles-rules-1989" ? key.slice(4) : key;
}

function sortRows(rows: Row[]) {
  return [...rows].sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind) ||
    numeric.compare(a.number, b.number) || (a.effective_from ?? "").localeCompare(b.effective_from ?? "") ||
    a.title.localeCompare(b.title));
}

export function CorpusDashboard({ endpoint, authenticated }: { endpoint: string; authenticated: boolean }) {
  const [signedIn, setSignedIn] = useState(authenticated);
  const [library, setLibrary] = useState<Library | null>(null);
  const [tab, setTab] = useState<"library" | "import" | "coverage">("library");
  const [filter, setFilter] = useState("");
  const [jurisdiction, setJurisdiction] = useState(central);
  const [instrument, setInstrument] = useState("");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [failure, setFailure] = useState("");

  useEffect(() => {
    if (!signedIn) return;
    const abort = new AbortController();
    fetch(endpoint + "/library", { cache: "no-store", signal: abort.signal }).then(async (response) => {
      if (response.status === 401) { setSignedIn(false); return; }
      if (!response.ok) throw new Error("The corpus could not be loaded.");
      setLibrary(await response.json());
    }).catch((error) => { if (!abort.signal.aborted) setFailure(error.message); });
    return () => abort.abort();
  }, [signedIn, endpoint]);

  async function request(path: string, init?: RequestInit) {
    const response = await fetch(endpoint + "/" + path, { cache: "no-store", ...init });
    const result = await response.json();
    if (response.status === 401 && path !== "login") { setLibrary(null); setDraft(null); setSignedIn(false); }
    if (!response.ok) throw new Error(typeof result.detail === "string" ? result.detail : "The request could not be completed.");
    return result;
  }

  async function perform(work: () => Promise<void>) {
    if (busy) return;
    setBusy(true);
    setMessage("");
    setFailure("");
    try { await work(); } catch (error) {
      setFailure(error instanceof Error ? error.message : "The request could not be completed.");
    } finally { setBusy(false); }
  }

  function json(data: unknown): RequestInit {
    return { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) };
  }

  function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const credentials = Object.fromEntries(new FormData(event.currentTarget));
    void perform(async () => { await request("login", json(credentials)); setSignedIn(true); });
  }

  function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const file = fields.get("pdf");
    if (!(file instanceof File) || !file.size || file.size > 20 * 1024 ** 2) {
      setFailure("Choose a PDF up to 20 MB.");
      return;
    }
    const parameters = new URLSearchParams();
    for (const key of ["first", "last", "kind"]) parameters.set(key, String(fields.get(key)));
    void perform(async () => {
      const result = await request("extract?" + parameters, {
        method: "POST", body: file, headers: { "Content-Type": "application/pdf" },
      });
      setDraft(result);
      setMessage("Review the extracted provisions before publishing.");
    });
  }

  function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    if (!draft) return;
    const approved = Object.fromEntries(draft.provisions.filter(({ key }) => fields.has(key + "-approved")).map(({ key }) => {
      const value = (suffix: string) => String(fields.get(key + "-" + suffix) ?? "").trim();
      return [key, {
        reviewed: true, instrument: value("instrument") || instrument, effective_from: value("start"),
        effective_to: value("end") || null, en: value("en"), hi: value("hi"), hinglish: value("hinglish"),
        aliases: value("aliases").split("\n").map((alias) => alias.trim()).filter(Boolean), duplicate: value("duplicate"),
      }];
    }));
    if (!Object.keys(approved).length) { setFailure("Approve at least one provision."); return; }
    const slug = instrumentKey(instrument).slice(0, 80);
    void perform(async () => {
      const result = await request("publish", json({
        draftId: draft.draftId, slug, instrument, jurisdiction, kind: "section", url: fields.get("url"), approved,
      }));
      setDraft(null);
      setLibrary(await request("library"));
      setMessage(`Published ${result.published} · Skipped ${result.skipped.length}${result.skipped.length ? " (" + result.skipped.join(", ") + ")" : ""}`);
    });
  }

  if (!signedIn) {
    return <main className="grid min-h-screen place-items-center bg-[#edf4ed] px-4">
      <form className={panel + " w-full max-w-sm space-y-4"} onSubmit={login}>
        <p className="text-sm font-semibold text-emerald-800">NyayaGuide</p>
        <h1 className="font-headline-lg text-emerald-950">Administrator sign-in</h1>
        <Field label="Username"><input className={field} name="username" autoComplete="username" required /></Field>
        <Field label="Password"><input className={field} name="password" type="password" autoComplete="current-password" required /></Field>
        {failure && <p role="alert" className="text-sm text-red-800">{failure}</p>}
        <button className={action + " w-full"} disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      </form>
    </main>;
  }

  const rows = (library?.rows ?? []).filter((row) =>
    [row.title, row.citation, row.jurisdiction, row.instrument].join(" ").toLowerCase().includes(filter.trim().toLowerCase()));
  const scopes = [...new Set(rows.map((row) => row.jurisdiction))].sort((a, b) =>
    a === central ? -1 : b === central ? 1 : a.localeCompare(b));
  return (
    <main className="min-h-screen bg-[#f4f8f1] text-emerald-950">
      <header className="bg-[#16372e] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-6">
          <div><p className="text-xs font-semibold text-emerald-200">NyayaGuide</p><h1 className="font-headline-lg">Corpus administration</h1></div>
          <button className="rounded-lg border border-white/35 px-3 py-2 text-sm" type="button" disabled={busy}
            onClick={() => void perform(async () => {
              await request("logout", json({})); setDraft(null); setLibrary(null); setSignedIn(false);
            })}>Sign out</button>
        </div>
      </header>
      <div className="mx-auto max-w-6xl space-y-5 px-5 py-6">
        <nav className="flex flex-wrap gap-2" aria-label="Corpus administration">
          {([["library", "Provision tree"], ["import", "Import a PDF"], ["coverage", "Coverage"]] as const).map(([id, label]) => (
            <button type="button" key={id} aria-pressed={tab === id}
              className={tab === id ? action : "rounded-lg border border-emerald-900/20 bg-white px-4 py-2 text-sm font-semibold"}
              onClick={() => setTab(id)}>{label}</button>
          ))}
        </nav>
        {busy && <p role="status" className="text-sm">Working…</p>}
        {message && <p role="status" className="rounded-lg bg-emerald-100 p-3 text-sm">{message}</p>}
        {failure && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-900">{failure}</p>}
        {tab === "library" && (
          <section className={panel}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold">Indexed provisions <span className="text-sm font-normal">({library?.rows.length ?? 0})</span></h2>
              <input className={field + " max-w-xs"} aria-label="Filter provisions" placeholder="Filter by number, title or jurisdiction"
                value={filter} onChange={(event) => setFilter(event.target.value)} />
            </div>
            {!rows.length && <p className="text-sm">{library ? "No provisions match." : "Loading the corpus…"}</p>}
            {scopes.map((scope) => (
              <details open={scope === central || Boolean(filter)} key={scope} className="border-t border-emerald-900/15 py-3">
                <summary className="cursor-pointer font-semibold">{scope}</summary>
                {[...new Set(rows.filter((row) => row.jurisdiction === scope).map((row) => row.instrument))].sort().map((key) => {
                  const entries = sortRows(rows.filter((row) => row.jurisdiction === scope && row.instrument === key));
                  const instrumentTitle = entries[0].citation.split(/,\s*(?:proviso to )?(?:section|rule|regulation|s\.|r\.)\s*\d/i)[0];
                  return (
                    <details key={key} className="ml-4 mt-3 border-l border-emerald-900/20 pl-3" open={Boolean(filter) || scope === central}>
                      <summary className="cursor-pointer text-sm font-semibold">{instrumentTitle} <span className="font-normal">({entries.length})</span></summary>
                      {order.map((kind) => {
                        const provisions = entries.filter((row) => row.kind === kind);
                        if (!provisions.length) return null;
                        return <div key={kind} className="mt-3 space-y-2">
                          <h3 className="text-xs font-semibold uppercase tracking-wide text-emerald-800">{kind === "guidance" ? "Guidance" : kind + "s"}</h3>
                          {provisions.map((row) => <details className="rounded-lg bg-emerald-50/70 px-3 py-2 text-sm" key={row.id}>
                            <summary className="cursor-pointer">
                              {row.number && <strong>{row.number} · </strong>}{row.title}
                              {row.effective_to && <span className="ml-2 text-xs text-emerald-800">Historical version</span>}
                              {row.snapshot_only && <span className="ml-2 text-xs text-emerald-800">Published edition</span>}
                            </summary>
                            <p className="my-2 leading-relaxed">{row.snapshot_only ? row.excerpt : row.en}</p>
                            <a className="underline" href={row.url} target="_blank" rel="noreferrer">{row.citation} ↗</a>
                            <p className="mt-1 text-xs">{row.snapshot_only ? "Effective dates and later amendments are unverified." :
                              `Validity ${row.effective_from ?? "unspecified"} to ${row.effective_to ?? "open"}`}</p>
                          </details>)}
                        </div>;
                      })}
                    </details>
                  );
                })}
              </details>
            ))}
          </section>
        )}
        {tab === "coverage" && (
          <section className={panel}>
            <h2 className="mb-2 text-xl font-bold">Coverage by jurisdiction</h2>
            <p className="mb-4 text-sm">Counts show indexed records. A jurisdiction with records may still have gaps in its laws, amendments and local orders.</p>
            <ul className="divide-y divide-emerald-900/10">
              {library?.coverage.map((item) => (
                <li className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm" key={item.name}>
                  <strong>{item.name}</strong>
                  <span>{item.count ? item.count + " indexed" : "Awaiting source review"} · <a href={item.url} target="_blank" rel="noreferrer" className="underline">Official source directory ↗</a></span>
                </li>
              ))}
            </ul>
          </section>
        )}
        {tab === "import" && (
          <div className="space-y-5">
            <form className={panel + " space-y-4"} onSubmit={upload}>
              <h2 className="text-xl font-bold">Extract provisions</h2>
              <p className="text-sm">Select body pages with numbered headings and selectable text. The upload supports up to 20 MB and 100 pages per extraction.</p>
              <Field label="Source PDF"><input className={field} type="file" name="pdf" accept=".pdf,application/pdf" required /></Field>
              <div className="grid gap-3 sm:grid-cols-3">
                <Field label="First PDF page"><input className={field} type="number" name="first" min={1} defaultValue={1} required /></Field>
                <Field label="Last PDF page"><input className={field} type="number" name="last" min={1} defaultValue={1} required /></Field>
                <Field label="Default for unlabelled headings"><select className={field} name="kind"><option value="section">Section</option><option value="rule">Rule</option><option value="regulation">Regulation</option></select></Field>
              </div>
              <button className={action} disabled={busy}>Extract provisions</button>
            </form>
            {draft && (
              <form className={panel + " space-y-4"} onSubmit={publish} key={draft.draftId}>
                <h2 className="text-xl font-bold">Review and publish</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Jurisdiction"><select className={field} value={jurisdiction} onChange={(event) => setJurisdiction(event.target.value)}>
                    {library?.coverage.map((item) => <option key={item.name}>{item.name}</option>)}
                  </select></Field>
                  <Field label="Default official instrument title"><input className={field} value={instrument} onChange={(event) => setInstrument(event.target.value)} maxLength={180} placeholder="Motor Vehicles Act, 1988" required /></Field>
                  <Field label="Official PDF URL"><input className={field} name="url" type="url" placeholder="https://…gov.in/…" required /></Field>
                </div>
                <p className="text-sm">Duplicate provisions are skipped by default. Choose “Publish dated amendment” only after checking that the new text supersedes the current version.</p>
                {draft.provisions.map((item) => <ReviewProvision key={item.key} provision={item} rows={library?.rows ?? []}
                  jurisdiction={jurisdiction} defaultInstrument={instrument} />)}
                <button className={action} disabled={busy}>Publish approved provisions</button>
              </form>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

function ReviewProvision({ provision, rows, jurisdiction, defaultInstrument }: {
  provision: Provision; rows: Row[]; jurisdiction: string; defaultInstrument: string;
}) {
  const [approved, setApproved] = useState(false);
  const [instrument, setInstrument] = useState("");
  const [kind, number] = provision.key.split(":");
  const key = instrumentKey(instrument || defaultInstrument);
  const matches = rows.filter((row) => !row.snapshot_only && row.jurisdiction === jurisdiction && row.instrument === key &&
    row.kind === kind && row.number === number);

  return (
    <details className="rounded-xl border border-emerald-900/15 px-4 py-3">
      <summary className="cursor-pointer font-semibold capitalize">{kind} {number} · {provision.title}{approved ? " ✓" : ""}</summary>
      <div className="mt-3 space-y-3 text-sm">
        <p className="max-h-44 overflow-y-auto rounded-lg bg-emerald-50 p-3 leading-relaxed">{provision.text}</p>
        <p className="text-xs">PDF page {provision.page}</p>
        {matches.length > 0 && <p className="rounded-lg bg-amber-50 p-2">
          Existing provision found. {matches.map((row) => `${row.effective_from ?? "Unspecified"} to ${row.effective_to ?? "open"}`).join("; ")}
        </p>}
        <label className="flex items-center gap-2 font-semibold">
          <input type="checkbox" name={provision.key + "-approved"} checked={approved} onChange={(event) => setApproved(event.target.checked)} />
          Approve this provision
        </label>
        {approved && <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Instrument override"><input className={field} name={provision.key + "-instrument"} value={instrument} maxLength={180}
            onChange={(event) => setInstrument(event.target.value)} placeholder="Use for a different Act or Rules in this PDF" /></Field>
          <Field label="Duplicate policy"><select className={field} name={provision.key + "-duplicate"}>
            <option value="skip">Skip overlapping provision</option><option value="amend">Publish dated amendment</option>
          </select></Field>
          <Field label="Effective from"><input className={field} type="date" name={provision.key + "-start"} required /></Field>
          <Field label="Effective to (optional)"><input className={field} type="date" name={provision.key + "-end"} /></Field>
          {([["en", "English"], ["hi", "Hindi"], ["hinglish", "Hinglish"]] as const).map(([code, label]) => (
            <Field key={code} label={label + " summary"}><textarea className={field} name={provision.key + "-" + code} rows={3} maxLength={2400} required /></Field>
          ))}
          <Field label="Search phrases, one per line"><textarea className={field} name={provision.key + "-aliases"} rows={3} maxLength={1200} /></Field>
        </div>}
      </div>
    </details>
  );
}
