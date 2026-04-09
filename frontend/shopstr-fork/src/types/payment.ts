export type PaymentStatus =
  | "pending"
  | "created"
  | "expired"
  | "paid"
  | "failed";

export interface LightningInvoice {
  id: string;
  paymentRequest: string;
  amount: number; // in sats
  memo?: string;
  status: PaymentStatus;
  expiresAt: number;
  createdAt: number;
}

export interface PaymentRequest {
  productId: string;
  merchantPubkey: string;
  amountSats: number;
  memo?: string;
}

export interface PaymentResponse {
  invoice: LightningInvoice;
  success: boolean;
  error?: string;
}

export interface NWCConnection {
  pubkey: string;
  privkey: string;
  relayUrl: string;
  walletUrl: string;
}
