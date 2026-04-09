import { create } from "zustand";
import type { NostrEvent } from "../types/nostr";

export interface RelayInfo {
  url: string;
  connected: boolean;
  lastMessage: number;
  messagesCount: number;
}

interface RelayState {
  relays: Map<string, RelayInfo>;
  activeRelays: string[];

  addRelay: (url: string) => void;
  removeRelay: (url: string) => void;
  setConnected: (url: string, connected: boolean) => void;
  updateStats: (url: string, lastMessage: number) => void;
  incrementMessages: (url: string) => void;
  getConnectedRelays: () => string[];
  clearRelays: () => void;
}

export const useRelayStore = create<RelayState>((set, get) => ({
  relays: new Map(),
  activeRelays: ["wss://relay.tianguis-bitcoin.mx", "wss://relay.damus.io"],

  addRelay: (url) =>
    set((state) => {
      const newRelays = new Map(state.relays);
      newRelays.set(url, {
        url,
        connected: false,
        lastMessage: 0,
        messagesCount: 0,
      });
      return {
        relays: newRelays,
        activeRelays: [...state.activeRelays, url],
      };
    }),

  removeRelay: (url) =>
    set((state) => {
      const newRelays = new Map(state.relays);
      newRelays.delete(url);
      return {
        relays: newRelays,
        activeRelays: state.activeRelays.filter((r) => r !== url),
      };
    }),

  setConnected: (url, connected) =>
    set((state) => {
      const newRelays = new Map(state.relays);
      const relay = newRelays.get(url);
      if (relay) {
        newRelays.set(url, { ...relay, connected });
      }
      return { relays: newRelays };
    }),

  updateStats: (url, lastMessage) =>
    set((state) => {
      const newRelays = new Map(state.relays);
      const relay = newRelays.get(url);
      if (relay) {
        newRelays.set(url, { ...relay, lastMessage });
      }
      return { relays: newRelays };
    }),

  incrementMessages: (url) =>
    set((state) => {
      const newRelays = new Map(state.relays);
      const relay = newRelays.get(url);
      if (relay) {
        newRelays.set(url, {
          ...relay,
          messagesCount: relay.messagesCount + 1,
          lastMessage: Date.now(),
        });
      }
      return { relays: newRelays };
    }),

  getConnectedRelays: () => {
    const { relays } = get();
    return Array.from(relays.entries())
      .filter(([, info]) => info.connected)
      .map(([url]) => url);
  },

  clearRelays: () => set({ relays: new Map(), activeRelays: [] }),
}));
