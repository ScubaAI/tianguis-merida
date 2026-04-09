"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

interface MerchantLocation {
  npub: string;
  name: string;
  lat: number;
  lng: number;
  category: string;
  address: string;
}

interface MapComponentProps {
  merchants: MerchantLocation[];
  userLocation: { lat: number; lng: number } | null;
  onMerchantClick: (merchant: MerchantLocation) => void;
}

export default function MapComponent({
  merchants,
  userLocation,
  onMerchantClick,
}: MapComponentProps) {
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);

  useEffect(() => {
    if (mapRef.current) return;

    const center: [number, number] = userLocation
      ? [userLocation.lat, userLocation.lng]
      : [20.9671, -89.6237];

    const map = L.map("merida-map", {
      center: center,
      zoom: 13,
      zoomControl: true,
      attributionControl: false,
    });

    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "© OpenStreetMap",
    }).addTo(map);

    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];

    merchants.forEach((merchant) => {
      const marker = L.marker([merchant.lat, merchant.lng], {
        riseOnHover: true,
      }).addTo(map);

      const popupContent = `
        <div class="p-3 min-w-[220px]">
          <div class="font-semibold text-base mb-1">${merchant.name}</div>
          <div class="text-xs text-neutral-600 mb-2">${merchant.address}</div>
          <div class="inline-block px-3 py-1 bg-orange-100 text-orange-700 text-xs rounded-full mb-3">
            ${merchant.category}
          </div>
          <button 
            onclick="window.handleMerchantClick('${merchant.npub}')"
            class="w-full bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium py-2 px-4 rounded-xl transition-colors"
          >
            Ver perfil y productos
          </button>
        </div>
      `;

      marker.bindPopup(popupContent, {
        closeButton: true,
        className: "custom-leaflet-popup",
      });

      marker.on("click", () => {
        onMerchantClick(merchant);
      });

      markersRef.current.push(marker);
    });

    if (userLocation) {
      const userMarker = L.marker([userLocation.lat, userLocation.lng], {
        icon: L.divIcon({
          className: "user-location-marker",
          html: '<div class="w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-lg"></div>',
        }),
      }).addTo(map);

      userMarker.bindPopup(
        '<div class="p-2 text-sm">Tu ubicación actual</div>',
      );
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [merchants, userLocation, onMerchantClick]);

  return (
    <div
      id="merida-map"
      className="w-full h-[460px] rounded-3xl"
      style={{ background: "#f1f5f9" }}
    />
  );
}
