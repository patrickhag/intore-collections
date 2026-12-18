import { CollectionsPage } from "../../components/collections/collections-page";
import { SiteFooter } from "../../components/landing/site-footer";
import { SiteHeader } from "../../components/landing/site-header";

export default function Collections() {
  return (
    <>
      <SiteHeader staticLayout />
      <CollectionsPage />
      <SiteFooter />
    </>
  );
}
