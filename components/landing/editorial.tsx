import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonClass, displayTitleClass, patternDark } from "./brand";

export function EditorialSections() {
  return (
    <>
      <section
        id="story"
        className={[
          "relative grid gap-[46px] px-5 py-[74px] text-white md:min-h-[720px] md:grid-cols-[42%_1fr] md:gap-[60px] md:px-14 md:py-[100px] md:pr-[10%] md:after:absolute md:after:inset-y-0 md:after:right-0 md:after:w-[6.5%] md:after:bg-pattern-light md:after:bg-cover md:after:bg-center md:after:content-['']",
          patternDark,
        ].join(" ")}
      >
        <div className="relative z-10">
          <p className="mb-[31px] font-sans text-[11px] uppercase">01 / Our story</p>
          <h2 className={displayTitleClass}>
            More than
            <br />
            an outfit.
          </h2>
        </div>
        <div className="relative z-10 max-w-[650px] text-[18px] leading-[1.65]">
          <p className="mb-[22px]">
            INTORE is more than a fashion brand; it is a movement that blends
            the bold energy of graphic expression with the richness of Rwandan
            culture.
          </p>
          <p className="mb-[22px]">
            Designed by <strong>Muhirwa Justin</strong> and brought to life by
            KR8TIX, INTORE is a creative vision coordinated by five siblings:{" "}
            <strong>UWAJENEZA Peggy, BORAH Dorcas, SHEMA Derrick,</strong> and{" "}
            <strong>UWAMAHORO Nicole</strong>, together forming the creative
            team behind the brand.
          </p>
          <p className="mb-[22px]">
            Inspired by the Kinyarwanda saying, “Intore yishakira inzira no mu
            nzira y’inzitane,” INTORE celebrates courage, resilience, and the
            determination to find a way forward, even through life’s toughest
            challenges.
          </p>
          <p className="mb-[22px]">
            Our mission goes beyond creating outfits. We create pieces that
            inspire confidence, celebrate identity, and remind people that no
            matter what life brings, they have the strength to overcome.
          </p>
          <strong className="text-sm uppercase">
            INTORE. Wear Your Culture. Own Your Journey.
          </strong>
        </div>
      </section>

      <section
        id="spirit"
        className={[
          "grid gap-[46px] px-5 pb-[74px] pt-7 text-white md:min-h-[720px] md:grid-cols-[1fr_1.15fr] md:gap-[60px] md:px-14 md:pb-[100px] md:pt-[55px]",
          patternDark,
        ].join(" ")}
      >
        <div>
          <p className="mb-[31px] font-sans text-[11px] uppercase">
            02 / The Intore spirit
          </p>
          <h2 className={displayTitleClass}>
            Stand tall.
            <br />
            Keep moving.
          </h2>
          <Link className={[buttonClass, "mt-8"].join(" ")} href="#top">
            Find your expression <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="max-w-[650px] text-[18px] leading-[1.65]">
          <p className="mb-[22px]">
            Life gives us two choices: Give up or stand tall. The challenges we
            face may shape our journey, but the choices we make today define our
            tomorrow.
          </p>
          <p className="mb-[22px]">
            As you wear INTORE, let it be more than just an outfit. Let it be a
            statement of courage, strength, and resilience. A reminder that no
            matter how tough the journey gets, we rise, we push forward, and we
            find our way.
          </p>
          <p className="mb-[22px]">
            Because an Intore never gives up. An Intore finds a way, even
            through the toughest paths.
          </p>
          <strong className="text-sm uppercase">
            We are Intore. We stand tall. We keep moving.
          </strong>
        </div>
      </section>
    </>
  );
}
