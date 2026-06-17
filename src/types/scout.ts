export type ProductCategory =
  | "mascara"
  | "fixer"
  | "skincare"
  | "foundation"
  | "perfume"
  | "lips"
  | "more";

export interface ShopOffer {
  shop: "Rossmann" | "Hebe" | "Notino" | "Douglas" | "Sephora";
  price: number;
  oldPrice?: number;
  currency: "PLN";
  link: string;
}

export interface PriceHistoryPoint {
  label: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  image: string;
  shortDescription: string;
  characteristics: string[];
  size: string;
  rating: number;
  reviews: number;
  checkedMinutesAgo: number;
  priceHistory: PriceHistoryPoint[];
  offers: ShopOffer[];
}
