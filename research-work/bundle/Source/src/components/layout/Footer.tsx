"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t, isHindi } = useLanguage();

  return (
    <footer className="w-full bg-surface-container-low border-t border-surface-container-highest mt-auto">
      {/* Statutory Legal Disclaimer Banner */}
      <div className="max-w-7xl mx-auto px-gutter pt-8">
        <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/30 flex items-start gap-3 shadow-xs">
          <span className="material-symbols-outlined text-on-tertiary-container text-[22px] shrink-0 mt-0.5">
            warning
          </span>
          <div className="text-xs text-on-surface-variant leading-relaxed">
            <span className="font-semibold text-primary block mb-0.5 uppercase tracking-wider font-label-sm">
              {t.footer.disclaimerHeading}
            </span>
            {t.footer.disclaimerText}
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-gutter py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Column 1: Brand & Mission */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-on-primary">
              <span className="material-symbols-outlined text-[18px]">balance</span>
            </div>
            <span className="font-headline-sm text-primary font-bold">
              {t.nav.brandName}
            </span>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
            {t.footer.aboutBrand}
          </p>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container text-xs font-citation-code text-on-surface-variant">
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
            <span>{t.footer.publicCivicInfra}</span>
          </div>
        </div>

        {/* Column 2: Browse Laws */}
        <div>
          <h4 className="font-label-md font-semibold text-primary mb-3 uppercase tracking-wider text-xs">
            {t.footer.colBrowseTitle}
          </h4>
          <ul className="space-y-2 text-xs text-on-surface-variant">
            <li>
              <Link href="/browse/bns-2023" className="hover:text-primary transition-colors">
                {isHindi ? "भारतीय न्याय संहिता, 2023 (BNS)" : "Bharatiya Nyaya Sanhita, 2023 (BNS)"}
              </Link>
            </li>
            <li>
              <Link href="/browse/motor-vehicles-act-1988" className="hover:text-primary transition-colors">
                {isHindi ? "मोटर वाहन अधिनियम, 1988 (धारा 130)" : "Motor Vehicles Act, 1988 (Sec 130)"}
              </Link>
            </li>
            <li>
              <Link href="/browse/cmvr-1989" className="hover:text-primary transition-colors">
                {isHindi ? "केंद्रीय मोटर वाहन नियम, 1989 (CMVR)" : "Central Motor Vehicles Rules, 1989"}
              </Link>
            </li>
            <li>
              <Link href="/browse" className="hover:text-primary transition-colors">
                {isHindi ? "उपभोक्ता संरक्षण अधिनियम, 2019" : "Consumer Protection Act, 2019"}
              </Link>
            </li>
            <li>
              <Link href="/browse" className="hover:text-primary transition-colors">
                {isHindi ? "सूचना का अधिकार अधिनियम (RTI)" : "Right to Information (RTI) Act"}
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Official Sources */}
        <div>
          <h4 className="font-label-md font-semibold text-primary mb-3 uppercase tracking-wider text-xs">
            {t.footer.colSourcesTitle}
          </h4>
          <ul className="space-y-2 text-xs text-on-surface-variant">
            <li>
              <a
                href="https://judgments.ecourts.gov.in"
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary transition-colors flex items-center gap-1"
              >
                <span>{isHindi ? "भारत का सर्वोच्च न्यायालय (e-SCR)" : "Supreme Court of India (e-SCR)"}</span>
                <span className="material-symbols-outlined text-[12px]">open_in_new</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.indiacode.nic.in"
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary transition-colors flex items-center gap-1"
              >
                <span>{isHindi ? "इंडिया कोड विधायी रिपॉजिटरी" : "India Code Legislative Repository"}</span>
                <span className="material-symbols-outlined text-[12px]">open_in_new</span>
              </a>
            </li>
            <li>
              <a
                href="https://egazette.gov.in"
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary transition-colors flex items-center gap-1"
              >
                <span>{isHindi ? "भारत का आधिकारिक राजपत्र (e-Gazette)" : "The Gazette of India"}</span>
                <span className="material-symbols-outlined text-[12px]">open_in_new</span>
              </a>
            </li>
            <li>
              <a
                href="https://nalsa.gov.in"
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary transition-colors flex items-center gap-1"
              >
                <span>{isHindi ? "राष्ट्रीय विधिक सेवा प्राधिकरण (NALSA)" : "National Legal Services Authority"}</span>
                <span className="material-symbols-outlined text-[12px]">open_in_new</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Trust & Ethics */}
        <div>
          <h4 className="font-label-md font-semibold text-primary mb-3 uppercase tracking-wider text-xs">
            {t.footer.colEthicsTitle}
          </h4>
          <div className="space-y-2 text-xs text-on-surface-variant">
            <Link href="/guardrails" className="block hover:text-primary transition-colors">
              {isHindi ? "शून्य-भ्रामकता ढांचा (Zero-Hallucination)" : "Zero-Hallucination Framework"}
            </Link>
            <Link href="/ask/sources" className="block hover:text-primary transition-colors">
              {isHindi ? "अनुच्छेद 39A स्रोत पारदर्शिता पाइपलाइन" : "Article 39A Transparency Pipeline"}
            </Link>
            <Link href="/guardrails/missing-context" className="block hover:text-primary transition-colors">
              {isHindi ? "अधिकार क्षेत्र स्पष्टीकरण प्रक्रिया" : "Jurisdiction Clarification Flow"}
            </Link>
            <div className="mt-3 p-2.5 rounded-lg bg-secondary/10 border border-secondary/20">
              <span className="block font-semibold text-secondary text-[11px] uppercase tracking-wide">
                {isHindi ? "नालसा मुफ़्त कानूनी सहायता हेल्पलाइन" : "NALSA Legal Aid Helpline"}
              </span>
              <a href="tel:15100" className="text-sm font-bold text-primary hover:underline">
                {isHindi ? "डायल 15100 (24x7 मुफ़्त)" : "Dial 15100 (Toll-Free 24x7)"}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Copyright Bar */}
      <div className="border-t border-surface-container-highest bg-surface-container">
        <div className="max-w-7xl mx-auto px-gutter py-4 flex flex-col sm:flex-row items-center justify-between text-xs text-on-surface-variant gap-2">
          <div>
            {t.footer.copyright}
          </div>
          <div className="flex items-center gap-4">
            <Link href="/guardrails" className="hover:text-primary transition-colors">
              {t.footer.aiGuardrails}
            </Link>
            <Link href="/browse" className="hover:text-primary transition-colors">
              {t.footer.indiaCodeSync}
            </Link>
            <a href="tel:15100" className="hover:text-primary transition-colors font-semibold text-secondary">
              NALSA 15100
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
