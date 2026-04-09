"use client";

import Link from "next/link";
import Image from "next/image";
import { Zap, MapPin, Star } from "lucide-react";

interface Merchant {
  npub: string;
  name: string;
  description: string;
  location: string;
  category: string;
  avatar?: string;
  rating: number;
  salesCount: number;
}

const featuredMerchants: Merchant[] = [
  {
    npub: "npub1examplemerchant1...",
    name: "Doña Rosita - Cocina Yucateca",
    description: "Panuchos, salbutes y cochinita pibil hecha con amor",
    location: "Centro Histórico",
    category: "Comida",
    avatar: "https://picsum.photos/id/64/300/300",
    rating: 4.9,
    salesCount: 124,
  },
  {
    npub: "npub1examplemerchant2...",
    name: "Artesanías Mayas Xunan",
    description: "Hamacas, bordados y artesanías tradicionales",
    location: "Barrio de Santiago",
    category: "Artesanías",
    avatar: "https://picsum.photos/id/1015/300/300",
    rating: 5.0,
    salesCount: 87,
  },
  {
    npub: "npub1examplemerchant3...",
    name: "Taller de Bicicletas Eléctricas",
    description: "Reparación y venta de bicicletas eléctricas",
    location: "Chuburná",
    category: "Servicios",
    avatar: "https://picsum.photos/id/201/300/300",
    rating: 4.8,
    salesCount: 63,
  },
];

export default function FeaturedMerchants() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold tracking-tight">
              Merchants Destacados
            </h2>
            <p className="text-neutral-600 mt-2">
              Negocios locales que aceptan sats en Mérida
            </p>
          </div>
          <Link
            href="/merchants"
            className="text-orange-600 hover:text-orange-700 font-medium flex items-center gap-2 group"
          >
            Ver todos
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredMerchants.map((merchant) => {
            return (
              <Link
                key={merchant.npub}
                href={`/merchant/${merchant.npub}`}
                className="group block"
              >
                <div className="card-hover card overflow-hidden">
                  <div className="relative h-56 bg-neutral-200">
                    {merchant.avatar ? (
                      <Image
                        src={merchant.avatar}
                        alt={merchant.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-100 to-amber-100">
                        <span className="text-6xl">🛍️</span>
                      </div>
                    )}

                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium shadow">
                      {merchant.category}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold text-xl leading-tight">
                        {merchant.name}
                      </h3>
                      <div className="flex items-center gap-1 text-amber-500">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-sm font-medium">
                          {merchant.rating}
                        </span>
                      </div>
                    </div>

                    <p className="text-neutral-600 text-sm line-clamp-2 mb-4">
                      {merchant.description}
                    </p>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1.5 text-neutral-500">
                        <MapPin className="w-4 h-4" />
                        <span>{merchant.location}</span>
                      </div>

                      <div className="flex items-center gap-1 text-emerald-600">
                        <Zap className="w-4 h-4" />
                        <span className="font-medium">
                          {merchant.salesCount} ventas
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-neutral-100 flex items-center gap-2 text-xs text-neutral-500">
                      <div className="px-2 py-0.5 bg-neutral-100 rounded">
                        npub
                      </div>
                      <span className="font-mono truncate">
                        {merchant.npub.slice(0, 12)}...{merchant.npub.slice(-8)}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="text-neutral-600 mb-4">
            ¿Tienes un negocio en Mérida y quieres aceptar sats?
          </p>
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-3 bg-neutral-900 text-white px-8 py-4 rounded-3xl font-medium hover:bg-black transition-colors"
          >
            Unirme al Tianguis como Merchant
            <Zap className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
