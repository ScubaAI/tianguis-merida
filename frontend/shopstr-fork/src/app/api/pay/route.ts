import { NextRequest, NextResponse } from "next/server";
import { CreateOrderRequest, CreateOrderResponse } from "@/types/order";

/**
 * POST /api/pay
 *
 * EDUCACIÓN:
 * 1. NextRequest & NextResponse: Objetos nativos de Next.js 15 para manejar HTTP.
 * 2. Validación: Verificamos que campos críticos existan antes de tocar la base de datos o LNbits.
 * 3. Integración LNbits: Aquí es donde tu backend se conecta al contenedor Docker de LNbits.
 */

export async function POST(req: NextRequest) {
  try {
    const body: CreateOrderRequest = await req.json();

    if (
      !body.buyerPubkey ||
      !body.merchantPubkey ||
      !body.items ||
      body.items.length === 0
    ) {
      return NextResponse.json(
        { error: "Faltan datos obligatorios (buyer, merchant, items)" },
        { status: 400 },
      );
    }

    if (body.totalAmount <= 0) {
      return NextResponse.json(
        { error: "El monto total debe ser mayor a 0" },
        { status: 400 },
      );
    }

    const fee = 0;
    const totalToPay = body.totalAmount + fee;

    const invoiceData = await createLNbitsInvoice({
      amount: totalToPay,
      memo: `Orden Tianguis: ${body.items[0].title}...`,
      description: `Compra a ${body.merchantPubkey.slice(0, 8)}...`,
    });

    if (!invoiceData || !invoiceData.payment_request) {
      throw new Error("Error al generar factura en LNbits");
    }

    const orderId = `ord_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    console.log(`[Order Created] ID: ${orderId}, Buyer: ${body.buyerPubkey}`);

    const response: CreateOrderResponse = {
      orderId: orderId,
      paymentRequest: invoiceData.payment_request,
      paymentHash: invoiceData.payment_hash,
      status: "pending",
      expiresAt: invoiceData.expiry,
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error("[API PAY ERROR]:", error);
    return NextResponse.json(
      { error: "Error interno del servidor al procesar el pago" },
      { status: 500 },
    );
  }
}

async function createLNbitsInvoice({
  amount,
  memo,
  description,
}: {
  amount: number;
  memo: string;
  description: string;
}) {
  const LNBITS_URL =
    process.env.LNBITS_URL || "http://host.docker.internal:5000";
  const LNBITS_ADMIN_KEY = process.env.LNBITS_ADMIN_KEY || "tu_admin_key_aqui";

  try {
    const response = await fetch(`${LNBITS_URL}/api/v1/payments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Api-Key": LNBITS_ADMIN_KEY,
      },
      body: JSON.stringify({
        out: false,
        amount: amount,
        memo: memo,
        description: description,
        expiry: 3600,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("LNbits Error:", errText);
      return null;
    }

    const data = await response.json();
    return data;
  } catch (e) {
    console.error("Fallo de conexión con LNbits", e);
    return null;
  }
}
