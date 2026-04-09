"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, ShoppingBag, Trash2, Minus, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/stores/cartStore";
import PaymentButton from "./PaymentButton";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    getTotalSats,
    clearCart,
  } = useCartStore();

  const [isCheckingOut, setIsCheckingOut] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const total = getTotalSats();

  return createPortal(
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={closeCart}
      />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold flex items-center gap-3">
            <ShoppingBag className="w-6 h-6 text-orange-600" />
            Tu Carrito
          </h2>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <div className="text-6xl mb-6">🛒</div>
              <h3 className="text-xl font-medium mb-2">
                Tu carrito está vacío
              </h3>
              <p className="text-gray-500 mb-8">
                Agrega productos del Tianguis Bitcoin Mérida
              </p>
              <button
                onClick={closeCart}
                className="px-6 py-3 bg-orange-600 text-white rounded-xl hover:bg-orange-700 transition"
              >
                Explorar productos
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-4 border-b pb-6 last:border-b-0"
                >
                  <div className="w-20 h-20 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                    {product.images?.[0] ? (
                      <Image
                        src={product.images[0]}
                        alt={product.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-3xl">
                        🛍️
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/product/${product.id}`}
                      onClick={closeCart}
                      className="font-medium text-sm line-clamp-2 hover:text-orange-600 transition-colors"
                    >
                      {product.title}
                    </Link>
                    <p className="text-xs text-gray-500 mt-1">
                      {product.merchantName || "Merchant"}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="font-semibold text-lg text-green-600">
                        {((product.price || 0) * quantity).toLocaleString()}{" "}
                        sats
                      </div>
                      <div className="flex items-center gap-1 bg-gray-100 rounded-lg">
                        <button
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          disabled={quantity <= 1}
                          className="p-1.5 hover:bg-white rounded-l-lg transition disabled:opacity-50"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="px-3 font-medium text-sm">
                          {quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          className="p-1.5 hover:bg-white rounded-r-lg transition"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(product.id)}
                    className="text-gray-400 hover:text-red-500 p-1 self-start transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t p-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-medium">Total a pagar</span>
              <span className="font-bold text-2xl text-green-600">
                {total.toLocaleString()} sats
              </span>
            </div>
            <p className="text-xs text-gray-500 text-center">
              ⚡ Pago con Lightning Network • Tianguis Bitcoin Mérida
            </p>
            <PaymentButton
              amount={total}
              items={items}
              onSuccess={() => {
                setIsCheckingOut(false);
                clearCart();
                closeCart();
                alert("¡Pago exitoso! El merchant recibirá tu pedido.");
              }}
              onError={() => setIsCheckingOut(false)}
              isLoading={isCheckingOut}
            />
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
