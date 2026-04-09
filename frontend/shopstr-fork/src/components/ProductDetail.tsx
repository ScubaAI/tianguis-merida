"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingCart, ArrowLeft, Zap, MapPin, Share2 } from "lucide-react";
import { useCartStore } from "@/lib/stores/cartStore";
import type { Product } from "@/types/product";
import { useUserStore } from "@/lib/stores/userStore";

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [isCopied, setIsCopied] = useState(false);
  const { addItem, openCart } = useCartStore();
  const { isAuthenticated } = useUserStore();

  const handleAddToCart = () => {
    addItem(product, quantity);
    openCart();
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: product.title, url });
    } else {
      await navigator.clipboard.writeText(url);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const priceDisplay = product.price
    ? `${product.price.toLocaleString()} sats`
    : "Consultar precio";

  return (
    <div className="space-y-6">
      <button
        onClick={() => window.history.back()}
        className="flex items-center text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          {product.images && product.images.length > 0 ? (
            <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
              <Image
                src={product.images[0]}
                alt={product.title}
                fill
                className="object-cover"
              />
            </div>
          ) : (
            <div className="aspect-square rounded-lg bg-gray-100 flex items-center justify-center">
              <span className="text-gray-400">Sin imagen</span>
            </div>
          )}

          {product.images && product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((img, idx) => (
                <div
                  key={idx}
                  className="relative w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0"
                >
                  <Image
                    src={img}
                    alt={`${product.title} ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {product.title}
            </h1>

            {product.merchantName && (
              <p className="text-gray-600 mt-1">por {product.merchantName}</p>
            )}
          </div>

          <div className="text-2xl font-bold text-green-600">
            {product.approved && (
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded mr-2">
                ✓ Verificado
              </span>
            )}
            {priceDisplay}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center border rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-2 hover:bg-gray-100"
              >
                -
              </button>
              <span className="px-3 py-2">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-2 hover:bg-gray-100"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!product.price}
              className="flex-1 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              Agregar al carrito
            </button>

            <button
              onClick={handleShare}
              className="p-3 border rounded-lg hover:bg-gray-50"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          <div className="prose prose-sm max-w-none">
            <h3 className="font-semibold">Descripción</h3>
            <div
              dangerouslySetInnerHTML={{
                __html: product.content.replace(/\n/g, "<br/>"),
              }}
            />
          </div>

          {product.location && (
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>{product.location}</span>
            </div>
          )}

          {product.categories && product.categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.categories.map((cat) => (
                <span
                  key={cat}
                  className="px-3 py-1 bg-gray-100 rounded-full text-sm"
                >
                  {cat}
                </span>
              ))}
            </div>
          )}

          <div className="border-t pt-4">
            <p className="text-sm text-gray-500 flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-500" />
              Pago con Lightning Network
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
