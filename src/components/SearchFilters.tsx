import type { ProductCategory } from "@/src/types/scout";

const categoryLabels: Record<ProductCategory, string> = {
  mascara: "Tusze do rzęs",
  fixer: "Fixery",
  skincare: "Pielęgnacja",
};

interface SearchFiltersProps {
  activeCategory: ProductCategory;
  onCategoryChange: (category: ProductCategory) => void;
}

export function SearchFilters({
  activeCategory,
  onCategoryChange,
}: SearchFiltersProps) {
  return (
    <div className="flex flex-wrap gap-3" aria-label="Kategorie kosmetyków">
      {(Object.keys(categoryLabels) as ProductCategory[]).map((category) => {
        const isActive = category === activeCategory;

        return (
          <button
            key={category}
            type="button"
            onClick={() => onCategoryChange(category)}
            className={`h-11 rounded-full border px-5 text-sm font-semibold transition sm:h-12 sm:px-6 ${
              isActive
                ? "border-[#FFB6C1] bg-[#FFB6C1] text-[#333333] shadow-[0_12px_28px_rgba(255,182,193,0.34)]"
                : "border-[#333333]/10 bg-white/70 text-[#333333]/70 hover:border-[#FFB6C1] hover:text-[#333333]"
            }`}
          >
            {categoryLabels[category]}
          </button>
        );
      })}
    </div>
  );
}
