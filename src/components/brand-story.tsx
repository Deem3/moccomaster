export function BrandStory() {
  return (
    <section
      id="proof"
      className="border-b border-border-subtle bg-surface/40 px-4 py-20 md:px-8 lg:px-12"
      aria-labelledby="story-heading"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-20">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-bronze">
            The Proof
          </p>
          <h2
            id="story-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
          >
            The Choice of Coffee Professionals
          </h2>
        </div>
        <figure className="rounded-3xl border border-white/10 bg-background/40 p-8 shadow-inner shadow-black/10">
          <blockquote className="text-base leading-relaxed text-foreground">
            “The Moccamaster doesn’t just brew coffee; it respects the bean. It
            perfectly mimics the pour-over method with zero effort on my end.”
          </blockquote>
          <figcaption className="mt-4 text-sm font-medium text-muted">
            – Daily Coffee Roasters
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
