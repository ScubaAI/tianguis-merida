// types/order.ts

/**
 * ORDER ITEM
 * Ítem individual dentro de la orden.
 */
export interface OrderItem {
  productId: string;
  title: string;
  quantity: number;
  priceAtPurchase: number;
  currency: string;
}

/**
 * CREATE ORDER REQUEST
 * JSON que espera el Backend.
 */
export interface CreateOrderRequest {
  buyerPubkey: string;
  merchantPubkey: string;
  items: OrderItem[];
  totalAmount: number;
  currency: string;
  paymentMethod: "lightning" | "cashu" | "onchain";
  customerNotes?: string;
  successUrl?: string;
  cancelUrl?: string;
}

/**
 * CREATE ORDER RESPONSE
 * JSON que el Backend devuelve al Frontend.
 */
export interface CreateOrderResponse {
  orderId: string;
  paymentRequest: string;
  paymentHash?: string;
  status: "pending" | "created";
  expiresAt?: number;
}
