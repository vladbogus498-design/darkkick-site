export type ProductCategory = "mascara" | "fixer" | "skincare";

export interface ShopOffer {
  shop: "Rossmann" | "Hebe" | "Notino" | "Super-Pharm" | "Douglas";
  price: number;
  oldPrice?: number;
  currency: "PLN";
  link: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  image: string;
  shortDescription: string;
  offers: ShopOffer[];
}
