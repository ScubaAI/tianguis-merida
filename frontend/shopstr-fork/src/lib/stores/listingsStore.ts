import { create } from "zustand";
import type { Product } from "../types/product";

interface ListingsState {
  listings: Product[];
  filteredListings: Product[];
  isLoading: boolean;
  error: string | null;
  selectedCategory: string | null;
  searchQuery: string;

  setListings: (listings: Product[]) => void;
  addListing: (listing: Product) => void;
  removeListing: (id: string) => void;
  updateListing: (id: string, updates: Partial<Product>) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSelectedCategory: (category: string | null) => void;
  setSearchQuery: (query: string) => void;
  clearListings: () => void;

  getFilteredListings: () => Product[];
}

const applyFilters = (
  listings: Product[],
  query: string,
  category: string | null,
): Product[] => {
  const q = query.toLowerCase().trim();

  let filtered = [...listings];

  if (category) {
    filtered = filtered.filter((l) =>
      l.categories?.some((cat) => cat.toLowerCase() === category.toLowerCase()),
    );
  }

  if (q) {
    filtered = filtered.filter((product) => {
      return (
        product.title.toLowerCase().includes(q) ||
        product.content.toLowerCase().includes(q) ||
        (product.merchantName &&
          product.merchantName.toLowerCase().includes(q)) ||
        product.categories?.some((cat) => cat.toLowerCase().includes(q)) ||
        (product.location && product.location.toLowerCase().includes(q))
      );
    });
  }

  return filtered;
};

export const useListingsStore = create<ListingsState>((set, get) => ({
  listings: [],
  filteredListings: [],
  isLoading: false,
  error: null,
  selectedCategory: null,
  searchQuery: "",

  setListings: (listings) => {
    const { searchQuery, selectedCategory } = get();
    const filtered = applyFilters(listings, searchQuery, selectedCategory);
    set({ listings, filteredListings: filtered });
  },

  addListing: (listing) =>
    set((state) => {
      const newListings = [...state.listings, listing];
      const filtered = applyFilters(
        newListings,
        state.searchQuery,
        state.selectedCategory,
      );
      return {
        listings: newListings,
        filteredListings: filtered,
      };
    }),

  removeListing: (id) =>
    set((state) => {
      const newListings = state.listings.filter((l) => l.id !== id);
      const filtered = applyFilters(
        newListings,
        state.searchQuery,
        state.selectedCategory,
      );
      return {
        listings: newListings,
        filteredListings: filtered,
      };
    }),

  updateListing: (id, updates) =>
    set((state) => {
      const newListings = state.listings.map((l) =>
        l.id === id ? { ...l, ...updates } : l,
      );
      const filtered = applyFilters(
        newListings,
        state.searchQuery,
        state.selectedCategory,
      );
      return {
        listings: newListings,
        filteredListings: filtered,
      };
    }),

  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),

  setSelectedCategory: (selectedCategory) => {
    const { listings, searchQuery } = get();
    const filtered = applyFilters(listings, searchQuery, selectedCategory);
    set({ selectedCategory, filteredListings: filtered });
  },

  setSearchQuery: (searchQuery) => {
    const { listings, selectedCategory } = get();
    const filtered = applyFilters(listings, searchQuery, selectedCategory);
    set({ searchQuery, filteredListings: filtered });
  },

  clearListings: () => set({ listings: [], filteredListings: [] }),

  getFilteredListings: () => {
    const { listings, searchQuery, selectedCategory } = get();
    return applyFilters(listings, searchQuery, selectedCategory);
  },
}));
