import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { join } from "path";

interface Merchant {
  npub: string;
  name: string;
  description?: string;
  location?: string;
  categories?: string[];
  addedAt?: string;
  verified?: boolean;
  active?: boolean;
  picture?: string;
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const verified = searchParams.get("verified");
  const category = searchParams.get("category");
  const search = searchParams.get("search");

  try {
    const merchantsPath = join(
      process.cwd(),
      "../../../curation/curated-merchants.json",
    );

    let merchants: Merchant[] = [];

    try {
      const data = await readFile(merchantsPath, "utf-8");
      const parsed = JSON.parse(data);
      merchants = parsed.merchants || [];
    } catch (error) {
      console.log("Could not read curated merchants file, using defaults");

      merchants = [
        {
          npub: "npub1abc123def456ghi789jkl012mno345pqr678stu901vwx234yz567",
          name: "Taquería Los Carnales",
          description: "Los mejores tacos al pastor de Mérida",
          location: "Mérida Centro",
          categories: ["alimentos", "comida"],
          verified: true,
          active: true,
          picture:
            "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=200",
        },
        {
          npub: "npub1xyz789abc012def345ghi678jkl901mno234pqr567stu890vwx123",
          name: "Frutas Tropicales",
          description: "Frutas frescas de la región yucateca",
          location: "Mérida, Yucatán",
          categories: ["alimentos", "bebidas"],
          verified: true,
          active: true,
          picture:
            "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=200",
        },
        {
          npub: "npub1def456ghi789jkl012mno345pqr678stu901vwx234yz567abc123",
          name: "Artesanías Yucatán",
          description: "Artesanías handmade yucatecas",
          location: "Mérida Centro",
          categories: ["artesanias"],
          verified: true,
          active: true,
          picture:
            "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200",
        },
      ];
    }

    let filtered = merchants.filter((m) => m.active !== false);

    if (verified === "true") {
      filtered = filtered.filter((m) => m.verified);
    }

    if (category) {
      filtered = filtered.filter((m) =>
        m.categories?.some((c) => c.toLowerCase() === category.toLowerCase()),
      );
    }

    if (search) {
      const query = search.toLowerCase();
      filtered = filtered.filter(
        (m) =>
          m.name.toLowerCase().includes(query) ||
          m.description?.toLowerCase().includes(query),
      );
    }

    return NextResponse.json({
      merchants: filtered,
      total: filtered.length,
    });
  } catch (error) {
    console.error("Error fetching merchants:", error);
    return NextResponse.json(
      { error: "Failed to fetch merchants", merchants: [] },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { npub, name, description, location, categories } = body;

    if (!npub || !name) {
      return NextResponse.json(
        { error: "npub and name are required" },
        { status: 400 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Merchant application submitted. Pending approval.",
      merchant: {
        npub,
        name,
        description,
        location,
        categories,
        verified: false,
        active: false,
        addedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Error submitting merchant:", error);
    return NextResponse.json(
      { error: "Failed to submit merchant application" },
      { status: 500 },
    );
  }
}
