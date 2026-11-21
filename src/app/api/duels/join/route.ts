import { NextResponse } from "next/server";
import { joinDuelByCode } from "@/lib/duels/duel-engine";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { code, id, username, avatar_url, district } = body;

    if (!code || !username) {
      return NextResponse.json(
        { error: "Code d'invitation et pseudonyme obligatoires." },
        { status: 400 }
      );
    }

    const player = {
      id: id || `player-${Date.now()}`,
      username,
      avatar_url: avatar_url || "reine-kobourou",
      district: district || "Banikanni",
    };

    const duel = joinDuelByCode(code, player);

    if (!duel) {
      return NextResponse.json(
        { error: "Code invalide, partie déjà complète ou introuvable." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      duelId: duel.id,
      inviteCode: duel.inviteCode,
    });
  } catch (err: any) {
    return NextResponse.json({ error: "Erreur connexion duel" }, { status: 500 });
  }
}
