// ── Core Domain Types ──

export interface Statute {
  id: string;
  title: string;
  shortTitle: string;
  actNumber: string;
  year: number;
  jurisdiction: "central" | "state";
  state?: string;
  ministry: string;
  status: "in-force" | "amended" | "repealed" | "notified";
  sections: number;
  chapters: number;
  lastAmended?: string;
  category: string;
  demoDataCodified: boolean;
  enactedDate: string;
  gazetteVerified?: string;
}

export interface LegalQuery {
  id: string;
  docketNumber: string;
  question: string;
  jurisdiction: string;
  dateContext: string;
  domain: string;
  timestamp: string;
  status: "processing" | "answered" | "clarification-needed" | "insufficient" | "source-unavailable";
}

export interface AiAnswer {
  docketNumber: string;
  question: string;
  keyConclusionHtml: string;
  plainLanguageSections: PlainLanguageSection[];
  statutoryProvision: StatutoryProvision;
  exceptions: string[];
  civicActions: CivicAction[];
  verificationStatus: VerificationStatus;
  sources: SourceReference[];
  suggestedFollowups: string[];
}

export interface PlainLanguageSection {
  icon: string;
  title: string;
  content: string;
}

export interface StatutoryProvision {
  title: string;
  gazetteRef: string;
  text: string;
  rule: string;
  effectiveDate: string;
  ministry: string;
}

export interface CivicAction {
  step: number;
  title: string;
  description: string;
}

export interface VerificationStatus {
  informationVerified: string;
  missingSpecifics: string;
  conditionalApplicability: string;
  auditStandard: string;
}

export interface SourceReference {
  id: string;
  type: "act" | "notification" | "circular" | "gazette";
  title: string;
  section?: string;
  authority: string;
  date: string;
  verified: boolean;
  url?: string;
}

export interface StatuteSection {
  id: string;
  number: string;
  title: string;
  chapter: string;
  chapterTitle: string;
  contentHtml: string;
  amendments: Amendment[];
  annotations: string[];
  badge?: string;
}

export interface Amendment {
  year: number;
  act: string;
  description: string;
  gazetteRef?: string;
}

export interface LegalScenario {
  icon: string;
  title: string;
  description: string;
  domain: string;
  href: string;
}

export type NavItem = {
  label: string;
  href: string;
  path: string;
  active?: boolean;
};
