import type { Product } from "./product";

export interface CartItem {
  product: Product;
  quantity: number;
}

/**
 * CART STATE
 *
 * Gestiona el estado del carrito de compras.
 */
export interface CartState {
  items: CartItem[];
  isOpen: boolean;

  // Acciones básicas
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;

  // Cálculos financieros
  getTotalItems: () => number;
  // Nota: En una implementación real, necesitarías un rate converter aquí
  // si mezclas monedas. Por ahora, asumimos que la suma da el total para pagar.
  getTotalAmount: () => { amount: number; currency: string };
}
