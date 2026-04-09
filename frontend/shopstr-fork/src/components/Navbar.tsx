"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Bitcoin, Zap, User, Plus, ShoppingCart } from "lucide-react";
import { useNostr } from "@/lib/hooks/useNostr";
import { useWallet } from "@/lib/hooks/useWallet";
import { useCartStore } from "@/lib/stores/cartStore";
import SearchBar from "./SearchBar";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { publicKey, isConnected } = useNostr();
  const { isConnected: walletConnected } = useWallet();
  const { items, openCart } = useCartStore();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const cartCount = items.length;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-neutral-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center">
              <Bitcoin className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-xl tracking-tight">Tianguis</span>
              <span className="font-bold text-xl tracking-tight text-orange-600">
                Bitcoin
              </span>
            </div>
          </Link>

          {/* SearchBar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <SearchBar />
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
            {/* Cart Button */}
            <button
              onClick={openCart}
              className="relative p-2 hover:bg-neutral-100 rounded-xl transition-colors"
              aria-label="Carrito"
            >
              <ShoppingCart className="w-5 h-5 text-neutral-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Botón para merchants */}
            <Link
              href="/create"
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium rounded-xl transition-all"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden lg:inline">Vender</span>
            </Link>

            {/* Nostr Profile */}
            {isConnected && publicKey ? (
              <Link
                href={`/merchant/${publicKey}`}
                className="w-9 h-9 bg-neutral-200 rounded-full flex items-center justify-center hover:ring-2 hover:ring-orange-500 transition-all"
              >
                <User className="w-5 h-5 text-neutral-700" />
              </Link>
            ) : (
              <button
                onClick={() => {
                  /* abrir login Nostr */
                }}
                className="px-3 py-2 text-sm font-medium border border-neutral-300 rounded-xl hover:bg-neutral-50 transition-colors"
              >
                <span className="hidden sm:inline">Ingresar</span>
                <User className="w-5 h-5 sm:hidden" />
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 text-neutral-700"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* SearchBar - Mobile */}
        <div className="md:hidden pb-3">
          <SearchBar />
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white">
          <div className="px-6 py-6 flex flex-col gap-5">
            <Link
              href="/merchants"
              className="font-medium text-lg"
              onClick={toggleMenu}
            >
              🏪 Merchants
            </Link>
            <Link
              href="/map"
              className="font-medium text-lg"
              onClick={toggleMenu}
            >
              🗺️ Mapa de Mérida
            </Link>
            <Link
              href="/categories"
              className="font-medium text-lg"
              onClick={toggleMenu}
            >
              📂 Categorías
            </Link>
            <Link
              href="/create"
              className="font-medium text-lg text-orange-600"
              onClick={toggleMenu}
            >
              ➕ Publicar producto
            </Link>

            <div className="pt-4 border-t border-neutral-200">
              <button
                onClick={() => {
                  toggleMenu();
                }}
                className="w-full py-3 bg-orange-600 text-white rounded-xl font-medium"
              >
                Conectar Wallet Lightning
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
