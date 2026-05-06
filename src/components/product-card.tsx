import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { formatMoney } from "@/lib/format-money";
import { getVariants, variantPriceCents } from "@/lib/product-variants";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const variants = getVariants(product);
  const defaultVariant = variants[0];
  const variantPrices = variants.map((v) => variantPriceCents(product, v));
  const minPrice = Math.min(...variantPrices);
  const displayPrice =
    variants.length > 1 ? minPrice : variantPriceCents(product, defaultVariant);

  const payload = { product, variant: defaultVariant };

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-surface/90 shadow-[0_20px_60px_rgb(0_0_0_/_0.35)] transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-bronze/25 hover:shadow-[0_24px_72px_rgb(201_162_39_/_0.12)]">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-surface-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
      >
        <Image
          src={defaultVariant.image_url}
          alt={product.title}
          fill
          sizes="(max-width:768px) 100vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
          priority={false}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-80" />
      </Link>
      <div className="flex flex-1 flex-col px-5 pb-6 pt-5">
        <h3 className="font-display text-lg font-semibold text-foreground md:text-xl">
          <Link
            href={`/products/${product.slug}`}
            className="transition hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
          >
            {product.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {product.description}
        </p>
        <p className="mt-4 font-semibold tabular-nums text-bronze">
          {variants.length > 1 ? (
            <span className="mr-1 text-xs font-medium uppercase tracking-wider text-muted">
              From
            </span>
          ) : null}
          {formatMoney(displayPrice, product.currency)}
          {variants.length > 1 ? (
            <span className="ml-2 text-xs font-normal text-muted">
              · {variants.length} finishes
            </span>
          ) : null}
        </p>
        <AddToCartButton payload={payload} />
      </div>
    </article>
  );
}
