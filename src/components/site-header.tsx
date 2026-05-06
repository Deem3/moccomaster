"use client";

import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { Menu, ShoppingBag, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { selectCartCount, useCartStore } from "@/store/cart-store";

const navLinks = [
  { label: "Machines", href: "#machines" },
  { label: "Cleaning & Accessories", href: "#cleaning-accessories" },
  { label: "Lids", href: "#lids" },
  { label: "Filter & Brackets", href: "#filter-brackets" },
  { label: "Coffee Jugs", href: "#coffee-jugs" },
  { label: "Other", href: "#other" },
  { label: "Proof", href: "#proof" },
] as const;

export function SiteHeader() {
  const toggleDrawer = useCartStore((s) => s.toggleDrawer);
  const count = useCartStore(selectCartCount);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-background/55 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:h-[4.25rem] md:px-8 lg:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-3 text-foreground transition hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
          aria-label="Moccamaster home"
        >
          <Image
            src="/images/logo/Moccamaster-logo-white.png"
            alt=""
            width={154}
            height={24}
            priority
            className="h-5 w-auto opacity-95"
          />
          <span className="sr-only">Moccamaster</span>
        </Link>

        <nav
          className="hidden flex-1 justify-center md:flex"
          aria-label="Primary"
        >
          <ul className="flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-muted transition hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-foreground transition hover:border-bronze/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze md:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" aria-hidden />
          </button>

          <button
            type="button"
            onClick={toggleDrawer}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-foreground transition hover:border-bronze/40 hover:shadow-[0_0_24px_var(--bronze-glow)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            aria-label={`Open cart${count > 0 ? `, ${count} items` : ""}`}
          >
            <ShoppingBag className="h-5 w-5" aria-hidden />
            {count > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-bronze px-1 text-[10px] font-bold text-background">
                {count > 99 ? "99+" : count}
              </span>
            ) : null}
          </button>
        </div>
      </div>

      <Dialog
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        transition
        className="relative z-50 md:hidden"
      >
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-black/65 backdrop-blur-sm duration-200 ease-out data-[closed]:opacity-0"
        />

        <div className="fixed inset-0 flex justify-start overflow-y-auto p-4">
          <DialogPanel
            transition
            className="relative ml-0 flex h-full min-h-[80vh] w-[min(100%,320px)] transform flex-col rounded-2xl border border-white/10 bg-surface-elevated/95 p-6 shadow-2xl backdrop-blur-xl duration-200 ease-out data-[closed]:-translate-x-8 data-[closed]:opacity-0"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <span className="font-display text-lg font-semibold">Menu</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-full p-2 text-muted transition hover:bg-white/5 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-3 text-base font-medium text-foreground transition hover:bg-white/[0.06]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </DialogPanel>
        </div>
      </Dialog>
    </header>
  );
}
