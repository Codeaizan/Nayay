import re
from typing import Literal


Language = Literal["en", "hi", "hinglish"]
LanguageChoice = Literal["auto", "en", "hi", "hinglish"]

HINDI_TERMS = {
    "डिजीलॉकर": "digilocker", "डिजिलॉकर": "digilocker", "डिजी लॉकर": "digilocker",
    "एमपरिवहन": "mparivahan", "ड्राइविंग": "driving", "लाइसेंस": "licence", "लाइसन्स": "licence",
    "पंजीकरण": "registration", "आरसी": "rc", "प्रदूषण": "pollution", "प्रमाणपत्र": "document",
    "इलेक्ट्रॉनिक": "electronic", "डिजिटल": "digital", "फोन": "phone", "फ़ोन": "phone",
    "स्क्रीनशॉट": "screenshot", "फोटो": "photo", "पुलिस": "police", "ट्रैफिक": "traffic",
    "दिखा": "show", "जब्त किया": "seized my", "जब्त": "seize", "ले लिया": "took", "मांगा": "asked me",
    "कागज़": "physical document", "कागज": "physical document", "नियम": "rule", "धारा": "section",
    "गाड़ी": "vehicle", "किराया": "tenancy", "जुर्माना": "fine", "चालान": "challan",
    "हेलमेट": "helmet", "पगड़ी": "turban", "सिख": "sikh",
    "सीट बेल्ट": "seat belt", "सीटबेल्ट": "seat belt", "सुरक्षा बेल्ट": "seat belt",
    "पीछे": "rear", "पिछली सीट": "rear seat", "बच्च": "child",
    "लाल बत्ती": "red light", "नवीनीकरण": "renew", "अपील": "appeal",
}
HINGLISH_TERMS = {
    r"(?:digi\s*locker)\s+kya\s+(?:hai|hota\s+hai)": "what is digilocker",
    r"(?:m\s*parivahan)\s+kya\s+(?:hai|hota\s+hai)": "what is mparivahan",
    r"(?:la?i[cs]en[cs]e|licens|la[yi]sens|laysence|dl)": "licence",
    r"(?:dikha\w*|dekhana)": "show",
    r"(?:maang(?:a|i|e|na|te)|manga)": "asked me",
    r"(?:jab[tz]t?\s+ki(?:ya|yaa)|le\s+liy[ae]|chin\s+liya)": "took",
    r"(?:zabt|jabt|jabti)": "seize",
    r"(?:gaa?di|gaari|gadi|vahan)": "vehicle",
    r"(?:scooty|scooti|skuti)": "scooter",
    r"(?:helmat|helmit|helmatt)": "helmet",
    r"(?:pag[rd]i|pagg|pagari)": "turban",
    r"(?:pichh?e|peechh?e|pichey|pichhli)": "rear",
    r"(?:belt\s+(?:laga\w*|lag[ae]\s*ni|baan?dh\w*|bandh\w*))": "seat belt",
    r"(?:seat[- ]?belt|seet\s+belt)": "seat belt",
    r"(?:dastaave[sz]|dastave[sz]|kaagha?z|kaagaj|kaga[zj])": "document",
    r"(?:dhara|dhaara)": "section",
    r"(?:niyam|kanoon|kanoonon)": "rule",
    r"(?:bachch(?:a|e|on)|bacch(?:a|e|on)|bach(?:a|e|on)|shishu)": "child",
    r"(?:chaa?laa?n)": "challan",
    r"(?:jurm?aa?na|fain)": "fine",
    r"(?:la+l\s+batt[iy]|red\s+signal)": "red light",
    r"(?:kiray\w*|kiraye)": "tenancy",
}
HINGLISH_MARKERS = re.compile(
    r"\b(kya|ky[ou]n|kaise|kab|kahan|zaroori|jaruri|zaruri|lagani|lagana|lagti|"
    r"chahiye|chahie|dikha\w*|sak(?:ta|ti|te)|hai|hain|nahi|nahin|"
    r"peeche|pichhe|gadi|gaadi|wala|wali|mera|meri|mere|mujhe|pehn\w*|pahn\w*|"
    r"niyam|dhara|kaunsa|kaunse|kitna|kitne|liya|samjhao)\b"
)
HINDI_PATTERN = re.compile("|".join(map(re.escape, sorted(HINDI_TERMS, key=len, reverse=True))))
ROMAN_PATTERNS = [(re.compile(rf"\b{term}\b"), replacement) for term, replacement in HINGLISH_TERMS.items()]


def answer_language(question: str, choice: LanguageChoice) -> Language:
    if choice != "auto":
        return choice
    if re.search(r"[\u0904-\u0939]", question):
        return "hi"
    return "hinglish" if HINGLISH_MARKERS.search(question.casefold()) else "en"


def normalize_question(question: str) -> str:
    text = question.casefold().translate(str.maketrans("०१२३४५६७८९", "0123456789"))
    text = HINDI_PATTERN.sub(lambda match: f" {HINDI_TERMS[match[0]]} ", text)
    for pattern, replacement in ROMAN_PATTERNS:
        text = pattern.sub(replacement, text)
    return " ".join(text.split())


MESSAGES = {
    "insufficient": {
        "en": "The pilot has no relevant indexed evidence for this question.",
        "hi": "इस सवाल का उत्तर देने के लिए पायलट में पर्याप्त स्रोत नहीं हैं।",
        "hinglish": "Is sawaal ka jawab dene ke liye pilot ke paas kaafi sources nahi hain.",
    },
    "future": {
        "en": "The indexed sources cannot establish which rule will apply on a future date.",
        "hi": "भविष्य की तारीख पर लागू नियम की पुष्टि नहीं की जा सकती।",
        "hinglish": "In sources se yeh tay nahi ho sakta ki aane wali date par kaunsa rule lagu hoga.",
    },
    "historical": {
        "en": "The pilot does not have enough evidence for the rules on that date.",
        "hi": "उस तारीख के नियम बताने के लिए पायलट में पर्याप्त स्रोत नहीं हैं।",
        "hinglish": "Us date par kaunsa rule lagu tha, yeh batane ke liye pilot ke paas kaafi sources nahi hain.",
    },
    "clarify": {
        "en": "Please supply the incident details below so the applicable rule can be checked.",
        "hi": "कृपया नीचे घटना की जानकारी दें ताकि लागू नियम देखा जा सके।",
        "hinglish": "Neeche incident ki details dein, taaki lagu rule check kar sakein.",
    },
    "physical": {
        "en": "The indexed evidence covers electronic seizure. It cannot assess seizure of a document shown only in physical form.",
        "hi": "सूचीबद्ध स्रोत इलेक्ट्रॉनिक दस्तावेज़ों की जब्ती को कवर करते हैं। उनसे केवल भौतिक रूप में दिखाए गए दस्तावेज़ की जब्ती का आकलन नहीं किया जा सकता।",
        "hinglish": "In sources mein electronic seizure ke rules hain. Sirf paper document dikhaya gaya ho to in sources se uski jabti ka assessment nahi ho sakta.",
    },
    "answer": {
        "en": "The indexed sources describe the following central rules and guidance.",
        "hi": "इन स्रोतों में दिए गए केंद्रीय नियम नीचे हैं।",
        "hinglish": "In official sources mein diye gaye central rules aur guidance neeche hain.",
    },
    "seizure": {
        "en": "These provisions explain electronic seizure. The indexed sources cannot determine whether the officer’s action in your case was lawful.",
        "hi": "नीचे इलेक्ट्रॉनिक दस्तावेज़ों की जब्ती के नियम हैं। इन स्रोतों से आपकी घटना की वैधता तय नहीं की जा सकती।",
        "hinglish": "Ye provisions electronic seizure samjhate hain. Aapke case mein officer ka action kanooni tha ya nahi, yeh in sources se tay nahi ho sakta.",
    },
    "personal_copy": {
        "en": "These sources do not establish that a standalone screenshot or a privately uploaded photo satisfies the rule.",
        "hi": "इन स्रोतों से यह तय नहीं होता कि सिर्फ़ स्क्रीनशॉट या निजी फ़ोटो दिखाना पर्याप्त होगा।",
        "hinglish": "In sources se yeh confirm nahi hota ki sirf screenshot ya khud upload ki hui photo dikhana kaafi hai.",
    },
}
