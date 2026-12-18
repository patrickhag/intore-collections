export type Product = {
  slug: string;
  image: string;
  modelImage: string;
  name: string;
  collection: string;
  price: string;
  description: string;
  fit: string;
  material: string;
  stock: string;
};

export const products: Product[] = [
  {
    slug: "the-signature",
    image: "/images/intore-signature-tee.png",
    modelImage: "/images/intore-signature-model.png",
    name: "The Signature",
    collection: "Collection 001",
    price: "25,000 RWF",
    description: "A bold graphic T-shirt that carries the mark of INTORE — made for everyday movement and self-expression.",
    fit: "Relaxed oversized fit",
    material: "100% heavyweight cotton",
    stock: "In stock — ready to ship",
  },
  {
    slug: "heritage-in-motion",
    image: "/images/intore-heritage-tee.png",
    modelImage: "/images/intore-heritage-model.png",
    name: "Heritage in Motion",
    collection: "Collection 001",
    price: "25,000 RWF",
    description: "Graphic energy drawn from Rwandan heritage, reimagined as a modern everyday staple.",
    fit: "Relaxed oversized fit",
    material: "100% heavyweight cotton",
    stock: "In stock — ready to ship",
  },
  {
    slug: "the-intore-spirit",
    image: "/images/intore-spirit-tee.png",
    modelImage: "/images/intore-spirit-model.png",
    name: "The Intore Spirit",
    collection: "Collection 001",
    price: "25,000 RWF",
    description: "A graphic T-shirt rooted in the energy, grace, and enduring spirit of INTORE.",
    fit: "Relaxed oversized fit",
    material: "100% heavyweight cotton",
    stock: "In stock — ready to ship",
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
