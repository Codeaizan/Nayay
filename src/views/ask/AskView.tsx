import { ChatWorkspace } from "./ChatWorkspace";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const copy = {
  en: {
                  answered: "Answer",
    needs_context: "More details needed",
    insufficient_evidence: "Insufficient evidence",
    incident_date: "Date of the incident",
    document_format: "How was the document shown?",
    formatPlaceholder: "Select a document format",
    digital_validated: "Electronic document, validated by the officer",
    digital_unconfirmed: "Electronic document, validation unknown or incomplete",
    physical: "Physical document only",
      sources: "Sources used",
    effectiveFrom: "Effective from",
    asOf: "Date assessed",
    evidence: "Showing source summaries directly.",
    },
  hi: {
                  answered: "जवाब",
    needs_context: "और जानकारी चाहिए",
    insufficient_evidence: "पर्याप्त स्रोत नहीं मिले",
    incident_date: "घटना की तारीख",
    document_format: "दस्तावेज़ कैसे दिखाया गया था?",
    formatPlaceholder: "दस्तावेज़ का रूप चुनें",
    digital_validated: "इलेक्ट्रॉनिक दस्तावेज़, अधिकारी ने जाँच की",
    digital_unconfirmed: "इलेक्ट्रॉनिक दस्तावेज़, जाँच अधूरी या अज्ञात है",
    physical: "केवल भौतिक दस्तावेज़",
      sources: "इस्तेमाल किए गए स्रोत",
    effectiveFrom: "इस तारीख से प्रभावी",
    asOf: "जिस तारीख के आधार पर जाँच हुई",
    evidence: "स्रोतों के सारांश सीधे दिखाए जा रहे हैं।",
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


export function AskView({ initialQuestion }: { initialQuestion: string }) {
  return (
    <>
      <Header />
      <div className="pt-24">
        <ChatWorkspace initialQuestion={initialQuestion} answerCopy={copy} />
      </div>
      <Footer />
    </>
  );
}
