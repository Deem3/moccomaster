export type ProductCategory =
  | "machines"
  | "cleaning-accessories"
  | "lids"
  | "other"
  | "filter-brackets"
  | "coffee-jugs";

export type ProductVariant = {
  id: string;
  label: string;
  swatch_hex: string;
  image_url: string;
  /** When omitted, base product `price_cents` is used */
  price_cents?: number;
};

export type Product = {
  id: string;
  slug: string;
  category: ProductCategory;
  title: string;
  description: string;
  price_cents: number;
  currency: string;
  image_url: string;
  variants?: ProductVariant[];
  highlights?: string[];
};

export type ProductCatalog = {
  machines: Product[];
  cleaningAccessories: Product[];
  lids: Product[];
  other: Product[];
  filterBrackets: Product[];
  coffeeJugs: Product[];
};

export type CartProductPayload = {
  product: Product;
  variant: ProductVariant;
};
