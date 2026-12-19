"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

export function Header() {
  const pathname = usePathname();
  const { t, isHindi } = useLanguage();
  const prototype = ["/browse", "/guardrails"].some((path) => pathname.startsWith(path));

  const navItems = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.ask, href: "/ask" },
    { label: t.nav.browse, href: "/browse" },
    { label: t.nav.guardrails, href: "/guardrails" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#f7f9fc]/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      {/* Top Civic Authority Banner */}
      <div className="bg-surface-container-high text-on-surface-variant border-b border-surface-container-highest">
        <div className="max-w-7xl mx-auto px-gutter flex items-center justify-between h-8 text-xs">
          <div className="flex items-center gap-space-xs truncate">
            <span className="material-symbols-outlined text-[16px] text-on-tertiary-container shrink-0">
              gavel
            </span>
            <span className="font-label-sm uppercase tracking-wider text-on-surface font-semibold truncate">
              {t.nav.disclaimerBar}
            </span>
          </div>
          <div className="flex items-center gap-space-sm shrink-0">
            <span className="hidden md:inline font-citation-code text-on-surface-variant text-[11px]">
              {t.nav.article39A}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-secondary text-[11px]">
              {prototype
                ? (isHindi ? "नमूना पृष्ठ" : "Demo page")
                : (isHindi ? "यातायात नियम पायलट" : "Traffic rules pilot")}
            </span>
            {/* Top Bar Quick Compact Switcher for Mobile */}
            <div className="sm:hidden">
              <LanguageSwitcher variant="badge" className="text-[11px] py-0.5 px-2" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="h-16 border-b border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-gutter h-full flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-space-sm group shrink-0">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-on-primary shadow-sm group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-[22px]">balance</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline-sm text-primary tracking-tight leading-none text-lg font-bold">
                {t.nav.brandName === "NyayaGuide" ? (
                  <>
                    Nyaya<span className="text-secondary">Guide</span>
                  </>
                ) : (
                  <>
                    न्याय<span className="text-secondary">गाइड</span>
                  </>
                )}
              </span>
              <span className="font-label-sm text-secondary leading-none mt-1 font-semibold text-[11px]">
                {t.nav.brandTagline}
              </span>
            </div>
          </Link>

          {/* Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-space-md text-sm">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`transition-colors font-medium py-1 px-2.5 rounded-md text-xs sm:text-sm ${
                    isActive
                      ? "text-secondary font-semibold bg-secondary-container/30"
                      : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls & Language Switcher */}
          <div className="flex items-center gap-2 sm:gap-space-sm">
            {/* Language Switcher Pill */}
            <div className="hidden sm:block">
              <LanguageSwitcher variant="toggle" />
            </div>

            {/* NALSA Helpline Quick Link */}
            <Link
              href="tel:15100"
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container text-xs font-semibold text-primary hover:bg-surface-container-high transition-colors"
              title="National Legal Services Authority Helpline"
            >
              <span className="material-symbols-outlined text-[16px] text-secondary">support_agent</span>
              <span>{t.nav.nalsaHelpline}</span>
            </Link>

            {/* Primary Action Button */}
            <Link
              href="/ask"
              className="px-3 sm:px-space-md py-2 bg-secondary text-on-secondary rounded-lg font-body-md font-semibold hover:bg-secondary/90 transition-all shadow-sm active:scale-95 text-xs sm:text-sm shrink-0"
            >
              {t.nav.ask}
            </Link>

            {/* Citizen Session Icon */}
            <div
              className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-xs shrink-0"
              title={`${t.nav.citizenSession} (${t.nav.verifiedPublicMode})`}
            >
              <span className="material-symbols-outlined text-[18px]">person</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
