"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

export function GuardrailNav() {
  const pathname = usePathname();
  const { isHindi } = useLanguage();

  const states = [
    {
      name: isHindi ? "1. संदर्भ का अभाव" : "1. Missing Context",
      badge: isHindi ? "स्पष्टीकरण द्वार" : "Clarification Gate",
      href: "/guardrails/missing-context",
      icon: "tune",
      color: "text-on-tertiary-container",
    },
    {
      name: isHindi ? "2. सत्यापन जारी" : "2. Retrieval In Progress",
      badge: isHindi ? "3-चरणीय पाइपलाइन" : "3-Stage Pipeline",
      href: "/ask/retrieval",
      icon: "hourglass_top",
      color: "text-secondary",
    },
    {
      name: isHindi ? "3. अपर्याप्त स्रोत" : "3. Insufficient Sources",
      badge: isHindi ? "शून्य-अनुमान अवरोध" : "Zero-Guess Intercept",
      href: "/guardrails/insufficient-sources",
      icon: "shield",
      color: "text-error",
    },
    {
      name: isHindi ? "4. गेटवे अनुपलब्ध" : "4. Source Unavailable",
      badge: isHindi ? "Govt Gateway 504" : "Govt Gateway 504",
      href: "/guardrails/source-unavailable",
      icon: "cloud_off",
      color: "text-on-tertiary-container",
    },
    {
      name: isHindi ? "5. स्रोत डोजियर" : "5. Source Dossier",
      badge: isHindi ? "उद्धरण रेखाचित्र" : "Citation Graph",
      href: "/ask/sources",
      icon: "account_tree",
      color: "text-primary",
    },
  ];

  return (
    <div className="w-full bg-surface-container-high/80 border-b border-surface-container-highest py-2 px-gutter backdrop-blur-md sticky top-24 z-40">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 font-semibold text-primary">
          <span className="material-symbols-outlined text-[18px] text-secondary">verified_user</span>
          <span className="font-label-sm uppercase tracking-wider">
            {isHindi ? "उत्तरदायी AI सुरक्षा अवस्थाएं:" : "Responsible AI States:"}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {states.map((st) => {
            const isActive = pathname === st.href;
            return (
              <Link
                key={st.href}
                href={st.href}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md transition-all font-medium ${
                  isActive
                    ? "bg-primary text-on-primary shadow-xs font-semibold scale-102"
                    : "bg-surface-container hover:bg-surface-container-highest text-on-surface-variant hover:text-on-surface"
                }`}
              >
                <span className={`material-symbols-outlined text-[14px] ${isActive ? "text-secondary-fixed" : st.color}`}>
                  {st.icon}
                </span>
                <span>{st.name}</span>
                <span
                  className={`hidden sm:inline text-[10px] px-1 py-0.2 rounded font-citation-code ${
                    isActive ? "bg-white/20 text-white" : "bg-surface-container-highest text-on-surface-variant"
                  }`}
                >
                  {st.badge}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
