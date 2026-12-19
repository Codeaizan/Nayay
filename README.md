# NyayaGuide

NyayaGuide uses retrieval-augmented generation to explain Indian traffic rules in plain language. This local pilot covers central rules for driving documents, electronic document seizure, vehicle registration, third-party insurance, motorcycle passenger limits, helmets, and seat belts. Ask in English, Hindi, or Hinglish written in the Latin alphabet.

## Run locally on Windows

After completing setup, double-click `Run-NyayaGuide.bat` to start the local services and open the Ask page. The launcher reuses running services and uses CPU mode when it starts Ollama. It serves the existing production build when available. Run `npm run build` after editing the frontend to refresh that build. Startup logs are in `.rag-runtime` with names beginning in `launcher-`.

From the project root, install the Node.js and Python dependencies and prepare the index. Use Python 3.12.

~~~powershell
npm ci
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
.\.venv\Scripts\python.exe -m backend --index
~~~

The first indexing run downloads Chroma’s MiniLM embedding model. The corpus, embedding model, and index then work locally. Run the following in separate terminals.

1. Start [Ollama](https://ollama.com/download/windows) and pull Qwen3 8B once. If the portable runtime was set up in this workspace, start it with:

   ~~~powershell
   $env:OLLAMA_MODELS = Join-Path (Get-Location) '.rag-runtime\models'
   $env:OLLAMA_NO_CLOUD = '1'
   .\.rag-runtime\ollama.exe serve
   ~~~

   For a fresh Ollama installation, download the model with:

   ~~~powershell
   ollama pull qwen3:8b
   ~~~

2. Start the Python API.

   ~~~powershell
   .\.venv\Scripts\python.exe -m uvicorn backend.api:app --host 127.0.0.1 --port 8000
   ~~~

3. Start Next.js, then open [the Ask workspace](http://localhost:3000/ask).

   ~~~powershell
   npm run dev
   ~~~

| Environment variable | Default | Purpose |
| --- | --- | --- |
| NYAYA_BACKEND_URL | http://127.0.0.1:8000 | Python API address for Next.js |
| NYAYA_OLLAMA_URL | http://127.0.0.1:11434 | Ollama address for the Python API |
| NYAYA_OLLAMA_MODEL | qwen3:8b | Ollama model name |
| NYAYA_OLLAMA_DISABLED | 0 | Set to 1 to show source summaries directly |

## Try the pilot

The evidence-only flag uses the real Chroma index and skips the call to Ollama. Remove the flag to include Ollama.

~~~powershell
.\.venv\Scripts\python.exe -m backend --evidence-only "Can I show my driving licence in DigiLocker?"
.\.venv\Scripts\python.exe -m backend --evidence-only "Scooty pe piche baithne wale ko bhi helmet pehenna zaroori hai kya?"
.\.venv\Scripts\python.exe -m backend --evidence-only "Peeche seat belt lagani zaroori hai kya?"
.\.venv\Scripts\python.exe -m backend --evidence-only "Traffic police took my driving licence. What rule applies?"
.\.venv\Scripts\python.exe -m backend --evidence-only "What is the fine for jumping a red light?"
~~~

The Ask page matches the question’s language by default. Use **Answer language** to choose English, Hindi, or Hinglish explicitly. The command-line equivalent is the language flag, for example:

~~~powershell
.\.venv\Scripts\python.exe -m backend --language hinglish "Do rear-seat passengers have to wear a seat belt?"
~~~

The licence-seizure example asks when the incident happened and how the document was shown. Pass the date and document format flags to answer that follow-up. The fine example returns insufficient evidence.

~~~powershell
.\.venv\Scripts\python.exe -m backend --date 2024-08-15 --document-format digital_validated "Traffic police took my driving licence. What rule applies?"
~~~

## How answers are assembled

- The checked-in corpus contains reviewed summaries in all three languages, short official excerpts, source links, and effective dates. Editing the corpus creates a new index version on the next run. Hindi and Hinglish use a shared term map for common spellings and phrases before querying Chroma.
- The topic and citation planner bounds the search. Chroma searches eligible provisions and text chunks. A lexical overlap score complements the semantic rank, and multiple chunks collapse to one citation. Applicable mandatory provisions remain in the answer.
- Ollama can assemble the answer by ordering reviewed statements and selecting an approved direct explanation for a single-source question where one exists. The backend checks every returned ID, rejects unknown fields and missing mandatory sources, and renders only the stored text with its linked source. Evidence-only mode still returns the full reviewed summaries.
- The pilot uses a manually curated snapshot. Its coverage starts on 1 October 2020 or on the indexed provision’s effective date, whichever is later. It covers general requirements and lacks separate child-restraint rules, state-specific penalties, and procedures. The statute directory and separate guardrail examples are prototypes.

Run the backend checks after preparing the index.

~~~powershell
.\.venv\Scripts\python.exe -m unittest backend.test_rag backend.test_ingest
~~~

## Private corpus dashboard

Run this once from the project folder to create your private URL, username and random password.

~~~powershell
.\.venv\Scripts\python.exe -m backend.admin_setup
~~~

Open `.rag-runtime/admin-access.txt` locally. Browse to the URL in that file while the project is running and sign in. The URL is intentionally absent from the public navigation. Save the credentials somewhere private and remove the plaintext handoff copy. Run the setup command with `--rotate` to replace the URL and password and invalidate prior sessions. The default launcher binds the frontend and API to loopback. Use HTTPS and review access policies before hosting the admin service elsewhere.

- **Provision tree** groups every indexed record by jurisdiction and instrument, then lists sections, rules and regulations in numeric order.
- **Import a PDF** extracts selected pages into a temporary draft. Enter the official instrument and URL, select the jurisdiction and approve each reviewed provision with its effective dates and summaries. Explicit “Section”, “Rule” and “Regulation” headings can coexist. Use the instrument override when one PDF contains multiple instruments. If headings lack these labels, extract page ranges separately with the correct default.
- **Duplicates** use the jurisdiction, instrument title, provision kind and number. Identical extracted text is skipped. Overlapping versions are also skipped unless you explicitly select a dated amendment. A valid amendment closes the earlier version on the day before its start. Successful publishing refreshes the live index automatically.
- **Coverage** tracks India’s central corpus and all 28 states and 8 union territories separately. Published editions provide searchable source text with a date and applicability notice. Reviewed records retain their effective-date filters. See [the edition inventory](TRAFFIC-LAW-COVERAGE.md) for source links, record counts and gaps. Try “Explain Regulation 6” or “Explain Rule 4 in Haryana.”

## Ingest an official document with the CLI

Give the CLI a text-based PDF, Markdown or UTF-8 text file. For PDFs, select body pages and exclude the table of contents. The extractor recognizes numbered headings such as `128. Safety measures for drivers and pillion riders.—`. Text with irregular PDF layouts may need conversion to clean text first. Scans require OCR before importing.

~~~powershell
.\.venv\Scripts\python.exe -m backend.ingest prepare .\official-act.pdf .\draft.json --first-page 79 --last-page 79
~~~

The draft contains the source SHA-256, detected headings, page numbers and overlapping text chunks. Inspect the draft against the official document, then create a review JSON. This example shows the fields for a new provision. Set the hash to the draft value and supply actual verified dates, translations and citation metadata.

~~~json
{
  "sha256": "<value from draft.json>",
  "slug": "unique-instrument-name",
  "instrument": "<official instrument title>",
  "kind": "section",
  "url": "https://www.indiacode.nic.in/<official-document>",
  "approved": {
    "128": {
      "reviewed": true,
      "effective_from": "2020-10-01",
      "effective_to": null,
      "aliases": [],
      "en": "<reviewed English summary>",
      "hi": "<reviewed Hindi summary>",
      "hinglish": "<reviewed Hinglish summary>"
    }
  }
}
~~~

~~~powershell
.\.venv\Scripts\python.exe -m backend.ingest publish .\draft.json .\review.json
.\.venv\Scripts\python.exe -m backend --index
~~~

Publishing creates or replaces the corpus file for that slug. Restart the Python API to load it. Keep aliases specific to the provision and verify applicability dates, provenance, summaries and exceptions before approval. Bare provision numbers shared by several instruments are treated as ambiguous. Previously exported research archives remain snapshots of the earlier pilot.
