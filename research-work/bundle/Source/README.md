# NyayaGuide

NyayaGuide uses retrieval-augmented generation to explain Indian traffic rules in plain language. This local pilot covers central rules for driving documents, electronic document seizure, motorcycle helmets, and seat belts. Ask in English, Hindi, or Hinglish written in the Latin alphabet.

## Run locally on Windows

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
- Chroma ranks the applicable passages. The backend includes the exact provisions necessary for a supported question. Ollama can select additional retrieved context and order the reviewed statements. The backend validates the selection and falls back to the reviewed summaries if the model is unavailable or its selection is invalid.
- The pilot uses a manually curated snapshot. Its coverage starts on 1 October 2020 or on the indexed provision’s effective date, whichever is later. It covers general requirements and lacks separate child-restraint rules, state-specific penalties, and procedures. The statute directory and separate guardrail examples are prototypes.

Run the backend checks after preparing the index.

~~~powershell
.\.venv\Scripts\python.exe -m unittest backend.test_rag
~~~
