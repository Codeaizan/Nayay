export type Language = "en" | "hi";

export interface TranslationSchema {
  nav: {
    disclaimerBar: string;
    article39A: string;
    indiaCodeSynced: string;
    brandName: string;
    brandTagline: string;
    home: string;
    ask: string;
    browse: string;
    guardrails: string;
    verifiedAnswer: string;
    nalsaHelpline: string;
    citizenSession: string;
    verifiedPublicMode: string;
    languageToggle: string;
  };
  hero: {
    civicPill: string;
    syncedPill: string;
    titlePre: string;
    titleHighlight: string;
    subtitle: string;
    searchPlaceholder: string;
    askBtn: string;
    trustStatement: string;
    suggestedInquiries: string;
    suggestedQueries: string[];
    voiceTooltip: string;
    voiceNoticeTitle: string;
    voiceNoticeDesc: string;
    matchFoundTitle: string;
    matchFoundDesc: string;
    readFullAnalysis: string;
  };
  metrics: {
    actsCount: string;
    actsLabel: string;
    gazetteCount: string;
    gazetteLabel: string;
    langsCount: string;
    langsLabel: string;
    jargonCount: string;
    jargonLabel: string;
  };
  topics: {
    tag: string;
    title: string;
    subtitle: string;
    browseAll: string;
    items: {
      title: string;
      subtitle: string;
      description: string;
      sectionRef: string;
      href: string;
      icon: string;
    }[];
  };
  dualEngine: {
    tag: string;
    title: string;
    description: string;
    bullet1: string;
    bullet2: string;
    sampleRuleRef: string;
    sampleBadge: string;
    plainLangHeading: string;
    plainLangText: string;
    codifiedHeading: string;
    codifiedRef: string;
    codifiedRule: string;
    codifiedGazette: string;
    codifiedQuote: string;
  };
  howItWorks: {
    tag: string;
    title: string;
    subtitle: string;
    steps: {
      step: string;
      icon: string;
      title: string;
      description: string;
      exampleLabel: string;
      exampleText: string;
    }[];
  };
  whyUs: {
    tag: string;
    title: string;
    subtitle: string;
    items: {
      icon: string;
      title: string;
      desc: string;
    }[];
  };
  nalsa: {
    tag: string;
    title: string;
    description: string;
    compactTitle: string;
    compactDesc: string;
    helplineTitle: string;
    helplinePhone: string;
    helplineSub: string;
    applyBtn: string;
    portalLink: string;
    freeTollFree: string;
  };
  scenarios: {
    title: string;
    subtitle: string;
    readProcedure: string;
    items: {
      icon: string;
      domain: string;
      title: string;
      description: string;
      sectionRef: string;
      href: string;
    }[];
  };
  footer: {
    disclaimerHeading: string;
    disclaimerText: string;
    aboutBrand: string;
    publicCivicInfra: string;
    colBrowseTitle: string;
    colSourcesTitle: string;
    colEthicsTitle: string;
    copyright: string;
    aiGuardrails: string;
    indiaCodeSync: string;
  };
  common: {
    back: string;
    copy: string;
    copied: string;
    print: string;
    feedbackQuestion: string;
    feedbackYes: string;
    feedbackNo: string;
    feedbackThanks: string;
    docket: string;
    jurisdiction: string;
    enacted: string;
    verifiedGrounded: string;
    citizenInquiry: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      disclaimerBar: "Legal Information Only — Not Legal Advice",
      article39A: "Citizen Legal Empowerment Initiative • Article 39A",
      indiaCodeSynced: "India Code Synced",
      brandName: "NyayaGuide",
      brandTagline: "National Legal Awareness",
      home: "Home",
      ask: "Ask NyayaGuide",
      browse: "Browse Laws",
      guardrails: "AI Guardrails",
      verifiedAnswer: "Verified Answer",
      nalsaHelpline: "NALSA 15100",
      citizenSession: "Citizen Session",
      verifiedPublicMode: "Public Verified Mode",
      languageToggle: "English / हिन्दी",
    },
    hero: {
      civicPill: "Civic Intelligence Initiative",
      syncedPill: "India Code & Gazettes Synchronized",
      titlePre: "Understand the Law.",
      titleHighlight: "Know Your Rights.",
      subtitle:
        "Indian laws explained in simple language, backed by authentic legal sources, official gazettes, and verbatim statutory citations.",
      searchPlaceholder: "Ask anything about Indian laws (e.g., Can police seize my phone?)...",
      askBtn: "Ask NyayaGuide",
      trustStatement: "Answers supported by legal sources, official acts, and court precedents.",
      suggestedInquiries: "Suggested Inquiries:",
      suggestedQueries: [
        "Expired DL validity grace period",
        "Traffic challan camera penalty",
        "BH series registration transfer",
        "BNS Section 109 explanation",
        "Police search phone rights",
      ],
      voiceTooltip: "Voice query in Indian languages",
      voiceNoticeTitle: "Regional Voice Input:",
      voiceNoticeDesc: "Speak in Hindi, English, Tamil, Telugu, Marathi, or Bengali.",
      matchFoundTitle: "Preliminary Statutory Match Found",
      matchFoundDesc:
        "Referenced: Central Motor Vehicles Rules (CMVR), Rule 139 & IT Act 2000 Section 4. Digital licenses carried inside verified mParivahan or DigiLocker apps hold full statutory parity with physical certificates.",
      readFullAnalysis: "Read full statutory analysis →",
    },
    metrics: {
      actsCount: "840+",
      actsLabel: "Central Acts Digitized",
      gazetteCount: "100%",
      gazetteLabel: "Verbatim Gazette Citations",
      langsCount: "Bilingual",
      langsLabel: "Hindi & English Active",
      jargonCount: "Zero",
      jargonLabel: "Advocate Jargon Retained",
    },
    topics: {
      tag: "Civic Field Guides",
      title: "Popular Legal Topics & Provisions",
      subtitle: "Frequently researched Motor Vehicles Act, civic procedures, and statutory sections.",
      browseAll: "Browse All 28 Practice Areas",
      items: [
        {
          icon: "directions_car",
          title: "Motor Vehicles Act, 1988",
          subtitle: "Driving Licence & Documents",
          description:
            "Rules on renewals, validity grace periods, digital copy acceptance under Rule 139 CMVR, and learner permits.",
          sectionRef: "Section 14 & Rule 139",
          href: "/browse/motor-vehicles-act-1988",
        },
        {
          icon: "speed",
          title: "MV Amendment Act, 2019",
          subtitle: "Traffic Rules & Penalties",
          description:
            "Speed regulations, compounding offences, helmet mandates, signal violations, electronic monitoring, and penalty schedules.",
          sectionRef: "Sections 177 to 200",
          href: "/browse/mva-amendment-2019",
        },
        {
          icon: "local_shipping",
          title: "CMVR & State Transport",
          subtitle: "Vehicle Registration & Transfer",
          description:
            "Inter-state NOC requirements, High Security Registration Plates (HSRP), fitness certificates, and Bharat BS-6 norms.",
          sectionRef: "Sections 39 to 65",
          href: "/browse/cmvr-1989",
        },
        {
          icon: "menu_book",
          title: "Statutory Lexicon",
          subtitle: "Legal Sections Decoded",
          description:
            "Demystifying jargon in non-compound sections, court summons language, and the transition from IPC 1860 to Bharatiya Nyaya Sanhita (BNS) 2023.",
          sectionRef: "IPC → BNS Concordance",
          href: "/browse/bns-2023",
        },
      ],
    },
    dualEngine: {
      tag: "Dual Verification Engine",
      title: "Transparent Legal Clarity",
      description:
        "Every inquiry outputs a dual-layer card: plain English for quick decision-making on top, and verbatim codified text with parliamentary gazette references at the base.",
      bullet1: "No artificial synthesis without an enacted section",
      bullet2: "Explicit citations to Supreme Court & High Court rulings",
      sampleRuleRef: "CMVR / Rule 139 / Digital Identity",
      sampleBadge: "Active Statutory Rule",
      plainLangHeading: "Plain Language Explanation",
      plainLangText:
        "Traffic enforcement authorities cannot impound your vehicle or issue a fine solely for lack of physical vehicle documents if you produce authentic digital copies via the mParivahan or DigiLocker application. These carry full legal validity under Indian law.",
      codifiedHeading: "Codified Statutory Text",
      codifiedRef: "Central Motor Vehicles (Amendment) Rules, 2020",
      codifiedRule: "Rule 139 (Production of licence and certificate of registration)",
      codifiedGazette: "Notification G.S.R. 575(E)",
      codifiedQuote:
        "\"Provided that if the electronic certificate or license is produced through the portal, the physical verification of such documents shall not be required, and the enforcement officer shall not impound the physical document...\"",
    },
    howItWorks: {
      tag: "Methodology",
      title: "How It Works",
      subtitle: "Three steps from a confusing legal situation to crystal-clear statutory understanding.",
      steps: [
        {
          step: "01",
          icon: "chat",
          title: "Ask your question",
          description:
            "Type your query in everyday English or transliterated Indian vernacular. No advocate jargon, legal codes, or procedural knowledge required.",
          exampleLabel: "Citizen Input:",
          exampleText: '"Can police confiscate my phone during checking?"',
        },
        {
          step: "02",
          icon: "search",
          title: "Find relevant legal sources",
          description:
            "Our deterministic engine cross-references verbatim sections from India Code, state enactments, judicial precedents, and gazette notifications.",
          exampleLabel: "Statutory Linkage:",
          exampleText: "CrPC Sec 91 / BNS Sec 94 & Virendra Khanna Precedent",
        },
        {
          step: "03",
          icon: "description",
          title: "Understand with references",
          description:
            "Receive an easy-to-read summary paired side-by-side with original statutory text, section numbers, official guidelines, and citation links.",
          exampleLabel: "Result Delivered:",
          exampleText: "Plain Summary + Verbatim Law + Action Steps",
        },
      ],
    },
    whyUs: {
      tag: "Civic Tech Integrity",
      title: "Why NyayaGuide",
      subtitle: "Engineered for civic integrity, zero hallucination, and absolute accountability.",
      items: [
        {
          icon: "verified_user",
          title: "Authentic Sources",
          desc: "Direct, immutable ingestion of enacted parliamentary acts from the Legislative Department, India Code, and authoritative gazettes.",
        },
        {
          icon: "translate",
          title: "Simple Explanations",
          desc: "Complex procedural legalese translated into straightforward citizen rights, deadlines, penalties, and practical instructions.",
        },
        {
          icon: "format_quote",
          title: "Source Transparency",
          desc: "Every synthesized claim is explicitly linked to verbatim statutory excerpts, gazette publication dates, and section clauses.",
        },
        {
          icon: "security",
          title: "Responsible AI",
          desc: "No guesswork or generated fantasies. Strict boundaries on uncertainty, with clear referrals to institutional legal aid authorities.",
        },
      ],
    },
    nalsa: {
      tag: "National Legal Services Authority (NALSA)",
      title: "Need Free Official Legal Aid Representation?",
      description:
        "Under the Legal Services Authorities Act, 1987, eligible citizens (including women, children, custody detainees, and low-income individuals) have a constitutional right to free legal representation in court.",
      compactTitle: "Need Free Official Legal Aid?",
      compactDesc:
        "Eligible citizens can receive free, competent legal representation in court through the District Legal Services Authority.",
      helplineTitle: "National Legal Helpline",
      helplinePhone: "15100",
      helplineSub: "Toll-Free • 24x7 Citizen Line",
      applyBtn: "Apply for DLSA Counsel",
      portalLink: "NALSA Portal",
      freeTollFree: "Dial 15100 (24x7 Free)",
    },
    scenarios: {
      title: "Browse by Citizen Scenario",
      subtitle: "Step-by-step statutory protocols mapped to real-life encounters across India.",
      readProcedure: "Read Procedure →",
      items: [
        {
          icon: "smartphone",
          domain: "Traffic & Transport",
          title: "DigiLocker at Traffic Stops",
          description:
            "What to do when traffic police demand physical documents instead of DigiLocker or mParivahan app copies.",
          sectionRef: "Rule 139 CMVR • MoRTH Notification",
          href: "/ask/answer",
        },
        {
          icon: "home",
          domain: "Tenancy & Housing",
          title: "Rental Deposit Retention",
          description:
            "Statutory ceilings on rental security deposits and dispute resolution mechanisms under state tenancy laws.",
          sectionRef: "Model Tenancy Act 2021",
          href: "/browse",
        },
        {
          icon: "local_police",
          domain: "Criminal Procedure",
          title: "Police Summoning & Notice",
          description:
            "Citizen rights upon receiving a police notice for examination under Section 41A CrPC / Section 35 BNSS.",
          sectionRef: "BNSS Sec 35 • DK Basu Guidelines",
          href: "/browse/bns-2023",
        },
      ],
    },
    footer: {
      disclaimerHeading: "Statutory Legal Disclaimer & Article 39A Notice",
      disclaimerText:
        "NyayaGuide is an educational civic-technology platform established solely to enhance public legal literacy and awareness. The content, automated synthesized explanations, statutory references, and procedural guides provided across this interface do not constitute, under any circumstances, formal legal counsel, institutional representation, or an advocate-client fiduciary relationship. Laws, jurisdictional rules, and judicial precedents vary and undergo frequent amendments. For case representation, filing in court, or tailored legal counsel, citizens must consult an advocate duly enrolled with the Bar Council of India or reach out to District Legal Services Authorities (DLSA) under the Legal Services Authorities Act, 1987.",
      aboutBrand:
        "An authoritative civic-tech intelligence initiative engineered to make constitutional rights, central acts, and court procedures comprehensible to every citizen of India.",
      publicCivicInfra: "Public Civic Infrastructure",
      colBrowseTitle: "Browse Laws",
      colSourcesTitle: "Official Sources",
      colEthicsTitle: "Civic AI Ethics",
      copyright:
        "© 2026 NyayaGuide Civic-Tech Initiative. Built for Civic Legal Empowerment under Article 39A of the Constitution of India.",
      aiGuardrails: "AI Guardrails",
      indiaCodeSync: "India Code Sync",
    },
    common: {
      back: "Back to Query Editor",
      copy: "Copy Answer",
      copied: "Copied to Clipboard!",
      print: "Print / Save PDF",
      feedbackQuestion: "Was this statutory summary helpful?",
      feedbackYes: "Yes, clear & cited",
      feedbackNo: "Needs more clarity",
      feedbackThanks: "Thank you for strengthening public civic intelligence.",
      docket: "DOCKET",
      jurisdiction: "Jurisdiction",
      enacted: "Enacted",
      verifiedGrounded: "Verified Grounded",
      citizenInquiry: "Citizen Inquiry",
    },
  },
  hi: {
    nav: {
      disclaimerBar: "केवल कानूनी जानकारी — कोई औपचारिक कानूनी सलाह नहीं",
      article39A: "नागरिक विधिक सशक्तिकरण पहल • संविधान अनुच्छेद 39A",
      indiaCodeSynced: "इंडिया कोड से सत्यापित",
      brandName: "न्यायगाइड",
      brandTagline: "राष्ट्रीय विधिक जागरूकता मंच",
      home: "मुख्य पृष्ठ",
      ask: "न्यायगाइड से पूछें",
      browse: "कानून देखें",
      guardrails: "AI सुरक्षा प्रणाली",
      verifiedAnswer: "सत्यापित उत्तर",
      nalsaHelpline: "नालसा 15100",
      citizenSession: "नागरिक सत्र",
      verifiedPublicMode: "सत्यापित सार्वजनिक मोड",
      languageToggle: "हिन्दी / English",
    },
    hero: {
      civicPill: "नागरिक विधिक सूचना पहल",
      syncedPill: "भारतीय कोड और आधिकारिक राजपत्र सिंक्रनाइज़्ड",
      titlePre: "कानून को समझें।",
      titleHighlight: "अपने अधिकार जानें।",
      subtitle:
        "भारतीय कानूनों की सरल, स्पष्ट और व्यावहारिक व्याख्या — आधिकारिक राजपत्रों, मूल अधिनियमों और शब्दशः वैधानिक धाराओं के साथ।",
      searchPlaceholder: "भारतीय कानून से जुड़ा सवाल पूछें (उदा. क्या पुलिस मेरा फोन जब्त कर सकती है?)...",
      askBtn: "न्यायगाइड से पूछें",
      trustStatement: "सभी उत्तर आधिकारिक संसदीय अधिनियमों, नियमों और अदालती नज़ीरों पर आधारित हैं।",
      suggestedInquiries: "सुझाए गए कानूनी प्रश्न:",
      suggestedQueries: [
        "ड्राइविंग लाइसेंस वैधता अनुग्रह अवधि",
        "ट्रैफिक चालान और कैमरा जुर्माना",
        "BH सीरीज वाहन पंजीकरण और अंतरण",
        "भारतीय न्याय संहिता धारा 109 की व्याख्या",
        "वाहन चेकिंग में पुलिस के अधिकार",
      ],
      voiceTooltip: "भारतीय भाषाओं में बोलकर पूछें",
      voiceNoticeTitle: "क्षेत्रीय आवाज़ इनपुट:",
      voiceNoticeDesc: "हिन्दी, अंग्रेजी, तमिल, तेलुगु, मराठी या बंगाली में स्पष्ट बोलें।",
      matchFoundTitle: "प्राथमिक वैधानिक मिलान उपलब्ध",
      matchFoundDesc:
        "संदर्भित: केंद्रीय मोटर वाहन नियम (CMVR) नियम 139 और आईटी एक्ट 2000 धारा 4। mParivahan या DigiLocker ऐप में उपलब्ध डिजिटल ड्राइविंग लाइसेंस और आरसी भौतिक मूल प्रति के समान पूर्णतः मान्य हैं।",
      readFullAnalysis: "पूर्ण वैधानिक विश्लेषण पढ़ें →",
    },
    metrics: {
      actsCount: "840+",
      actsLabel: "केंद्रीय अधिनियम डिजिटाइज़्ड",
      gazetteCount: "100%",
      gazetteLabel: "सटीक राजपत्र उद्धरण",
      langsCount: "द्विभाषी",
      langsLabel: "हिन्दी और अंग्रेजी सक्रिय",
      jargonCount: "शून्य",
      jargonLabel: "कठिन कानूनी उलझन हटाई गई",
    },
    topics: {
      tag: "नागरिक फील्ड गाइड",
      title: "प्रमुख कानूनी विषय और वैधानिक प्रावधान",
      subtitle: "नागरिकों द्वारा अक्सर खोजे जाने वाले मोटर वाहन नियम, कानूनी प्रक्रियाएं और मुख्य धाराएं।",
      browseAll: "सभी 28 कानूनी क्षेत्र देखें",
      items: [
        {
          icon: "directions_car",
          title: "मोटर वाहन अधिनियम, 1988",
          subtitle: "ड्राइविंग लाइसेंस और दस्तावेज़",
          description:
            "लाइसेंस नवीनीकरण, ग्रेस पीरियड, CMVR नियम 139 के तहत डिजिलॉकर डिजिटल प्रतियों की कानूनी वैधता।",
          sectionRef: "धारा 14 एवं नियम 139",
          href: "/browse/motor-vehicles-act-1988",
        },
        {
          icon: "speed",
          title: "एमवी संशोधन अधिनियम, 2019",
          subtitle: "यातायात नियम और चालान जुर्माना",
          description:
            "गति सीमा नियम, कंपाउंडिंग अपराध, हेलमेट अनिवार्यता, सिग्नल उल्लंघन और नई जुर्माना अनुसूची।",
          sectionRef: "धारा 177 से 200",
          href: "/browse/mva-amendment-2019",
        },
        {
          icon: "local_shipping",
          title: "CMVR और राज्य परिवहन",
          subtitle: "वाहन पंजीकरण और अनापत्ति प्रमाण पत्र",
          description:
            "अंतर-राज्य एनओसी आवश्यकताएं, हाई सिक्योरिटी रजिस्ट्रेशन प्लेट (HSRP), फिटनेस सर्टिफिकेट और प्रदूषण मानक।",
          sectionRef: "धारा 39 से 65",
          href: "/browse/cmvr-1989",
        },
        {
          icon: "menu_book",
          title: "वैधानिक शब्दावली",
          subtitle: "कानूनी धाराओं की सरल व्याख्या",
          description:
            "गैर-शमनीय धाराएं, अदालती समन की भाषा और आईपीसी 1860 से भारतीय न्याय संहिता (BNS) 2023 का बदलाव।",
          sectionRef: "IPC → BNS परिवर्तन चार्ट",
          href: "/browse/bns-2023",
        },
      ],
    },
    dualEngine: {
      tag: "दोहरा सत्यापन इंजन",
      title: "पारदर्शी कानूनी स्पष्टता",
      description:
        "प्रत्येक प्रश्न पर दो-स्तरीय उत्तर मिलता है: ऊपर आम नागरिक के लिए सरल भाषा में त्वरित निष्कर्ष, और नीचे संसद द्वारा पारित अधिनियम की शब्दशः धारा।",
      bullet1: "बिना प्रमाणित वैधानिक धारा के कोई उत्तर नहीं बनता",
      bullet2: "सर्वोच्च न्यायालय और उच्च न्यायालयों के फैसलों का सीधा संदर्भ",
      sampleRuleRef: "CMVR / नियम 139 / डिजिटल पहचान",
      sampleBadge: "सक्रिय वैधानिक नियम",
      plainLangHeading: "सरल भाषा में व्याख्या",
      plainLangText:
        "यदि आप mParivahan या DigiLocker ऐप के माध्यम से वैध डिजिटल दस्तावेज़ प्रस्तुत करते हैं, तो यातायात पुलिस आपका वाहन जब्त नहीं कर सकती और न ही केवल भौतिक दस्तावेज़ न होने पर चालान काट सकती है। भारतीय कानून के तहत इन्हें पूर्ण कानूनी मान्यता प्राप्त है।",
      codifiedHeading: "मूल वैधानिक पाठ (संसदीय अधिनियम)",
      codifiedRef: "केंद्रीय मोटर वाहन (संशोधन) नियम, 2020",
      codifiedRule: "नियम 139 (लाइसेंस और पंजीकरण प्रमाणपत्र प्रस्तुत करना)",
      codifiedGazette: "अधिसूचना सा.का.नि. 575(अ)",
      codifiedQuote:
        "\"बशर्ते कि यदि इलेक्ट्रॉनिक प्रमाणपत्र या लाइसेंस पोर्टल के माध्यम से प्रस्तुत किया जाता है, तो ऐसे दस्तावेजों के भौतिक सत्यापन की आवश्यकता नहीं होगी, और प्रवर्तन अधिकारी भौतिक दस्तावेज को जब्त नहीं करेगा...\"",
    },
    howItWorks: {
      tag: "कार्यप्रणाली",
      title: "यह कैसे काम करता है",
      subtitle: "उलझन भरी कानूनी स्थिति से लेकर सटीक वैधानिक समझ तक के तीन सरल चरण।",
      steps: [
        {
          step: "01",
          icon: "chat",
          title: "अपना प्रश्न पूछें",
          description:
            "अपनी स्वाभाविक भाषा या बोलचाल में प्रश्न लिखें। किसी कानूनी धारा या वकीली शब्दावली की आवश्यकता नहीं है।",
          exampleLabel: "नागरिक का प्रश्न:",
          exampleText: '"क्या चेकिंग के दौरान पुलिस मेरा फोन जब्त कर सकती है?"',
        },
        {
          step: "02",
          icon: "search",
          title: "प्रामाणिक कानूनी स्रोत खोजें",
          description:
            "हमारा सिस्टम इंडिया कोड, राज्य कानूनों, न्यायिक निर्णयों और आधिकारिक राजपत्र अधिसूचनाओं से मूल धाराओं का मिलान करता है।",
          exampleLabel: "वैधानिक मिलान:",
          exampleText: "CrPC धारा 91 / BNS धारा 94 एवं वीरेंद्र खन्ना न्यायिक नज़ीर",
        },
        {
          step: "03",
          icon: "description",
          title: "संदर्भों के साथ समझें",
          description:
            "सरल भाषा का सारांश मूल कानूनी पाठ, धारा क्रमांक, आधिकारिक दिशा-निर्देशों और कानूनी लिंक्स के साथ प्राप्त करें।",
          exampleLabel: "प्राप्त परिणाम:",
          exampleText: "सरल सारांश + मूल वैधानिक पाठ + आगे के अधिकार",
        },
      ],
    },
    whyUs: {
      tag: "नागरिक सत्यनिष्ठा",
      title: "न्यायगाइड ही क्यों",
      subtitle: "पूर्ण सत्यनिष्ठा, शून्य भ्रामकता और नागरिक अधिकारों के प्रति पूर्ण जवाबदेही।",
      items: [
        {
          icon: "verified_user",
          title: "प्रामाणिक स्रोत",
          desc: "संसदीय विधि मंत्रालय, इंडिया कोड और आधिकारिक भारत के राजपत्र से सीधे सत्यापित अधिनियम।",
        },
        {
          icon: "translate",
          title: "सरल व्याख्या",
          desc: "जटिल कानूनी धाराओं को आम नागरिक के अधिकारों, समयसीमाओं, जुर्मानों और व्यावहारिक उपायों में बदलना।",
        },
        {
          icon: "format_quote",
          title: "स्रोत पारदर्शिता",
          desc: "हर जानकारी को सीधे मूल अधिनियम के अनुभाग, राजपत्र अधिसूचना और धारा संख्या से जोड़ा गया है।",
        },
        {
          icon: "security",
          title: "उत्तरदायी AI",
          desc: "बिना आधार की कोई मनगढ़ंत बात नहीं। अनिश्चितता की स्थिति में स्पष्ट चेतावनी और आधिकारिक कानूनी सहायता का संपर्क।",
        },
      ],
    },
    nalsa: {
      tag: "राष्ट्रीय विधिक सेवा प्राधिकरण (NALSA)",
      title: "क्या आपको मुफ़्त सरकारी वकील व कानूनी सहायता चाहिए?",
      description:
        "विधिक सेवा प्राधिकरण अधिनियम, 1987 के अंतर्गत पात्र नागरिकों (महिलाएं, बच्चे, हिरासत में बंद व्यक्ति और कम आय वाले नागरिक) को भारत की किसी भी अदालत में निःशुल्क कानूनी प्रतिनिधित्व पाने का संवैधानिक अधिकार है।",
      compactTitle: "मुफ़्त आधिकारिक कानूनी सहायता चाहिए?",
      compactDesc:
        "पात्र नागरिक ज़िला विधिक सेवा प्राधिकरण (DLSA) के माध्यम से अदालत में मुफ़्त और सक्षम कानूनी सहायता प्राप्त कर सकते हैं।",
      helplineTitle: "राष्ट्रीय विधिक हेल्पलाइन",
      helplinePhone: "15100",
      helplineSub: "टोल-फ्री • 24x7 नागरिक सेवा",
      applyBtn: "DLSA वकील हेतु आवेदन करें",
      portalLink: "नालसा पोर्टल",
      freeTollFree: "15100 डायल करें (मुफ़्त 24x7)",
    },
    scenarios: {
      title: "दैनिक नागरिक परिस्थितियों के आधार पर समझें",
      subtitle: "दैनिक जीवन में होने वाली स्थितियों के लिए चरणबद्ध वैधानिक नियम और प्रक्रियाएं।",
      readProcedure: "पूरी प्रक्रिया पढ़ें →",
      items: [
        {
          icon: "smartphone",
          domain: "यातायात एवं परिवहन",
          title: "ट्रैफिक चेकिंग में डिजिलॉकर के अधिकार",
          description:
            "जब ट्रैफिक पुलिस डिजिलॉकर या mParivahan डिजिटल कॉपी स्वीकार करने से मना करे तो नागरिक को क्या करना चाहिए।",
          sectionRef: "CMVR नियम 139 • MoRTH अधिसूचना",
          href: "/ask/answer",
        },
        {
          icon: "home",
          domain: "किरायेदारी व आवास",
          title: "मकान मालिक और सिक्योरिटी डिपॉजिट",
          description:
            "किराया सिक्योरिटी डिपॉजिट की अधिकतम कानूनी सीमा और विवाद की स्थिति में राज्य किरायेदारी कानून के तहत उपाय।",
          sectionRef: "मॉडल टेनेंसी एक्ट 2021",
          href: "/browse",
        },
        {
          icon: "local_police",
          domain: "आपराधिक प्रक्रिया",
          title: "पुलिस समन और पूछताछ नोटिस",
          description:
            "धारा 41A CrPC / धारा 35 BNSS के तहत पुलिस जांच में उपस्थित होने का नोटिस मिलने पर नागरिक के अधिकार।",
          sectionRef: "BNSS धारा 35 • डी.के. बसु दिशा-निर्देश",
          href: "/browse/bns-2023",
        },
      ],
    },
    footer: {
      disclaimerHeading: "वैधानिक कानूनी अस्वीकरण और अनुच्छेद 39A सूचना",
      disclaimerText:
        "न्यायगाइड एक शैक्षणिक व नागरिक-प्रौद्योगिकी मंच है, जिसका एकमात्र उद्देश्य जनसामान्य में कानूनी साक्षरता और जागरूकता बढ़ाना है। इस इंटरफ़ेस पर उपलब्ध कराई गई सामग्री, स्वचालित व्याख्याएं, वैधानिक संदर्भ और प्रक्रियात्मक मार्गदर्शिका किसी भी स्थिति में औपचारिक कानूनी सलाह, संस्थागत प्रतिनिधित्व या वकील-मुवक्किल संबंध स्थापित नहीं करते हैं। विभिन्न न्यायालयों के नियम और मिसालें समय-समय पर बदलती रहती हैं। किसी मामले में अदालत में पैरवी, याचिका दायर करने या व्यक्तिगत कानूनी परामर्श हेतु नागरिकों को बार काउंसिल ऑफ इंडिया में पंजीकृत अधिवक्ता से संपर्क करना चाहिए या विधिक सेवा प्राधिकरण अधिनियम, 1987 के तहत ज़िला विधिक सेवा प्राधिकरण (DLSA) से निःशुल्क सहायता लेनी चाहिए।",
      aboutBrand:
        "एक प्रामाणिक नागरिक-तकनीकी पहल, जिसका उद्देश्य भारत के संविधान, केंद्रीय अधिनियमों और अदालती प्रक्रियाओं को प्रत्येक नागरिक के लिए सहज और सुलभ बनाना है।",
      publicCivicInfra: "सार्वजनिक नागरिक अवसंरचना",
      colBrowseTitle: "कानून देखें",
      colSourcesTitle: "आधिकारिक स्रोत",
      colEthicsTitle: "नागरिक AI नैतिकता",
      copyright:
        "© 2026 न्यायगाइड नागरिक पहल। भारत के संविधान के अनुच्छेद 39A के अंतर्गत नागरिक विधिक सशक्तिकरण हेतु निर्मित।",
      aiGuardrails: "AI सुरक्षा प्रणाली",
      indiaCodeSync: "इंडिया कोड सिंक",
    },
    common: {
      back: "प्रश्न संपादक पर वापस जाएं",
      copy: "उत्तर कॉपी करें",
      copied: "क्लिपबोर्ड में कॉपी किया गया!",
      print: "प्रिंट / PDF सहेजें",
      feedbackQuestion: "क्या यह वैधानिक सारांश उपयोगी था?",
      feedbackYes: "हाँ, स्पष्ट और संदर्भ सहित",
      feedbackNo: "और अधिक स्पष्टता चाहिए",
      feedbackThanks: "सार्वजनिक नागरिक विधिक चेतना को सुदृढ़ करने के लिए धन्यवाद।",
      docket: "डॉकैट",
      jurisdiction: "अधिकार क्षेत्र",
      enacted: "पारित वर्ष",
      verifiedGrounded: "सत्यापित आधार",
      citizenInquiry: "नागरिक का प्रश्न",
    },
  },
};
