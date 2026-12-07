import Link from "next/link";
import { ProductCard } from "./product-card";
import type { Product } from "@/types/product";

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({
  products,
}: FeaturedProductsProps) {
  const featured = products.slice(0, 4);

  return (
    <section className="bg-white px-5 py-24 md:px-10 lg:px-16">
      <div className="mx-auto max-w-360">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-stone-500">
              Sélection de l&apos;atelier
            </p>
            <h2 className="font-serif text-4xl text-stone-900 md:text-5xl">
              Nos créations
            </h2>
          </div>

          <Link
            href="/products"
            className="text-xs uppercase tracking-widest text-stone-600 hover:text-black"
          >
            Tout découvrir →
          </Link>
        </div>

        {featured.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-stone-500">
            Nos créations arrivent bientôt.
          </p>
        )}
      </div>
    </section>
  );
}