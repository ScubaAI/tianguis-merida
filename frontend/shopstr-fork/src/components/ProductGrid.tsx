"use client";

import type { Product } from "@/types/product";
import ProductCard from "./ProductCard";

interface Props {
  products: Product[];
  showMerchant?: boolean;
  emptyMessage?: string;
}

export default function ProductGrid({
  products,
  showMerchant = true,
  emptyMessage = "No se encontraron productos",
}: Props) {
  if (products.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">{emptyMessage}</div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          showMerchant={showMerchant}
        />
      ))}
    </div>
  );
}
