import { create } from "zustand";
import { buildLineKey } from "@/lib/product-variants";
import type { CartProductPayload } from "@/types/product";

export type CartLine = {
  lineKey: string;
  productId: string;
  variantId: string;
  variantLabel: string;
  title: string;
  price_cents: number;
  currency: string;
  quantity: number;
  image_url: string;
};

type CartState = {
  isDrawerOpen: boolean;
  isWaitlistModalOpen: boolean;
  items: CartLine[];
  toggleDrawer: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  openWaitlistModal: () => void;
  closeWaitlistModal: () => void;
  addItem: (payload: CartProductPayload, quantity?: number) => void;
  removeItem: (lineKey: string) => void;
  updateQuantity: (lineKey: string, quantity: number) => void;
};

const lineFromPayload = (
  payload: CartProductPayload,
  quantity: number,
): CartLine => {
  const { product, variant } = payload;
  const price_cents = variant.price_cents ?? product.price_cents;
  const lineKey = buildLineKey(product.id, variant.id);

  return {
    lineKey,
    productId: product.id,
    variantId: variant.id,
    variantLabel: variant.label,
    title: product.title,
    price_cents,
    currency: product.currency,
    quantity,
    image_url: variant.image_url,
  };
};

const upsertLine = (
  items: CartLine[],
  payload: CartProductPayload,
  quantity: number,
): CartLine[] => {
  const lineKey = buildLineKey(payload.product.id, payload.variant.id);
  const existing = items.find((i) => i.lineKey === lineKey);

  if (!existing) {
    return [...items, lineFromPayload(payload, quantity)];
  }

  return items.map((i) =>
    i.lineKey === lineKey
      ? { ...i, quantity: Math.min(99, i.quantity + quantity) }
      : i,
  );
};

export const useCartStore = create<CartState>((set) => ({
  isDrawerOpen: false,
  isWaitlistModalOpen: false,
  items: [],
  toggleDrawer: () =>
    set((s) => ({
      isDrawerOpen: !s.isDrawerOpen,
    })),
  openDrawer: () => set({ isDrawerOpen: true }),
  closeDrawer: () => set({ isDrawerOpen: false }),
  openWaitlistModal: () => set({ isWaitlistModalOpen: true }),
  closeWaitlistModal: () => set({ isWaitlistModalOpen: false }),
  addItem: (payload, quantity = 1) =>
    set((s) => ({
      items: upsertLine(s.items, payload, quantity),
      isDrawerOpen: true,
    })),
  removeItem: (lineKey) =>
    set((s) => ({
      items: s.items.filter((i) => i.lineKey !== lineKey),
    })),
  updateQuantity: (lineKey, quantity) =>
    set((s) => ({
      items:
        quantity <= 0
          ? s.items.filter((i) => i.lineKey !== lineKey)
          : s.items.map((i) =>
              i.lineKey === lineKey ? { ...i, quantity } : i,
            ),
    })),
}));

export const selectCartCount = (s: CartState) =>
  s.items.reduce((acc, line) => acc + line.quantity, 0);

export const selectSubtotalCents = (s: CartState) =>
  s.items.reduce((acc, line) => acc + line.price_cents * line.quantity, 0);
