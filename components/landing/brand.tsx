export const buttonClass =
  "inline-flex min-w-[220px] items-center justify-between gap-6 rounded-[10px] bg-signal px-[19px] py-4 font-sans text-xs uppercase text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.35)]";

export const displayTitleClass =
  "font-display text-[clamp(4.4rem,18vw,9rem)] font-normal uppercase leading-[.88] tracking-[-.035em]";

export const patternDark = "bg-pattern-dark-mobile bg-cover bg-center bg-no-repeat md:bg-pattern-dark";
export const patternLight = "bg-pattern-light-mobile bg-cover bg-center bg-no-repeat md:bg-pattern-light";

export function BrandMark() {
  return (
    <Image
      src="/intore-logo.png"
      alt="Intore"
      width={180}
      height={60}
      className="h-auto w-[140px] md:w-[180px]"
    />
  );
}
import Image from "next/image";

