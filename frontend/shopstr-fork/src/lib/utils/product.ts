import type { Product } from "@/types/product";
import type { Merchant } from "@/types/merchant";
import { finalizeEvent, kinds, nip19 } from "nostr-tools";

export async function getProductById(id: string): Promise<Product | null> {
  try {
    if (id.startsWith("naddr1")) {
      const decode = nip19.decode(id);
      if (decode.type === "naddr") {
        const { pubkey, identifier, kind } = decode.data;

        const filter = {
          kinds: [kind as number],
          authors: [pubkey],
          "#d": [identifier],
          limit: 1,
        };

        // This would need actual relay query - placeholder for now
        // In production: const events = await pool.query([relayUrl], filter);
        console.log("Would query:", filter);
      }
    }

    return null;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

export async function fetchMerchantByNpub(
  npub: string,
): Promise<Merchant | null> {
  try {
    const decode = nip19.decode(npub);
    if (decode.type !== "npub") {
      return null;
    }

    const pubkey = decode.data;

    const mockMerchants: Merchant[] = [
      {
        pubkey: "npub1abc123def456ghi789jkl012mno345pqr678stu901vwx234yz567",
        npub: "npub1abc123def456ghi789jkl012mno345pqr678stu901vwx234yz567",
        name: "Taquería Los Carnales",
        about:
          "Los mejores tacos al pastor de Mérida. Tradición yucateca desde 1985.",
        location: "Mérida Centro",
        picture:
          "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400",
        listingsCount: 12,
        created_at: 1704067200,
        approved: true,
      },
      {
        pubkey: "npub1xyz789abc012def345ghi678jkl901mno234pqr567stu890vwx123",
        npub: "npub1xyz789abc012def345ghi678jkl901mno234pqr567stu890vwx123",
        name: "Frutas Tropicales",
        about:
          "Frutas frescas de la región yucateca. Directo del campo a tu mesa.",
        location: "Mérida, Yucatán",
        picture:
          "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400",
        listingsCount: 8,
        created_at: 1706745600,
        approved: true,
      },
    ];

    const merchant = mockMerchants.find((m) => m.npub === npub);
    return merchant || null;
  } catch (error) {
    console.error("Error fetching merchant:", error);
    return null;
  }
}

export async function fetchMerchantListings(
  pubkey: string,
): Promise<Product[]> {
  try {
    const mockListings: Product[] = [
      {
        id: "naddr1abc123",
        kind: 30402,
        pubkey,
        created_at: Math.floor(Date.now() / 1000) - 86400,
        content: "Tacos de pastor con piña, cebolla, cilantro y salsa verde.",
        tags: [
          ["d", "tacos-pastor"],
          ["title", "Tacos de Pastor (4 unidades)"],
          ["price", "200", "sat"],
          [
            "image",
            "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400",
          ],
          ["location", "Mérida, Yucatán"],
          ["t", "alimentos"],
        ],
        title: "Tacos de Pastor (4 unidades)",
        price: 200,
        currency: "sat",
        images: [
          "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400",
        ],
        location: "Mérida, Yucatán",
        categories: ["alimentos"],
        merchantName: "Taquería Los Carnales",
        approved: true,
      },
      {
        id: "naddr1def456",
        kind: 30402,
        pubkey,
        created_at: Math.floor(Date.now() / 1000) - 172800,
        content: "Sopa de lima yucateca con tortilla dorada.",
        tags: [
          ["d", "sopa-lima"],
          ["title", "Sopa de Lima Yucateca"],
          ["price", "250", "sat"],
          ["location", "Mérida, Yucatán"],
          ["t", "alimentos"],
        ],
        title: "Sopa de Lima Yucateca",
        price: 250,
        currency: "sat",
        location: "Mérida, Yucatán",
        categories: ["alimentos"],
        merchantName: "Taquería Los Carnales",
        approved: true,
      },
    ];

    return mockListings;
  } catch (error) {
    console.error("Error fetching merchant listings:", error);
    return [];
  }
}

export function parseNip99Content(
  content: string,
  tags: string[][],
): Partial<Product> {
  const result: Partial<Product> = {
    tags,
  };

  const priceTag = tags.find((t) => t[0] === "price");
  if (priceTag) {
    result.price = parseInt(priceTag[1]);
    result.currency = priceTag[2] || "sat";
  }

  const imageTags = tags.filter((t) => t[0] === "image");
  if (imageTags.length) {
    result.images = imageTags.map((t) => t[1]);
  }

  const locationTag = tags.find((t) => t[0] === "location");
  if (locationTag) {
    result.location = locationTag[1];
  }

  const categoryTags = tags.filter((t) => t[0] === "t");
  if (categoryTags.length) {
    result.categories = categoryTags.map((t) => t[1]);
  }

  const specTags = tags.filter((t) => t[0] === "spec");
  if (specTags.length) {
    result.specs = specTags.map((t) => [t[1], t[2]]);
  }

  result.content = content;

  return result;
}

export function createNip99Event(
  privkey: string,
  title: string,
  description: string,
  price: number,
  options: {
    currency?: string;
    images?: string[];
    location?: string;
    categories?: string[];
    specs?: [string, string][];
  },
) {
  const tags: string[][] = [
    ["d", title.toLowerCase().replace(/\s+/g, "-")],
    ["title", title],
    ["price", price.toString(), options.currency || "sat"],
  ];

  if (options.images?.length) {
    options.images.forEach((img) => tags.push(["image", img]));
  }

  if (options.location) {
    tags.push(["location", options.location]);
  }

  if (options.categories?.length) {
    options.categories.forEach((cat) => tags.push(["t", cat]));
  }

  if (options.specs?.length) {
    options.specs.forEach(([key, value]) => tags.push(["spec", key, value]));
  }

  const event = {
    kind: kinds.ClassifiedListing,
    created_at: Math.floor(Date.now() / 1000),
    tags,
    content: description,
  };

  return finalizeEvent(event, privkey);
}
