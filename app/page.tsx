import { Collection } from "../components/landing/collection";
import { EditorialSections } from "../components/landing/editorial";
import { Hero } from "../components/landing/hero";
import { SiteFooter } from "../components/landing/site-footer";
import { SiteHeader } from "../components/landing/site-header";

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-bone text-[17px] text-ink">
      <SiteHeader />
      <Hero />
      <Collection />
      <EditorialSections />
      <SiteFooter />
    </main>
  );
}
