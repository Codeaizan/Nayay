import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StatuteReader } from "@/components/statute/StatuteReader";
import { statutes } from "@/lib/mock-data";

interface StatuteDetailViewProps {
  slug: string;
}

export function StatuteDetailView({ slug }: StatuteDetailViewProps) {
  // Find matching statute or default to Motor Vehicles Act
  const matched =
    statutes.find((s) => s.id === slug || slug.includes("motor-vehicles")) ||
    statutes[0];

  if (!matched && slug !== "motor-vehicles-act-1988") {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header />

      <main className="w-full pt-24 bg-surface min-h-screen flex-1">
        {/* Act Header */}
        <section className="w-full bg-surface-container-low/70 border-b border-surface-container-highest pb-4">
          <div className="max-w-7xl mx-auto px-gutter pt-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
              <div className="flex items-center gap-1.5 text-on-surface-variant font-label-md">
                <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                <span>/</span>
                <Link href="/browse" className="hover:text-primary transition-colors">Browse Laws</Link>
                <span>/</span>
                <span className="text-secondary font-semibold">{matched.title}</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="https://www.indiacode.nic.in"
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1 rounded bg-surface-container hover:bg-surface-container-high text-primary font-citation-code flex items-center gap-1 transition-colors"
                >
                  <span className="material-symbols-outlined text-[13px]">picture_as_pdf</span>
                  <span>India Code PDF ↗</span>
                </a>
                <span className="px-2 py-0.5 rounded bg-surface-container font-citation-code text-on-surface-variant">
                  2019 Gazette
                </span>
                <Link
                  href={`/ask?topic=${encodeURIComponent(matched.id)}`}
                  className="px-2.5 py-1 rounded bg-secondary text-on-secondary font-semibold flex items-center gap-1 hover:bg-secondary/90 transition-colors"
                >
                  <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
                  <span>Ask AI Assistant</span>
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h1 className="font-headline-lg text-primary text-2xl font-bold">
                {matched.title}
              </h1>
              <span className="px-2 py-0.5 rounded bg-surface-container font-citation-code text-xs text-primary font-bold">
                {matched.actNumber}
              </span>
              <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-semibold text-xs">
                In Force ({matched.lastAmended || "Codified"})
              </span>
            </div>
            <p className="text-xs text-on-surface-variant max-w-4xl mb-3">
              An Act to consolidate and amend the law relating to motor vehicles, licensing, road safety, and compensation procedures.
            </p>

            {/* Act Metadata Row */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2 border-t border-surface-container-highest text-xs font-citation-code">
              <div>
                <span className="text-[10px] text-on-surface-variant uppercase block">Jurisdiction</span>
                <span className="font-semibold text-primary capitalize">{matched.jurisdiction} (All India)</span>
              </div>
              <div>
                <span className="text-[10px] text-on-surface-variant uppercase block">Issuing Authority</span>
                <span className="font-semibold text-primary truncate block">{matched.ministry}</span>
              </div>
              <div>
                <span className="text-[10px] text-on-surface-variant uppercase block">Enacted / In Effect</span>
                <span className="font-semibold text-primary">{matched.enactedDate}</span>
              </div>
              <div>
                <span className="text-[10px] text-on-surface-variant uppercase block">Gazette Verification</span>
                <span className="font-semibold text-secondary">✓ {matched.gazetteVerified || "Synced"}</span>
              </div>
              <div>
                <span className="text-[10px] text-on-surface-variant uppercase block">Scope</span>
                <span className="font-semibold text-primary">{matched.chapters} Chapters • {matched.sections} Secs</span>
              </div>
            </div>
          </div>
        </section>

        {/* Modular Client Reader Canvas */}
        <div className="max-w-7xl mx-auto px-gutter py-6">
          <StatuteReader />
        </div>
      </main>

      <Footer />
    </div>
  );
}
