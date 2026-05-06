"use client";

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { WaitlistEmailForm } from "@/components/waitlist-email-form";
import { useCartStore } from "@/store/cart-store";

export function WaitlistModal() {
  const open = useCartStore((s) => s.isWaitlistModalOpen);
  const closeWaitlistModal = useCartStore((s) => s.closeWaitlistModal);

  return (
    <Dialog
      open={open}
      onClose={() => closeWaitlistModal()}
      transition
      className="relative z-[60]"
    >
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/70 backdrop-blur-md duration-300 ease-out data-[closed]:opacity-0"
      />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel
          transition
          className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-white/12 bg-surface-elevated/95 p-8 shadow-[0_0_80px_rgb(201_162_39_/_0.12)] duration-300 ease-out data-[closed]:scale-95 data-[closed]:opacity-0"
        >
          <DialogTitle className="font-display text-2xl font-semibold tracking-tight text-foreground">
            We&apos;re launching soon
          </DialogTitle>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Join the waitlist to secure early access to Moccamaster machines and
            limited accessory drops.
          </p>
          <div className="mt-6">
            <WaitlistEmailForm
              source="checkout"
              submitLabel="Secure my spot"
              idPrefix="checkout-waitlist"
            />
          </div>
          <button
            type="button"
            onClick={closeWaitlistModal}
            className="mt-6 text-sm font-medium text-muted underline-offset-4 transition hover:text-foreground hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
          >
            Close
          </button>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
