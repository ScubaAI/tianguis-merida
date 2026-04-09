"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { useListingsStore } from "@/lib/stores/listingsStore";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const { setSearchQuery, searchQuery } = useListingsStore();

  useEffect(() => {
    if (searchQuery !== query) {
      setQuery(searchQuery);
    }
  }, [searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const params = new URLSearchParams();
    params.set("q", query.trim());

    router.push(`/search?${params.toString()}`);
  };

  const clearSearch = () => {
    setQuery("");
    setSearchQuery("");
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (window.location.pathname === "/") {
      setSearchQuery(value);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    const params = new URLSearchParams();
    params.set("q", suggestion);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearch} className="w-full max-w-lg relative group">
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
          <Search size={20} />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder="Buscar productos, servicios o merchants en Mérida..."
          className="w-full bg-white border border-gray-200 pl-11 pr-12 py-3 rounded-2xl 
                     focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 
                     text-sm text-gray-900 placeholder:text-gray-400 transition-all"
        />

        {query && (
          <button
            type="button"
            onClick={clearSearch}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {isFocused && query.length === 0 && (
        <div className="absolute mt-2 w-full bg-white border border-gray-200 rounded-2xl shadow-xl py-2 z-50 text-sm">
          <div className="px-4 py-2 text-gray-500 font-medium">
            Búsquedas populares en Mérida:
          </div>
          <button
            type="button"
            onClick={() => handleSuggestionClick("tacos")}
            className="w-full text-left px-4 py-2 hover:bg-orange-50 transition-colors text-gray-700"
          >
            🌮 Tacos al pastor
          </button>
          <button
            type="button"
            onClick={() => handleSuggestionClick("artesanías")}
            className="w-full text-left px-4 py-2 hover:bg-orange-50 transition-colors text-gray-700"
          >
            🎨 Artesanías yucatecas
          </button>
          <button
            type="button"
            onClick={() => handleSuggestionClick("hamacas")}
            className="w-full text-left px-4 py-2 hover:bg-orange-50 transition-colors text-gray-700"
          >
            🛏️ Hamacas
          </button>
          <button
            type="button"
            onClick={() => handleSuggestionClick("sopa de lima")}
            className="w-full text-left px-4 py-2 hover:bg-orange-50 transition-colors text-gray-700"
          >
            🍲 Sopa de lima
          </button>
        </div>
      )}
    </form>
  );
}
