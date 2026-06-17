"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ComparisonCard } from "@/src/components/ComparisonCard";
import { Footer } from "@/src/components/Footer";
import { Header } from "@/src/components/Header";
import { SearchFilters } from "@/src/components/SearchFilters";
import { partnerShops, scoutProducts } from "@/src/data/scoutData";
import type { ProductCategory } from "@/src/types/scout";

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <path
        d="m21 21-4.2-4.2M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        d="M5 12h14m-5-5 5 5-5 5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function Hero() {
  return (
    <section
      id="search"
      className="relative overflow-hidden border-b border-[#2F2926]/10 bg-[linear-gradient(180deg,#FFFDF6_0%,#FFF8F4_100%)]"
    >
      <div className="mx-auto max-w-[1330px] px-4 pb-8 pt-6 sm:px-6 lg:px-8">
        <div className="mx-auto mb-7 hidden h-14 max-w-[720px] items-center gap-4 rounded-full border border-[#2F2926]/10 bg-white/78 px-6 text-[15px] text-[#2F2926]/42 shadow-[0_18px_50px_rgba(47,41,38,0.06)] md:flex">
          <SearchIcon />
          Szukaj produktów, marek, kategorii...
        </div>

        <div className="relative min-h-[430px] overflow-hidden rounded-[0px] md:min-h-[382px]">
          <div className="relative z-10 max-w-[470px] pt-6 sm:pt-10 md:pt-14">
            <h1 className="font-serif text-[44px] leading-[0.98] tracking-[-0.02em] text-[#2F2926] sm:text-[62px] lg:text-[70px]">
              Znajdź kosmetyki
              <br />w <span className="text-[#FF7FA0]">najlepszej cenie</span>
              <br />w Polsce.
            </h1>
            <p className="mt-6 max-w-[395px] text-[17px] leading-7 text-[#2F2926]/68">
              Porównujemy ceny z Rossmann, Hebe, Notino i innych sklepów, abyś
              zawsze płaciła mniej.
            </p>
            <a
              href="#comparison"
              className="mt-7 inline-flex h-14 items-center gap-3 rounded-full bg-[#F47D99] px-8 text-[15px] font-black text-white shadow-[0_18px_36px_rgba(244,125,153,0.28)] transition hover:bg-[#E96E8D]"
            >
              Szukaj produktów
              <ArrowIcon />
            </a>
          </div>

          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[66%] md:block">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_58%_48%,rgba(255,182,193,0.42),transparent_38%),linear-gradient(90deg,rgba(255,253,246,0)_0%,rgba(255,244,246,0.72)_100%)]" />
            <Image
              src={scoutProducts[3].image}
              alt=""
              width={210}
              height={308}
              className="absolute bottom-12 left-[12%] h-[190px] rotate-[-3deg] object-contain drop-shadow-[0_24px_34px_rgba(47,41,38,0.16)]"
            />
            <Image
              src={scoutProducts[0].image}
              alt=""
              width={240}
              height={240}
              className="absolute bottom-8 left-[38%] h-[240px] object-contain drop-shadow-[0_24px_34px_rgba(47,41,38,0.18)]"
            />
            <Image
              src={scoutProducts[2].image}
              alt=""
              width={210}
              height={210}
              className="absolute bottom-11 right-[4%] h-[210px] rounded-[20px] object-contain mix-blend-multiply drop-shadow-[0_24px_34px_rgba(47,41,38,0.16)]"
            />
            <div className="absolute left-[28%] top-11 h-44 w-32 rounded-full border border-[#FFB6C1]/50 bg-[#FFE2E6]/55 blur-sm" />
            <div className="absolute left-[54%] top-8 h-44 w-32 rotate-12 rounded-full border border-[#FFB6C1]/40 bg-white/44" />
          </div>
        </div>

        <div className="mt-5 flex flex-col rounded-[14px] border border-[#2F2926]/10 bg-white/76 shadow-[0_16px_48px_rgba(47,41,38,0.05)] sm:flex-row sm:items-center">
          <div className="border-b border-[#2F2926]/8 px-5 py-4 text-[13px] text-[#2F2926]/62 sm:border-b-0 sm:border-r">
            Porównujemy ceny z:
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 px-5 py-4">
            {partnerShops.map((shop) => (
              <span
                key={shop}
                className={`text-[18px] font-black tracking-[0.08em] ${
                  shop === "Rossmann"
                    ? "text-[#D9172F]"
                    : shop === "Hebe"
                      ? "text-[#D20B78]"
                      : "text-[#111111]"
                }`}
              >
                {shop}
              </span>
            ))}
            <button className="rounded-full border border-[#2F2926]/10 px-4 py-2 text-[12px] font-bold text-[#2F2926]/68">
              i więcej
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section id="alerts" className="mx-auto max-w-[1330px] px-4 sm:px-6 lg:px-8">
      <div className="grid gap-5 rounded-[18px] border border-[#FFB6C1]/50 bg-[#FFF0F3] p-5 shadow-[0_18px_52px_rgba(255,182,193,0.16)] md:grid-cols-[1fr_1.2fr] md:items-center md:p-7">
        <div className="flex gap-4">
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-[#FFB6C1]/60 bg-white/50 text-[#F47D99]">
            <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true">
              <path
                d="M4 7.8 12 13l8-5.2M5 6h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
            </svg>
          </div>
          <div>
            <h2 className="font-serif text-[26px] leading-tight text-[#2F2926]">
              Bądź na bieżąco z najlepszymi cenami
            </h2>
            <p className="mt-2 max-w-[470px] text-[15px] leading-6 text-[#2F2926]/64">
              Otrzymuj powiadomienia o spadkach cen i promocjach na Twoje
              ulubione kosmetyki.
            </p>
          </div>
        </div>

        <form className="grid gap-3 sm:grid-cols-[1fr_170px]">
          <input
            type="email"
            placeholder="Twój adres e-mail"
            className="h-[52px] rounded-[10px] border border-[#2F2926]/8 bg-white px-5 text-[14px] outline-none transition placeholder:text-[#2F2926]/38 focus:border-[#FFB6C1]"
          />
          <button
            type="button"
            className="h-[52px] rounded-[10px] bg-[#F47D99] px-6 text-[14px] font-black text-white transition hover:bg-[#E96E8D]"
          >
            Ustaw alerty
          </button>
          <label className="flex items-start gap-2 text-[11px] leading-4 text-[#2F2926]/52 sm:col-span-2">
            <input type="checkbox" className="mt-0.5 accent-[#FF7FA0]" />
            Wyrażam zgodę na przetwarzanie moich danych osobowych w celu
            otrzymywania powiadomień. Polityka prywatności.
          </label>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] =
    useState<ProductCategory | "all">("mascara");
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const filteredProducts = useMemo(() => {
    return [...scoutProducts].sort(
      (a, b) =>
        Math.min(...a.offers.map((offer) => offer.price)) -
        Math.min(...b.offers.map((offer) => offer.price)),
    );
  }, []);

  function toggleFavorite(productId: string) {
    setFavorites((current) => {
      const next = new Set(current);

      if (next.has(productId)) {
        next.delete(productId);
      } else {
        next.add(productId);
      }

      return next;
    });
  }

  return (
    <main
      id="top"
      className="min-h-screen bg-[#FFFDF6] text-[#2F2926]"
    >
      <div className="mx-auto min-h-screen max-w-[1480px] bg-[#FFFDF6] shadow-[0_0_70px_rgba(47,41,38,0.05)]">
        <Header favoritesCount={favorites.size} />
        <Hero />

        <section className="mx-auto max-w-[1330px] px-4 py-8 sm:px-6 lg:px-8">
          <SearchFilters
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </section>

        <section
          id="comparison"
          className="mx-auto max-w-[1330px] px-4 pb-8 sm:px-6 lg:px-8"
        >
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-[30px] text-[#2F2926]">
                Popularne teraz
              </h2>
              <p className="mt-1 hidden text-[14px] text-[#2F2926]/46 sm:block">
                Ranking aktualnych cen i ofert z polskich drogerii
              </p>
            </div>
            <a
              href="#comparison"
              className="inline-flex items-center gap-2 text-[14px] font-bold text-[#FF7FA0]"
            >
              Zobacz wszystkie
              <ArrowIcon />
            </a>
          </div>

          <div className="grid gap-4">
            {filteredProducts.map((product) => (
              <ComparisonCard
                key={product.id}
                product={product}
                isFavorite={favorites.has(product.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>

          <div className="mt-7 flex justify-center">
            <button
              type="button"
              className="h-12 rounded-[12px] bg-[#FFE2E6] px-16 text-[14px] font-black text-[#D84D6A] transition hover:bg-[#FFB6C1] hover:text-[#2F2926]"
            >
              Zobacz więcej produktów
            </button>
          </div>
        </section>

        <Newsletter />
        <Footer />
      </div>
    </main>
  );
}
