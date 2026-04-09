"use client";

import Link from "next/link";
import { Zap, ArrowRight, Users } from "lucide-react";

export default function CTASection() {
  return (
    <section className="relative py-24 bg-gradient-to-br from-neutral-900 to-black text-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-3xl mb-8">
          <Users className="w-6 h-6 text-emerald-400" />
          <span className="font-medium">
            Únete a la economía circular de Mérida
          </span>
        </div>

        <h2 className="text-5xl md:text-6xl font-bold tracking-tighter leading-none mb-6">
          ¿Listo para formar parte
          <br />
          del futuro del dinero?
        </h2>

        <p className="text-xl text-neutral-400 max-w-2xl mx-auto mb-12">
          Ya sea que quieras comprar con sats o empezar a vender tus productos y
          servicios usando Bitcoin, el Tianguis Bitcoin Mérida es tu espacio.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
          {/* Botón principal para Merchants */}
          <Link
            href="/onboarding"
            className="group flex-1 sm:flex-none bg-orange-600 hover:bg-orange-700 transition-all px-10 py-5 rounded-3xl font-semibold text-lg inline-flex items-center justify-center gap-3 shadow-xl shadow-orange-900/30"
          >
            Quiero vender en sats
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>

          {/* Botón secundario para Compradores */}
          <Link
            href="/merchants"
            className="flex-1 sm:flex-none border-2 border-white/70 hover:bg-white/10 transition-all px-10 py-5 rounded-3xl font-semibold text-lg inline-flex items-center justify-center gap-3"
          >
            Explorar productos y servicios
          </Link>
        </div>

        <div className="mt-12 flex flex-col items-center text-sm text-neutral-400">
          <p>Todo funciona con</p>
          <div className="flex items-center gap-6 mt-3">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span>Lightning Network</span>
            </div>
            <div className="h-4 w-px bg-white/20" />
            <span>Nostr Protocol</span>
          </div>
        </div>
      </div>

      {/* Decorative bottom element */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </section>
  );
}
