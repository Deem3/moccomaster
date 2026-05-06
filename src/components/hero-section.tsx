"use client";

import dynamic from "next/dynamic";

const HeroCanvas = dynamic(
  () => import("./hero-canvas").then((m) => m.HeroCanvas),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex h-[min(52vh,520px)] w-full items-center justify-center rounded-2xl border border-white/10 bg-surface/80 md:h-[min(58vh,620px)]"
        aria-hidden
      >
        <div className="h-10 w-10 animate-pulse rounded-full bg-bronze/25" />
      </div>
    ),
  },
);

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden border-b border-border-subtle bg-gradient-to-b from-background via-background to-surface/40 px-4 pb-16 pt-28 md:px-8 lg:px-12 lg:pb-24 lg:pt-32"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgb(201_162_39_/_0.12),transparent)]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-8">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-bronze">
            Why Choose Moccamaster
          </p>
          <h1
            id="hero-heading"
            className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem]"
          >
            The Perfect Cup of Coffee, Guaranteed.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted">
            Handmade in the Netherlands and engineered for the ultimate brew.
            Discover why coffee purists and professionals choose the Moccamaster
            for their daily ritual.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#products"
              className="inline-flex items-center justify-center rounded-full bg-bronze px-8 py-3.5 text-sm font-semibold text-background shadow-[0_0_40px_var(--bronze-glow)] transition hover:bg-bronze-dim focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            >
              Shop the Collection
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-full border border-white/15 px-8 py-3.5 text-sm font-medium text-foreground transition hover:border-bronze/50 hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            >
              See How It Works
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-bronze/15 via-transparent to-transparent blur-2xl" />
          <HeroCanvas />
        </div>
      </div>
    </section>
  );
}
