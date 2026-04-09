"use client";

import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Calendar,
  Zap,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import type { Merchant } from "@/types/merchant";
import type { Product } from "@/types/product";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";

interface MerchantProfileProps {
  merchant: Merchant;
  listings: Product[];
}

export default function MerchantProfile({
  merchant,
  listings,
}: MerchantProfileProps) {
  const createdDate = merchant.created_at
    ? new Date(merchant.created_at * 1000)
    : null;

  const memberSince = createdDate
    ? formatDistanceToNow(createdDate, { addSuffix: true, locale: es })
    : null;

  const handleZap = () => {
    const zapUrl = `https://zap.lol/${merchant.npub}`;
    window.open(zapUrl, "_blank");
  };

  const handleMessage = () => {
    const messageUrl = `https://primal.net/dm/${merchant.npub}`;
    window.open(messageUrl, "_blank");
  };

  return (
    <div className="space-y-8">
      <div className="relative h-48 md:h-64 rounded-2xl overflow-hidden">
        {merchant.picture ? (
          <Image
            src={merchant.picture}
            alt={merchant.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-orange-500 to-amber-600" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        <div className="absolute bottom-6 left-6 right-6 flex items-end gap-4">
          <div className="relative w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg">
            {merchant.picture ? (
              <Image
                src={merchant.picture}
                alt={merchant.name}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full bg-orange-600 flex items-center justify-center text-white text-2xl font-bold">
                {merchant.name.charAt(0)}
              </div>
            )}
          </div>

          <div className="flex-1">
            <h1 className="text-3xl font-bold text-white flex items-center gap-2">
              {merchant.name}
              {merchant.approved && (
                <span className="text-sm bg-green-500 text-white px-2 py-0.5 rounded-full">
                  ✓ Verificado
                </span>
              )}
            </h1>
            <div className="flex items-center gap-4 text-white/80 mt-1">
              {merchant.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {merchant.location}
                </span>
              )}
              {memberSince && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {memberSince}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {merchant.about && (
        <div className="bg-white rounded-xl p-6 border">
          <h2 className="font-semibold mb-2">Acerca de</h2>
          <p className="text-gray-600">{merchant.about}</p>
        </div>
      )}

      <div className="flex gap-3">
        <button
          onClick={handleMessage}
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          Enviar mensaje
        </button>
        <button
          onClick={handleZap}
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-yellow-500 text-black rounded-lg hover:bg-yellow-600 transition-colors"
        >
          <Zap className="w-5 h-5" />
          Zappear
        </button>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Productos ({listings.length})</h2>
        </div>

        {listings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                className="block bg-white rounded-xl border overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative aspect-video">
                  {product.images?.[0] ? (
                    <Image
                      src={product.images[0]}
                      alt={product.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                      <span className="text-gray-400">Sin imagen</span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold line-clamp-1">
                    {product.title}
                  </h3>
                  <p className="text-green-600 font-bold mt-1">
                    {product.price?.toLocaleString()} sats
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            Este merchant aún no tiene productos publicados.
          </div>
        )}
      </div>
    </div>
  );
}
