"use client";

import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GuardrailNav } from "@/components/guardrails/GuardrailNav";
import { sampleAnswer } from "@/lib/mock-data";
import { CopyButton } from "@/components/ui/CopyButton";
import { PrintButton } from "@/components/ui/PrintButton";
import { FeedbackWidget } from "@/components/ui/FeedbackWidget";
import { StatutoryQuote } from "@/components/ui/StatutoryQuote";
import { useLanguage } from "@/context/LanguageContext";

export function AnswerView() {
  const { t, isHindi } = useLanguage();

  const answerShareText = isHindi
    ? `न्यायगाइड वैधानिक विश्लेषण [डॉकैट #${sampleAnswer.docketNumber}]\n${sampleAnswer.question}\n\nमुख्य निष्कर्ष:\nकेंद्रीय मोटर वाहन नियम (CMVR) नियम 139 और आईटी एक्ट 2000 धारा 4 के अनुसार, आधिकारिक डिजीलॉकर या mParivahan ऐप में दिखाए जाने पर ट्रैफिक पुलिस आपका मूल ड्राइविंग लाइसेंस या आरसी जब्त नहीं कर सकती।`
    : `NyayaGuide Legal Synthesis [Docket #${sampleAnswer.docketNumber}]\n${sampleAnswer.question}\n\nKey Finding:\nTraffic police cannot physically seize your original driving licence if produced via verified DigiLocker or mParivahan under Rule 139 CMVR & Section 4 IT Act 2000.`;

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />
      <div className="pt-24">
        <GuardrailNav />
      </div>

      <main className="w-full bg-surface py-6 px-gutter flex-1">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Breadcrumbs & Docket Meta */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-1.5 text-on-surface-variant font-label-md">
              <Link href="/ask" className="hover:text-primary transition-colors">
                {t.nav.ask}
              </Link>
              <span className="text-outline">/</span>
              <span className="text-on-surface">{isHindi ? "सत्यापित परिणाम" : "Query Result"}</span>
              <span className="text-outline">/</span>
              <span className="text-secondary font-semibold">
                {isHindi ? "मोटर वाहन अधिनियम और डिजिटल दस्तावेज़" : "Motor Vehicles Act & Electronic Documents"}
              </span>
            </div>
            <Link
              href="/ask"
              className="text-secondary font-semibold hover:underline flex items-center gap-1 text-xs"
            >
              <span className="material-symbols-outlined text-[14px]">arrow_back</span>
              <span>{t.common.back}</span>
            </Link>
          </div>

          {/* Docket Banner */}
          <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2 font-citation-code">
                <span className="px-2 py-0.5 rounded bg-surface-container text-primary font-bold">
                  {t.common.docket} #{sampleAnswer.docketNumber}
                </span>
                <span className="text-outline-variant">•</span>
                <span className="text-on-surface-variant">
                  {t.common.jurisdiction}: {isHindi ? "अखिल भारतीय (केंद्रीय मोटर वाहन नियम)" : "All India (Central MV Rules)"}
                </span>
                <span className="text-outline-variant">•</span>
                <span className="text-on-surface-variant">
                  {t.common.enacted}: {isHindi ? "वर्तमान कानून (2024–2025)" : "Current Law (2024–2025)"}
                </span>
                <span className="text-outline-variant">•</span>
                <span className="text-on-surface-variant">
                  {isHindi ? "विषय: मोटर वाहन एवं इलेक्ट्रॉनिक दस्तावेज़" : "Topic: Motor Vehicles & Electronic Documents"}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-semibold text-[11px]">
                  {isHindi ? "प्रामाणिक कानूनी स्रोतों पर आधारित" : "Based on retrieved legal sources"}
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant text-[11px] font-citation-code">
                  {isHindi ? "शैक्षणिक नागरिक सामग्री" : "SAMPLE EDUCATIONAL CONTENT"}
                </span>
              </div>
            </div>

            <div>
              <span className="text-[10px] uppercase font-semibold text-on-surface-variant font-label-sm block">
                {t.common.citizenInquiry}
              </span>
              <h1 className="font-headline-sm text-primary text-base sm:text-lg font-bold mt-0.5">
                &quot;{sampleAnswer.question}&quot;
              </h1>
              <div className="flex items-center gap-2 mt-2 text-xs text-on-surface-variant font-citation-code">
                <span className="material-symbols-outlined text-secondary text-[16px]">verified</span>
                <span>
                  {isHindi
                    ? "न्यायगाइड संश्लेषण इंजन • ई-राजपत्र और MoRTH अधिनियमों के साथ सिंक्रनाइज़्ड"
                    : "NyayaGuide Synthesis Engine • Synchronized with e-Gazette and MoRTH Enactments"}
                </span>
              </div>
            </div>
          </div>

          {/* 2-Column Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Main Legal Evaluation */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/30 p-space-lg shadow-xs space-y-6">
                {/* Header & Quick Actions */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-surface-container-highest gap-3">
                  <div>
                    <h2 className="font-headline-sm text-primary text-base font-bold flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-[20px]">gavel</span>
                      <span>
                        {isHindi ? "विधिक मूल्यांकन एवं परामर्श सारांश" : "Legal Evaluation & Advisory Summary"}
                      </span>
                    </h2>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      {isHindi
                        ? "राजपत्र अधिसूचनाओं और संसदीय संहिताओं के विरुद्ध परीक्षित"
                        : "Validated against Gazette notifications and parliamentary statutes"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <CopyButton textToCopy={answerShareText} label={t.common.copy} />
                    <PrintButton label={t.common.print} />
                    <Link
                      href="/ask/sources"
                      className="px-2.5 py-1.5 rounded-lg bg-secondary text-on-secondary font-medium hover:bg-secondary/90 transition-colors flex items-center gap-1 text-xs"
                    >
                      <span className="material-symbols-outlined text-[14px]">inventory_2</span>
                      <span>{isHindi ? "डोजियर सहेजें" : "Save Dossier"}</span>
                    </Link>
                  </div>
                </div>

                {/* 01 In Simple Language */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-secondary uppercase tracking-wider mb-2 font-citation-code">
                    <span>01</span>
                    <span>{isHindi ? "सरल भाषा में व्याख्या" : "In Simple Language"}</span>
                  </div>
                  <p className="text-sm text-on-surface leading-relaxed mb-4">
                    {isHindi ? (
                      <>
                        केंद्रीय सरकार के आधिकारिक नियमों के अनुसार, ट्रैफिक पुलिस और प्रवर्तन अधिकारी <strong>आपका मूल भौतिक ड्राइविंग लाइसेंस या आरसी जब्त नहीं कर सकते</strong> यदि आप आधिकारिक <strong>डिजीलॉकर (DigiLocker)</strong> या <strong>mParivahan</strong> मोबाइल ऐप के माध्यम से प्रमाणित डिजिटल प्रति प्रस्तुत करते हैं। भारतीय कानून के तहत दोनों प्लेटफॉर्म आधिकारिक रूप से मान्यता प्राप्त हैं और मूल कागजी दस्तावेज़ों के समान कानूनी अधिकार रखते हैं।
                      </>
                    ) : (
                      <>
                        Under official central government rules, traffic police and enforcement officers <strong>cannot demand or physically seize your physical driving licence or registration certificate</strong> if you present an authentic, digitally verified copy through the official <strong>DigiLocker</strong> or <strong>mParivahan</strong> mobile applications. Both platforms are officially recognized electronic repositories under Indian law with statutory equivalence to original paper documents.
                      </>
                    )}
                  </p>

                  <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container-highest space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-primary block">
                      {isHindi ? "नागरिक के लिए मुख्य बिंदु" : "Key Citizen Takeaways"}
                    </span>
                    <ul className="space-y-2 text-xs text-on-surface-variant">
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-secondary text-[16px] shrink-0 mt-0.5">
                          check_circle
                        </span>
                        <span>
                          <strong>{isHindi ? "पूर्ण कानूनी समानता:" : "Full Legal Parity:"}</strong>{" "}
                          {isHindi
                            ? "सूचना प्रौद्योगिकी अधिनियम (IT Act), 2000 के तहत डिजीलॉकर और mParivahan रिकॉर्ड्स भौतिक कार्ड के समान कानूनी बल रखते हैं।"
                            : "DigiLocker and mParivahan records have equal legal force to physical cards under the Information Technology Act, 2000."}
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-secondary text-[16px] shrink-0 mt-0.5">
                          check_circle
                        </span>
                        <span>
                          <strong>{isHindi ? "भौतिक मांग पर रोक:" : "Physical Demand Disallowed:"}</strong>{" "}
                          {isHindi
                            ? "सामान्य चेकिंग के दौरान ट्रैफिक पुलिसकर्मी प्लास्टिक या लैमिनेटेड भौतिक कार्ड दिखाने के लिए बाध्य नहीं कर सकते।"
                            : "Traffic personnel cannot insist on physical plastic or laminated cards during standard roadside spot checks."}
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-secondary text-[16px] shrink-0 mt-0.5">
                          check_circle
                        </span>
                        <span>
                          <strong>{isHindi ? "केवल इलेक्ट्रॉनिक जब्ती:" : "Electronic Impounding Only:"}</strong>{" "}
                          {isHindi
                            ? "यदि कोई गंभीर अपराध लाइसेंस निलंबन योग्य है, तो अधिकारी भौतिक कार्ड छीनने के बजाय VAHAN / SARATHI डेटाबेस में डिजिटल जब्ती दर्ज करता है।"
                            : "If an offence warrants licence suspension, the officer records the endorsement electronically in the VAHAN / SARATHI database rather than seizing physical documents."}
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* 02 What the Law Says */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-secondary uppercase tracking-wider mb-2 font-citation-code">
                    <span>02</span>
                    <span>{isHindi ? "कानून क्या कहता है" : "What The Law Says"}</span>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed mb-3">
                    {isHindi
                      ? "इलेक्ट्रॉनिक वाहन प्रमाणपत्रों से संबंधित वैधानिक ढांचा केंद्रीय मोटर वाहन नियम (CMVR), 1989 के नियम 139 (सा.का.नि. 1081(अ) द्वारा संशोधित) और सूचना प्रौद्योगिकी अधिनियम, 2000 की धारा 4 के संयुक्त प्रावधानों पर आधारित है।"
                      : "The statutory framework governing electronic vehicle credentials rests upon the joint application of Rule 139 of the Central Motor Vehicles Rules (CMVR), 1989 (as amended by Notification G.S.R. 1081(E)) and Section 4 of the Information Technology Act, 2000."}
                  </p>

                  <StatutoryQuote
                    title={isHindi ? "केंद्रीय मोटर वाहन नियम, 1989 • नियम 139" : "Central Motor Vehicles Rules, 1989 • Rule 139"}
                    reference={isHindi ? "सटीक आधिकारिक राजपत्र उद्धरण" : "CODIFIED OFFICIAL GAZETTE EXCERPT (VERBATIM)"}
                    footerLeft="Source: MoRTH Notification G.S.R. 1081(E)"
                    footerRight="Effective: 02 Nov 2018"
                  >
                    {isHindi
                      ? "\"चालक या परिचालक मांग की तिथि से पंद्रह दिनों के भीतर भौतिक या इलेक्ट्रॉनिक रूप में लाइसेंस प्रस्तुत कर सकता है: बशर्ते कि यदि कोई दस्तावेज़ डिजिलॉकर या mParivahan मोबाइल एप्लिकेशन के माध्यम से इलेक्ट्रॉनिक रूप में प्रस्तुत किया जाता है, तो उसे भौतिक दस्तावेज़ प्रस्तुत करने के समकक्ष माना जाएगा और प्रवर्तन अधिकारी भौतिक दस्तावेज़ों की मांग नहीं करेंगे...\""
                      : "\"The driver or a conductor with licence may produce in physical or electronic form, within fifteen days from the date of demand: provided that if any document is produced in electronic form through the DigiLocker or mParivahan mobile application, the same shall be treated as equivalent to physical production of documents and enforcement officers shall not demand physical documents...\""}
                  </StatutoryQuote>
                </div>

                {/* 03 Important Conditions & Statutory Exceptions */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-secondary uppercase tracking-wider mb-2 font-citation-code">
                    <span>03</span>
                    <span>{isHindi ? "महत्वपूर्ण शर्तें व वैधानिक अपवाद" : "Important Conditions & Statutory Exceptions"}</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl bg-surface-container-low border border-surface-container-highest text-xs">
                      <div className="flex items-center gap-1.5 text-primary font-semibold mb-1">
                        <span className="material-symbols-outlined text-[16px] text-secondary">
                          smartphone
                        </span>
                        <span>{isHindi ? "1. केवल अधिकृत ऐप्स" : "1. Authorized Apps Only"}</span>
                      </div>
                      <p className="text-on-surface-variant leading-relaxed text-[11px]">
                        {isHindi
                          ? "फोन की फोटो, गैलरी स्क्रीनशॉट या व्हाट्सएप फॉरवर्ड वैध नहीं हैं। दस्तावेज़ का डिजिलॉकर या mParivahan ऐप के भीतर लाइव सत्यापित होना अनिवार्य है।"
                          : "Photos, phone gallery screenshots, PDF scans, or WhatsApp forwarded copies do NOT qualify as valid electronic documents. The licence must be fetched live within DigiLocker or mParivahan."}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-surface-container-low border border-surface-container-highest text-xs">
                      <div className="flex items-center gap-1.5 text-primary font-semibold mb-1">
                        <span className="material-symbols-outlined text-[16px] text-on-tertiary-container">
                          gavel
                        </span>
                        <span>{isHindi ? "2. गंभीर अपराध में ज़ब्ती" : "2. Grave Offence Impounding"}</span>
                      </div>
                      <p className="text-on-surface-variant leading-relaxed text-[11px]">
                        {isHindi
                          ? "एमवी एक्ट की धारा 206(4) के तहत गंभीर अपराधों (जैसे शराब पीकर गाड़ी चलाना) में सब-इंस्पेक्टर स्तर का अधिकारी वाहन पोर्टल पर डिजिटल जब्ती दर्ज कर सकता है।"
                          : "Under Sec 206(4) of MV Act, for serious crimes like drunk driving (Sec 185) or dangerous driving (Sec 184), an officer (Sub-Inspector+) can seize credentials by entering revocation directly on the VAHAN database."}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-surface-container-low border border-surface-container-highest text-xs">
                      <div className="flex items-center gap-1.5 text-primary font-semibold mb-1">
                        <span className="material-symbols-outlined text-[16px] text-secondary">
                          schedule
                        </span>
                        <span>{isHindi ? "3. 15 दिनों की अनुग्रह अवधि" : "3. 15-Day Grace Production"}</span>
                      </div>
                      <p className="text-on-surface-variant leading-relaxed text-[11px]">
                        {isHindi
                          ? "यदि फोन की बैटरी समाप्त हो गई है या नेटवर्क नहीं है, तो नियम 139 के अनुसार बिना तात्कालिक दंड के 15 दिनों के भीतर दस्तावेज़ प्रस्तुत करने का अधिकार प्राप्त है।"
                          : "If your mobile battery is depleted or network service is down, Rule 139 allows a 15-day window to produce the valid electronic or physical documents before the designated police authority without summary penalty."}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 04 Civic Action Protocol */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-secondary uppercase tracking-wider mb-2 font-citation-code">
                    <span>04</span>
                    <span>{isHindi ? "नागरिक कार्य योजना: आपको क्या करना चाहिए" : "Civic Action Protocol: What You Should Do"}</span>
                  </div>
                  <div className="space-y-3">
                    {[
                      {
                        step: "A",
                        title: isHindi ? "ऐप का सत्यापित क्यूआर कोड दिखाएं" : "Present the In-App Verified QR Code",
                        desc: isHindi
                          ? "डिजीलॉकर या mParivahan खोलें, ड्राइविंग लाइसेंस पर टैप करें और क्यूआर कोड दिखाएं। अधिकारी से इसे अपने हैंडहेल्ड ई-चालान स्कैनर से स्कैन करने का आग्रह करें।"
                          : "Open DigiLocker or mParivahan, tap on your Driving Licence, and present the cryptographic QR code. Request the enforcement officer to scan it using their handheld e-Challan terminal or mParivahan inspector scanner.",
                      },
                      {
                        step: "B",
                        title: isHindi ? "आधिकारिक केंद्रीय परिपत्र RT-11036/64 का उल्लेख करें" : "Cite Official Central Directive RT-11036/64/2017-MVL",
                        desc: isHindi
                          ? 'यदि अधिकारी फिर भी भौतिक कार्ड की मांग करे, तो कहें: "अधिकारी महोदय, MoRTH परिपत्र RT-11036/64 और CMVR नियम 139 के तहत डिजिलॉकर के दस्तावेज़ पूर्णतः मान्य हैं। कृपया इलेक्ट्रॉनिक सत्यापन करें।"'
                          : 'If an officer insists on taking physical custody during regular routine checking, politely state: "Officer, as per MoRTH Circular RT-11036/64/2017-MVL and CMVR Rule 139, DigiLocker verified documents are legally sufficient. Please issue an electronic verification or digital receipt."',
                      },
                      {
                        step: "C",
                        title: isHindi ? "अवैध चालान के विरुद्ध वर्चुअल कोर्ट में अपील" : "Redressal & Dispute Contestation Channels",
                        desc: isHindi
                          ? "यदि 'भौतिक दस्तावेज़ न रखने' पर अवैध चालान काटा जाता है, तो आप वर्चुअल कोर्ट (vCourts पोर्टल) पर अपने डिजीलॉकर के टाइमस्टैम्प रिकॉर्ड के साथ चालान को चुनौती दे सकते हैं।"
                          : "If an unlawful fine is imposed for 'not carrying physical documents', you can contest the challan before the Virtual Court (vCourts portal) by uploading your DigiLocker timestamped record, or report to the state traffic supervisory grievance portal.",
                      },
                    ].map((item) => (
                      <div
                        key={item.step}
                        className="p-3.5 rounded-xl bg-surface-container-low border border-surface-container-highest flex items-start gap-3"
                      >
                        <div className="w-6 h-6 rounded-md bg-secondary text-on-secondary font-bold text-xs flex items-center justify-center shrink-0">
                          {item.step}
                        </div>
                        <div className="text-xs">
                          <h4 className="font-semibold text-primary mb-0.5">{item.title}</h4>
                          <p className="text-on-surface-variant leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Feedback and Contestation */}
                <div className="pt-4 border-t border-surface-container-highest flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                  <FeedbackWidget />
                  <div className="flex items-center gap-2">
                    <Link
                      href="/browse"
                      className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-medium transition-colors"
                    >
                      {isHindi ? "इंडिया कोड रिपॉजिटरी" : "India Code Repository"}
                    </Link>
                    <Link
                      href="/ask"
                      className="px-3 py-1.5 rounded-lg bg-secondary text-on-secondary font-semibold hover:bg-secondary/90 transition-colors"
                    >
                      {isHindi ? "अनुवर्ती प्रश्न पूछें" : "Ask Follow-up"}
                    </Link>
                  </div>
                </div>

                {/* Suggested Follow-ups */}
                <div className="space-y-2 pt-2">
                  <span className="text-xs font-semibold text-primary block">
                    {isHindi ? "सुझाए गए अनुवर्ती प्रश्न" : "SUGGESTED FOLLOW-UP INQUIRIES"}
                  </span>
                  <div className="flex flex-col gap-1.5 text-xs">
                    {(isHindi
                      ? [
                          "यदि फोन की बैटरी बंद हो जाए तो ट्रैफिक चेकिंग में क्या अधिकार हैं?",
                          "क्या पुलिस सड़क पर वाहन की चाबी निकाल सकती है?",
                          "डिजिलॉकर में पीयूसी प्रमाणपत्र कैसे मान्य होता है?",
                        ]
                      : sampleAnswer.suggestedFollowups
                    ).map((q, i) => (
                      <Link
                        key={i}
                        href={`/ask?q=${encodeURIComponent(q)}`}
                        className="p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-secondary font-medium transition-colors flex items-center justify-between group"
                      >
                        <span>&quot;{q}&quot;</span>
                        <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                          arrow_forward
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Verification Status & Citations */}
            <div className="lg:col-span-4 space-y-6">
              {/* Statutory Verification Status */}
              <div className="p-space-md rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-4">
                <div className="pb-3 border-b border-surface-container-highest">
                  <div className="flex items-center gap-2 text-primary font-headline-sm text-sm font-bold">
                    <span className="material-symbols-outlined text-secondary text-[18px]">verified</span>
                    <span>{isHindi ? "वैधानिक सत्यापन स्थिति" : "Statutory Verification Status"}</span>
                  </div>
                  <p className="text-[11px] text-on-surface-variant mt-0.5">
                    {isHindi ? "संवैधानिक एवं राजपत्र पूर्णता ऑडिट" : "Constitutional & Gazette Completeness Audit"}
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-lg bg-secondary/5 border border-secondary/20">
                    <div className="flex items-center gap-1.5 text-secondary font-semibold mb-1">
                      <span className="material-symbols-outlined text-[16px]">check_circle</span>
                      <span>{isHindi ? "सत्यापित जानकारी" : "INFORMATION VERIFIED"}</span>
                    </div>
                    <p className="text-on-surface-variant text-[11px] leading-relaxed">
                      {isHindi
                        ? "MoRTH राजपत्र अधिसूचना G.S.R. 1081(E) और केंद्रीय मोटर वाहन नियम 139 के साथ 100% सत्यापित।"
                        : sampleAnswer.verificationStatus.informationVerified}
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-tertiary-container/5 border border-on-tertiary-container/20">
                    <div className="flex items-center gap-1.5 text-on-tertiary-container font-semibold mb-1">
                      <span className="material-symbols-outlined text-[16px]">warning</span>
                      <span>{isHindi ? "अतिरिक्त विशिष्ट विवरण" : "MISSING QUERY SPECIFICS"}</span>
                    </div>
                    <p className="text-on-surface-variant text-[11px] leading-relaxed">
                      {isHindi
                        ? "यदि विशिष्ट राज्य (जैसे कर्नाटक, दिल्ली, महाराष्ट्र) का नियम लागू है, तो राज्यवार ई-चालान एसओपी की जांच करें।"
                        : sampleAnswer.verificationStatus.missingSpecifics}
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-surface-container-low border border-surface-container-highest">
                    <div className="flex items-center gap-1.5 text-primary font-semibold mb-1">
                      <span className="material-symbols-outlined text-[16px]">info</span>
                      <span>{isHindi ? "सशर्त प्रयोज्यता" : "CONDITIONAL APPLICABILITY"}</span>
                    </div>
                    <p className="text-on-surface-variant text-[11px] leading-relaxed">
                      {isHindi
                        ? "यह सुरक्षा केवल आधिकारिक डिजिलॉकर या mParivahan ऐप्स पर लागू है। फोन गैलरी फोटो या स्कैन पर नहीं।"
                        : sampleAnswer.verificationStatus.conditionalApplicability}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-surface-container-highest flex items-center justify-between text-[11px] text-on-surface-variant font-citation-code">
                  <span>{isHindi ? "ऑडिट मानक:" : "Audit Standard:"}</span>
                  <span className="font-semibold text-primary">
                    {sampleAnswer.verificationStatus.auditStandard}
                  </span>
                </div>
              </div>

              {/* Sources & References */}
              <div className="p-space-md rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs space-y-4">
                <div className="pb-3 border-b border-surface-container-highest">
                  <div className="flex items-center gap-2 text-primary font-headline-sm text-sm font-bold">
                    <span className="material-symbols-outlined text-secondary text-[18px]">menu_book</span>
                    <span>{isHindi ? "स्रोत एवं उद्धरण" : "Sources & References"}</span>
                  </div>
                  <p className="text-[11px] text-on-surface-variant mt-0.5">
                    {isHindi ? "उद्धृत आधिकारिक प्रकाशन और राजपत्र" : "Authoritative publications and gazettes cited"}
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  {sampleAnswer.sources.map((src) => (
                    <div key={src.id} className="p-3 rounded-lg bg-surface-container-low border border-surface-container-highest">
                      <div className="flex items-center justify-between mb-1 text-[11px] font-citation-code">
                        <span className="text-secondary font-bold">{src.id.toUpperCase()}</span>
                        <span className="text-on-surface-variant capitalize">{src.type}</span>
                      </div>
                      <h5 className="font-semibold text-primary mb-1">{src.title}</h5>
                      <p className="text-[11px] text-on-surface-variant mb-2">
                        {isHindi ? "प्राधिकरण:" : "Authority:"} {src.authority} • {isHindi ? "वर्ष:" : "Year:"} {src.date}
                      </p>
                      <Link href="/ask/sources" className="text-secondary font-semibold hover:underline flex items-center gap-0.5 text-[11px]">
                        <span>{isHindi ? "आधिकारिक स्रोत खोलें" : "Open Official Source"}</span>
                        <span className="material-symbols-outlined text-[12px]">open_in_new</span>
                      </Link>
                    </div>
                  ))}
                </div>

                {/* India Code Digital Node */}
                <div className="pt-2 border-t border-surface-container-highest flex items-center gap-2 text-xs">
                  <div className="w-7 h-7 rounded-md bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[16px]">dns</span>
                  </div>
                  <div>
                    <div className="font-semibold text-primary">{isHindi ? "इंडिया कोड डिजिटल नोड" : "India Code Digital Node"}</div>
                    <div className="text-[11px] text-on-surface-variant">
                      {isHindi
                        ? "राष्ट्रीय विधायी संग्रह से सीधे जुड़ा। सभी उद्धरण केंद्रीय अधिनियमों से क्रॉस-रेफरेंस्ड हैं।"
                        : "Connected to National Legislative Archive. All citations cross-referenced with Central Acts."}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
