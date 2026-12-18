"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useState } from "react";
import type { Product } from "./products";

const sizes = ["S", "M", "L", "XL", "XXL", "3XL"];
const colors = [
  { name: "Black", value: "#1d1d1d" },
  { name: "Natural", value: "#f0efe9" },
  { name: "Sand", value: "#c8aa84" },
];

export function ProductDetails({ product }: { product: Product }) {
  const [size, setSize] = useState("L");
  const [color, setColor] = useState(colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  return (
    <main className="min-h-screen bg-pattern-light bg-[length:60px_60px] bg-repeat px-4 py-5 text-black sm:px-5 sm:py-7 md:pl-0 md:pr-14 md:py-10 xl:pr-24">
      <Link className="mb-5 inline-block font-sans text-xs uppercase md:hidden" href="/collections">← Back to collection</Link>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_330px] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_360px]">
        <section className="grid gap-3" aria-label={`${product.name} product gallery`}>
          <figure className="relative aspect-[5/4] overflow-hidden bg-[#eeeeec]">
            <Image
              src={product.image}
              alt={`${product.name} studio product view`}
              width={430}
              height={410}
              priority
              sizes="(max-width: 767px) calc(100vw - 32px), 65vw"
              className="h-full w-full object-contain p-[5%]"
            />
            <figcaption className="absolute bottom-3 left-3 bg-white/85 px-2 py-1 font-sans text-[10px] uppercase text-[#616161]">Studio view</figcaption>
          </figure>
          <figure className="relative aspect-[5/4] overflow-hidden bg-[#e8e3da]">
            <Image
              src={product.modelImage}
              alt={`${product.name} worn by a model`}
              width={1122}
              height={1402}
              priority
              sizes="(max-width: 767px) calc(100vw - 32px), 65vw"
              className="h-full w-full object-cover"
            />
            <figcaption className="absolute bottom-3 left-3 bg-white/85 px-2 py-1 font-sans text-[10px] uppercase text-[#616161]">Worn view</figcaption>
          </figure>
        </section>

        <section className="py-1 lg:sticky lg:top-6 lg:self-start">
          <Link className="hidden font-sans text-xs uppercase lg:inline-block" href="/collections">← Back to collection</Link>
          <p className="mt-0 font-sans text-[11px] font-medium uppercase tracking-[.04em] text-[#616161] lg:mt-4">Streetwear / T-shirts</p>
          <h1 className="mt-4 font-display text-[clamp(2rem,2.6vw,2.7rem)] uppercase leading-[.98]">{product.name}</h1>
          <p className="mt-5 font-sans text-[20px] font-medium leading-none">{product.price}</p>
          <p className="mt-5 max-w-[440px] font-sans text-sm leading-[1.45] text-[#616161]">{product.description}</p>

          <div className="mt-6">
            <p className="font-sans text-[17px] leading-none">Color: {color.name}</p>
            <div className="mt-3 flex gap-2">
              {colors.map((option) => (
                <button key={option.name} type="button" aria-label={`Choose ${option.name}`} aria-pressed={color.name === option.name} onClick={() => setColor(option)} className={`grid h-10 w-10 place-items-center rounded-full border-2 ${color.name === option.name ? "border-black" : "border-black/10"}`}>
                  <span className="h-7 w-7 rounded-full border border-black/5" style={{ backgroundColor: option.value }} />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-end justify-between gap-4">
            <h2 className="font-sans text-[17px] leading-none">Select size</h2>
            <button type="button" className="font-sans text-sm text-[#616161] underline underline-offset-8">Size guide</button>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {sizes.map((option) => <button key={option} type="button" onClick={() => setSize(option)} aria-pressed={size === option} className={`h-10 rounded-md border font-sans text-base transition-colors ${size === option ? "border-black bg-black text-white" : "border-black/10 bg-white/50 hover:border-black/40"}`}>{option}</button>)}
          </div>

          <div className="mt-5 flex items-center gap-3 font-sans">
            <span className="text-[17px]">Qty</span>
            <button type="button" className="grid h-9 w-9 place-items-center rounded-full border border-black/20" onClick={() => setQuantity((current) => Math.max(1, current - 1))} aria-label="Decrease quantity"><Minus size={16} /></button>
            <span className="min-w-4 text-base">{quantity}</span>
            <button type="button" className="grid h-9 w-9 place-items-center rounded-full border border-black/20" onClick={() => setQuantity((current) => current + 1)} aria-label="Increase quantity"><Plus size={16} /></button>
          </div>

          <button type="button" onClick={() => setAdded(true)} className="mt-5 flex h-[50px] w-full items-center justify-center gap-3 rounded-full bg-[#090909] font-sans text-lg text-white transition-colors hover:bg-[#252525]">
            <ShoppingBag size={20} strokeWidth={1.8} /> {added ? "Added to cart" : "Add to cart"}
          </button>
          <p className="mt-4 font-sans text-xs text-[#616161]">Example product UI — not a live store.</p>

          <dl className="mt-8 grid grid-cols-1 border-t border-black/15 font-sans text-xs sm:grid-cols-2">
            {[["Fit", product.fit], ["Material", product.material], ["Availability", product.stock], ["Collection", product.collection]].map(([term, detail]) => (
              <div key={term} className="border-b border-black/15 py-3 sm:odd:pr-5 sm:even:pl-5">
                <dt className="text-[#616161]">{term}</dt><dd className="mt-1 text-sm">{detail}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </main>
  );
}
