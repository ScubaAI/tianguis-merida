import { Suspense } from "react";
import ProductGrid from "@/components/ProductGrid";
import SearchBar from "@/components/SearchBar";
import { CATEGORIES } from "@/types/category";
import type { Product } from "@/types/product";
import Link from "next/link";

interface ProductsPageProps {
  searchParams: Promise<{ category?: string; sort?: string }>;
}

async function getProducts(category?: string): Promise<Product[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const url = new URL("/api/products", baseUrl);

    if (category) url.searchParams.set("category", category);

    const res = await fetch(url.toString(), {
      cache: "no-store",
      next: { revalidate: 60 },
    });

    if (!res.ok) return [];

    const data = await res.json();
    return data.products || [];
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const params = await searchParams;
  const category = params.category?.trim() || "";
  const sort = params.sort || "recent";

  const products = await getProducts(category);

  const selectedCategory = CATEGORIES.find((c) => c.slug === category);
  const title = selectedCategory
    ? selectedCategory.name
    : "Todos los productos";

  const sortedProducts = [...products].sort((a, b) => {
    if (sort === "price-low") return (a.price || 0) - (b.price || 0);
    if (sort === "price-high") return (b.price || 0) - (a.price || 0);
    return b.created_at - a.created_at;
  });

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-6">{title}</h1>

          <div className="flex flex-wrap gap-2 mb-6">
            <Link
              href="/products"
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                !category
                  ? "bg-orange-600 text-white"
                  : "bg-white text-neutral-600 hover:bg-neutral-100"
              }`}
            >
              Todos
            </Link>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  category === cat.slug
                    ? "bg-orange-600 text-white"
                    : "bg-white text-neutral-600 hover:bg-neutral-100"
                }`}
              >
                {cat.icon} {cat.name}
              </Link>
            ))}
          </div>

          <div className="flex justify-between items-center">
            <SearchBar />

            <div className="flex items-center gap-2">
              <span className="text-sm text-neutral-500">Ordenar:</span>
              <select
                defaultValue={sort}
                className="px-3 py-2 border rounded-lg text-sm"
                onChange={(e) => {
                  const url = new URL(window.location.href);
                  url.searchParams.set("sort", e.target.value);
                  window.location.href = url.toString();
                }}
              >
                <option value="recent">Más recientes</option>
                <option value="price-low">Precio: menor</option>
                <option value="price-high">Precio: mayor</option>
              </select>
            </div>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="text-center py-12">Cargando productos...</div>
          }
        >
          {sortedProducts.length > 0 ? (
            <ProductGrid products={sortedProducts} />
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl mb-6">📦</div>
              <h2 className="text-2xl font-semibold mb-3">No hay productos</h2>
              <p className="text-neutral-500 mb-8">
                No hay productos en esta categoría todavía.
              </p>
              <Link
                href="/create"
                className="inline-block px-6 py-3 bg-orange-600 text-white rounded-xl hover:bg-orange-700 transition"
              >
                Publicar el primero
              </Link>
            </div>
          )}
        </Suspense>
      </div>
    </div>
  );
}
