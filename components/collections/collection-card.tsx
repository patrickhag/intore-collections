import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type CollectionCardProps = {
  image: string;
  name: string;
  collection: string;
  slug: string;
};

export function CollectionCard({ image, name, collection, slug }: CollectionCardProps) {
  return (
    <Link href={`/collections/${slug}`} className="group block min-w-0" aria-label={`View ${name}`}>
      <div className="relative aspect-[430/410] overflow-hidden bg-[#f1f1ef]">
        <Image
          alt={`${name} graphic T-shirt`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          src={image}
          width={430}
          height={410}
          sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) calc(50vw - 38px), 30vw"
        />
      </div>
      <div className="mt-3 flex min-h-6 items-start justify-between gap-3 font-sans text-sm leading-[1.3]">
        <h3 className="font-normal uppercase">{name}</h3>
        <ArrowUpRight className="mt-[-2px] shrink-0" size={18} strokeWidth={1.8} aria-hidden />
      </div>
      <p className="mt-1.5 font-sans text-[10px] uppercase leading-[1.3] text-[#616161]">
        Graphic T-shirt / {collection}
      </p>
    </Link>
  );
}
