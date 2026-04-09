import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductGrid from "@/components/ProductGrid";
import { CATEGORIES } from "@/types/category";
import type { Product } from "@/types/product";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

async function getProductsByCategory(category: string): Promise<Product[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const url = new URL("/api/products", baseUrl);
    url.searchParams.set("category", category);

    const res = await fetch(url.toString(), {
      cache: "no-store",
      next: { revalidate: 60 },
    });

    if (!res.ok) return [];

    const data = await res.json();
    return data.products || [];
  } catch (error) {
    console.error("Error fetching products by category:", error);
    return [];
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;

  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const products = await getProductsByCategory(slug);

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">{category.icon}</span>
            <div>
              <h1 className="text-4xl font-bold">{category.name}</h1>
              <p className="text-neutral-500">{category.nameEn}</p>
            </div>
          </div>

          {category.description && (
            <p className="text-neutral-600 text-lg">{category.description}</p>
          )}
        </div>

        <Suspense
          fallback={
            <div className="text-center py-12">Cargando productos...</div>
          }
        >
          {products.length > 0 ? (
            <>
              <p className="text-neutral-500 mb-6">
                {products.length} producto{products.length !== 1 ? "s" : ""} en{" "}
                {category.name}
              </p>
              <ProductGrid products={products} />
            </>
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl mb-6">{category.icon}</div>
              <h2 className="text-2xl font-semibold mb-3">
                No hay productos en {category.name}
              </h2>
              <p className="text-neutral-500 mb-8">
                Sé el primero en publicar un producto en esta categoría.
              </p>
              <a
                href="/create"
                className="inline-block px-6 py-3 bg-orange-600 text-white rounded-xl hover:bg-orange-700 transition"
              >
                Publicar en {category.name}
              </a>
            </div>
          )}
        </Suspense>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({
    slug: cat.slug,
  }));
}
