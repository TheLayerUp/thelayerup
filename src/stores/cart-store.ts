import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { designerUrl, type CustomSpec } from "@/lib/customizer";

export interface CartItem {
  id: string; // product id
  slug: string;
  name: string;
  nameHi?: string | null;
  price: number; // display only — the server re-prices at checkout
  image: string;
  quantity: number;
  maxStock: number;
  /** Personalised name print: id is customKey(custom), and there's no product page. */
  custom?: CustomSpec;
}

/** Where a cart line links to: its product page, or the designer with the design loaded. */
export const cartItemHref = (item: Pick<CartItem, "slug" | "custom">) =>
  item.custom ? designerUrl(item.custom) : `/products/${item.slug}`;

/** What the server needs to price a line. */
export const cartLine = (i: CartItem) => ({ productId: i.id, quantity: i.quantity, custom: i.custom });

const MAX_PER_ITEM = 20;

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  shippingPincode: string;
  setShippingPincode: (pincode: string) => void;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  replaceItems: (items: CartItem[]) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      shippingPincode: "",
      setShippingPincode: (shippingPincode) => set({ shippingPincode }),

      addItem: (item, quantity = 1) => {
        const cap = Math.min(item.maxStock, MAX_PER_ITEM);
        const existing = get().items.find((i) => i.id === item.id);
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.id === item.id ? { ...i, ...item, quantity: Math.min(i.quantity + quantity, cap) } : i
            ),
          });
        } else {
          set({ items: [...get().items, { ...item, quantity: Math.min(quantity, cap) }] });
        }
      },

      removeItem: (id) => set({ items: get().items.filter((i) => i.id !== id) }),

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) return get().removeItem(id);
        set({
          items: get().items.map((i) =>
            i.id === id ? { ...i, quantity: Math.min(quantity, i.maxStock, MAX_PER_ITEM) } : i
          ),
        });
      },

      replaceItems: (items) => set({ items }),
      clearCart: () => set({ items: [], shippingPincode: "" }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
    }),
    {
      name: "tlu-cart",
      partialize: (s) => ({ items: s.items }),
    }
  )
);

export const cartCount = (items: CartItem[]) => items.reduce((n, i) => n + i.quantity, 0);
export const cartSubtotal = (items: CartItem[]) => items.reduce((n, i) => n + i.price * i.quantity, 0);

const noop = () => () => {};

/** True only after the persisted cart has been read on the client. */
export function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false
  );
}
