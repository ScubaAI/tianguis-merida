import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { NostrUser } from '../types/nostr';
import { getPublicKey, nip19 } from 'nostr-tools';

interface UserState {
  isAuthenticated: boolean;
  user: NostrUser | null;
  privateKey: string | null;
  relayList: string[];
  
  login: (privateKey: string) => Promise<void>;
  logout: () => void;
  setRelays: (relays: string[]) => void;
  updateProfile: (updates: Partial<NostrUser>) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      user: null,
      privateKey: null,
      relayList: ['wss://relay.tianguis-bitcoin.mx', 'wss://relay.damus.io'],

      login: async (privateKey: string) => {
        try {
          const pubkey = getPublicKey(privateKey as `${string}`.startsWith('nsec') ? 
            Buffer.from(privateKey.replace('nsec1', ''), 'hex').toString() as `0${string}` : 
            privateKey as `0${string}`);
          
          const npub = nip19.encodePublicKey(pubkey);
          
          set({
            isAuthenticated: true,
            privateKey,
            user: {
              pubkey,
              npub,
              name: '',
              picture: '',
              about: '',
              nip05: ''
            }
          });
        } catch (error) {
          console.error('Login failed:', error);
          throw error;
        }
      },

      logout: () => {
        set({
          isAuthenticated: false,
          user: null,
          privateKey: null
        });
      },

      setRelays: (relayList) => set({ relayList }),

      updateProfile: (updates) => set((state) => ({
        user: state.user ? { ...state.user, ...updates } : null
      }))
    }),
    { name: 'tianguis-user' }
  )
);