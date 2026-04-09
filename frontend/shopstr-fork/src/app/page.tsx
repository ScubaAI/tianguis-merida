import CTASection from "@/components/CTASection";
import Link from "next/link";
import { Bitcoin, Zap, MapPin, Users } from "lucide-react";
import ProductGrid from "@/components/ProductGrid";
import { CATEGORIES } from "@/types/category";

async function getFeaturedProducts() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/products?limit=8`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.products || [];
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const products = await getFeaturedProducts();

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-orange-500 via-orange-600 to-amber-600 text-white py-20 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full mb-6">
            <Zap className="w-5 h-5" />
            <span className="text-sm font-medium">
              Pagos instantáneos en sats
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            El Tianguis
            <br />
            <span className="text-yellow-300">Bitcoin de Mérida</span>
          </h1>

          <p className="text-xl md:text-2xl max-w-2xl mx-auto mb-10 text-orange-100">
            Compra y vende con sats usando solo tu npub de Nostr.
            <br />
            Sin bancos. Sin comisiones altas. Solo Bitcoin.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/merchants"
              className="btn-primary px-8 py-4 text-lg font-semibold rounded-2xl inline-flex items-center gap-3"
            >
              Explorar Tianguis
            </Link>
            <Link
              href="/create"
              className="btn-outline border-white text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold rounded-2xl inline-flex items-center gap-3"
            >
              Quiero vender en sats
            </Link>
          </div>

          <div className="mt-12 flex justify-center gap-8 text-sm">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" /> +120 merchants
            </div>
            <div className="flex items-center gap-2">
              <Bitcoin className="w-5 h-5" /> 100% en sats
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5" /> Mérida, Yucatán
            </div>
          </div>
        </div>

        {/* Decorative background elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent)]" />
      </section>

      {/* PRODUCTOS DESTACADOS */}
      {products.length > 0 && (
        <section className="py-16 bg-neutral-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold">🛒 Tianguis del Día</h2>
                <p className="text-neutral-600 mt-1">
                  Productos destacados de merchants en Mérida
                </p>
              </div>
              <Link
                href="/products"
                className="text-orange-600 hover:text-orange-700 font-medium"
              >
                Ver todos →
              </Link>
            </div>

            <ProductGrid
              products={products}
              showMerchant={true}
              emptyMessage="No hay productos disponibles"
            />
          </div>
        </section>
      )}

      {/* CATEGORÍAS */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10">
            ¿Qué puedes encontrar?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="card p-6 text-center hover:scale-105 transition-transform cursor-pointer"
              >
                <div className="text-4xl mb-3">{cat.icon}</div>
                <h3 className="font-semibold">{cat.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MAPA + MERCHANTS DESTACADOS */}
      <section className="py-16 bg-neutral-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4">
            Mercados en Mérida
          </h2>
          <p className="text-center text-neutral-600 mb-10">
            Encuentra merchants cerca de ti
          </p>

          {/* Placeholder para el mapa */}
          <div className="bg-white rounded-3xl shadow-xl h-96 flex items-center justify-center border border-neutral-200 mb-12">
            <div className="text-center">
              <MapPin className="w-16 h-16 mx-auto text-orange-500 mb-4" />
              <p className="text-lg font-medium">Mapa interactivo de Mérida</p>
              <p className="text-sm text-neutral-500">
                Próximamente con ubicación de todos los merchants
              </p>
            </div>
          </div>

          {/* Merchants destacados */}
          <FeaturedMerchantsPlaceholder />
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <HowItWorksSection />

      {/* CTA Final */}
      <CTASection />
    </>
  );
}

/* Componentes inline temporales (se moverán después) */
function FeaturedMerchantsPlaceholder() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[1, 2, 3].map((i) => (
        <div key={i} className="card p-6">
          <div className="h-48 bg-neutral-200 rounded-xl mb-4" />
          <h4 className="font-semibold mb-1">Merchant Ejemplo {i}</h4>
          <p className="text-sm text-neutral-600">
            Acepta sats • Mérida Centro
          </p>
        </div>
      ))}
    </div>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      num: "01",
      title: "Crea tu npub",
      desc: "En Yakihonne o cualquier cliente Nostr",
    },
    {
      num: "02",
      title: "Conecta tu wallet",
      desc: "Usando Nostr Wallet Connect (NWC)",
    },
    {
      num: "03",
      title: "Publica tus productos",
      desc: "Con NIP-99 directamente desde tu wallet",
    },
    {
      num: "04",
      title: "Recibe sats",
      desc: "Pagos instantáneos sin intermediarios",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Así de simple es vender con Bitcoin
        </h2>
        <div className="grid md:grid-cols-4 gap-8 mt-16">
          {steps.map((step) => (
            <div key={step.num} className="text-left">
              <div className="text-5xl font-black text-orange-200 mb-4">
                {step.num}
              </div>
              <h3 className="font-semibold text-xl mb-2">{step.title}</h3>
              <p className="text-neutral-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
