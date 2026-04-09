import type { Metadata, Viewport } from "next";
import "./globals.css";
import { NostrProvider } from "@/lib/providers/NostrProvider";
import { WalletProvider } from "@/lib/providers/WalletProvider";
import { ThemeProvider } from "@/lib/providers/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/Toaster";
import CartDrawer from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "Tianguis Bitcoin Mérida",
  description:
    "Marketplace soberano de Mérida, Yucatán • Pagos en Lightning • Construido sobre Nostr",
  keywords: [
    "bitcoin",
    "nostr",
    "lightning",
    "merida",
    "yucatan",
    "tianguis",
    "economia circular",
    "sats",
  ],
  authors: [{ name: "Tianguis Bitcoin Mérida Community" }],
  openGraph: {
    title: "Tianguis Bitcoin Mérida",
    description:
      "El primer tianguis Bitcoin soberano de Yucatán • Compra y vende con sats usando Nostr",
    url: "https://tianguis.merida.bitcoin",
    siteName: "Tianguis Bitcoin Mérida",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Tianguis Bitcoin Mérida",
      },
    ],
    locale: "es_MX",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#f97316", // Bitcoin Orange
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-MX" className="scroll-smooth">
      <body className="min-h-screen bg-neutral-50 text-neutral-900 antialiased">
        {/* Providers */}
        <ThemeProvider>
          <NostrProvider>
            <WalletProvider>
              {/* Navbar */}
              <Navbar />

              {/* Contenido principal */}
              <main className="min-h-[calc(100vh-4rem)]">{children}</main>

              {/* Footer */}
              <Footer />

              {/* Toast notifications */}
              <Toaster />

              {/* Shopping Cart Drawer */}
              <CartDrawer />
            </WalletProvider>
          </NostrProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
