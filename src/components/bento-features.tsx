"use client";

import { motion, useReducedMotion } from "framer-motion";

const specs = [
  {
    title: "Precision Brewing Temperature",
    body: "The secret to perfect coffee is heat. Our unique copper boiling element rapidly heats water to the ideal extraction temperature of 196°F - 205°F, ensuring full flavor without the bitterness.",
    className:
      "md:col-span-2 bg-gradient-to-br from-espresso/90 via-surface to-surface-elevated",
  },
  {
    title: "SCA & ECBC Certified",
    body: "Don’t just take our word for it. Moccamaster is proudly certified to meet the Specialty Coffee Association’s rigorous “Golden Cup” quality guidelines.",
    className: "bg-surface-elevated",
  },
  {
    title: "Handmade in the Netherlands",
    body: "Since 1968, every single Moccamaster has been handmade and individually tested in our factory in Amerongen, the Netherlands. Human touch, industrial precision.",
    className: "bg-surface",
  },
  {
    title: "Sustainable & Repairable",
    body: "Backed by an industry-leading 5-year warranty. Built to last using high-quality, recyclable materials and fully repairable, modular parts.",
    className: "bg-surface-elevated",
  },
  {
    title: "Timeless Design, Endless Colors",
    body: "A statement piece for any kitchen. Choose from over 20 vibrant finishes, wrapped in a classic retro-industrial silhouette.",
    className: "bg-surface",
  },
] as const;

export function BentoFeatures() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="features"
      className="border-b border-border-subtle bg-background px-4 py-20 md:px-8 lg:px-12"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-bronze">
          Engineering
        </p>
        <h2
          id="features-heading"
          className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
        >
          Engineering the Golden Cup
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          We don’t just make coffee makers. We build precision instruments for
          your kitchen.
        </p>

        <motion.ul
          className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3"
          initial={reduceMotion ? false : "hidden"}
          whileInView={reduceMotion ? undefined : "visible"}
          viewport={{ once: true, margin: "-60px" }}
          variants={
            reduceMotion
              ? undefined
              : {
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.08 },
                  },
                }
          }
        >
          {specs.map((spec) => (
            <motion.li
              key={spec.title}
              variants={
                reduceMotion
                  ? undefined
                  : {
                      hidden: { opacity: 0, y: 22 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.55,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      },
                    }
              }
              className={`rounded-3xl border border-white/10 p-6 shadow-inner shadow-black/10 md:p-8 ${spec.className}`}
            >
              <h3 className="font-display text-xl font-semibold text-foreground md:text-2xl">
                {spec.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted md:text-[15px]">
                {spec.body}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
