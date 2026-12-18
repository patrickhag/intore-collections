import { notFound } from "next/navigation";
import { ProductDetails } from "../../../components/collections/product-details";
import { getProduct, products } from "../../../components/collections/products";
import { SiteFooter } from "../../../components/landing/site-footer";
import { SiteHeader } from "../../../components/landing/site-header";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return <><SiteHeader staticLayout /><ProductDetails product={product} /><SiteFooter /></>;
}
