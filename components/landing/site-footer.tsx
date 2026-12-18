import { BrandMark, patternLight } from "./brand";

export function SiteFooter() {
  return (
    <footer
      className={[
        "flex min-h-[120px] flex-col items-start justify-between gap-6 px-5 py-5 md:min-h-[140px] md:flex-row md:items-end md:px-14 md:py-7",
        patternLight,
      ].join(" ")}
    >
      <div className="max-w-xl">
        <BrandMark />
        <p className="mt-3 font-mono text-sm font-bold leading-relaxed">
          We are <span className="text-signal">INTORE</span>. We see beyond what is,
          believe in what could be, and dare to pursue what others consider impossible.
        </p>
      </div>
      <p className="m-0 font-sans text-[10px] uppercase leading-[1.25] text-neutral-600">
        Wear your culture.
        <br />
        Own your journey.
        <br />© 2026 Intore / KR8TIX
      </p>
    </footer>
  );
}
