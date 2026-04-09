import { CartItem } from "@/types/cart";
import {
  CreateOrderRequest,
  CreateOrderResponse,
  OrderItem,
} from "@/types/order";

interface CreateOrderParams {
  cartItems: CartItem[];
  buyerPubkey: string;
  merchantPubkey: string;
}

export async function createOrder(
  params: CreateOrderParams,
): Promise<CreateOrderResponse> {
  const { cartItems, buyerPubkey, merchantPubkey } = params;

  if (!buyerPubkey) {
    throw new Error("Usuario no autenticado (Nostr Login requerido)");
  }

  if (cartItems.length === 0) {
    throw new Error("El carrito está vacío");
  }

  const orderItems: OrderItem[] = cartItems.map((item) => ({
    productId: item.product.id,
    title: item.product.title,
    quantity: item.quantity,
    priceAtPurchase: item.product.price,
    currency: item.product.currency,
  }));

  const totalAmount = orderItems.reduce(
    (sum, item) => sum + item.priceAtPurchase * item.quantity,
    0,
  );
  const currency = cartItems[0].product.currency;

  const payload: CreateOrderRequest = {
    buyerPubkey,
    merchantPubkey,
    items: orderItems,
    totalAmount,
    currency,
    paymentMethod: "lightning",
    customerNotes: "Pedido desde Tianguis Web",
  };

  try {
    const response = await fetch("/api/pay", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Error al crear la orden");
    }

    const data: CreateOrderResponse = await response.json();
    return data;
  } catch (error) {
    console.error("[Payment Client Error]:", error);
    throw error;
  }
}
