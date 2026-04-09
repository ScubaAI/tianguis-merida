"use client";

import Link from "next/link";
import {
  UtensilsCrossed,
  Shirt,
  Wrench,
  Palette,
  Plane,
  Laptop,
} from "lucide-react";

const categories = [
  {
    id: "comida",
    name: "Comida Yucateca",
    icon: UtensilsCrossed,
    color: "bg-orange-100 text-orange-700",
    count: "48 merchants",
    description: "Panuchos, cochinita, marquesitas y más",
  },
  {
    id: "artesanias",
    name: "Artesanías Mayas",
    icon: Palette,
    color: "bg-emerald-100 text-emerald-700",
    count: "32 merchants",
    description: "Hamacas, bordados y artesanías tradicionales",
  },
  {
    id: "servicios",
    name: "Servicios Locales",
    icon: Wrench,
    color: "bg-blue-100 text-blue-700",
    count: "27 merchants",
    description: "Reparaciones, transporte, belleza y más",
  },
  {
    id: "moda",
    name: "Ropa y Moda",
    icon: Shirt,
    color: "bg-purple-100 text-purple-700",
    count: "19 merchants",
    description: "Ropa tradicional y moderna",
  },
  {
    id: "turismo",
    name: "Turismo y Experiencias",
    icon: Plane,
    color: "bg-amber-100 text-amber-700",
    count: "14 merchants",
    description: "Tours, hospedaje y actividades",
  },
  {
    id: "tech",
    name: "Software y Tecnología",
    icon: Laptop,
    color: "bg-cyan-100 text-cyan-700",
    count: "11 merchants",
    description: "Desarrollo, reparación y gadgets",
  },
];

export default function CategoriesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight mb-3">
            Explora por categorías
          </h2>
          <p className="text-neutral-600 max-w-md mx-auto">
            Encuentra lo que necesitas de negocios locales que aceptan Bitcoin
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.id}
                href={`/categories/${category.id}`}
                className="group"
              >
                <div className="card p-8 hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${category.color}`}
                  >
                    <Icon className="w-8 h-8" />
                  </div>

                  <h3 className="text-2xl font-semibold mb-3 group-hover:text-orange-600 transition-colors">
                    {category.name}
                  </h3>

                  <p className="text-neutral-600 mb-6 flex-grow">
                    {category.description}
                  </p>

                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-emerald-600">
                      {category.count}
                    </span>
                    <span className="text-neutral-400 group-hover:text-orange-600 transition-colors">
                      Explorar →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-medium"
          >
            Ver todas las categorías
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
