"use client";

import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/lib/stores/cartStore";

export default function CartButton() {
  const { items, openCart } = useCartStore();
  const itemCount = items.length;

  return (
    <button
      onClick={openCart}
      className="relative p-3 hover:bg-neutral-100 rounded-xl transition-colors"
    >
      <ShoppingCart size={22} className="text-neutral-700" />
      {itemCount > 0 && (
        <div className="absolute -top-1 -right-1 bg-orange-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
          {itemCount}
        </div>
      )}
    </button>
  );
}
