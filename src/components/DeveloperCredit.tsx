import { useLocale, useTranslations } from "next-intl";

// Slim developer credit under the footer. The same strip (size, colours, wording pattern) is used
// on every site built by Julio Macias; keep them in step if it changes.
// On small screens the fixed booking bar sits over the end of the page, so the strip leaves room
// for it below the text.
export function DeveloperCredit() {
  const t = useTranslations("common");
  const locale = useLocale();
  // The portfolio has a Spanish version; other languages go to the English home.
  const href =
    locale === "es" ? "https://www.juliomacias.dev/es" : "https://www.juliomacias.dev";

  return (
    <div className="w-full border-t border-white/10 bg-[#0b1014] text-center pb-[calc(4.25rem+env(safe-area-inset-bottom))] lg:pb-0">
      <a
        href={href}
        target="_blank"
        rel="noopener"
        className="group inline-flex items-center gap-1.5 px-4 py-[11px] [font-family:system-ui,-apple-system,'Segoe_UI',Roboto,sans-serif] text-[13px] font-normal leading-[18px] tracking-[0.01em] text-white/60 no-underline transition-colors duration-200 hover:text-white focus-visible:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white/70"
      >
        <span>
          {t("footer.developerCredit")}{" "}
          <span className="font-semibold text-white/90 transition-colors duration-200 group-hover:text-white">Julio Macias</span>
        </span>
        <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3 w-3 opacity-70 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      >
        <path d="M3.5 8.5l5-5M4.5 3.5h4v4" />
      </svg>
      </a>
    </div>
  );
}
