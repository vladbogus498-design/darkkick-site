import type { Product, ProductCategory } from "@/src/types/scout";

export interface CategoryItem {
  id: ProductCategory;
  label: string;
  icon: string;
}

export const categories: CategoryItem[] = [
  { id: "mascara", label: "Tusze do rzęs", icon: "╱" },
  { id: "fixer", label: "Fixery", icon: "♙" },
  { id: "skincare", label: "Pielęgnacja", icon: "▣" },
  { id: "foundation", label: "Podkłady", icon: "▯" },
  { id: "perfume", label: "Perfumy", icon: "♧" },
  { id: "lips", label: "Usta", icon: "⌁" },
  { id: "more", label: "Więcej", icon: "⌘" },
];

export const partnerShops = ["Rossmann", "Hebe", "Notino", "Douglas", "Sephora"];

const productImages = {
  maybelline:
    "https://i5.walmartimages.com/seo/Maybelline-Lash-Sensational-Sky-High-Washable-Mascara-Makeup-True-Brown-0-24-fl-oz_5bdcfa5b-caed-420c-8988-f208946b30f5.735832d7a7db5b17c8323eac13873bb0.png?odnBg=FFFFFF&odnHeight=573&odnWidth=573",
  loreal:
    "https://of.nice-cdn.com/upload/image/product/large/default/loreal-paris-telescopic-lift-mascara-black-990-ml-580249-en.png",
  nyx: "https://i5.walmartimages.com/asr/bfb97d01-8c12-435b-adf3-bc02439eeda7.2881578b95f292ba87bcba316d44f9f9.png?odnBg=FFFFFF&odnHeight=640&odnWidth=640",
  ordinary:
    "https://img.huffingtonpost.com/asset/5c793026260000f903fde2e6.png?ops=crop_0_118_533_782%2Cscalefit_720_noupscale",
};

export const scoutProducts: Product[] = [
  {
    id: "maybelline-lash-sensational",
    name: "Lash Sensational Sky High Mascara",
    brand: "Maybelline",
    category: "mascara",
    image: productImages.maybelline,
    shortDescription: "Wydłużający tusz do rzęs z elastyczną szczoteczką.",
    characteristics: ["Wydłużająca", "Czarna"],
    size: "7.2 ml",
    rating: 4.8,
    reviews: 2314,
    checkedMinutesAgo: 5,
    priceHistory: [
      { label: "Pn", price: 37.99 },
      { label: "Wt", price: 34.99 },
      { label: "Śr", price: 29.99 },
      { label: "Cz", price: 27.99 },
      { label: "Dziś", price: 24.99 },
    ],
    offers: [
      {
        shop: "Rossmann",
        price: 24.99,
        oldPrice: 37.99,
        currency: "PLN",
        link: "https://www.rossmann.pl/",
      },
      {
        shop: "Hebe",
        price: 29.99,
        oldPrice: 37.99,
        currency: "PLN",
        link: "https://www.hebe.pl/",
      },
      {
        shop: "Notino",
        price: 34.9,
        oldPrice: 37.99,
        currency: "PLN",
        link: "https://www.notino.pl/",
      },
      {
        shop: "Douglas",
        price: 39.9,
        oldPrice: 37.99,
        currency: "PLN",
        link: "https://www.douglas.pl/",
      },
      {
        shop: "Sephora",
        price: 44,
        oldPrice: 37.99,
        currency: "PLN",
        link: "https://www.sephora.pl/",
      },
    ],
  },
  {
    id: "loreal-paris-telescopic",
    name: "Telescopic Mascara Extra Black",
    brand: "L'Oréal Paris",
    category: "mascara",
    image: productImages.loreal,
    shortDescription: "Precyzyjny tusz do mocnego wydłużenia i rozdzielenia rzęs.",
    characteristics: ["Separująca", "Extra black"],
    size: "9.9 ml",
    rating: 4.6,
    reviews: 1876,
    checkedMinutesAgo: 7,
    priceHistory: [
      { label: "Pn", price: 45.99 },
      { label: "Wt", price: 42.99 },
      { label: "Śr", price: 39.2 },
      { label: "Cz", price: 35.99 },
      { label: "Dziś", price: 31.49 },
    ],
    offers: [
      {
        shop: "Hebe",
        price: 31.49,
        oldPrice: 45.99,
        currency: "PLN",
        link: "https://www.hebe.pl/",
      },
      {
        shop: "Rossmann",
        price: 35.99,
        oldPrice: 45.99,
        currency: "PLN",
        link: "https://www.rossmann.pl/",
      },
      {
        shop: "Notino",
        price: 39.2,
        oldPrice: 45.99,
        currency: "PLN",
        link: "https://www.notino.pl/",
      },
      {
        shop: "Douglas",
        price: 42.99,
        oldPrice: 45.99,
        currency: "PLN",
        link: "https://www.douglas.pl/",
      },
      {
        shop: "Sephora",
        price: 44,
        oldPrice: 45.99,
        currency: "PLN",
        link: "https://www.sephora.pl/",
      },
    ],
  },
  {
    id: "nyx-all-nighter-setting-spray",
    name: "All Nighter Setting Spray",
    brand: "NYX Professional Makeup",
    category: "fixer",
    image: productImages.nyx,
    shortDescription: "Utrwalający spray do makijażu. Matowe wykończenie.",
    characteristics: ["Utrwalająca", "Matowa"],
    size: "118 ml",
    rating: 4.7,
    reviews: 3201,
    checkedMinutesAgo: 10,
    priceHistory: [
      { label: "Pn", price: 47.99 },
      { label: "Wt", price: 44.9 },
      { label: "Śr", price: 39.99 },
      { label: "Cz", price: 37.49 },
      { label: "Dziś", price: 35.99 },
    ],
    offers: [
      {
        shop: "Rossmann",
        price: 35.99,
        oldPrice: 47.99,
        currency: "PLN",
        link: "https://www.rossmann.pl/",
      },
      {
        shop: "Hebe",
        price: 37.49,
        oldPrice: 47.99,
        currency: "PLN",
        link: "https://www.hebe.pl/",
      },
      {
        shop: "Notino",
        price: 44.9,
        oldPrice: 47.99,
        currency: "PLN",
        link: "https://www.notino.pl/",
      },
      {
        shop: "Douglas",
        price: 46.99,
        oldPrice: 47.99,
        currency: "PLN",
        link: "https://www.douglas.pl/",
      },
      {
        shop: "Sephora",
        price: 54,
        oldPrice: 47.99,
        currency: "PLN",
        link: "https://www.sephora.pl/",
      },
    ],
  },
  {
    id: "ordinary-niacinamide-zinc",
    name: "Niacinamide 10% + Zinc 1%",
    brand: "The Ordinary",
    category: "skincare",
    image: productImages.ordinary,
    shortDescription: "Serum regulujące sebum i wspierające gładką teksturę skóry.",
    characteristics: ["Nawilżająca", "Do cery tłustej"],
    size: "30 ml",
    rating: 4.9,
    reviews: 1204,
    checkedMinutesAgo: 12,
    priceHistory: [
      { label: "Pn", price: 34.99 },
      { label: "Wt", price: 29.99 },
      { label: "Śr", price: 27.99 },
      { label: "Cz", price: 24.99 },
      { label: "Dziś", price: 23.9 },
    ],
    offers: [
      {
        shop: "Notino",
        price: 23.9,
        oldPrice: 34.99,
        currency: "PLN",
        link: "https://www.notino.pl/",
      },
      {
        shop: "Rossmann",
        price: 24.99,
        oldPrice: 34.99,
        currency: "PLN",
        link: "https://www.rossmann.pl/",
      },
      {
        shop: "Hebe",
        price: 27.99,
        oldPrice: 34.99,
        currency: "PLN",
        link: "https://www.hebe.pl/",
      },
      {
        shop: "Douglas",
        price: 29.99,
        oldPrice: 34.99,
        currency: "PLN",
        link: "https://www.douglas.pl/",
      },
      {
        shop: "Sephora",
        price: 34,
        oldPrice: 34.99,
        currency: "PLN",
        link: "https://www.sephora.pl/",
      },
    ],
  },
];
