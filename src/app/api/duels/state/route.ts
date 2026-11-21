import { NextResponse } from "next/server";
import { ACTIVE_DUELS, getClientDuelState } from "@/lib/duels/duel-engine";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const duelId = searchParams.get("duelId");
    const userId = searchParams.get("userId") || "";

    if (!duelId) {
      return NextResponse.json({ error: "Identifiant duelId requis." }, { status: 400 });
    }

    const duel = ACTIVE_DUELS.get(duelId);

    if (!duel) {
      return NextResponse.json({ error: "Partie de duel introuvable." }, { status: 404 });
    }

    const clientState = getClientDuelState(duel, userId);

    return NextResponse.json({
      success: true,
      duel: clientState,
    });
  } catch (err: any) {
    return NextResponse.json({ error: "Erreur récupération état duel" }, { status: 500 });
  }
}
