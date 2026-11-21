import { NextResponse } from "next/server";
import { ADMIN_LOCATIONS, addAdminLocation } from "@/lib/admin/admin-store";
import { ExplorePlace } from "@/lib/explore/locations-data";

export async function GET() {
  return NextResponse.json({
    locations: ADMIN_LOCATIONS,
    total: ADMIN_LOCATIONS.length,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      districtName,
      category,
      description,
      historicalFact,
      latitude,
      longitude,
      address,
      imageUrl,
      qrCodeKey,
      riddleHint,
      riddleKeywords,
      pointsReward,
    } = body;

    if (!name || !latitude || !longitude || !qrCodeKey) {
      return NextResponse.json(
        { error: "Nom, coordonnées GPS et clé QR obligatoires." },
        { status: 400 }
      );
    }

    const newLocation: ExplorePlace = {
      id: `loc-adm-${Date.now()}`,
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      districtName: districtName || "Parakou",
      category: category || "monument",
      description: description || "Lieu patrimonial enregistré par Explore Parakou.",
      historicalFact: historicalFact || "Notice en cours de validation par le comité culturel.",
      latitude: Number(latitude),
      longitude: Number(longitude),
      address: address || "Parakou, Borgou, Bénin",
      image_url: imageUrl || "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
      qr_code_key: qrCodeKey.trim().toUpperCase(),
      riddle_hint: riddleHint || "Énigme en cours de rédaction.",
      riddleAnswerKeywords: Array.isArray(riddleKeywords) ? riddleKeywords : [name.toLowerCase()],
      points_reward: Number(pointsReward) || 150,
      is_verified: true,
    };

    addAdminLocation(newLocation);

    return NextResponse.json({
      success: true,
      location: newLocation,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Erreur enregistrement lieu." },
      { status: 500 }
    );
  }
}
