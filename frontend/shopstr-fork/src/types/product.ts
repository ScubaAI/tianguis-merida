/**
 * PRODUCT TYPE
 *
 * Representa un ítem del Tianguis (NIP-99 Listing).
 * Mapea los datos crudos de Nostr a una estructura utilizable por el Frontend y el Backend.
 */
export interface Product {
  // Identificador único del evento Nostr
  id: string;

  // Clave pública del comerciante (VITAL para que el Back-end sepa a quién pagar)
  merchantPubkey: string;

  // Contenido visible
  title: string;
  summary: string;
  image?: string;

  // Precios
  price: number; // Valor numérico
  currency: string; // Código ISO: 'SAT', 'BTC', 'MXN', 'USD'

  // Metadatos
  category?: string;
  location?: string;
  createdAt?: number; // Timestamp del evento Nostr

  // Datos adicionales del evento Nostr
  kind: number;
  pubkey: string;
  created_at: number;
  content: string;
  tags: string[][];

  merchantName?: string;
  merchantNpub?: string;
  approved?: boolean;
  images?: string[];
  categories?: string[];
  shipping?: unknown[];
  specs?: [string, string][];
}

export interface ProductFormData {
  title: string;
  description: string;
  price: number;
  currency?: string;
  images?: string[];
  location?: string;
  categories?: string[];
  specs?: [string, string][];
}
