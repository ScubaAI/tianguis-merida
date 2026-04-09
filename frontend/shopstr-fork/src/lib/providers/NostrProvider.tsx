"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import NDK, { NDKUser, NDKEvent } from "@nostr-dev-kit/ndk";
import { finalizeEvent, kinds } from "nostr-tools";

interface NostrContextType {
  ndk: NDK | null;
  publicKey: string | null;
  user: NDKUser | null;
  isConnected: boolean;
  connect: (npubOrNsec?: string) => Promise<boolean>;
  disconnect: () => void;
  getProfile: (npub: string) => NDKUser | null;
  getPublicKey: () => string | null;
  publishEvent: (event: NDKEvent) => Promise<boolean>;
  createListing: (data: ListingFormData) => Promise<boolean>;
}

interface ListingFormData {
  title: string;
  description: string;
  price: number;
  currency?: string;
  images?: string[];
  location?: string;
  categories?: string[];
  specs?: [string, string][];
}

const NostrContext = createContext<NostrContextType | undefined>(undefined);

export { NostrContext };

export function NostrProvider({ children }: { children: ReactNode }) {
  const [ndk, setNdk] = useState<NDK | null>(null);
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [privateKey, setPrivateKey] = useState<string | null>(null);
  const [user, setUser] = useState<NDKUser | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const ndkInstance = new NDK({
      explicitRelayUrls: [
        "wss://relay.tianguis.merida.bitcoin",
        "wss://relay.primal.net",
        "wss://relay.damus.io",
        "wss://nos.lol",
        "wss://relay.snort.social",
      ],
    });

    ndkInstance.connect().then(() => {
      console.log("✅ NDK conectado a relays");
      setNdk(ndkInstance);
    });

    return () => {
      ndkInstance.pool.relays.forEach((relay) => {
        relay.disconnect();
      });
    };
  }, []);

  const connect = async (npubOrNsec?: string): Promise<boolean> => {
    if (!ndk) return false;

    try {
      if (npubOrNsec?.startsWith("nsec1")) {
        const userToConnect = ndk.getUser({ npub: "" });
        const pubkey = userToConnect.pubkey;
        setPublicKey(pubkey);
        setPrivateKey(npubOrNsec);
        setUser(userToConnect);
        setIsConnected(true);
        return true;
      }

      let userToConnect: NDKUser;

      if (npubOrNsec) {
        userToConnect = ndk.getUser({ npub: npubOrNsec });
      } else {
        console.warn("Login con extensión aún no implementado");
        return false;
      }

      await userToConnect.fetchProfile();

      setUser(userToConnect);
      setPublicKey(userToConnect.pubkey);
      setIsConnected(true);

      console.log("✅ Conectado como:", userToConnect.pubkey);
      return true;
    } catch (error) {
      console.error("Error conectando a Nostr:", error);
      return false;
    }
  };

  const disconnect = () => {
    setUser(null);
    setPublicKey(null);
    setPrivateKey(null);
    setIsConnected(false);
  };

  const getProfile = (npub: string): NDKUser | null => {
    if (!ndk) return null;
    return ndk.getUser({ npub });
  };

  const getPublicKey = (): string | null => {
    return publicKey;
  };

  const publishEvent = async (event: NDKEvent): Promise<boolean> => {
    if (!ndk) {
      console.error("NDK not initialized");
      return false;
    }

    try {
      await event.publish();
      console.log("✅ Event published:", event.id);
      return true;
    } catch (error) {
      console.error("Error publishing event:", error);
      return false;
    }
  };

  const createListing = async (data: ListingFormData): Promise<boolean> => {
    if (!ndk || !privateKey) {
      console.error("Not authenticated");
      return false;
    }

    try {
      const event = new NDKEvent(ndk, {
        kind: kinds.ClassifiedListing,
        created_at: Math.floor(Date.now() / 1000),
        tags: [
          ["d", data.title.toLowerCase().replace(/\s+/g, "-")],
          ["title", data.title],
          ["price", data.price.toString(), data.currency || "sat"],
        ],
        content: data.description,
      });

      if (data.images?.length) {
        data.images.forEach((img) => event.tags.push(["image", img]));
      }
      if (data.location) {
        event.tags.push(["location", data.location]);
      }
      if (data.categories?.length) {
        data.categories.forEach((cat) => event.tags.push(["t", cat]));
      }
      if (data.specs?.length) {
        data.specs.forEach(([key, value]) =>
          event.tags.push(["spec", key, value]),
        );
      }

      const signed = await event.sign();
      await signed.publish();

      console.log("✅ Listing published:", signed.id);
      return true;
    } catch (error) {
      console.error("Error creating listing:", error);
      return false;
    }
  };

  const value: NostrContextType = {
    ndk,
    publicKey,
    user,
    isConnected,
    connect,
    disconnect,
    getProfile,
    getPublicKey,
    publishEvent,
    createListing,
  };

  return (
    <NostrContext.Provider value={value}>{children}</NostrContext.Provider>
  );
}

export const useNostr = () => {
  const context = useContext(NostrContext);
  if (context === undefined) {
    throw new Error("useNostr must be used within a NostrProvider");
  }
  return context;
};
