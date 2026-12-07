
import { getProducts } from "@/features/products/queries";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

import { HeroSection } from "@/components/home/hero-section";
import { CollectionsSection } from "@/components/home/collections-section";
import { AtelierSection } from "@/components/home/atelier-section";
import { CustomProcess } from "@/components/home/custom-process";

import { FeaturedProducts } from "@/features/products/components/featured-products";

export default async function HomePage() {
  const products = await getProducts();

  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        <HeroSection />

        <CollectionsSection />

        <FeaturedProducts products={products.slice(0, 4)} />

        <AtelierSection />

        <CustomProcess />
      </main>

      <Footer />
    </>
  );
}
