"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { MapPin, Navigation, Zap } from "lucide-react";

const Map = dynamic(() => import("./MapComponent"), {
  ssr: false,
  loading: () => (
    <div className="h-[460px] bg-neutral-100 rounded-3xl flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin w-8 h-8 border-4 border-orange-200 border-t-orange-600 rounded-full mx-auto mb-4" />
        <p className="text-neutral-500">Cargando mapa de Mérida...</p>
      </div>
    </div>
  ),
});

interface MerchantLocation {
  npub: string;
  name: string;
  lat: number;
  lng: number;
  category: string;
  address: string;
}

const sampleMerchants: MerchantLocation[] = [
  {
    npub: "npub1doñarosita...",
    name: "Doña Rosita - Cocina Yucateca",
    lat: 20.9671,
    lng: -89.6237,
    category: "Comida",
    address: "Calle 60 x 57, Centro",
  },
  {
    npub: "npub1artesaniasxunan...",
    name: "Artesanías Mayas Xunan",
    lat: 20.9705,
    lng: -89.6201,
    category: "Artesanías",
    address: "Barrio de Santiago",
  },
  {
    npub: "npub1tallerbicis...",
    name: "Taller de Bicicletas Eléctricas",
    lat: 21.0123,
    lng: -89.6654,
    category: "Servicios",
    address: "Chuburná",
  },
];

export default function MapSection() {
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [selectedMerchant, setSelectedMerchant] =
    useState<MerchantLocation | null>(null);

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        () => {
          setUserLocation({ lat: 20.9671, lng: -89.6237 });
        },
      );
    }
  };

  useEffect(() => {
    getUserLocation();
  }, []);

  return (
    <section className="py-20 bg-neutral-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full mb-4">
            <MapPin className="w-5 h-5 text-orange-600" />
            <span className="font-medium text-sm tracking-wider">
              ENCUENTRA MERCHANTS CERCA DE TI
            </span>
          </div>
          <h2 className="text-4xl font-bold tracking-tight mb-3">
            Mapa del Tianguis Bitcoin
          </h2>
          <p className="text-neutral-600 max-w-md mx-auto">
            Descubre negocios locales en Mérida que aceptan sats
          </p>
        </div>

        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-neutral-200 bg-white">
          <Map
            merchants={sampleMerchants}
            userLocation={userLocation}
            onMerchantClick={setSelectedMerchant}
          />

          {selectedMerchant && (
            <div className="absolute bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-96 bg-white rounded-2xl shadow-xl p-6 border border-neutral-100 z-10">
              <button
                onClick={() => setSelectedMerchant(null)}
                className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600"
              >
                ✕
              </button>

              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-neutral-200 rounded-xl flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg leading-tight">
                    {selectedMerchant.name}
                  </h3>
                  <p className="text-sm text-neutral-600 mt-1">
                    {selectedMerchant.address}
                  </p>

                  <div className="flex items-center gap-2 mt-3">
                    <span className="inline-block px-3 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded-full">
                      {selectedMerchant.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-600 text-sm">
                      <Zap className="w-4 h-4" /> Acepta sats
                    </span>
                  </div>
                </div>
              </div>

              <Link
                href={`/merchant/${selectedMerchant.npub}`}
                className="mt-6 w-full block text-center bg-orange-600 hover:bg-orange-700 text-white py-3.5 rounded-2xl font-medium transition-colors"
              >
                Ver perfil y productos →
              </Link>
            </div>
          )}

          <button
            onClick={getUserLocation}
            className="absolute bottom-6 right-6 md:bottom-24 md:right-6 bg-white shadow-lg p-4 rounded-2xl hover:bg-neutral-50 transition-colors border border-neutral-200"
            title="Mi ubicación"
          >
            <Navigation className="w-6 h-6 text-orange-600" />
          </button>
        </div>

        <div className="text-center mt-8 text-sm text-neutral-500">
          Los pines muestran merchants verificados que aceptan pagos en
          Lightning
        </div>
      </div>
    </section>
  );
}
