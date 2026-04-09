"use client";

import { useState } from "react";
import { Zap, Loader2, CheckCircle } from "lucide-react";
import { useCartStore } from "@/lib/stores/cartStore";
import type { CartItem } from "@/types/cart";
import PaymentQRModal from "./PaymentQRModal";

interface PaymentButtonProps {
  amount: number;
  items: CartItem[];
  onSuccess?: () => void;
  onError?: (error: string) => void;
  isLoading?: boolean;
  className?: string;
}

export default function PaymentButton({
  amount,
  items,
  onSuccess,
  onError,
  isLoading: externalLoading = false,
  className = "",
}: PaymentButtonProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [currentInvoice, setCurrentInvoice] = useState("");
  const [currentPaymentHash, setCurrentPaymentHash] = useState("");

  const { clearCart } = useCartStore();

  const isLoading = isProcessing || externalLoading;

  const handlePayment = async () => {
    if (amount <= 0 || items.length === 0) return;

    setIsProcessing(true);

    try {
      const response = await fetch("/api/invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount,
          memo: `Pedido Tianguis Mérida - ${items.length} producto${items.length > 1 ? "s" : ""}`,
          items: items.map((item) => ({
            productId: item.product.id,
            title: item.product.title,
            quantity: item.quantity,
            price: item.product.price,
          })),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Error al crear la factura");
      }

      const {
        invoice: paymentRequest,
        paymentHash,
        id: invoiceId,
      } = await response.json();

      if (!paymentRequest) throw new Error("No se recibió factura");

      setCurrentInvoice(paymentRequest);
      setCurrentPaymentHash(paymentHash || invoiceId);
      setShowQRModal(true);
    } catch (error: unknown) {
      console.error("Payment error:", error);
      const message =
        error instanceof Error ? error.message : "Error en el pago";
      onError?.(message);
    } finally {
      setIsProcessing(false);
    }
  };

  if (paymentSuccess) {
    return (
      <div className="flex items-center justify-center gap-3 py-4 bg-green-100 border border-green-300 rounded-2xl text-green-700">
        <CheckCircle className="w-6 h-6" />
        <span className="font-semibold">¡Pago completado exitosamente!</span>
      </div>
    );
  }

  return (
    <>
      <button
        onClick={handlePayment}
        disabled={isLoading || amount === 0}
        className={`w-full py-4 px-6 rounded-2xl font-semibold flex items-center justify-center gap-3 transition-all active:scale-[0.985] 
          ${
            isLoading
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-black shadow-lg"
          } ${className}`}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Procesando pago...
          </>
        ) : (
          <>
            <Zap className="w-5 h-5" />
            Pagar {amount.toLocaleString()} sats con Lightning ⚡
          </>
        )}
      </button>

      <PaymentQRModal
        isOpen={showQRModal}
        onClose={() => setShowQRModal(false)}
        invoice={currentInvoice}
        amount={amount}
        memo={`Pedido Tianguis Mérida - ${items.length} productos`}
        paymentHash={currentPaymentHash}
        onPaymentSuccess={() => {
          setShowQRModal(false);
          setPaymentSuccess(true);
          clearCart();
          onSuccess?.();
        }}
        onPaymentFailed={() => {
          setShowQRModal(false);
          onError?.("La factura expiró o no se recibió el pago");
        }}
      />
    </>
  );
}
