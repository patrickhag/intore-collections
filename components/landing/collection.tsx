import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { patternLight } from "./brand";

const products = [
  { title: "The signature", number: "Collection 001", image: "/images/intore-signature-tee.png" },
  { title: "Heritage in motion", number: "Collection 002", image: "/images/intore-heritage-tee.png" },
  { title: "The Intore spirit", number: "Collection 003", image: "/images/intore-spirit-tee.png" },
];

export function Collection() {
  return (
    <section id="collection" className={["px-5 py-[62px] md:px-14 md:py-[70px]", patternLight].join(" ")}>
      <div className="mb-8 grid gap-[26px] md:mb-9 md:grid-cols-2 md:items-end">
        <h2 className="font-display text-[54px] font-normal uppercase leading-[.88] tracking-[-.035em] md:text-[65px]">Collection<br />001 <em className="text-[.72em] not-italic">/ 2026</em></h2>
        <p className="font-sans text-[13px] uppercase leading-[1.4] text-neutral-600 md:text-right">Culture, reimagined for every day.<br />Discover the graphic series below.</p>
      </div>
      <div className="grid gap-7 md:grid-cols-3 md:gap-5">
        {products.map((product) => <Link href="#story" className="group" key={product.title}>
          <div className="relative aspect-[1.05] overflow-hidden bg-white"><Image className="object-cover transition-transform duration-[400ms] motion-reduce:transition-none group-hover:scale-[1.03]" src={product.image} alt={product.title} fill sizes="(max-width: 700px) 92vw, 32vw" /></div>
          <div className="flex items-start justify-between pt-3"><div><h3 className="mb-[10px] font-sans text-sm font-medium uppercase">{product.title}</h3><p className="font-sans text-[10px] uppercase text-neutral-500">Graphic t-shirt / {product.number}</p></div><ArrowUpRight size={19} /></div>
        </Link>)}
      </div>
    </section>
  );
}
