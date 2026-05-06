"use client";

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import { formatMoney } from "@/lib/format-money";
import { selectSubtotalCents, useCartStore } from "@/store/cart-store";

export function CartDrawer() {
  const items = useCartStore((s) => s.items);
  const isOpen = useCartStore((s) => s.isDrawerOpen);
  const closeDrawer = useCartStore((s) => s.closeDrawer);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const openWaitlistModal = useCartStore((s) => s.openWaitlistModal);
  const subtotal = useCartStore(selectSubtotalCents);

  const handleCheckoutClick = () => {
    closeDrawer();
    openWaitlistModal();
  };

  const currency = items[0]?.currency ?? "USD";

  return (
    <Dialog
      open={isOpen}
      onClose={() => closeDrawer()}
      transition
      className="relative z-50"
    >
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/65 backdrop-blur-sm duration-300 ease-out data-[closed]:opacity-0"
      />

      <div className="fixed inset-0 flex justify-end overflow-hidden">
        <DialogPanel
          transition
          className="flex h-full w-full max-w-md transform flex-col border-l border-white/10 bg-surface-elevated/98 shadow-2xl backdrop-blur-xl duration-300 ease-out data-[closed]:translate-x-full"
        >
          <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
            <DialogTitle className="font-display text-xl font-semibold text-foreground">
              Your cart
            </DialogTitle>
            <button
              type="button"
              onClick={closeDrawer}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-muted transition hover:bg-white/[0.06] hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            >
              Close
            </button>
          </div>

          <div className="flex flex-1 flex-col overflow-hidden">
            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 py-12 text-center">
                <p className="text-sm text-muted">
                  Your cart is empty. Add a machine, beans, or accessories to
                  begin.
                </p>
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="rounded-full border border-white/15 px-5 py-2 text-sm font-medium text-foreground transition hover:border-bronze/50 hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                >
                  Continue shopping
                </button>
              </div>
            ) : (
              <ul className="flex-1 divide-y divide-white/10 overflow-y-auto px-4 py-4">
                {items.map((line) => (
                  <li key={line.lineKey} className="flex gap-4 py-4 first:pt-1">
                    <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-surface">
                      <Image
                        src={line.image_url}
                        alt=""
                        fill
                        sizes="72px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate font-medium text-foreground">
                            {line.title}
                          </p>
                          <p className="truncate text-xs text-muted">
                            {line.variantLabel}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(line.lineKey)}
                          className="shrink-0 rounded-lg p-1.5 text-muted transition hover:bg-white/[0.06] hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                          aria-label={`Remove ${line.title}`}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden />
                        </button>
                      </div>
                      <p className="text-sm text-bronze">
                        {formatMoney(line.price_cents, line.currency)} each
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(line.lineKey, line.quantity - 1)
                          }
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-background/50 text-foreground transition hover:border-bronze/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                          aria-label={`Decrease quantity of ${line.title}`}
                        >
                          <Minus className="h-4 w-4" aria-hidden />
                        </button>
                        <span className="min-w-[2rem] text-center text-sm font-medium tabular-nums">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(line.lineKey, line.quantity + 1)
                          }
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-background/50 text-foreground transition hover:border-bronze/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                          aria-label={`Increase quantity of ${line.title}`}
                        >
                          <Plus className="h-4 w-4" aria-hidden />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border-t border-white/10 bg-background/40 px-6 py-5 backdrop-blur-md">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">Subtotal</span>
              <span className="font-semibold tabular-nums text-foreground">
                {formatMoney(subtotal, currency)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckoutClick}
              disabled={items.length === 0}
              className="mt-4 flex w-full items-center justify-center rounded-full bg-bronze py-3.5 text-sm font-semibold text-background shadow-[0_0_36px_var(--bronze-glow)] transition hover:bg-bronze-dim disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            >
              Checkout
            </button>
            <p className="mt-3 text-center text-xs text-muted">
              Checkout opens our launch waitlist — purchasing arrives soon.
            </p>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
