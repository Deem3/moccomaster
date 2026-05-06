import Link from "next/link"

export function FinalCallToAction() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="border-b border-border-subtle bg-background px-4 py-20 md:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl border border-white/10 bg-surface/40 p-8 shadow-inner shadow-black/10 md:p-12">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-bronze">
            Ready
          </p>
          <h2
            id="final-cta-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
          >
            Ready to elevate your morning routine?
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            Join millions of coffee lovers worldwide who have made the switch to
            the last coffee maker you will ever need to buy.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/#products"
              className="inline-flex items-center justify-center rounded-full bg-bronze px-8 py-3.5 text-sm font-semibold text-background shadow-[0_0_40px_var(--bronze-glow)] transition hover:bg-bronze-dim focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            >
              Find Your Moccamaster
            </Link>
            <Link
              href="/#features"
              className="inline-flex items-center justify-center rounded-full border border-white/15 px-8 py-3.5 text-sm font-medium text-foreground transition hover:border-bronze/50 hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            >
              Learn more
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

