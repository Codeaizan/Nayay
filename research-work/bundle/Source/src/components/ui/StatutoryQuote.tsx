interface StatutoryQuoteProps {
  title?: string;
  reference?: string;
  children: React.ReactNode;
  footerLeft?: string;
  footerRight?: string;
  className?: string;
}

export function StatutoryQuote({
  title,
  reference,
  children,
  footerLeft,
  footerRight,
  className = "",
}: StatutoryQuoteProps) {
  return (
    <div className={`statutory-blockquote rounded-xl ${className}`}>
      {(title || reference) && (
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs not-italic">
          {title && <span className="font-bold text-primary font-headline-sm">{title}</span>}
          {reference && (
            <span className="px-2 py-0.5 rounded bg-surface-container font-citation-code text-[11px] text-on-surface-variant font-semibold">
              {reference}
            </span>
          )}
        </div>
      )}
      <div className="text-sm text-on-surface leading-relaxed italic">{children}</div>
      {(footerLeft || footerRight) && (
        <div className="flex flex-wrap items-center justify-between pt-2 mt-2 border-t border-outline-variant/30 text-xs font-citation-code text-on-surface-variant not-italic">
          {footerLeft && <span>{footerLeft}</span>}
          {footerRight && <span>{footerRight}</span>}
        </div>
      )}
    </div>
  );
}
