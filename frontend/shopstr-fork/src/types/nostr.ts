export interface NostrEvent {
  id: string;
  pubkey: string;
  created_at: number;
  kind: number;
  tags: string[][];
  content: string;
  sig: string;
}

export interface NostrUser {
  pubkey: string;
  npub: string;
  name?: string;
  picture?: string;
  about?: string;
  nip05?: string;
}
