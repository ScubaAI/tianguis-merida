import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { join } from "path";

interface Product {
  id: string;
  kind: 30402;
  pubkey: string;
  created_at: number;
  content: string;
  tags: string[][];
  title: string;
  price?: number;
  currency?: string;
  images?: string[];
  location?: string;
  categories?: string[];
  merchantName?: string;
  approved?: boolean;
}

function parseNip99Tags(tags: string[][]): Partial<Product> {
  const result: Partial<Product> = { tags };

  const titleTag = tags.find((t) => t[0] === "title");
  if (titleTag) result.title = titleTag[1];

  const priceTag = tags.find((t) => t[0] === "price");
  if (priceTag) {
    result.price = parseInt(priceTag[1]);
    result.currency = priceTag[2] || "sat";
  }

  const imageTags = tags.filter((t) => t[0] === "image");
  if (imageTags.length) result.images = imageTags.map((t) => t[1]);

  const locationTag = tags.find((t) => t[0] === "location");
  if (locationTag) result.location = locationTag[1];

  const categoryTags = tags.filter((t) => t[0] === "t");
  if (categoryTags.length) result.categories = categoryTags.map((t) => t[1]);

  result.content = tags.find((t) => t[0] === "content")?.[1] || "";

  return result;
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const category = searchParams.get("category");
  const search = searchParams.get("search");
  const limit = parseInt(searchParams.get("limit") || "50");
  const offset = parseInt(searchParams.get("offset") || "0");

  try {
    const curatedPath = join(
      process.cwd(),
      "../../curation/curated-merchants.json",
    );
    let curatedMerchants: string[] = [];

    try {
      const curatedData = await readFile(curatedPath, "utf-8");
      curatedMerchants = JSON.parse(curatedData).merchants || [];
    } catch {
      console.log("No curated merchants file found");
    }

    const lnbitsUrl = process.env.LNBITS_URL || "http://localhost:5000";
    const invoiceKey = process.env.LNBITS_INVOICE_KEY || "";

    const response = await fetch(`${lnbitsUrl}/api/v1/invoices?limit=1`, {
      headers: invoiceKey ? { Authorization: `Bearer ${invoiceKey}` } : {},
    });

    if (!response.ok) {
      throw new Error("LNbits not available");
    }

    const mockProducts: Product[] = [
      {
        id: "naddr1abc123",
        kind: 30402,
        pubkey: "npub1example...",
        created_at: Math.floor(Date.now() / 1000) - 86400,
        content:
          "Deliciosos tamales de/chicharrón caseros. Preparados diariamente con ingredientes frescos.",
        tags: [
          ["d", "tamales-chicharron"],
          ["title", "Tamales de Chicharrón"],
          ["price", "500", "sat"],
          [
            "image",
            "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400",
          ],
          ["location", "Mérida, Yucatán"],
          ["t", "alimentos"],
          ["t", "yucateco"],
        ],
        title: "Tamales de Chicharrón",
        price: 500,
        currency: "sat",
        images: [
          "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400",
        ],
        location: "Mérida, Yucatán",
        categories: ["alimentos", "yucateco"],
        merchantName: "Taquería Los Carnales",
        approved: true,
      },
      {
        id: "naddr1def456",
        kind: 30402,
        pubkey: "npub1example...",
        created_at: Math.floor(Date.now() / 1000) - 172800,
        content:
          "Piña colada natural elaborada con piñas de la región. Sin conservadores.",
        tags: [
          ["d", "pina-colada"],
          ["title", "Piña Colada Natural"],
          ["price", "300", "sat"],
          ["location", "Mérida, Yucatán"],
          ["t", "bebidas"],
        ],
        title: "Piña Colada Natural",
        price: 300,
        currency: "sat",
        location: "Mérida, Yucatán",
        categories: ["bebidas"],
        merchantName: "Frutas Tropicales",
        approved: true,
      },
      {
        id: "naddr1ghi789",
        kind: 30402,
        pubkey: "npub1example...",
        created_at: Math.floor(Date.now() / 1000) - 259200,
        content:
          "Hamacas tejidas a mano con materiales de la región yucateca. Variedad de colores.",
        tags: [
          ["d", "hamama-yucateca"],
          ["title", "Hamaca Yucateca Artesanal"],
          ["price", "5000", "sat"],
          [
            "image",
            "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
          ],
          ["location", "Mérida, Yucatán"],
          ["t", "artesanias"],
        ],
        title: "Hamaca Yucateca Artesanal",
        price: 5000,
        currency: "sat",
        images: [
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
        ],
        location: "Mérida, Yucatán",
        categories: ["artesanias"],
        merchantName: "Artesanías Yucatán",
        approved: true,
      },
    ];

    let filtered = mockProducts.filter((p) => p.approved);

    if (category) {
      filtered = filtered.filter((p) =>
        p.categories?.some((c) => c.toLowerCase() === category.toLowerCase()),
      );
    }

    if (search) {
      const query = search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.content.toLowerCase().includes(query),
      );
    }

    const paginated = filtered.slice(offset, offset + limit);

    return NextResponse.json({
      products: paginated,
      total: filtered.length,
      limit,
      offset,
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      title,
      description,
      price,
      currency,
      images,
      location,
      categories,
      specs,
    } = body;

    if (!title || !price) {
      return NextResponse.json(
        { error: "Title and price are required" },
        { status: 400 },
      );
    }

    const listingId = `naddr1${Date.now().toString(36)}`;

    return NextResponse.json({
      success: true,
      listing: {
        id: listingId,
        title,
        description,
        price,
        currency: currency || "sat",
        images,
        location,
        categories,
        specs,
        created_at: Math.floor(Date.now() / 1000),
      },
    });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 },
    );
  }
}
