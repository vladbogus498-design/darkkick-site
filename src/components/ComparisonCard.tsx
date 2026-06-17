import type { Product } from "@/src/types/scout";

interface ComparisonCardProps {
  product: Product;
}

const priceFormatter = new Intl.NumberFormat("pl-PL", {
  style: "currency",
  currency: "PLN",
});

export function ComparisonCard({ product }: ComparisonCardProps) {
  const sortedOffers = [...product.offers].sort((a, b) => a.price - b.price);
  const cheapestOffer = sortedOffers[0];

  return (
    <article className="grid gap-5 rounded-lg border border-[#333333]/10 bg-white/75 p-4 shadow-[0_18px_55px_rgba(51,51,51,0.08)] sm:p-5 lg:grid-cols-[220px_1fr]">
      <div className="flex min-h-[190px] items-center justify-center rounded-md bg-[#FFF3F5]">
        <div className="grid h-24 w-24 place-items-center rounded-full bg-[#FFB6C1]/70 font-serif text-3xl font-semibold text-[#333333] shadow-inner">
          {product.image}
        </div>
      </div>

      <div className="min-w-0">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#D86B7B]">
              {product.brand}
            </p>
            <h3 className="mt-1 text-2xl font-semibold leading-tight text-[#333333]">
              {product.name}
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#333333]/68">
              {product.shortDescription}
            </p>
          </div>
          <div className="w-fit rounded-full bg-[#FFF3F5] px-4 py-2 text-sm font-semibold text-[#333333]">
            Najtaniej: {priceFormatter.format(cheapestOffer.price)}
          </div>
        </div>

        <div className="mt-5 grid gap-3" id="sklepy">
          {sortedOffers.map((offer, index) => (
            <div
              key={`${product.id}-${offer.shop}`}
              className="grid gap-3 rounded-md border border-[#333333]/10 bg-[#FFFDF6] p-3 sm:grid-cols-[1fr_auto_auto] sm:items-center"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-xs font-bold text-[#D86B7B]">
                  {index + 1}
                </span>
                <div>
                  <p className="font-semibold text-[#333333]">{offer.shop}</p>
                  {index === 0 ? (
                    <p className="text-xs font-semibold text-[#D86B7B]">
                      Najlepsza cena
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="flex items-baseline gap-2 sm:justify-end">
                <span className="text-lg font-bold text-[#333333]">
                  {priceFormatter.format(offer.price)}
                </span>
                {offer.oldPrice ? (
                  <span className="text-sm text-[#333333]/45 line-through">
                    {priceFormatter.format(offer.oldPrice)}
                  </span>
                ) : null}
              </div>

              <a
                href={offer.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center rounded-full bg-[#FFB6C1] px-5 text-sm font-semibold text-[#333333] transition hover:bg-[#F6A5B2]"
              >
                Przejdź do sklepu
              </a>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
