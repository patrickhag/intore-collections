"use client";

import Link from "next/link";
import { Menu, ShoppingBag, UserRound, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BrandMark } from "./brand";

const navigation = [
  ["/collections", "Collection"],
  ["#story", "Our story"],
  ["#spirit", "The Intore spirit"],
] as const;

export function SiteHeader({ staticLayout = false }: { staticLayout?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [hasScrolled, setHasScrolled] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const updateHeader = () => {
      const currentScrollY = window.scrollY;
      const hero = document.getElementById("top");
      const heroEnd = hero ? hero.offsetTop + hero.offsetHeight : 0;
      const shouldShow =
        currentScrollY < heroEnd || currentScrollY < lastScrollY.current;

      setHeaderVisible((visible) =>
        visible === shouldShow ? visible : shouldShow,
      );
      setHasScrolled((scrolled) =>
        scrolled === currentScrollY > 0 ? scrolled : currentScrollY > 0,
      );
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateHeader);
    };
  }, []);

  return (
    <div>
      <div className="flex h-8 items-center justify-center gap-2 bg-ink px-[18px] py-2 font-sans text-[11px] uppercase text-white">
        Collection 001 <i className="h-[3px] w-[3px] rounded-full bg-signal" />{" "}
        a new expression of heritage
      </div>
      <header
        className={[
          "inset-x-0 z-20 flex h-[72px] items-center justify-between border-b border-white/55 bg-bone/70 px-5 shadow-[0_8px_28px_rgba(0,0,0,.05)] backdrop-blur-md transition-[transform,top,height] duration-300 md:px-14",
          staticLayout ? "relative md:h-[112px]" : "fixed md:h-[88px]",
          staticLayout ? "top-0" : hasScrolled ? "top-0" : "top-8",
          staticLayout || headerVisible ? "translate-y-0" : "-translate-y-full",
        ].join(" ")}
      >
        <Link href={staticLayout ? "/" : "#top"} aria-label="Intore home">
          <BrandMark />
        </Link>
        <nav
          className="hidden items-center gap-[30px] font-sans text-sm uppercase md:flex"
          aria-label="Primary navigation"
        >
          {navigation.map(([href, label]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1 md:gap-3">
          <button type="button" className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-black/5" aria-label="Shopping cart">
            <ShoppingBag size={20} strokeWidth={1.7} />
          </button>
          <button type="button" className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-black/5" aria-label="Sign in or account">
            <UserRound size={20} strokeWidth={1.7} />
          </button>
          <button
            className="grid place-items-center border-0 bg-transparent p-2 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </header>

      {menuOpen ? (
        <nav className={["fixed inset-x-0 z-30 grid gap-[18px] bg-ink px-5 pb-[26px] pt-[22px] font-sans text-sm uppercase text-white md:hidden", staticLayout ? "top-[104px]" : hasScrolled ? "top-[72px]" : "top-[104px]"].join(" ")}>
          {navigation.map(([href, label]) => (
            <Link
              className="border-b border-white/20 pb-[13px]"
              onClick={() => setMenuOpen(false)}
              href={href}
              key={href}
            >
              {label}
            </Link>
          ))}
        </nav>
      ) : null}
    </div>
  );
}
