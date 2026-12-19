# NyayaGuide research package

Read NyayaGuide.pdf first. Edit NyayaGuide.docx or Paper.md. This is a general engineering paper draft dated 7 December 2026. No venue or institutional template was supplied.

## What to use

- Figures contains publication images and editable Mermaid diagrams. Open .mmd files in a Mermaid editor. The sequence and logical data diagrams are additional editable material. Layout may vary.
- Code-guide.md follows the request from React to Python and extracts the main code with line numbers.
- Source contains the application, dependency manifests, tests and the two JSON corpus files. Stitch contains the original design mockups. Treat mock answers and screenshots as design history only.
- Evidence contains the 12-test log, individual diagnostic responses, a spreadsheet-readable results CSV and the legal source register. References.bib contains the literature and corpus references.
- SHA256SUMS.txt lists checksums of the other package files.

## Reproduce the paper results on Windows

Extract first. In PowerShell, enter Source and run the commands below. The first index build needs internet for the embedding model. The diagnostics use the Python service directly. No web server or Ollama process is required.

~~~powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
.\.venv\Scripts\python.exe -m backend --index
.\.venv\Scripts\python.exe -m unittest -v backend.test_rag
.\.venv\Scripts\python.exe -m probe
~~~

Compare Source/observations.json with Evidence/observations.json by case number, status, language and source IDs. The invalid-order warnings in the mocked test are expected. Look at cases 9–11 for clarification and cases 17–20 for failures. The reference date is an experimental input. Byte-level file changes can change the collection hash.

For the web demonstration follow Source/README.md. Use npm ci. The web build can require access to Google Fonts. For evidence-only operation set $env:NYAYA_OLLAMA_DISABLED='1' in the API terminal. Install Ollama and pull qwen3:8b separately for optional model ordering. Check the response mode before describing a demo as model-assisted. Generated dependencies, local databases, model weights and machine-specific runtime settings are excluded.

## Before submission

1. Add your name, institution, supervisor if required and contact details. Apply the target venue format. Replace the declarations paragraph with accurate statements and disclose AI assistance according to your institution.
2. Verify the linked primary materials, versions, translations and page references with a qualified reviewer. The register reproduces stored metadata. No independent legal audit was performed.
3. Keep the 12 regression methods separate from the 20 deliberately selected diagnostic inputs. The latter include development examples. The 80% figure measures status agreement only. Do not claim general legal accuracy, live-model superiority or a user study.
4. If original empirical research is required, carry out the held-out evaluation proposed in section 11. Keep failures and report changes separately. Check redistribution rights for designs and third-party material before public release.
5. Regenerate the PDF and checksums after editing. The archive is a snapshot and does not update with the working project.
