import { categories } from "@/src/data/scoutData";
import type { ProductCategory } from "@/src/types/scout";

interface SearchFiltersProps {
  activeCategory: ProductCategory | "all";
  onCategoryChange: (category: ProductCategory | "all") => void;
}

export function SearchFilters({
  activeCategory,
  onCategoryChange,
}: SearchFiltersProps) {
  return (
    <div
      id="categories"
      className="grid grid-flow-col auto-cols-[96px] gap-3 overflow-x-auto pb-2 sm:auto-cols-[116px] sm:gap-5 lg:grid-flow-row lg:grid-cols-7 lg:overflow-visible"
    >
      {categories.map((category) => {
        const isActive = category.id === activeCategory;

        return (
          <button
            key={category.id}
            type="button"
            onClick={() => onCategoryChange(category.id)}
            className={`group flex h-[92px] flex-col items-center justify-center gap-3 rounded-[16px] border text-[11px] font-black uppercase leading-tight transition sm:h-[104px] ${
              isActive
                ? "border-[#FFB6C1] bg-[#FFD6DD] shadow-[0_18px_36px_rgba(255,182,193,0.32)]"
                : "border-[#2F2926]/10 bg-white/70 hover:border-[#FFB6C1] hover:bg-[#FFF4F6]"
            }`}
          >
            <span className="grid h-9 w-9 place-items-center rounded-full text-[28px] font-normal text-[#2F2926]">
              {category.icon}
            </span>
            <span className="max-w-[78px] text-center text-[#2F2926]">
              {category.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
