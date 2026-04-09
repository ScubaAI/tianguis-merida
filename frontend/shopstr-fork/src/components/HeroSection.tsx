"use client";

import Link from "next/link";
import { Zap, MapPin, Users, ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange-600 via-orange-700 to-amber-700 text-white">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(255,215,0,0.08),transparent_60%)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center">
        {/* Badge superior */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full mb-8 border border-white/20">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-sm font-medium tracking-wider">
            ECONOMÍA CIRCULAR BITCOIN • MÉRIDA
          </span>
        </div>

        {/* Título principal */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-6">
          El Tianguis
          <br />
          donde pagas con <span className="text-yellow-300">sats</span>
        </h1>

        <p className="max-w-2xl mx-auto text-xl md:text-2xl text-orange-100 mb-10">
          Compra y vende en Mérida usando solo tu npub de Nostr y Lightning.
          <br />
          Sin bancos. Sin comisiones. Solo Bitcoin.
        </p>

        {/* Estadísticas rápidas */}
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-6 mb-12 text-sm">
          <div className="flex items-center gap-3">
            <Users className="w-6 h-6 text-yellow-300" />
            <div>
              <div className="font-semibold">+140</div>
              <div className="text-orange-200">Merchants activos</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Zap className="w-6 h-6 text-yellow-300" />
            <div>
              <div className="font-semibold">100%</div>
              <div className="text-orange-200">Pagos en sats</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="w-6 h-6 text-yellow-300" />
            <div>
              <div className="font-semibold">Mérida</div>
              <div className="text-orange-200">Yucatán, México</div>
            </div>
          </div>
        </div>

        {/* Botones principales */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/merchants"
            className="group btn-primary px-10 py-4 text-lg font-semibold rounded-3xl inline-flex items-center gap-3 hover:scale-105 transition-all duration-300"
          >
            Explorar el Tianguis
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/onboarding"
            className="btn-outline border-2 border-white/80 hover:bg-white/10 text-white px-10 py-4 text-lg font-semibold rounded-3xl inline-flex items-center gap-3 transition-all"
          >
            Soy merchant • Quiero vender
          </Link>
        </div>

        {/* Trust bar */}
        <div className="mt-16 flex flex-col items-center">
          <p className="text-xs uppercase tracking-widest text-orange-200 mb-3">
            Aceptamos y pagamos con
          </p>
          <div className="flex items-center gap-8 opacity-75">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              <span className="font-mono text-sm">Lightning</span>
            </div>
            <div className="h-4 w-px bg-white/30" />
            <span className="font-medium">Nostr</span>
            <div className="h-4 w-px bg-white/30" />
            <span className="font-medium">Sats</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-orange-200 text-xs tracking-widest">
        <span>DESLIZA PARA EXPLORAR</span>
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-orange-200 to-transparent" />
      </div>

      {/* Decorative bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-neutral-50 to-transparent" />
    </section>
  );
}
