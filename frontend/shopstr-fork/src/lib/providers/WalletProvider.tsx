"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

interface WalletContextType {
  isConnected: boolean;
  walletPubkey: string | null;
  balance: number | null;
  connectWallet: () => Promise<boolean>;
  disconnectWallet: () => void;
  sendPayment: (invoice: string) => Promise<boolean>;
  getBalance: () => Promise<number | null>;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [isConnected, setIsConnected] = useState(false);
  const [walletPubkey, setWalletPubkey] = useState<string | null>(null);
  const [balance, setBalance] = useState<number | null>(null);

  useEffect(() => {
    const savedNwc = localStorage.getItem("nwc_url");
    if (savedNwc) {
      setIsConnected(true);
    }
  }, []);

  const connectWallet = async (): Promise<boolean> => {
    try {
      const mockNwcUrl = "nostr+walletconnect://...";

      setWalletPubkey("mock_wallet_pubkey_123");
      setIsConnected(true);
      setBalance(125000);

      localStorage.setItem("nwc_url", mockNwcUrl);

      console.log("✅ Wallet Lightning conectada vía NWC");
      return true;
    } catch (error) {
      console.error("Error conectando wallet:", error);
      return false;
    }
  };

  const disconnectWallet = () => {
    setIsConnected(false);
    setWalletPubkey(null);
    setBalance(null);
    localStorage.removeItem("nwc_url");
  };

  const sendPayment = async (invoice: string): Promise<boolean> => {
    if (!isConnected) return false;

    try {
      console.log("Enviando pago:", invoice);
      setBalance((prev) => (prev ? prev - 5000 : null));
      return true;
    } catch (error) {
      console.error("Error enviando pago:", error);
      return false;
    }
  };

  const getBalance = async (): Promise<number | null> => {
    if (!isConnected) return null;
    return balance;
  };

  const value: WalletContextType = {
    isConnected,
    walletPubkey,
    balance,
    connectWallet,
    disconnectWallet,
    sendPayment,
    getBalance,
  };

  return (
    <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
  );
}

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
};
