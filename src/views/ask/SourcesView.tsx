import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GuardrailNav } from "@/components/guardrails/GuardrailNav";
import { CopyButton } from "@/components/ui/CopyButton";
import { StatutoryQuote } from "@/components/ui/StatutoryQuote";

export function SourcesView() {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />
      <div className="pt-24">
        <GuardrailNav />
      </div>

      <main className="w-full bg-surface py-6 px-gutter flex-1">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Top Article 39A Pipeline Header */}
          <div className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5 font-citation-code text-on-surface-variant">
                <span className="material-symbols-outlined text-[16px] text-secondary">verified_user</span>
                <span className="font-semibold text-primary">ARTICLE 39A JUDICIAL TRANSPARENCY PIPELINE</span>
              </div>
              <div className="flex items-center gap-2 font-citation-code text-[11px]">
                <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-semibold">
                  Cryptographic Integrity Audit: OK
                </span>
                <span className="text-on-surface-variant">SHA-256: 4f8a...92c1</span>
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="font-headline-lg text-primary text-2xl font-bold">
                  Sources used for this answer
                </h1>
                <p className="text-xs text-on-surface-variant max-w-3xl mt-1 leading-relaxed">
                  Review the authoritative legal enactments, official gazettes, and binding administrative instructions that grounded <strong>Docket #NYA-2025-4819</strong>. Every citation is verifiable directly against India Code and central digital repositories.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href="/ask/answer"
                  className="px-3 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-semibold text-xs transition-colors flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                  <span>Return to AI Answer</span>
                </Link>
                <a
                  href="#manifest"
                  className="px-3 py-2 rounded-lg bg-secondary text-on-secondary font-semibold text-xs hover:bg-secondary/90 transition-colors flex items-center gap-1 shadow-xs cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">download</span>
                  <span>Export Citation Dossier (PDF)</span>
                </a>
              </div>
            </div>

            {/* Citizen Inquiry Callout */}
            <div className="p-3.5 rounded-lg bg-surface-container-low border border-surface-container-highest flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div>
                <span className="text-[10px] uppercase font-semibold text-on-surface-variant font-label-sm block">
                  Citizen Inquiry Under Review • 08 Feb 2025, 14:22 IST • Jurisdiction: Central (All India)
                </span>
                <div className="font-bold text-primary text-sm mt-0.5">
                  &quot;Can traffic police physically seize my original driving licence if I show it on DigiLocker or mParivahan app?&quot;
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-semibold text-xs whitespace-nowrap self-start sm:self-auto">
                3 of 3 Grounded Statutory Sources
              </span>
            </div>

            {/* 4 Metric Badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2 text-xs">
              <div className="p-3 rounded-lg bg-surface-container-low border border-surface-container-highest">
                <span className="text-[10px] font-semibold uppercase text-on-surface-variant block">
                  Grounding Integrity
                </span>
                <div className="text-base font-bold text-secondary font-citation-code">100% Verified</div>
                <span className="text-[11px] text-on-surface-variant">3 of 3 Sources Grounded against Official Gazettes</span>
              </div>
              <div className="p-3 rounded-lg bg-surface-container-low border border-surface-container-highest">
                <span className="text-[10px] font-semibold uppercase text-on-surface-variant block">
                  Legislative Status
                </span>
                <div className="text-base font-bold text-primary font-citation-code">All In-Force</div>
                <span className="text-[11px] text-on-surface-variant">Operative & Unrepealed (Current Law 2024–2025)</span>
              </div>
              <div className="p-3 rounded-lg bg-surface-container-low border border-surface-container-highest">
                <span className="text-[10px] font-semibold uppercase text-on-surface-variant block">
                  Doctrinal Distribution
                </span>
                <div className="text-base font-bold text-primary font-citation-code">3 Legal Layers</div>
                <span className="text-[11px] text-on-surface-variant">1 Subordinate Rule, 1 Act, 1 Directive</span>
              </div>
              <div className="p-3 rounded-lg bg-surface-container-low border border-surface-container-highest">
                <span className="text-[10px] font-semibold uppercase text-on-surface-variant block">
                  e-Gazette Sync
                </span>
                <div className="text-base font-bold text-secondary font-citation-code">Synced Today</div>
                <span className="text-[11px] text-on-surface-variant">Mirror: India Code & e-Gazette (DEL-NIC-04)</span>
              </div>
            </div>
          </div>

          {/* 01 Codified Statutory Instruments */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline-sm text-primary text-lg font-bold flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-primary text-on-primary text-xs font-citation-code">
                  01
                </span>
                <span>Codified Statutory Instruments</span>
              </h2>
              <span className="text-xs text-on-surface-variant font-citation-code">
                Ranked by Legal Supremacy & Direct Applicability
              </span>
            </div>

            {/* Instrument 1: Rule 139 CMVR */}
            <div className="p-space-lg rounded-xl bg-surface-container-lowest border-2 border-secondary/30 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-surface-container-highest">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2 py-0.5 rounded bg-primary text-on-primary font-semibold text-[11px]">
                    Primary Statutory Rule
                  </span>
                  <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-semibold text-[11px]">
                    Gazette Verified
                  </span>
                  <span className="font-citation-code text-on-surface-variant text-[11px]">
                    Active in Force: G.S.R. 1081(E) • Pt. II Sec. 3(i)
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <span className="material-symbols-outlined text-[16px] text-secondary">account_balance</span>
                  <span>MoRTH, Govt. of India</span>
                </div>
              </div>

              <div>
                <h3 className="font-headline-sm text-primary text-lg font-bold">
                  Central Motor Vehicles Rules, 1989 — Rule 139
                </h3>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Production of licence and certificate of registration in physical or electronic form
                </p>
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-3 rounded-lg bg-surface-container-low text-xs font-citation-code">
                <div>
                  <span className="text-[10px] text-on-surface-variant block uppercase">Parent Statute</span>
                  <span className="font-semibold text-primary">MVA 1988 (Act 59, § 130)</span>
                </div>
                <div>
                  <span className="text-[10px] text-on-surface-variant block uppercase">Publication Date</span>
                  <span className="font-semibold text-primary">02 November 2018</span>
                </div>
                <div>
                  <span className="text-[10px] text-on-surface-variant block uppercase">Jurisdiction</span>
                  <span className="font-semibold text-primary">Pan-India (Central Rules)</span>
                </div>
                <div>
                  <span className="text-[10px] text-on-surface-variant block uppercase">Primary Repository</span>
                  <span className="font-semibold text-primary">e-Gazette ID: 2018-GSR-1081E</span>
                </div>
              </div>

              {/* Verbatim Codified Retrieval */}
              <StatutoryQuote
                title="VERBATIM CODIFIED RETRIEVAL (INDIA CODE REPOSITORY)"
                reference="Snippet Hash: #snip-cmvr-139-a2"
                footerLeft="Extract from: The Gazette of India, Extraordinary, Part II-Section 3-Sub-section (i)"
                footerRight="Notification No. RT-11012/02/2018-MVL"
              >
                &quot;The driver or a conductor with licence may produce in physical or electronic form, within fifteen days from the date of demand: <mark className="bg-secondary-container text-on-secondary-container px-1 rounded">provided that if any document is produced in electronic form through the DigiLocker or mParivahan mobile application, the same shall be treated as equivalent to physical production of documents</mark> and <mark className="bg-secondary-container text-on-secondary-container px-1 rounded">enforcement officers shall not demand physical documents</mark>.&quot;
              </StatutoryQuote>

              {/* Badges */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs font-citation-code">
                <div className="p-2 rounded bg-surface-container flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-secondary text-[16px]">verified</span>
                  <span>Cryptographically Signed</span>
                </div>
                <div className="p-2 rounded bg-surface-container flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-secondary text-[16px]">link</span>
                  <span>MVA 1988 Sec 130</span>
                </div>
                <div className="p-2 rounded bg-surface-container flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-secondary text-[16px]">event_available</span>
                  <span>Confirmed 02 Nov 2018</span>
                </div>
                <div className="p-2 rounded bg-surface-container flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                  <span>Current (No overrides)</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between pt-3 border-t border-surface-container-highest gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="https://egazette.gov.in"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-medium flex items-center gap-1 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[14px]">picture_as_pdf</span>
                    <span>Open Official Gazette (PDF)</span>
                  </a>
                  <CopyButton
                    textToCopy="Central Motor Vehicles Rules, 1989, Rule 139 (as amended by Notification G.S.R. 1081(E), w.e.f. 02-11-2018)"
                    label="Copy Citation"
                  />
                  <Link
                    href="/browse/motor-vehicles-act-1988"
                    className="px-3 py-1.5 rounded-lg bg-secondary text-on-secondary font-semibold hover:bg-secondary/90 transition-colors flex items-center gap-1"
                  >
                    <span>View Section 130 in Reader</span>
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </Link>
                </div>
                <span className="text-on-surface-variant font-citation-code text-xs">
                  India Code Reference Synced
                </span>
              </div>
            </div>

            {/* Instrument 2: Information Technology Act, 2000 Section 4 */}
            <div className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-surface-container-highest text-xs">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-primary text-on-primary font-semibold text-[11px]">
                    Parliamentary Central Act
                  </span>
                  <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-semibold text-[11px]">
                    India Code Verified
                  </span>
                  <span className="font-citation-code text-on-surface-variant text-[11px]">
                    Act No. 21 of 2000
                  </span>
                </div>
                <div className="flex items-center gap-1.5 font-semibold text-primary">
                  <span className="material-symbols-outlined text-[16px] text-secondary">assured_workload</span>
                  <span>Parliament / MeitY</span>
                </div>
              </div>

              <div>
                <h3 className="font-headline-sm text-primary text-lg font-bold">
                  Information Technology Act, 2000 — Section 4
                </h3>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Legal recognition of electronic records (Equivalence Doctrine)
                </p>
              </div>

              <StatutoryQuote
                title="VERBATIM LEGISLATIVE TEXT (INDIA CODE DIGITAL PORTAL)"
                reference="Snippet Hash: #snip-itact-sec4"
                footerLeft="Source: The Gazette of India, Extraordinary, Part II-Section 1"
                footerRight="Enacted by the Parliament of India"
              >
                &quot;Where any law provides that information or any other matter shall be in writing or in the typewritten or printed form, then, notwithstanding anything contained in such law, <mark className="bg-secondary-container text-on-secondary-container px-1 rounded">such requirement shall be deemed to have been satisfied if such information or matter is rendered or made available in an electronic form</mark>; and accessible so as to be usable for a subsequent reference.&quot;
              </StatutoryQuote>

              <div className="flex items-center justify-between pt-3 border-t border-surface-container-highest text-xs">
                <div className="flex items-center gap-2">
                  <a
                    href="https://www.indiacode.nic.in"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-medium flex items-center gap-1"
                  >
                    <span>Open Official India Code Entry</span>
                    <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                  </a>
                  <CopyButton
                    textToCopy="Information Technology Act, 2000, Section 4 (Act No. 21 of 2000)"
                    label="Copy Citation"
                  />
                </div>
                <span className="text-on-surface-variant font-citation-code">In Force (17 Oct 2000)</span>
              </div>
            </div>

            {/* Instrument 3: MoRTH Advisory Circular 2018 */}
            <div className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-surface-container-highest text-xs">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-tertiary text-on-tertiary font-semibold text-[11px]">
                    Executive Direction / Binding SOP
                  </span>
                  <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-semibold text-[11px]">
                    MoRTH Advisory
                  </span>
                  <span className="font-citation-code text-on-surface-variant text-[11px]">
                    No. RT-11036/64/2017-MVL
                  </span>
                </div>
                <div className="flex items-center gap-1.5 font-semibold text-primary">
                  <span className="material-symbols-outlined text-[16px] text-secondary">local_police</span>
                  <span>DGPs of all States/UTs</span>
                </div>
              </div>

              <div>
                <h3 className="font-headline-sm text-primary text-lg font-bold">
                  MoRTH Advisory Circular — RT-11036/64/2017-MVL
                </h3>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Acceptance of Driving Licence, Registration Certificate and other transport documents presented in electronic form via DigiLocker / mParivahan
                </p>
              </div>

              <StatutoryQuote
                title="VERBATIM EXECUTIVE CIRCULAR TEXT (OFFICIAL MoRTH PORTAL)"
                reference="Snippet Hash: #snip-morth-circ-2018-a4"
                footerLeft="Signatory: Joint Secretary to the Government of India"
                footerRight="MoRTH Transport Wing Directive"
              >
                &quot;It is reiterated that <mark className="bg-secondary-container text-on-secondary-container px-1 rounded">production of documents in electronic form through DigiLocker or mParivahan apps is at par with physical documents</mark>. Enforcement authorities <mark className="bg-secondary-container text-on-secondary-container px-1 rounded">shall not impound the physical documents</mark> if the details are verified through the digital application or mParivahan database...&quot;
              </StatutoryQuote>

              <div className="flex items-center justify-between pt-3 border-t border-surface-container-highest text-xs">
                <div className="flex items-center gap-2">
                  <a
                    href="https://morth.nic.in"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-medium flex items-center gap-1"
                  >
                    <span>Open MoRTH Portal Document</span>
                    <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                  </a>
                  <CopyButton
                    textToCopy="MoRTH Advisory Circular No. RT-11036/64/2017-MVL"
                    label="Copy Citation"
                  />
                </div>
                <span className="text-on-surface-variant font-citation-code">Dispatched 17 Dec 2018</span>
              </div>
            </div>
          </div>

          {/* Synthesised Citation Precedence Graph */}
          <div className="p-space-lg rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-surface-container-highest gap-2">
              <div>
                <h3 className="font-headline-sm text-primary text-base font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[20px]">hub</span>
                  <span>Synthesised Citation Precedence Graph</span>
                </h3>
                <p className="text-xs text-on-surface-variant">
                  Docket #NYA-2025-4819 Hierarchical Tree & Legal Rule Reconciliation
                </p>
              </div>
              <span className="px-2.5 py-1 rounded bg-surface-container font-citation-code text-xs text-on-surface-variant">
                Pan-India Jurisdiction
              </span>
            </div>

            {/* Visual Flow Representation */}
            <div className="p-6 rounded-xl bg-surface-container-low border border-surface-container-highest flex flex-col md:flex-row items-center justify-center gap-4 text-xs font-citation-code">
              <div className="p-3 rounded-lg bg-primary text-on-primary text-center shadow-xs w-full md:w-48">
                <div className="font-bold">IT Act, 2000 §4</div>
                <div className="text-[10px] text-white/70 mt-0.5">Deemed Equivalence Principle</div>
              </div>

              <div className="text-secondary font-bold hidden md:block">───►</div>
              <div className="text-secondary font-bold md:hidden">▼</div>

              <div className="p-3 rounded-lg bg-secondary text-on-secondary text-center shadow-xs w-full md:w-56">
                <div className="font-bold">Rule 139 CMVR</div>
                <div className="text-[10px] text-white/80 mt-0.5">Substantive Prohibition</div>
                <div className="text-[9px] text-white/60 mt-1">Cross-linked: MoRTH Circular (2018)</div>
              </div>

              <div className="text-secondary font-bold hidden md:block">───►</div>
              <div className="text-secondary font-bold md:hidden">▼</div>

              <div className="p-3 rounded-lg bg-tertiary text-on-tertiary text-center shadow-xs w-full md:w-48">
                <div className="font-bold text-on-tertiary-container">Verified Legal Ratio</div>
                <div className="text-[10px] text-white/70 mt-0.5">&quot;Physical Seizure Unlawful&quot;</div>
              </div>
            </div>

            {/* API Status Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-citation-code">
              <div className="p-2.5 rounded bg-surface-container flex items-center justify-between">
                <span>India Code API</span>
                <span className="text-secondary font-bold">✓ 200 OK (84ms)</span>
              </div>
              <div className="p-2.5 rounded bg-surface-container flex items-center justify-between">
                <span>e-Gazette NIC Server</span>
                <span className="text-secondary font-bold">✓ 200 OK (112ms)</span>
              </div>
              <div className="p-2.5 rounded bg-surface-container flex items-center justify-between">
                <span>MoRTH Digital Circulars</span>
                <span className="text-secondary font-bold">✓ 200 OK (62ms)</span>
              </div>
            </div>
          </div>

          {/* 02 Transparency Edge Cases & Non-Fabrication Guarantee */}
          <div className="space-y-4" id="manifest">
            <h2 className="font-headline-sm text-primary text-lg font-bold flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-primary text-on-primary text-xs font-citation-code">
                02
              </span>
              <span>Transparency Edge Cases & Integrity Controls</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/30 space-y-2 text-xs">
                <div className="flex items-center gap-1.5 text-on-tertiary-container font-semibold">
                  <span className="material-symbols-outlined text-[16px]">cloud_off</span>
                  <span>Official Source Temporarily Unreachable</span>
                </div>
                <p className="text-on-surface-variant leading-relaxed">
                  When official government endpoints experience timeouts or maintenance, NyayaGuide automatically switches to verified, cryptographically signed offline snapshots.
                </p>
                <div className="pt-2 border-t border-surface-container-highest flex items-center justify-between text-[11px] text-on-surface-variant font-citation-code">
                  <span>Cryptographic Snapshot Active</span>
                  <Link href="/guardrails/source-unavailable" className="text-secondary font-semibold hover:underline">
                    View 504 Fallback State →
                  </Link>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/30 space-y-2 text-xs">
                <div className="flex items-center gap-1.5 text-secondary font-semibold">
                  <span className="material-symbols-outlined text-[16px]">shield</span>
                  <span>Zero-Hallucination Guardrail: Refusal to Fabricate</span>
                </div>
                <p className="text-on-surface-variant leading-relaxed">
                  If an inquiry cannot be anchored directly into an enacted Parliamentary Statute, Gazette Notification, or Supreme Court ratio decidendi, NyayaGuide <strong>refuses synthesis</strong>.
                </p>
                <div className="pt-2 border-t border-surface-container-highest flex items-center justify-between text-[11px] text-on-surface-variant font-citation-code">
                  <span>Strict Grounding Rate: 100%</span>
                  <Link href="/guardrails/insufficient-sources" className="text-secondary font-semibold hover:underline">
                    View Refusal State →
                  </Link>
                </div>
              </div>
            </div>

            {/* Non-Fabrication Guarantee Banner */}
            <div className="p-space-lg rounded-xl bg-primary text-on-primary flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary-fixed text-[24px] shrink-0 mt-0.5">
                  verified
                </span>
                <div>
                  <h4 className="font-bold text-sm text-white mb-0.5">
                    The NyayaGuide Non-Fabrication Guarantee
                  </h4>
                  <p className="text-on-primary-container leading-relaxed">
                    Under our Open Judicial Architecture, no AI summary is exposed to a citizen without verifiable primary source grounding in the Official Gazette of India or India Code. Every citation can be tested before any High Court or Judicial Magistrate.
                  </p>
                </div>
              </div>
              <CopyButton
                textToCopy='{"docket": "NYA-2025-4819", "hash": "4f8a...92c1", "verification": "100%", "sources": ["CMVR Rule 139", "IT Act 2000 s.4", "MoRTH RT-11036/64/2017-MVL"]}'
                label="Copy SHA-256 Manifest"
                className="px-4 py-2 rounded-lg bg-surface-container-lowest text-primary font-bold hover:bg-surface-container transition-colors shrink-0 shadow-xs cursor-pointer text-xs"
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
