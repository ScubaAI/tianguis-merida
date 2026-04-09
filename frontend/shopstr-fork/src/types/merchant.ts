export interface Merchant {
  pubkey: string;
  npub: string;
  name: string;
  picture?: string;
  about?: string;
  location?: string;
  contact?: string;
  listingsCount?: number;
  created_at?: number;
  approved?: boolean;
}
