"use client";

import { Fieldset, Label, Legend, Radio, RadioGroup } from "@headlessui/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { formatMoney } from "@/lib/format-money";
import { getVariants, variantPriceCents } from "@/lib/product-variants";
import type { Product } from "@/types/product";

const categoryLabels: Record<Product["category"], string> = {
  machines: "Machines",
  "cleaning-accessories": "Cleaning & Accessories",
  lids: "Lids",
  other: "Other",
  "filter-brackets": "Filter & Brackets",
  "coffee-jugs": "Coffee Jugs",
};

type ProductDetailViewProps = {
  product: Product;
};

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const variants = getVariants(product);
  const [selectedId, setSelectedId] = useState(variants[0]?.id ?? "");
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  const selected =
    variants.find((v) => v.id === selectedId) ?? variants[0] ?? null;

  if (!selected) {
    return null;
  }

  const price = variantPriceCents(product, selected);
  const showFinishPicker = variants.length > 1;
  const payload = { product, variant: selected };

  return (
    <article className="border-b border-border-subtle bg-background px-4 pb-20 pt-24 md:px-8 lg:px-12 lg:pb-28 lg:pt-28">
      <div className="mx-auto max-w-7xl">
        <nav className="text-sm text-muted" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link
                href="/#products"
                className="transition hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              >
                Collection
              </Link>
            </li>
            <li aria-hidden className="text-white/30">
              /
            </li>
            <li className="text-foreground">
              {categoryLabels[product.category]}
            </li>
            <li aria-hidden className="text-white/30">
              /
            </li>
            <li className="text-foreground">{product.title}</li>
          </ol>
        </nav>

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start lg:gap-16">
          <div
            className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/[0.08] bg-surface-elevated lg:aspect-square lg:sticky lg:top-28"
            onPointerEnter={() => setIsZoomed(true)}
            onPointerLeave={() => setIsZoomed(false)}
            onPointerMove={(event) => {
              const bounds = event.currentTarget.getBoundingClientRect()
              const x = ((event.clientX - bounds.left) / bounds.width) * 100
              const y = ((event.clientY - bounds.top) / bounds.height) * 100

              setZoomOrigin({
                x: Math.min(100, Math.max(0, x)),
                y: Math.min(100, Math.max(0, y)),
              })
            }}
            style={
              {
                ["--zoom-x" as string]: `${zoomOrigin.x}%`,
                ["--zoom-y" as string]: `${zoomOrigin.y}%`,
              } as React.CSSProperties
            }
          >
            <Image
              src={selected.image_url}
              alt={`${product.title} — ${selected.label}`}
              fill
              priority
              sizes="(max-width:1024px) 100vw, 55vw"
              className={`object-cover transition-transform duration-200 ease-out [transform-origin:var(--zoom-x)_var(--zoom-y)] ${
                isZoomed ? "scale-[1.8] cursor-zoom-out" : "scale-100 cursor-zoom-in"
              }`}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-bronze">
              {categoryLabels[product.category]}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground lg:text-5xl">
              {product.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              {product.description}
            </p>

            <p className="mt-8 font-display text-3xl font-semibold tabular-nums text-bronze">
              {formatMoney(price, product.currency)}
            </p>

            {showFinishPicker ? (
              <Fieldset className="mt-10">
                <Legend className="text-sm font-medium text-foreground">
                  Finish
                </Legend>
                <RadioGroup
                  value={selectedId}
                  onChange={setSelectedId}
                  className="mt-4 flex flex-wrap gap-4"
                  aria-label="Choose finish"
                >
                  {variants.map((v) => (
                    <Radio
                      key={v.id}
                      value={v.id}
                      className="group flex cursor-pointer flex-col items-center gap-2 rounded-2xl border border-transparent p-2 transition data-[checked]:border-bronze/60 data-[focus]:outline data-[focus]:outline-2 data-[focus]:outline-offset-2 data-[focus]:outline-bronze"
                    >
                      <span
                        className="h-11 w-11 rounded-full border-2 border-white/15 shadow-inner ring-offset-2 ring-offset-background transition group-data-[checked]:ring-2 group-data-[checked]:ring-bronze"
                        style={{ backgroundColor: v.swatch_hex }}
                      />
                      <Label className="cursor-pointer text-center text-xs font-medium text-muted transition group-data-[checked]:text-bronze">
                        {v.label}
                      </Label>
                    </Radio>
                  ))}
                </RadioGroup>
              </Fieldset>
            ) : null}

            {product.highlights && product.highlights.length > 0 ? (
              <div className="mt-10">
                <h2 className="text-sm font-semibold text-foreground">
                  Highlights
                </h2>
                <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-muted marker:text-bronze">
                  {product.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <AddToCartButton
                payload={payload}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-full border border-bronze/35 bg-bronze px-8 py-3.5 text-sm font-semibold text-background shadow-[0_0_40px_var(--bronze-glow)] transition hover:bg-bronze-dim focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze sm:max-w-xs"
              />
              <Link
                href="/#products"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/15 px-8 py-3.5 text-sm font-medium text-foreground transition hover:border-bronze/40 hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              >
                Back to collection
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
