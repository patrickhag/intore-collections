import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { buttonClass, patternLight } from "./brand";
import Link from "next/link";

export function Hero() {
  return (
    <>
      <section
        id="top"
        className={[
          "relative mt-[72px] flex min-h-[calc(100svh-106px)] flex-col isolate px-5 pb-[78px] pt-11 md:mt-[88px] md:min-h-[calc(100svh-122px)] md:px-14 md:pb-[110px] md:pt-[59px]",
          patternLight,
        ].join(" ")}
      >
        <div className="relative z-[2] order-2 md:order-none md:flex md:min-h-[calc(100svh-291px)] md:max-w-[520px] md:flex-col md:justify-between">
          <div>
            <p className="mb-[31px] font-sans text-[11px] uppercase">
              Rwandan roots. Unbound expression.
            </p>
            <h1 className="font-display text-[clamp(4.5rem,18vw,10.5rem)] font-normal uppercase leading-[.88] tracking-[-.035em] md:text-[clamp(7rem,11vw,10.5rem)]">
              Wear your
              <br />
              culture.
            </h1>
            <p className="mb-4 mt-[23px] text-[29px] leading-none md:text-[36px]">
              Own your journey.
            </p>
          </div>
          <div>
            <p className="mb-[21px] max-w-[270px] text-[16px] leading-[1.45] text-neutral-600">
              Bold graphic pieces, Rwandan spirit. For those who find their own
              way.
            </p>
            <Link className={`${buttonClass} mb-8 md:mb-10`} href="/collections">
              Explore collection 001 <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="relative z-[1] order-1 -mx-5 h-[300px] self-stretch md:absolute md:order-none md:inset-x-5 md:bottom-[70px] md:left-[38%] md:mx-0 md:h-auto md:top-0">
          <Image
            priority
            className="absolute h-full w-full object-contain object-bottom"
            src="/images/intore-hero-models.png"
            alt="Intore collection shirts on two mannequins"
            width={728}
            height={624}
            sizes="(max-width: 768px) 100vw, 52vw"
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 z-[3] flex min-h-[54px] items-center justify-center gap-2 whitespace-nowrap bg-ink px-2 py-3 font-display text-[clamp(14px,5.2vw,20px)] uppercase leading-[.8] text-white md:min-h-[70px] md:justify-around md:gap-[10px] md:px-[18px] md:py-[14px] md:text-[32px]">
          <span>Courage.</span>
          <b className="font-serif text-sm md:text-2xl">/</b>
          <span>Identity.</span>
          <b className="font-serif text-sm md:text-2xl">/</b>
          <span>Resilience.</span>
          <b className="font-serif text-sm md:text-2xl">/</b>
          <span>Intore.</span>
        </div>
      </section>
    </>
  );
}
