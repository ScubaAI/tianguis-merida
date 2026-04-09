import { Suspense } from "react";
import ProductGrid from "@/components/ProductGrid";
import SearchBar from "@/components/SearchBar";
import type { Product } from "@/types/product";

interface SearchPageProps {
  searchParams: Promise<{ q?: string; category?: string }>;
}

async function getProducts(
  query: string,
  category: string,
): Promise<Product[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const url = new URL("/api/products", baseUrl);

    if (query) url.searchParams.set("search", query);
    if (category) url.searchParams.set("category", category);

    const res = await fetch(url.toString(), {
      cache: "no-store",
      next: { revalidate: 60 },
    });

    if (!res.ok) return [];

    const data = await res.json();
    return data.products || [];
  } catch (error) {
    console.error("Error fetching search results:", error);
    return [];
  }
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const query = params.q?.trim() || "";
  const category = params.category?.trim() || "";

  const products = await getProducts(query, category);

  const title = query
    ? `Resultados para "${query}"`
    : category
      ? `Categoría: ${category}`
      : "Explorar productos";

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-10">
          <div className="flex flex-col items-center text-center mb-8">
            <h1 className="text-4xl font-bold mb-3">{title}</h1>
            {query && (
              <p className="text-neutral-500 text-lg">
                Mostrando resultados de Tianguis Bitcoin Mérida
              </p>
            )}
          </div>

          <div className="max-w-2xl mx-auto mb-8">
            <SearchBar />
          </div>
        </div>

        <Suspense
          fallback={
            <div className="text-center py-12">Cargando productos...</div>
          }
        >
          {products.length > 0 ? (
            <>
              <div className="flex justify-between items-center mb-6">
                <p className="text-neutral-500">
                  {products.length} producto{products.length !== 1 ? "s" : ""}{" "}
                  encontrado{products.length !== 1 ? "s" : ""}
                </p>

                <div className="text-sm text-neutral-500">
                  Ordenar por:{" "}
                  <span className="font-medium text-neutral-900">
                    Más recientes
                  </span>
                </div>
              </div>

              <ProductGrid products={products} />
            </>
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl mb-6">🔎</div>
              <h2 className="text-2xl font-semibold mb-3">
                No encontramos resultados
              </h2>
              <p className="text-neutral-500 mb-8 max-w-md mx-auto">
                No hay productos que coincidan con tu búsqueda. Prueba con otras
                palabras o explora las categorías.
              </p>
              <a
                href="/"
                className="inline-block px-6 py-3 bg-orange-600 text-white rounded-xl hover:bg-orange-700 transition"
              >
                Volver al Tianguis
              </a>
            </div>
          )}
        </Suspense>
      </div>
    </div>
  );
}
