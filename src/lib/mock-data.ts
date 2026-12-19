import type { Statute, LegalScenario, AiAnswer, LegalQuery, StatuteSection } from "./types";

// ── Popular Topics ──
export const popularTopics: {
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  sectionRef: string;
  href: string;
}[] = [
  {
    icon: "directions_car",
    title: "Motor Vehicles Act, 1988",
    subtitle: "Driving Licence & Documents",
    description:
      "Rules on renewals, validity grace periods, digital copy acceptance under Rule 139 CMVR, and learner permits.",
    sectionRef: "Section 14 & Rule 139",
    href: "/browse/motor-vehicles-act",
  },
  {
    icon: "speed",
    title: "MV Amendment Act, 2019",
    subtitle: "Traffic Rules & Penalties",
    description:
      "Speed regulations, compounding offences, helmet mandates, signal violations, electronic monitoring, and penalty schedules.",
    sectionRef: "Sections 177 to 200",
    href: "/browse/mv-amendment-2019",
  },
  {
    icon: "local_shipping",
    title: "CMVR & State Transport",
    subtitle: "Vehicle Registration & Transfer",
    description:
      "Inter-state NOC requirements, High Security Registration Plates (HSRP), fitness certificates, and Bharat BS-6 norms.",
    sectionRef: "Sections 39 to 65",
    href: "/browse/cmvr",
  },
  {
    icon: "menu_book",
    title: "Statutory Lexicon",
    subtitle: "Legal Sections Decoded",
    description:
      "Demystifying jargon in non-compound sections, court summons language, and the transition from IPC 1860 to Bharatiya Nyaya Sanhita (BNS) 2023.",
    sectionRef: "IPC → BNS Concordance",
    href: "/browse/bns-concordance",
  },
];

// ── Trust Metrics ──
export const trustMetrics = [
  { value: "840+", label: "Central Acts Digitized" },
  { value: "100%", label: "Verbatim Gazette Citations" },
  { value: "12", label: "Indian Languages Supported" },
  { value: "Zero", label: "Advocate Jargon Retained", accent: true },
];

// ── How It Works Steps ──
export const howItWorksSteps = [
  {
    step: "01",
    icon: "chat",
    title: "Ask your question",
    description:
      "Type your query in everyday English or transliterated Indian vernacular. No advocate jargon, legal codes, or procedural knowledge required.",
    example: {
      label: "Citizen Input:",
      text: '"Can police confiscate my phone during checking?"',
    },
  },
  {
    step: "02",
    icon: "search",
    title: "Find relevant legal sources",
    description:
      "Our deterministic engine cross-references verbatim sections from India Code, state enactments, judicial precedents, and gazette notifications.",
    example: {
      label: "Statutory Linkage:",
      text: "CrPC Sec 91 / BNS Sec 94 & Virendra Khanna Precedent",
    },
  },
  {
    step: "03",
    icon: "description",
    title: "Understand with references",
    description:
      "Receive an easy-to-read summary paired side-by-side with original statutory text, section numbers, official guidelines, and citation links.",
    example: {
      label: "Result Delivered:",
      text: "Plain Summary + Verbatim Law + Action Steps",
    },
  },
];

// ── Suggested Queries ──
export const suggestedQueries = [
  "Expired DL validity",
  "Traffic challan camera penalty",
  "Bike series registration transfer",
  "BNS Section 109 explanation",
];

// ── Legal Scenarios (Ask Page) ──
export const legalScenarios: LegalScenario[] = [
  {
    icon: "article",
    title: "Decode a Legal Section",
    description:
      "Break down summons, FIR clauses, compoundable vs non-compoundable definitions in simple words.",
    domain: "general",
    href: "/ask",
  },
  {
    icon: "badge",
    title: "Required Driving Documents",
    description:
      "DigiLocker and mParivahan acceptance rules under Rule 139 CMVR, physical seizure thresholds.",
    domain: "traffic",
    href: "/ask?topic=driving-documents",
  },
  {
    icon: "receipt_long",
    title: "Explain a Traffic Rule",
    description:
      "Fine revisions under 2019 MVA amendment, Lok Adalat payment windows, and challan contesting steps.",
    domain: "traffic",
    href: "/ask?topic=traffic-rules",
  },
  {
    icon: "shield",
    title: "Know Your Legal Rights",
    description:
      "Police questioning protections, tenant deposit return obligations, and consumer dispute filings.",
    domain: "rights",
    href: "/ask?topic=rights",
  },
];

// ── Browse Laws - Statutes ──
export const statutes: Statute[] = [
  {
    id: "mva-1988",
    title: "Motor Vehicles Act, 1988",
    shortTitle: "MVA 1988",
    actNumber: "Act No. 59 of 1988",
    year: 1988,
    jurisdiction: "central",
    ministry: "Ministry of Road Transport and Highways (MoRTH) & Legislative Department",
    status: "in-force",
    sections: 217,
    chapters: 14,
    lastAmended: "Amended 2019",
    category: "Motor Vehicles & Safety",
    demoDataCodified: true,
    enactedDate: "14 Oct 1988 / 1 Jul 1989",
    gazetteVerified: "12 April 2025",
  },
  {
    id: "cmvr-1989",
    title: "Central Motor Vehicles Rules, 1989 (CMVR)",
    shortTitle: "CMVR 1989",
    actNumber: "Subordinate Rule",
    year: 1989,
    jurisdiction: "central",
    ministry: "Ministry of Road Transport and Highways (MoRTH)",
    status: "in-force",
    sections: 178,
    chapters: 0,
    lastAmended: "Amended 2024",
    category: "Motor Vehicles & Safety",
    demoDataCodified: true,
    enactedDate: "02 May 2025",
  },
  {
    id: "mva-amendment-2019",
    title: "Motor Vehicles (Amendment) Act, 2019 (Act No. 32 of 2019)",
    shortTitle: "MV Amendment 2019",
    actNumber: "Act No. 32 of 2019",
    year: 2019,
    jurisdiction: "central",
    ministry: "Parliament of India / Ministry of Law and Justice",
    status: "in-force",
    sections: 93,
    chapters: 0,
    category: "Motor Vehicles & Safety",
    demoDataCodified: true,
    enactedDate: "09 Aug 2019",
    gazetteVerified: "28 March 2025",
  },
  {
    id: "morth-circular-2018",
    title: "MoRTH Advisory Circular on Electronic Driving Licences & Vehicle RC (2018)",
    shortTitle: "MoRTH DL Advisory",
    actNumber: "No. RT-11036/64/2017-MVL",
    year: 2018,
    jurisdiction: "central",
    ministry:
      "Joint Secretary (Transport), MoRTH, Govt. of India",
    status: "in-force",
    sections: 4,
    chapters: 0,
    category: "Motor Vehicles & Safety",
    demoDataCodified: true,
    enactedDate: "15 Jan 2025",
  },
  {
    id: "bns-2023",
    title: "Bharatiya Nyaya Sanhita, 2023 (BNS)",
    shortTitle: "BNS 2023",
    actNumber: "Act No. 45 of 2023",
    year: 2023,
    jurisdiction: "central",
    ministry: "Ministry of Home Affairs / Parliament of India",
    status: "in-force",
    sections: 358,
    chapters: 20,
    category: "Criminal Law & BNS",
    demoDataCodified: true,
    enactedDate: "1 July 2024",
    gazetteVerified: "18 May 2025",
  },
];

// ── Sample Answer ──
export const sampleAnswer: AiAnswer = {
  docketNumber: "NYA-2025-4819",
  question:
    "Can traffic police physically seize my original driving licence if I show it on DigiLocker or mParivahan app?",
  keyConclusionHtml:
    "<strong>No, traffic police cannot physically seize your original driving licence for routine minor infractions</strong> (such as failure to wear a helmet or jumping a traffic signal) provided you produce a verified electronic driving licence or registration through the government <strong>DigiLocker</strong> or <strong>mParivahan</strong> applications.",
  plainLanguageSections: [
    {
      icon: "verified",
      title: "Parity of Electronic Documents",
      content:
        "Under the 2018 amendment to Rule 139 of the Central Motor Vehicles Rules (CMVR), 1989, digital documents displayed via designated government repositories have the same legal standing as physical documents under Section 4 of the Information Technology Act, 2000.",
    },
    {
      icon: "block",
      title: "Electronic Seizure (No Physical Confiscation)",
      content:
        "Even when an offence legally qualifies for licence impounding or suspension, officers must execute the seizure electronically through the VAHAN / SARATHI database registry. They do not have the right to demand a physical card if the digital version is logged.",
    },
  ],
  statutoryProvision: {
    title: "Central Motor Vehicles Rules, 1989 — Rule 139",
    gazetteRef: "Gazette Notification G.S.R. 1081(E)",
    text: '"The driver or a conductor with licence may produce in physical or electronic form, within fifteen days of demand: provided that if any document is produced in electronic form through the DigiLocker or mParivahan mobile application, the same shall be treated as equivalent to physical production…"',
    rule: "Rule 139, Central Motor Vehicles Rules, 1989 (As amended w.e.f. 02-11-2018)",
    effectiveDate: "02-11-2018",
    ministry: "Ministry of Road Transport and Highways (MoRTH)",
  },
  exceptions: [
    "Authorized Apps Only: Photos, phone gallery screenshots, PDF scans, or WhatsApp forwarded copies do NOT qualify as valid electronic documents. The licence must be fetched live within DigiLocker or mParivahan.",
    "Grave Offence Impounding: Under Sec 206(4) of MV Act, for serious crimes like drunk driving (Sec 185) or dangerous driving (Sec 184), an officer (Sub-Inspector+) can seize credentials by entering revocation directly on the VAHAN database.",
    "15-Day Grace Production: If your mobile battery is depleted or network service is down, Rule 139 allows a 15-day window to produce the valid electronic or physical documents before the designated police authority without summary penalty.",
  ],
  civicActions: [
    {
      step: 1,
      title: "Present the In-App Verified QR Code",
      description:
        "Open DigiLocker or mParivahan, tap on your Driving Licence, and present the cryptographic QR code. Request the enforcement officer to scan it using their handheld e-Challan terminal or mParivahan inspector scanner.",
    },
    {
      step: 2,
      title: "Cite Official Central Directive RT-11036/64/2017-MVL",
      description:
        'If an officer insists on taking physical custody during regular routine checking, politely state: "Officer, as per MoRTH Circular RT-11036/64/2017-MVL and CMVR Rule 139, DigiLocker verified documents are legally sufficient. Please issue an electronic verification or digital receipt."',
    },
    {
      step: 3,
      title: "Redressal & Dispute Contestation Channels",
      description:
        "If an unlawful fine is imposed for 'not carrying physical documents', you can contest the challan before the Virtual Court (vCourts portal) by uploading your DigiLocker timestamped record, or report to the state traffic supervisory grievance portal.",
    },
  ],
  verificationStatus: {
    informationVerified:
      "Central Motor Vehicles Rules 1989 & IT Act 2000 provisions verified against official India Code gazettes.",
    missingSpecifics:
      "Local state traffic police standing orders or municipal commissioner notifications (e.g., specific city e-challan portals) were not specified in query.",
    conditionalApplicability:
      "Applicability depends on whether digital copy is actively generated within authenticated government apps; static gallery screenshots are statutorily invalid.",
    auditStandard: "NALSA-NDAP-2024 · Tier 1 Codified",
  },
  sources: [
    {
      id: "src-1",
      type: "act",
      title: "India Code: Motor Vehicles Act 1988 (Act 59 of 1988)",
      authority: "India Code Legislative Repository",
      date: "1988",
      verified: true,
    },
    {
      id: "src-2",
      type: "notification",
      title: "MoRTH Notification No. RT-11036/64/2017-MVL",
      authority: "Ministry of Road Transport and Highways",
      date: "2017",
      verified: true,
    },
    {
      id: "src-3",
      type: "act",
      title: "NALSA / DLSA Legal Assistance: Helpline 15100",
      authority: "National Legal Services Authority",
      date: "2024",
      verified: true,
    },
  ],
  suggestedFollowups: [
    "What if an officer refuses to scan the DigiLocker QR code?",
    "Can insurance and PUC certificates also be shown in DigiLocker?",
    "How to contest an invalid e-challan in Virtual Court?",
  ],
};

// ── Sample Statute Section ──
export const sampleSection: StatuteSection = {
  id: "mva-s130",
  number: "130",
  title: "Duty to produce licence and certificate of registration",
  chapter: "VIII",
  chapterTitle: "Control of Traffic",
  contentHtml: `
    <p><strong>(1)</strong>The driver of a motor vehicle in any public place shall, on demand by any police officer in uniform, produce his licence for examination:</p>
    <blockquote class="statutory-blockquote ml-4 my-4">
      <em>Provided</em> that the driver may, if not so required by any police officer in uniform to produce his licence on the spot, produce within fifteen days from the date of demand the licence in person, or send by registered post to the officer, or to the police station specified by the officer, a copy of the licence duly attested:
      <br/><br/>
      [Subs. by Act 54 of 1994, s. 39, for proviso to sub-section (1) (w.e.f. 14-11-1994)]
    </blockquote>
    <p><strong>(2)</strong>The conductor, if any, of a motor vehicle on any public place shall, on demand by any officer of the Motor Vehicles Department authorised in this behalf, produce the licence for examination.</p>
    <p><strong>(3)</strong>The owner of a motor vehicle (other than a vehicle registered under section 60), or in his absence the driver or other person in charge of the vehicle, shall, on demand by a registering authority or any other officer authorised by the State Government, produce the certificate of registration of the vehicle and, where the vehicle is a transport vehicle, the certificate of fitness referred to in section 56 and the permit:</p>
    <blockquote class="statutory-blockquote ml-4 my-4">
      <em>Provided</em> that there shall be no contravention of this sub-section if the owner, driver or other person in charge of the vehicle produces within fifteen days of demand, the certificate of registration, certificate of fitness and permit in person or sends them by registered post to the registering authority or officer.
    </blockquote>
    <div class="mt-6 p-4 rounded-lg bg-saffron/5 border-l-4 border-saffron">
      <p class="text-xs font-semibold uppercase tracking-wider text-on-tertiary-container mb-2">
        <span class="inline-flex items-center gap-1"><span class="material-symbols-outlined text-sm">new_releases</span> INSERTED VIA ACT 32 OF 2019 — ELECTRONIC COMPLIANCE</span>
      </p>
      <p class="font-statutory text-base"><strong>(4)</strong> If the licence referred to in sub-section (1) or the certificate of registration referred to in sub-section (3) is produced in an electronic form or through such electronic portal as may be prescribed by the Central Government, such electronic document shall be deemed to be sufficient compliance with the provisions of this section.</p>
    </div>
  `,
  amendments: [
    {
      year: 1994,
      act: "Act 54 of 1994 (Proviso Insertion)",
      description:
        "Prior substitution clarified the postal transmission procedure.",
      gazetteRef: "w.e.f. 14-11-1994",
    },
    {
      year: 2019,
      act: "Act 32 of 2019 (Digitization Reform)",
      description:
        'Gazette S.O. 3110(E). Added Sub-sec (4) declaring digital RC/DL parity under IT Act, 2000.',
      gazetteRef: "w.e.f. 01-09-2019",
    },
  ],
  annotations: [
    "Subs. by Act 54 of 1994, s. 39, for sub-section (1) (w.e.f. 14-11-1994). Prior substitution clarified the postal transmission procedure.",
    "Ins. by Act 32 of 2019, s. 45 (w.e.f. 01-09-2019), vide S.O. 3110(E) recognizing DigiLocker & mParivahan digital proofs.",
    "Subordinate Rule Concordance: Read with Rule 139 of Central Motor Vehicles Rules (CMVR), 1989 as substituted by MoRTH Notification G.S.R. 1081(E).",
  ],
};

// ── Filter Options ──
export const jurisdictions = [
  { value: "all", label: "Central (All India)", count: 1848 },
  { value: "karnataka", label: "Karnataka", count: 142 },
  { value: "maharashtra", label: "Maharashtra", count: 318 },
  { value: "delhi", label: "Delhi NCT", count: 112 },
  { value: "tamilnadu", label: "Tamil Nadu", count: 344 },
];

export const documentTypes = [
  { value: "acts", label: "Acts (Parliamentary)", count: 1240 },
  { value: "rules", label: "Codified Rules (CMVR, etc.)", count: 810 },
  { value: "notifications", label: "Gazette Notifications", count: 745 },
  { value: "circulars", label: "Official Circulars / SOPs", count: 545 },
];

export const legalCategories = [
  { value: "motor-vehicles", label: "Motor Vehicles & Safety", count: 14 },
  { value: "criminal", label: "Criminal Law & BNS", count: 8 },
  { value: "consumer", label: "Consumer & E-Commerce", count: 6 },
  { value: "digital-it", label: "Digital & IT Regulations", count: 4 },
  { value: "tenancy", label: "Tenancy & Urban Housing", count: 5 },
];

// ── Citizen Scenarios ──
export const citizenScenarios = [
  {
    icon: "local_police",
    domain: "Police Vehicle Stop",
    title: "Challan on the Road",
    description:
      "What documents can the officer of Sub-Inspector rank demand, investigative protocols (like 185 MVA), and rules against physical key removal.",
    sectionRef: "MV Sec 130, 185",
    href: "/ask?topic=challan",
  },
  {
    icon: "home",
    domain: "Tenant & Landlord",
    title: "Tenancy Disputes & Security",
    description:
      "Model Tenancy Act provisions regarding security deposit caps, 24-hour notice before premises inspection, and eviction restrictions.",
    sectionRef: "Model Tenancy Act Sec 11",
    href: "/ask?topic=tenancy",
  },
  {
    icon: "shopping_cart",
    domain: "Consumer Rights",
    title: "E-Commerce & Product Faults",
    description:
      "Filing complaints in the NCH portal, product liability under CPA 2019, and remedies for misleading advertisements or refund refusals.",
    sectionRef: "CPA 2019 Sec 35 & 84",
    href: "/ask?topic=consumer",
  },
];
