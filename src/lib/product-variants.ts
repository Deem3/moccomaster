import type { Product, ProductVariant } from "@/types/product";

const DEFAULT_VARIANT_ID = "default";

/** Normalizes catalog rows: single synthetic variant when none defined */
export function getVariants(product: Product): ProductVariant[] {
  if (product.variants && product.variants.length > 0) {
    return product.variants;
  }

  return [
    {
      id: DEFAULT_VARIANT_ID,
      label: "Standard",
      swatch_hex: "#71717a",
      image_url: product.image_url,
    },
  ];
}

export function variantPriceCents(
  product: Product,
  variant: ProductVariant,
): number {
  return variant.price_cents ?? product.price_cents;
}

export function buildLineKey(productId: string, variantId: string): string {
  return `${productId}:${variantId}`;
}
