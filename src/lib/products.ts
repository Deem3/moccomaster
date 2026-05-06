import type { Product, ProductCatalog } from "@/types/product";

function flattenCatalog(catalog: ProductCatalog): Product[] {
  return [
    ...catalog.machines,
    ...catalog.cleaningAccessories,
    ...catalog.lids,
    ...catalog.other,
    ...catalog.filterBrackets,
    ...catalog.coffeeJugs,
  ];
}

/**
 * Mock catalog shaped like future Supabase rows.
 * Swap implementation to query Supabase when tables are ready.
 */
export async function getCatalog(): Promise<ProductCatalog> {
  const catalog: ProductCatalog = {
    machines: [
      {
        id: "mach-roc-one",
        slug: "roc-one",
        category: "machines",
        title: "Roc One",
        description:
          "Dual boiler precision, app-guided profiles, and whisper-quiet extraction.",
        price_cents: 249900,
        currency: "USD",
        image_url: "/images/machine/kbg/KBG%20Select%20Red.png",
        highlights: [
          "Dual boilers with PID stability",
          "Low-volume rotary pump tuning",
          "Guided profiles via the companion app",
        ],
        variants: [
          {
            id: "roc-one-obsidian",
            label: "Obsidian",
            swatch_hex: "#141416",
            image_url: "/images/machine/kbg/KBG%20Select%20Matt%20Black.png",
          },
          {
            id: "roc-one-steel",
            label: "Brushed Steel",
            swatch_hex: "#b8b5ad",
            image_url: "/images/machine/kbg/KBG%20Select%20Brushed.png",
          },
          {
            id: "roc-one-bronze",
            label: "Bronze Detail",
            swatch_hex: "#a68419",
            image_url: "/images/machine/kbg/KBG%20Select%20Brushed%20Brass.png",
            price_cents: 254900,
          },
          {
            id: "roc-one-chalk",
            label: "Chalk Ceramic",
            swatch_hex: "#e8e6e1",
            image_url: "/images/machine/kbg/KBG%20Select%20Off%20White.png",
          },
        ],
      },
      {
        id: "mach-atelier-pro",
        slug: "atelier-pro",
        category: "machines",
        title: "Atelier Pro",
        description:
          "Commercial-grade rotary pump with sculpted stainless chassis.",
        price_cents: 329900,
        currency: "USD",
        image_url: "/images/machine/kbtg/Moccamaster-KBGT-Black.png",
        highlights: [
          "Saturation group with progressive pre-infusion",
          "Professional steam wand geometry",
          "Cold-touch steam knobs with damped travel",
        ],
        variants: [
          {
            id: "atelier-graphite",
            label: "Graphite",
            swatch_hex: "#2d2d30",
            image_url: "/images/machine/kbtg/Moccamaster-KBGT-Black.png",
          },
          {
            id: "atelier-platinum",
            label: "Platinum",
            swatch_hex: "#d4d2cd",
            image_url:
              "/images/machine/kbtg/Moccamaster%20-KBGT-Polished-Silver.png",
          },
          {
            id: "atelier-espresso",
            label: "Espresso Lacquer",
            swatch_hex: "#3d2914",
            image_url: "/images/machine/kbtg/Moccamaster-KBGT-Red.png",
            price_cents: 334900,
          },
        ],
      },
    ],
    cleaningAccessories: [
      {
        id: "cleaning-group-brush",
        slug: "group-brush",
        category: "cleaning-accessories",
        title: "Group Brush",
        description:
          "Soft bristles with a heat-safe handle for daily grouphead cleanup.",
        price_cents: 1200,
        currency: "USD",
        image_url: "/images/Cleaning%20%26%20accessories/moccamaster-cleandrip-85612.png",
      },
      {
        id: "cleaning-backflush-detergent",
        slug: "backflush-detergent",
        category: "cleaning-accessories",
        title: "Backflush Detergent",
        description:
          "Machine-safe detergent tablets for consistent, low-residue cleaning.",
        price_cents: 1800,
        currency: "USD",
        image_url:
          "/images/Cleaning%20%26%20accessories/moccamaster-durgol-universal%20ontkalker-750ml-DUR116.png",
      },
      {
        id: "cleaning-descaler-kit",
        slug: "descaler-kit",
        category: "cleaning-accessories",
        title: "Descaler Kit",
        description:
          "Quick-mix descaler formulated for stainless boilers and valves.",
        price_cents: 2400,
        currency: "USD",
        image_url:
          "/images/Cleaning%20%26%20accessories/moccamaster-coffee-spoon-88103.png",
      },
    ],
    lids: [
      {
        id: "lid-travel-350",
        slug: "travel-lid-350",
        category: "lids",
        title: "Travel Lid (350ml)",
        description:
          "Splash-resistant sip lid with tight seal and easy-clean profile.",
        price_cents: 900,
        currency: "USD",
        image_url: "/images/Lids/moccamaster-lid-water-container-13010-1.png",
      },
      {
        id: "lid-travel-600",
        slug: "travel-lid-600",
        category: "lids",
        title: "Travel Lid (600ml)",
        description:
          "Locking sip lid designed for extended service and quick rinses.",
        price_cents: 1100,
        currency: "USD",
        image_url: "/images/Lids/moccamaster-lid-water-container-13010-2.png",
      },
      {
        id: "lid-silicone-gasket-set",
        slug: "lid-gasket-set",
        category: "lids",
        title: "Lid Gasket Set",
        description:
          "Replacement silicone gaskets to keep your lids sealing like new.",
        price_cents: 700,
        currency: "USD",
        image_url: "/images/Lids/moccamaster-lid-filter-basket-13114-1.png",
      },
    ],
    other: [
      {
        id: "other-spare-screws",
        slug: "spare-screws-kit",
        category: "other",
        title: "Spare Screws Kit",
        description:
          "Assorted stainless fasteners for common service replacements.",
        price_cents: 800,
        currency: "USD",
        image_url: "/images/Other/moccamaster-km5-burrs-220831.png",
      },
      {
        id: "other-microfiber-set",
        slug: "microfiber-cloth-set",
        category: "other",
        title: "Microfiber Cloth Set",
        description:
          "Lint-free cloths for polishing stainless and wiping down the bar.",
        price_cents: 1400,
        currency: "USD",
        image_url: "/images/Other/moccamaster-km5-beanhopper-18300-1.png",
      },
      {
        id: "other-service-funnel",
        slug: "service-funnel",
        category: "other",
        title: "Service Funnel",
        description: "Small funnel for clean fills and maintenance workflows.",
        price_cents: 600,
        currency: "USD",
        image_url: "/images/Other/moccamaster-water-outlet-9-hole-53054-1.png",
      },
    ],
    filterBrackets: [
      {
        id: "filter-bracket-wall-mount",
        slug: "filter-bracket-wall-mount",
        category: "filter-brackets",
        title: "Filter Bracket (Wall Mount)",
        description:
          "Compact bracket for mounting and organizing filter hardware.",
        price_cents: 2500,
        currency: "USD",
        image_url:
          "/images/Filter%20basket%20%26%20brackets/moccamaster-filterhouder-kbg-kbgt-drip-stop-13253-1.png",
      },
      {
        id: "filter-bracket-under-shelf",
        slug: "filter-bracket-under-shelf",
        category: "filter-brackets",
        title: "Filter Bracket (Under Shelf)",
        description:
          "Under-shelf bracket to keep your setup tidy and reachable.",
        price_cents: 2700,
        currency: "USD",
        image_url:
          "/images/Filter%20basket%20%26%20brackets/moccamaster-filterhouder-kbg-kbgt-drip-stop-13253-2.png",
      },
      {
        id: "filter-bracket-clip-on",
        slug: "filter-bracket-clip-on",
        category: "filter-brackets",
        title: "Filter Bracket (Clip-On)",
        description: "Tool-free bracket that clips onto common rail profiles.",
        price_cents: 2200,
        currency: "USD",
        image_url:
          "/images/Filter%20basket%20%26%20brackets/moccamaster-filter-holder-cupone-13265-1.png",
      },
    ],
    coffeeJugs: [
      {
        id: "jug-350",
        slug: "coffee-jug-350",
        category: "coffee-jugs",
        title: "Coffee Jug (350ml)",
        description: "Heat-retentive jug with a precise pour lip for service.",
        price_cents: 3200,
        currency: "USD",
        image_url:
          "/images/Coffee%20Jugs/moccamaster-thermal-jug-1.25-59865.png",
      },
      {
        id: "jug-600",
        slug: "coffee-jug-600",
        category: "coffee-jugs",
        title: "Coffee Jug (600ml)",
        description:
          "Larger jug tuned for batch pour and steady stream control.",
        price_cents: 3900,
        currency: "USD",
        image_url:
          "/images/Coffee%20Jugs/moccamaster-thermal-jug-1.8-CD-CDT-59863.png",
      },
      {
        id: "jug-glass",
        slug: "coffee-jug-glass",
        category: "coffee-jugs",
        title: "Glass Coffee Jug",
        description:
          "Clear glass jug for quick reads at a glance during service.",
        price_cents: 2800,
        currency: "USD",
        image_url:
          "/images/Coffee%20Jugs/moccamaster-glass-jug-KBG-89830-1.png",
      },
    ],
  };

  return catalog;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const catalog = await getCatalog();
  return flattenCatalog(catalog).find((p) => p.slug === slug) ?? null;
}

export async function getAllProductSlugs(): Promise<string[]> {
  const catalog = await getCatalog();
  return flattenCatalog(catalog).map((p) => p.slug);
}
