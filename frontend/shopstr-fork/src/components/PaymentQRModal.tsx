"use client";

import { useState, useEffect } from "react";
import QRCode from "react-qr-code";
import { X, Copy, Check, ExternalLink, Zap } from "lucide-react";
import { useNostr } from "@/lib/hooks/useNostr";

interface PaymentQRModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoice: string;
  amount: number;
  memo: string;
  paymentHash: string;
  onPaymentSuccess: () => void;
  onPaymentFailed?: () => void;
}

export default function PaymentQRModal({
  isOpen,
  onClose,
  invoice,
  amount,
  memo,
  paymentHash,
  onPaymentSuccess,
  onPaymentFailed,
}: PaymentQRModalProps) {
  const [copied, setCopied] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600);
  const { publishEvent } = useNostr();

  useEffect(() => {
    if (!isOpen || isPaid) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onPaymentFailed?.();
          onClose();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, isPaid, onClose, onPaymentFailed]);

  useEffect(() => {
    if (!isOpen || !paymentHash || isPaid) return;

    let attempts = 0;
    const maxAttempts = 120;

    const checkPayment = async () => {
      try {
        const res = await fetch(`/api/invoice?paymentHash=${paymentHash}`);
        const data = await res.json();

        if (data.paid === true) {
          setIsPaid(true);

          await sendNostrConfirmation();

          setTimeout(() => {
            onPaymentSuccess();
            onClose();
          }, 1800);
          return;
        }
      } catch (err) {
        console.error("Error checking payment:", err);
      }

      attempts++;
      if (attempts < maxAttempts && !isPaid) {
        setTimeout(checkPayment, 1500);
      } else if (!isPaid) {
        onPaymentFailed?.();
      }
    };

    const interval = setTimeout(checkPayment, 2000);
    return () => clearTimeout(interval);
  }, [isOpen, paymentHash, isPaid, onPaymentSuccess, onClose, onPaymentFailed]);

  const sendNostrConfirmation = async () => {
    try {
      const confirmationEvent = {
        kind: 1,
        content: `¡Pago recibido por ${amount} sats! ⚡\nPedido procesado en Tianguis Bitcoin Mérida.`,
        tags: [
          ["amount", amount.toString()],
          ["payment_hash", paymentHash],
          ["t", "tianguis-pago"],
          ["t", "lightning"],
        ],
        created_at: Math.floor(Date.now() / 1000),
      };

      await publishEvent(confirmationEvent);
    } catch (err) {
      console.warn("No se pudo publicar confirmación Nostr", err);
    }
  };

  const copyInvoice = async () => {
    try {
      await navigator.clipboard.writeText(invoice);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Error copying invoice", err);
    }
  };

  if (!isOpen) return null;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
      <div className="bg-background border border-border rounded-3xl max-w-md w-full overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <Zap className="text-yellow-500" size={28} />
            <div>
              <h2 className="text-2xl font-bold">Pagar con Lightning</h2>
              <p className="text-sm text-muted-foreground">
                Tianguis Bitcoin Mérida
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-accent rounded-full transition"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-8 flex flex-col items-center">
          <div className="mb-6 text-center">
            <p className="text-3xl font-bold text-green-600 mb-1">
              {amount.toLocaleString()} sats
            </p>
            <p className="text-muted-foreground text-sm">{memo}</p>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-inner mb-8">
            <QRCode
              value={invoice}
              size={280}
              style={{ height: "auto", maxWidth: "100%", width: "100%" }}
            />
          </div>

          <div className="text-center mb-8 space-y-2">
            <p className="font-medium">Escanea con tu wallet Lightning</p>
            <p className="text-sm text-muted-foreground">
              Wallet recomendadas: Muun, Alby, Blink, Wallet of Satoshi, Zeus
            </p>
          </div>

          <div className="flex gap-3 w-full">
            <button
              onClick={copyInvoice}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 border border-border rounded-2xl hover:bg-accent transition"
            >
              {copied ? (
                <Check size={20} className="text-green-500" />
              ) : (
                <Copy size={20} />
              )}
              {copied ? "Copiado!" : "Copiar factura"}
            </button>

            <a
              href={`lightning:${invoice}`}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-primary text-primary-foreground rounded-2xl hover:bg-primary/90 transition font-medium"
            >
              <ExternalLink size={20} />
              Abrir en Wallet
            </a>
          </div>

          <div className="mt-6 text-xs text-muted-foreground flex items-center gap-2">
            La factura expira en
            <span className="font-mono font-medium text-foreground">
              {minutes}:{seconds.toString().padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className="bg-muted/50 px-6 py-4 text-center text-xs text-muted-foreground border-t">
          El pago se confirmará automáticamente. ¡Gracias por comprar en el
          Tianguis!
        </div>
      </div>
    </div>
  );
}
