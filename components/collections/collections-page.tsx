import Link from "next/link";
import { CollectionCard } from "./collection-card";
import { products } from "./products";

export function CollectionsPage() {
  return (
    <main className="min-h-screen bg-pattern-light bg-[length:60px_60px] bg-repeat text-black">
      <section className="px-5 py-9 md:px-14 md:py-14">
        <Link className="font-sans text-xs uppercase leading-[1.3]" href="/">
          ← Back to home
        </Link>
        <div className="mt-5 md:mt-6">
          <p className="font-sans text-xs uppercase leading-[1.3]">The drop / 2026</p>
          <h1 className="mt-4 font-display text-[clamp(4rem,9.1vw,6.75rem)] uppercase leading-[1.3] tracking-[-.015em]">
            Collection 001
          </h1>
          <p className="mt-2 font-sans text-[clamp(1.5rem,2.25vw,2rem)] leading-[1.3]">
            Wear your culture. Own your journey.
          </p>
          <p className="mt-5 max-w-[740px] font-sans text-base leading-[1.3] md:mt-5 md:text-lg">
            Graphic T-shirts rooted in Rwandan heritage. Explore the designs from our first collection.
          </p>
        </div>
      </section>

      <div className="px-5 py-4 md:px-14 md:py-5">
        <p className="font-sans text-[13px] uppercase leading-[1.3]">001 / Graphic T-shirts <span className="mx-3">•</span> 3 designs</p>
      </div>

      <section className="bg-pattern-light bg-[length:60px_60px] bg-repeat px-5 py-9 md:px-14 md:py-14">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <h2 className="font-display text-[40px] uppercase leading-[1.02]">
            Explore<br />the collection
          </h2>
          <p className="font-sans text-[13px] leading-[1.3] text-[#616161] md:text-right">
            Three expressions. One spirit.<br />Discover your INTORE design.
          </p>
        </div>
        <div className="mt-[30px] grid gap-7 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {products.map((product) => <CollectionCard key={product.name} {...product} />)}
        </div>
      </section>
    </main>
  );
}
