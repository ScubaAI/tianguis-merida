import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartState, CartItem } from "../types/cart";

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, quantity = 1) => {
        const { items } = get();
        const existing = items.findIndex(
          (item) => item.product.id === product.id,
        );

        if (existing !== -1) {
          const updated = [...items];
          updated[existing].quantity += quantity;
          set({ items: updated });
        } else {
          set({ items: [...items, { product, quantity }] });
        }
      },

      removeItem: (id) =>
        set({ items: get().items.filter((i) => i.product.id !== id) }),

      updateQuantity: (id, quantity) => {
        if (quantity < 1) return;
        set({
          items: get().items.map((item) =>
            item.product.id === id ? { ...item, quantity } : item,
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalAmount: () => {
        const items = get().items;
        if (items.length === 0) return { amount: 0, currency: "SAT" };

        const firstCurrency = items[0].product.currency || "SAT";
        const total = items.reduce((sum, item) => {
          const price = item.product.price || 0;
          return sum + price * item.quantity;
        }, 0);

        return { amount: total, currency: firstCurrency };
      },

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set({ isOpen: !get().isOpen }),
    }),
    { name: "tianguis-cart" },
  ),
);
