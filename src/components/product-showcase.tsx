import { ProductCard } from "@/components/product-card";
import { getCatalog } from "@/lib/products";
import type { Product } from "@/types/product";

export async function ProductShowcase() {
  const catalog = await getCatalog();

  return (
    <section
      id="products"
      className="border-b border-border-subtle bg-gradient-to-b from-background via-surface/25 to-background px-4 py-20 md:px-8 lg:px-12"
      aria-labelledby="catalog-heading"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-bronze">
          Collection
        </p>
        <h2
          id="catalog-heading"
          className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
        >
          Machines and parts for every pour.
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Placeholder catalog wired like Supabase — swap{" "}
          <code className="rounded bg-white/5 px-1.5 py-0.5 text-xs text-bronze">
            getCatalog
          </code>{" "}
          for a live query when your tables go live.
        </p>

        <CatalogBlock
          id="machines"
          title="Machines"
          description="Statement hardware engineered for temperature stability and tactile control."
          products={catalog.machines}
        />
        <CatalogBlock
          id="cleaning-accessories"
          title="Cleaning & Accessories"
          description="Daily upkeep and small essentials that keep the bar running smoothly."
          products={catalog.cleaningAccessories}
        />
        <CatalogBlock
          id="lids"
          title="Lids"
          description="Seals, sip lids, and replacement parts designed to fit and last."
          products={catalog.lids}
        />
        <CatalogBlock
          id="filter-brackets"
          title="Filter & Brackets"
          description="Mounts and hardware to organize filters, tools, and workflow."
          products={catalog.filterBrackets}
        />
        <CatalogBlock
          id="coffee-jugs"
          title="Coffee Jugs"
          description="Service-ready jugs tuned for heat retention and controlled pours."
          products={catalog.coffeeJugs}
        />
        <CatalogBlock
          id="other"
          title="Other"
          description="Odds and ends for service, maintenance, and small replacements."
          products={catalog.other}
        />
      </div>
    </section>
  );
}

type CatalogBlockProps = {
  id: string;
  title: string;
  description: string;
  products: Product[];
};

function CatalogBlock({ id, title, description, products }: CatalogBlockProps) {
  return (
    <div id={id} className="mt-16 scroll-mt-28 md:scroll-mt-32">
      <div className="flex flex-col gap-2 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="font-display text-2xl font-semibold text-foreground">
            {title}
          </h3>
          <p className="mt-2 max-w-xl text-sm text-muted">{description}</p>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
