"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/lib/stores/cartStore";
import type { Product } from "@/types/product";

interface Props {
  product: Product;
  showMerchant?: boolean;
}

export default function ProductCard({ product, showMerchant = true }: Props) {
  const addItem = useCartStore((state) => state.addItem);

  const priceDisplay = product.price
    ? `${product.price.toLocaleString()} sats`
    : "Precio por acuerdo";

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
  };

  return (
    <Link
      href={`/product/${product.id}`}
      className="group block border rounded-xl overflow-hidden hover:shadow-lg transition-all bg-white"
    >
      <div className="relative h-48 bg-gray-100">
        {product.images && product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl">
            🛍️
          </div>
        )}

        {product.approved && (
          <span className="absolute top-2 right-2 text-xs bg-green-500 text-white px-2 py-1 rounded-full">
            ✓ Verificado
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold line-clamp-2 mb-1 text-gray-900 group-hover:text-orange-600 transition-colors">
          {product.title}
        </h3>

        {showMerchant && product.merchantName && (
          <p className="text-sm text-gray-500 mb-2">
            por {product.merchantName}
          </p>
        )}

        {product.location && (
          <p className="text-xs text-gray-400 mb-3">📍 {product.location}</p>
        )}

        <div className="flex items-center justify-between mt-3">
          <div className="text-lg font-bold text-green-600">{priceDisplay}</div>

          <button
            onClick={handleAddToCart}
            disabled={!product.price}
            className="px-4 py-2 bg-orange-600 text-white rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
          >
            <ShoppingCart className="w-4 h-4" />
            Agregar
          </button>
        </div>
      </div>
    </Link>
  );
}
