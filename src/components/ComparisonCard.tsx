import type { Product } from "@/src/types/scout";
import Image from "next/image";

interface ComparisonCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (productId: string) => void;
}

const priceFormatter = new Intl.NumberFormat("pl-PL", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatPrice(price: number) {
  return `${priceFormatter.format(price)} zł`;
}

function sortedOffers(product: Product) {
  return [...product.offers].sort((a, b) => a.price - b.price);
}

function bestSaving(product: Product) {
  const offers = sortedOffers(product);
  const best = offers[0];
  const highestOldPrice = Math.max(
    ...offers.map((offer) => offer.oldPrice ?? offer.price),
  );

  return {
    amount: Math.max(0, highestOldPrice - best.price),
    percent:
      highestOldPrice > best.price
        ? Math.round(((highestOldPrice - best.price) / highestOldPrice) * 100)
        : 0,
  };
}

function HeartButton({
  active,
  onClick,
}: {
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`grid h-10 w-10 place-items-center rounded-full border transition ${
        active
          ? "border-[#FFB6C1] bg-[#FFF0F3] text-[#FF7FA0]"
          : "border-[#2F2926]/10 bg-white text-[#FFB6C1] hover:bg-[#FFF0F3]"
      }`}
      aria-label={active ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          d="M20.4 5.7c-1.8-2-4.8-2.1-6.7-.2L12 7.2l-1.7-1.7c-1.9-1.9-4.9-1.8-6.7.2-1.7 2-1.5 5 .4 6.9l8 7.7 8-7.7c1.9-1.9 2.1-4.9.4-6.9Z"
          fill={active ? "currentColor" : "none"}
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        />
      </svg>
    </button>
  );
}

function Rating({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2 text-[13px] text-[#2F2926]/54">
      <span className="text-[#FF7FA0]">★★★★★</span>
      <span className="font-bold text-[#FF7FA0]">{rating.toFixed(1)}</span>
      <span>({reviews.toLocaleString("pl-PL")} opinii)</span>
    </div>
  );
}

function PriceHistory({ product }: { product: Product }) {
  const values = product.priceHistory.map((point) => point.price);
  const max = Math.max(...values);
  const min = Math.min(...values);

  return (
    <div className="mt-4 rounded-[12px] border border-[#2F2926]/8 bg-white/62 p-3">
      <div className="mb-2 flex items-center justify-between text-[11px] font-bold uppercase text-[#2F2926]/48">
        <span>Historia ceny</span>
        <span>{formatPrice(min)}</span>
      </div>
      <div className="flex h-11 items-end gap-1.5">
        {product.priceHistory.map((point) => {
          const height = 20 + ((max - point.price) / Math.max(1, max - min)) * 22;

          return (
            <div key={point.label} className="flex flex-1 flex-col items-center gap-1">
              <span
                className="w-full rounded-t-full bg-[#FFB6C1]"
                style={{ height }}
              />
              <span className="text-[9px] text-[#2F2926]/42">{point.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ComparisonCard({
  product,
  isFavorite,
  onToggleFavorite,
}: ComparisonCardProps) {
  const offers = sortedOffers(product);
  const bestOffer = offers[0];
  const saving = bestSaving(product);

  return (
    <article className="overflow-hidden rounded-[18px] border border-[#2F2926]/10 bg-white/76 shadow-[0_20px_60px_rgba(47,41,38,0.06)]">
      <div className="grid lg:grid-cols-[300px_minmax(260px,1fr)_minmax(420px,0.96fr)]">
        <div className="relative flex min-h-[260px] items-center justify-center border-b border-[#2F2926]/8 bg-[#FFF8F4] p-6 lg:border-b-0 lg:border-r">
          <div className="absolute left-4 top-4">
            <HeartButton
              active={isFavorite}
              onClick={() => onToggleFavorite(product.id)}
            />
          </div>
          <Image
            src={product.image}
            alt={product.name}
            width={260}
            height={260}
            className="max-h-[220px] max-w-[78%] object-contain drop-shadow-[0_22px_30px_rgba(47,41,38,0.12)]"
          />
        </div>

        <div className="border-b border-[#2F2926]/8 p-5 sm:p-7 lg:border-b-0 lg:border-r">
          <p className="text-[13px] font-black uppercase tracking-[0.04em] text-[#FF7FA0]">
            {product.brand}
          </p>
          <h3 className="mt-2 max-w-[360px] font-serif text-[25px] leading-tight text-[#2F2926]">
            {product.name}
          </h3>
          <p className="mt-3 max-w-[360px] text-[15px] leading-6 text-[#2F2926]/66">
            {product.shortDescription}
          </p>
          <Rating rating={product.rating} reviews={product.reviews} />

          <div className="mt-5 flex flex-wrap gap-2">
            {product.characteristics.map((item) => (
              <span
                key={item}
                className="rounded-[8px] bg-[#FFF4F6] px-3 py-2 text-[12px] font-medium text-[#2F2926]/62"
              >
                {item}
              </span>
            ))}
          </div>
          <p className="mt-4 text-[13px] text-[#2F2926]/48">{product.size}</p>

          <div className="mt-5 rounded-[14px] bg-[#F2FAF0] p-4">
            <p className="text-[12px] font-bold text-[#1D7F48]">Najniższa cena</p>
            <p className="mt-1 text-[26px] font-black text-[#2F2926]">
              {formatPrice(bestOffer.price)}
            </p>
            <p className="text-[12px] font-bold text-[#1D7F48]">
              Oszczędzasz {formatPrice(saving.amount)} ({saving.percent}%)
            </p>
          </div>

          <PriceHistory product={product} />
        </div>

        <div className="p-4 sm:p-5">
          <div className="grid gap-1">
            {offers.map((offer, index) => (
              <div
                key={`${product.id}-${offer.shop}`}
                className="grid grid-cols-[32px_minmax(90px,1fr)_auto] items-center gap-3 rounded-[10px] px-2 py-2.5 sm:grid-cols-[36px_minmax(120px,1fr)_88px_150px]"
              >
                <span
                  className={`grid h-7 w-7 place-items-center rounded-full text-[12px] font-bold ${
                    index === 0
                      ? "bg-[#FFD6DD] text-[#FF6F91]"
                      : "bg-[#FFF0F3] text-[#FF7FA0]"
                  }`}
                >
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-[14px] font-black text-[#2F2926]">
                      {offer.shop}
                    </p>
                    {index === 0 ? (
                      <span className="rounded-full bg-[#DDF5DF] px-3 py-1 text-[11px] font-black text-[#25894D]">
                        Najtaniej
                      </span>
                    ) : null}
                  </div>
                </div>
                <p className="text-right text-[14px] font-black text-[#2F2926]">
                  {formatPrice(offer.price)}
                </p>
                <a
                  href={offer.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden h-9 items-center justify-center rounded-[8px] bg-[#FFE2E6] px-4 text-[12px] font-black text-[#D84D6A] transition hover:bg-[#FFB6C1] hover:text-[#2F2926] sm:inline-flex"
                >
                  Przejdź do sklepu
                </a>
              </div>
            ))}
          </div>

          <a
            href={bestOffer.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-[#FFE2E6] text-[13px] font-black text-[#D84D6A] transition hover:bg-[#FFB6C1] hover:text-[#2F2926] sm:hidden"
          >
            Zobacz wszystkie oferty ({offers.length})
          </a>

          <p className="mt-4 flex items-center gap-1 text-[12px] text-[#2F2926]/45">
            Sprawdzono {product.checkedMinutesAgo} minut temu
            <span aria-hidden="true">ⓘ</span>
          </p>
        </div>
      </div>
    </article>
  );
}
