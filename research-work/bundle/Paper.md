# NyayaGuide: Multilingual, citation-based answers to Indian traffic questions

[Author name]     [Department and institution]     [Contact email]

Engineering research paper, December 2026

## Abstract

A road user may ask about a pillion rider in Roman Hindi, while the relevant provision is indexed in English. A useful answer must bridge that language gap, preserve qualifications and identify its authority. NyayaGuide is a local prototype for selected central Indian traffic questions. It maps English, Hindi and Hinglish expressions to a shared evidence plan, filters dated records, ranks them with MiniLM and Chroma, and displays stored summaries linked to their sources. An optional Qwen3 model orders numbered records. The application checks its selection before display.

All 12 backend regression tests passed. In a separate diagnostic exercise, the response category matched the intended category on 16 of 20 constructed inputs. Two matched sets of multilingual questions preserved their citation sets. Three unrelated or foreign questions received Indian provisions, and one relevant paraphrase was declined. These findings identify scope recognition as a priority. They do not establish legal accuracy, population performance or an advantage from model use.

Keywords include legal information retrieval, code-switching, Indian traffic law, evidence selection and abstention.

## 1   Problem and contribution

Consider “Peeche seat belt lagani zaroori hai kya?” A reader may know neither the formal term for a seating position nor a provision number. Searching only for the original spelling can miss the relevant text. A fluent summary can also omit conditions. The design addresses both risks by linking each presentation language to one passage identifier.

The contribution is a reproducible case study of constrained retrieval and answer assembly. It provides an inspectable corpus, explicit rules for asking follow-up questions, a bounded role for the language model and a diagnostic set with observed failures. The prototype provides public information. It does not decide disputes or look up individual challans.

# 2   Research questions and prior work

## Questions

RQ1. When users ask equivalent questions in three language forms, does the system retain the same provision identifiers and choose the intended display language?

RQ2. When the facts or sources are incomplete, does the system request clarification or withhold an answer? Which phrases defeat this behaviour?

RQ3. Can an invalid model selection remove a mandatory source or introduce an unknown source through the tested selection interface?

## Relationship to previous research

Lewis and colleagues [1] describe retrieval-augmented generation, where retrieved passages condition generated text. NyayaGuide uses a narrower variant. Retrieval supplies candidate records and a model may produce a list of identifiers. The application controls the wording. This makes the source of each displayed sentence easier to inspect, at the cost of limited synthesis across provisions.

Sentence-BERT [2] motivates comparing independent text embeddings. MiniLM [3] describes distillation for compact representations. Here the Chroma ONNX MiniLM encoder ranks English-oriented index strings after query normalization. The design does not assume that an encoder alone can resolve code-switching or jurisdiction.

Dahl and colleagues [4] document errors in model responses about US legal material. Their findings motivate checking references, but their rates cannot be transferred to Indian traffic questions. The Qwen3 report [5] describes the model family used for optional ordering. Neither publication evaluates this application.

## Design requirements

Need|Implemented response|Boundary
---|---|---
Language access|Automatic choice and manual override|Three stored renderings
Traceability|Linked citation, excerpt and dates|Manual source maintenance
Missing facts|Ask for date or document form|Only recognized patterns
Continuity|Use required records if ordering fails|API and index still needed

The investigation concerns a working prototype. No participant study, external legal sign-off or comparison with commercial legal tools is claimed.

# 3   System architecture

![Figure 1. Local deployment. Request arrows identify the caller. Responses return to that caller. The Python command line can also invoke the evidence service directly.](Figures/01-architecture.png)

## Components and boundaries

The home search passes a question to the Ask workspace. React holds the question, language and follow-up fields. A Next.js route forwards JSON to FastAPI. The Python service creates a TrafficRules instance at startup, allowing requests to reuse its index. The browser does not need database credentials or a direct connection to Ollama.

The backend loads curated files and resolves selected identifiers to complete records in memory. Chroma stores searchable strings, vectors and filter metadata. Ollama receives the original question and numbered titles if enabled. It has no source-writing role. Following a citation opens the publisher’s material separately.

## Implementation status

The Ask workflow, CLI, local index and source selection are implemented. The original design screens, statute directory and standalone guardrail demonstrations include illustrative material. The archive labels these assets separately. Audio playback, speech input, syllabus ingestion and additional regional languages remain proposals.

# 4   Data flow and system boundary

![Figure 2. Level 0 context diagram. The repeated reader represents one external role. The maintainer edits the corpus outside the question interface.](Figures/02-context.png)

## Inputs and outputs

A reader supplies free text and may select a language. A date and document format can accompany the first submission or a follow-up. The service returns an answer with records, a list of missing fields, or an explanation of insufficient coverage. Transport failures are reported separately. The user can inspect the cited publisher independently.

The editorial input is a set of files prepared from official materials. There is no live statute crawler, automatic amendment feed, DigiLocker login or connection to a personal enforcement record. DigiLocker appears because some questions concern electronic documents.

## Worked interaction

A reader asks “Traffic police took my driving licence.” The past-event and seizure patterns trigger a request for the incident date and document format. On resubmission with 15 August 2024 and a validated electronic document, the service returns records on electronic seizure and validation. With a physical-only document it declines to assess the case. Observations 9–11 preserve the three requests and their outputs.

The distinction matters because a missing fact can be supplied by a reader, whereas missing legal coverage requires additional evidence. Rephrasing alone cannot supply that authority.

# 4.1   Internal data flow

![Figure 3. Level 1 DFD. Blue nodes are processes, green nodes are stores and amber nodes are participants. Process 5 runs at initialization. Arrows name the data transferred.](Figures/03-level1.png)

The diagram groups early exits into a common response path for readability. In the implementation, an unsupported plan or missing context returns immediately without retrieval or inference. A clarification creates another request with the original question and additional fields.

D1 is authoritative for displayed wording. D2 can be rebuilt from D1. The retrieval process supplies a normalized query, allowed IDs, jurisdiction and date constraints to the index. Only the returned identifiers are needed from the vector search.

# 4.2   How answer assembly works

![Figure 4. Level 2 decomposition of process 3 for supported questions. The service retains the mandatory set locally while the model proposes an order.](Figures/04-level2.png)

Suppose three records are numbered 1, 2 and 3, with 1 and 2 mandatory. The proposal [2, 1, 3] is admissible. The proposal [2, 3] omits 1, [1, 1, 2] repeats 1 and [1, 2, 9] introduces an unknown ID. Each invalid proposal leads to the required list. The model supplies no citation text.

This is a structural guarantee within the selection step. A wrong topic plan can still require an irrelevant provision. An accurate identifier can point to a stale or mistranslated summary. The diagnostic errors illustrate the first problem.

# 5   Corpus and data model

Two JSON files contain nine records and 27 language-specific summary fields. The unit of retrieval is a curated passage. Several passages can refer to the same instrument. Dates below reproduce local metadata [6–10]. They have not been independently recertified for publication.

Indexed passage|Start in corpus|Role
---|---|---
Rule 139(1)|2020-10-01|Production
Rule 139 proviso|2020-10-01|Validation
Rule 139A(1)–(3)|2020-10-01|Electronic seizure
MoRTH advisory|2018-08-08|App guidance
Section 130(1)|1994-11-14|Licence
DigiLocker FAQ|Unspecified|Issued versus private copy
Section 129|2022-02-15|Helmets
Rule 138(3)|2002-10-10|Seat belts
Section 194B(1)|2019-09-01|Seat belts

## Logical relationships

Each passage has one ID, one title, one citation, one URL and excerpt, jurisdiction, optional date bounds, search terms and three summary fields. One query can reference several passages. Many queries can reuse the same passage. This is a logical relationship. The pilot does not maintain a relational case-history database.

A statute, a delegated rule, an advisory and a product FAQ serve different purposes. For example, the FAQ describes issued documents. It cannot independently settle the legal sufficiency of a photograph. The personal-copy message explicitly qualifies what the sources establish.

## Versioning

The loader sorts JSON filenames, joins raw file bytes with newlines and uses the first 16 hexadecimal digits of SHA-256 in the collection name. The observed suffix was e82140aab90b491d. Even whitespace edits may change it. A matching record count allows reuse. Neither the hash nor the count verifies legal currency or translation quality.

# 6   Retrieval and decision procedure

## Language and scope

A manual language choice takes priority. Otherwise Devanagari detection selects Hindi, recognized Roman Hindi markers select Hinglish, and English is the default. The normalizer folds case, converts Devanagari digits, replaces known Hindi terms, applies Roman spelling patterns and collapses spaces. This finite dictionary leaves unfamiliar expressions vulnerable to misses.

The planner examines explicit sections and rules, topic expressions, document terms and exclusion patterns. It builds required and optional lists, removes duplicates and records seizure and private-copy flags. Unsupported explicit references and recognized excluded topics can stop processing before vector search.

## Applicability and ranking

The assessment day is the supplied incident date or the current day in Asia/Kolkata. The pilot starts on 1 October 2020. Future and earlier dates are rejected. A year in the text can trigger clarification, with 1988 and 1989 treated specially as instrument years. A required record outside its interval prevents an answer. Open bounds are represented by sentinel values in the index.

For query vector q and passage vector p, cosine similarity is the dot product q·p divided by the product of their lengths. Chroma uses cosine distance and returns at most four eligible IDs. The indexed string concatenates citation, English summary and search terms. A jurisdiction filter restricts results to India (central). There is no learned relevance threshold.

Let R denote mandatory IDs and T the filtered top results. If R and T have no overlap the system declines. Otherwise it orders R by position in T, placing unreturned mandatory IDs last. Items in T outside R may supply optional context. As a result, the final list can contain mandatory records outside the top four. Final citation recall alone cannot measure raw retrieval quality.

## Optional inference

The default model is qwen3:8b with temperature zero, 2,048 context tokens and up to 48 predicted tokens. The prompt supplies numbered titles and required flags. The validator checks the sole output key, list type, integer membership, uniqueness and required inclusion. Handled request or parsing failures use the mandatory list. A source summary is then selected by language.

# 7   Interfaces and implementation excerpts

The web endpoint is POST /api/ask. It forwards JSON to POST /ask. The question is trimmed and limited to 1–1,000 characters. Extra fields are forbidden. Language accepts auto, en, hi or hinglish. Optional document_format accepts digital_validated, digital_unconfirmed or physical. The optional incident_date is a calendar date.

## Request example


```
{"question":"Explain Rule 139A","language":"en",
 "incident_date":"2024-08-15"}
```

A successful response includes status, language, message, missing, mode, as_of and sources. Observation 8 gives the full response. The UI distinguishes model and evidence handling through the evidence notice. An invalid JSON body yields 400 at the proxy, invalid fields yield 422, and an unavailable upstream yields 503. These errors differ from an ordinary insufficient_evidence response.

## Selected code from backend/rag.py

The first excerpt shows how the planner bounds search. A semantically similar passage cannot enter through retrieval unless its ID appears in the plan.


```
passage_ids = list(dict.fromkeys([*plan.required, *plan.optional]))
candidates = self.retrieve(text, as_of, passage_ids)
if not set(candidates).intersection(plan.required):
    return outcome("insufficient_evidence", language, "insufficient")
```

The second excerpt follows type, membership and duplicate checks. It enforces mandatory inclusion before accepting a model result.


```
ordered = [indexed_evidence[number] for number in numbers]
if set(ranked) <= set(ordered):
    return ordered, "model"
```

The archive’s code guide reproduces longer extracts with file locations, including the React submission handler, proxy, FastAPI route, language mapping, index construction, planner and tests. The complete source snapshot supports inspection of the surrounding branches.

# 8   Evaluation protocol

## Regression suite

The existing Python unittest suite exercises the local index, supported topics, explicit provisions, language overrides, incident clarification, unsupported cases and model selection checks. The ordering test substitutes controlled responses. Its rejection warnings are expected. Counting test methods keeps the denominator distinct from individual assertions and parameterized cases.

## Diagnostic questions

Twenty constructed inputs were labelled with the intended response category before execution. The labels express the pilot’s intended scope. They are engineering expectations without independent legal adjudication. Several prompts overlap the regression suite. The set deliberately includes four difficult boundary cases and is unsuitable as a random sample of user traffic.

The script calls TrafficRules.answer with use_model=False. It fixes 15 August 2024 for ordinary dated inputs, omits the date for clarification and uses 15 January 2022 for a historical helmet check. This isolates planning, applicability, retrieval and rendering from model variability. No web server is needed.

## Measures

Category agreement equals the number of exact status matches divided by 20. A false answer occurs when the expected category is insufficient evidence but the system answers. A missed answer occurs when an intended supported question is declined. For questions 1–6, compare citation ID sets within each three-language topic and inspect the returned language code.

For selection integrity, inspect the mocked valid and invalid orders in the regression test. This checks the validator under specified inputs. No inference speed, model preference, user comprehension or legal correctness metric was collected.

## Environment and replication

The run used Python 3.12.10, Chroma 1.5.9, ONNX Runtime 1.32.0 and the local nine-record index. The packaged web project specifies Next.js 16.4.6 and React 19.3.0. The evidence directory includes complete responses, expected categories and the test log. The source directory includes the diagnostic script and dependency files.

# 9   Results and interpretation

All 12 regression methods passed. The diagnostic run matched 16 of 20 intended categories (80%). The two denominators describe different exercises and must remain separate.

Expected outcome|Answered|Clarified|Declined
---|---|---|---
Answer (11)|10|0|1
Clarify (1)|0|1|0
Decline (8)|3|0|5

Table 1. Rows give intended behaviour. Columns give observed responses. The diagonal contains 16 matches. “Declined” denotes insufficient evidence.

## RQ1   Language and citation consistency

The helmet triplet returned Section 129 in every language. The rear-seat triplet returned Rule 138(3) and Section 194B(1) throughout. All six language codes matched the intended presentation. The separate English request with a Hinglish override also returned Hinglish. Identical IDs do not prove that translations preserve all legal conditions.

## RQ2   Context and scope

The one clarification request asked for both missing fields. Supplying a validated electronic format led to an answer. Supplying a physical format led to abstention. Of eight intended declines, three produced answers. Of eleven intended answers, one was missed. A user receiving a wrong-domain answer still sees genuine citations, making the mismatch easy to overlook.

## RQ3   Selection integrity

The regression test accepted a valid reordered list with optional context and rejected three invalid proposals. The validated responses retained mandatory IDs in those cases. The diagnostic run bypassed the LLM, so its agreement score gives no evidence that Qwen improves relevance.

## Practical implication

A larger language model would have no opportunity to rescue a question rejected before retrieval. Likewise, a model required to keep a mistaken mandatory ID cannot remove it. Both observations point to improving scope decisions first.

# 10   Failure analysis and validity

Probe and observation|Likely mechanism|Proposed check
---|---|---
17. Cricket helmet received Section 129.|Helmet term matched outside road use.|Require road context or clarify ambiguous equipment.
18. Aircraft seat belt received road provisions.|Seat belt pattern lacks a vehicle domain check.|Test aircraft, rides and other non-road uses.
19. Motorcyclist protecting their head was declined.|No recognized helmet synonym reached retrieval.|Expand paraphrases and test unseen wording.
20. France received an Indian provision.|Foreign-place exclusions miss this name.|Detect jurisdiction and ask when uncertain.

These explanations follow inspection of the planner. The experiment did not independently isolate each regular expression. A central-only database filter restricts which records can be retrieved. It cannot establish that the question concerns India.

## Threats to validity

Construct validity is limited because a status match can hide poor relevance or a missing exception. Internal validity is limited by overlap with development prompts and by author-defined expectations. External validity is limited by the small corpus, only one expected clarification and a language comparison restricted to two topics. Repeated phrasings are correlated.

Temporal validity depends on manual updates. A null end date means the corpus records no end date. It cannot certify that a provision remains unchanged. Date parsing also depends on structured input and simple year matching. The application has no general legal reasoning engine for conflicting authorities or state-level variations.

## Privacy and responsible use

Ask users to omit identifiers. Local defaults reduce external transmission, but question text can appear in navigation URLs, history or logs. Configuring a remote backend or model changes the data boundary. Inspect logging, access controls and retention before public deployment. Show provenance, qualifications and the assessed date prominently. Refer individual disputes to a qualified professional.

# 11   Next experiments and conclusion

## A stronger evaluation

Freeze a corpus version and recruit independent bilingual reviewers. Collect naturally phrased questions with consent, remove personal details and split by intent before tuning. Include regional spellings, negation, mixed scripts, state names, historical changes and unrelated uses of traffic vocabulary. Have two reviewers independently label scope, required passages and exceptions. Record disagreements and adjudicate them.

Compare a rules-only baseline, unrestricted vector retrieval, constrained retrieval without Ollama and the full system. Hold questions and dates fixed. Log raw top-four IDs before mandatory insertion. Report retrieval recall against required IDs, final citation precision, unsupported-answer rate, clarification success, language parity and median and 95th-percentile latency. Separate cold and warm inference. Report denominators by language and use uncertainty intervals grouped by intent.

## Maintenance and accessibility

Add a source review ledger with publisher, effective version, reviewer and next review date. Preserve superseded versions. Distinguish binding provisions from explanatory guidance in the interface. Expand coverage only after testing exceptions and translations.

For audio, a proposed Listen control would read the same displayed summaries and qualifications in the selected language. Keep citations visible. Test mixed Hindi and English pronunciation, dates and section numbers with listeners. Voice input would require consent and an editable transcript. Neither capability was evaluated. Arbitrary syllabus upload is outside this traffic corpus.

## Conclusion

NyayaGuide demonstrates how a small local collection can support traceable answers in three language forms. Required-source checks constrain the model, and a direct evidence path preserves service when ordering is unavailable. The most informative failures occurred before model selection. Better recognition of jurisdiction, domain and paraphrases is the next measurable improvement.

## Availability and declarations

The accompanying archive contains code, data, figures and observations. Model weights and dependencies require separate installation. Before submission, supply authorship, affiliations, contributions, funding, conflicts and any required AI-use disclosure. Confirm source versions and institutional requirements.

# References and source notes

## Research literature

[1] Lewis, P., et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. NeurIPS. https://arxiv.org/abs/2005.11401

[2] Reimers, N., and Gurevych, I. (2019). Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks. EMNLP-IJCNLP. https://arxiv.org/abs/1908.10084

[3] Wang, W., et al. (2020). MiniLM: Deep Self-Attention Distillation for Task-Agnostic Compression of Pre-Trained Transformers. NeurIPS. https://arxiv.org/abs/2002.10957

[4] Dahl, M., Magesh, V., Suzgun, M., and Ho, D. E. (2024). Large Legal Fictions: Profiling Legal Hallucinations in Large Language Models. Journal of Legal Analysis. https://arxiv.org/abs/2401.01301

[5] Yang, A., et al. (2025). Qwen3 Technical Report. arXiv preprint. https://arxiv.org/abs/2505.09388

## Primary materials represented in the snapshot

[6] India. Motor Vehicles Act, 1988. Sections 129, 130(1) and 194B(1). India Code. See the two Act links in the source register.

[7] Ministry of Road Transport and Highways. Central Motor Vehicles Rules, 1989. Chapter VI, Rule 138(3).

[8] Ministry of Road Transport and Highways. Notification G.S.R. 584(E), 25 September 2020. Rules 139 and 139A as indexed.

[9] Ministry of Road Transport and Highways. Advisory RT-11036/64/2017-MVL, 8 August 2018, paragraphs 1–2.

[10] DigiLocker. Frequently asked questions on issued documents and DigiLocker Drive. Undated in the dataset.

The source register maps every passage to its exact publisher URL, excerpt and recorded dates. Verify amendments, page anchors and translations against authoritative texts before relying on legal propositions. The reported results concern software behaviour against this snapshot.

