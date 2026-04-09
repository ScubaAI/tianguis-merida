import { NextRequest, NextResponse } from "next/server";

interface CreateInvoiceRequest {
  amount: number;
  memo?: string;
  productId?: string;
  merchantPubkey?: string;
  items?: Array<{
    productId: string;
    title: string;
    quantity: number;
    price: number;
  }>;
}

export async function POST(req: NextRequest) {
  try {
    const body: CreateInvoiceRequest = await req.json();
    const { amount, memo, productId, items } = body;

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: "Amount must be greater than 0" },
        { status: 400 },
      );
    }

    const lnbitsUrl = process.env.LNBITS_URL || "http://localhost:5000";
    const invoiceKey = process.env.LNBITS_INVOICE_KEY;

    if (!invoiceKey) {
      console.warn("LNbits invoice key not configured, using mock response");

      const mockInvoice = {
        id: `inv_${Date.now()}`,
        paymentHash: `mock_hash_${Date.now()}`,
        paymentRequest: `lnbc${amount}n1pqr...mock`,
        amount,
        memo:
          memo ||
          `Compra en Tianguis Bitcoin - ${items?.[0]?.title || "Producto"}`,
        status: "pending",
        expiresAt: Math.floor(Date.now() / 1000) + 3600,
        createdAt: Math.floor(Date.now() / 1000),
      };

      return NextResponse.json({
        success: true,
        invoice: mockInvoice,
      });
    }

    const invoiceResponse = await fetch(`${lnbitsUrl}/api/v1/invoices`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${invoiceKey}`,
      },
      body: JSON.stringify({
        out: false,
        amount: amount,
        memo:
          memo ||
          `Compra en Tianguis Bitcoin - ${items?.[0]?.title || "Producto"}`,
        expiry: 3600,
      }),
    });

    if (!invoiceResponse.ok) {
      const error = await invoiceResponse.text();
      throw new Error(`LNbits API error: ${error}`);
    }

    const invoiceData = await invoiceResponse.json();

    return NextResponse.json({
      success: true,
      invoice: {
        id: invoiceData.id,
        paymentHash: invoiceData.payment_hash,
        paymentRequest: invoiceData.payment_request,
        amount: invoiceData.amount,
        memo: invoiceData.memo,
        status: invoiceData.status,
        expiresAt: invoiceData.expiry,
        createdAt: invoiceData.created_at,
      },
    });
  } catch (error) {
    console.error("Error creating invoice:", error);
    return NextResponse.json(
      {
        error: "Failed to create invoice",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const invoiceId = searchParams.get("id");
  const paymentHash = searchParams.get("paymentHash");

  if (!invoiceId && !paymentHash) {
    return NextResponse.json(
      { error: "Invoice ID or paymentHash is required" },
      { status: 400 },
    );
  }

  try {
    const lnbitsUrl = process.env.LNBITS_URL || "http://localhost:5000";
    const invoiceKey = process.env.LNBITS_INVOICE_KEY;

    if (!invoiceKey) {
      return NextResponse.json({
        id: invoiceId || paymentHash,
        status: "pending",
        amount: 0,
        paid: false,
      });
    }

    const queryParam = invoiceId || paymentHash;
    const response = await fetch(`${lnbitsUrl}/api/v1/invoices/${queryParam}`, {
      headers: {
        Authorization: `Bearer ${invoiceKey}`,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch invoice");
    }

    const invoiceData = await response.json();

    const isPaid =
      invoiceData.status === "paid" || invoiceData.status === "settled";

    return NextResponse.json({
      id: invoiceData.id,
      paymentHash: invoiceData.payment_hash,
      status: invoiceData.status,
      amount: invoiceData.amount,
      paid: isPaid,
      paidAt: invoiceData.time_paid,
    });
  } catch (error) {
    console.error("Error checking invoice:", error);
    return NextResponse.json(
      { error: "Failed to check invoice status" },
      { status: 500 },
    );
  }
}
