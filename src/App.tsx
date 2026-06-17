"use client";

import { useMemo, useState } from "react";
import { ComparisonCard } from "@/src/components/ComparisonCard";
import { Footer } from "@/src/components/Footer";
import { Header } from "@/src/components/Header";
import { SearchFilters } from "@/src/components/SearchFilters";
import { scoutProducts } from "@/src/data/scoutData";
import type { ProductCategory } from "@/src/types/scout";

export default function App() {
  const [activeCategory, setActiveCategory] =
    useState<ProductCategory>("mascara");

  const filteredProducts = useMemo(
    () =>
      scoutProducts.filter((product) => product.category === activeCategory),
    [activeCategory],
  );

  return (
    <main
      id="top"
      className="min-h-screen bg-[#FFFDF6] text-[#333333]"
    >
      <Header />

      <section className="mx-auto max-w-6xl px-5 pb-10 pt-12 sm:px-8 sm:pb-14 sm:pt-16">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#D86B7B]">
            Beauty scout i agregator cen
          </p>
          <h1 className="mt-4 text-[44px] font-semibold leading-[1.02] text-[#333333] sm:text-[64px]">
            Znajdź kosmetyk w najlepszej cenie w Polsce.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#333333]/68 sm:text-lg">
            Wybierz kategorię, porównaj oferty Rossmann, Hebe, Notino i innych
            sklepów, a najtańszy wariant zobaczysz jako pierwszy.
          </p>
        </div>

        <div className="mt-8" id="produkty">
          <SearchFilters
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-5 pb-16 sm:px-8 sm:pb-24">
        {filteredProducts.map((product) => (
          <ComparisonCard key={product.id} product={product} />
        ))}
      </section>

      <Footer />
    </main>
  );
}
