// next.config.mjs
/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,

  // =============================================
  // Imágenes externas permitidas
  // =============================================
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // Permite cualquier imagen externa (útil para Nostr avatars)
      },
    ],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24, // 24 horas
  },

  // =============================================
  // Variables de entorno públicas
  // =============================================
  env: {
    NEXT_PUBLIC_APP_NAME: "Tianguis Bitcoin Mérida",
    NEXT_PUBLIC_DOMAIN:
      process.env.NEXT_PUBLIC_DOMAIN || "tianguis.merida.bitcoin",
    NEXT_PUBLIC_RELAY_URL:
      process.env.NEXT_PUBLIC_RELAY_URL ||
      "wss://relay.tianguis.merida.bitcoin",
    NEXT_PUBLIC_LNBITS_URL:
      process.env.NEXT_PUBLIC_LNBITS_URL ||
      "https://lnbits.tianguis.merida.bitcoin",
    NEXT_PUBLIC_MAPBOX_TOKEN: process.env.NEXT_PUBLIC_MAPBOX_TOKEN || "", // Si usas Mapbox en el futuro
  },

  // =============================================
  // Headers de Seguridad
  // =============================================
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },

  // =============================================
  // Redirecciones (opcional)
  // =============================================
  async redirects() {
    return [
      {
        source: "/tianguis",
        destination: "/",
        permanent: true,
      },
    ];
  },

  // =============================================
  // Optimizaciones de rendimiento
  // =============================================
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  // =============================================
  // Experimental features (Next.js 15)
  // =============================================
  experimental: {
    optimizePackageImports: ["@nostr-dev-kit/ndk", "leaflet", "react-leaflet"],
    scrollRestoration: true,
  },

  // =============================================
  // Webpack config (para Leaflet)
  // =============================================
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }

    // Soporte para Leaflet (evita errores con SSR)
    config.module.rules.push({
      test: /\.(png|jpg|gif|svg)$/i,
      use: [
        {
          loader: "url-loader",
          options: {
            limit: 8192,
          },
        },
      ],
    });

    return config;
  },
};

export default nextConfig;
