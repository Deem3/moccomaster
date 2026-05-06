"use client";

import { useCartStore } from "@/store/cart-store";
import type { CartProductPayload } from "@/types/product";

type AddToCartButtonProps = {
  payload: CartProductPayload;
  className?: string;
};

export function AddToCartButton({ payload, className }: AddToCartButtonProps) {
  const addItem = useCartStore((s) => s.addItem);

  const handleClick = () => {
    addItem(payload, 1);
  };

  const classes =
    className ??
    "mt-5 inline-flex w-full items-center justify-center rounded-full border border-bronze/35 bg-bronze/10 py-3 text-sm font-semibold text-bronze transition hover:scale-[1.02] hover:border-bronze hover:bg-bronze/15 hover:shadow-[0_12px_40px_var(--bronze-glow)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze active:scale-[0.99]";

  return (
    <button type="button" onClick={handleClick} className={classes}>
      Add to Cart
    </button>
  );
}
