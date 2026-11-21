import { NextResponse } from "next/server";
import { findOrCreateRandomDuel } from "@/lib/duels/duel-engine";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { id, username, avatar_url, district } = body;

    const player = {
      id: id || `player-${Date.now()}`,
      username: username || "ExplorateurParakou",
      avatar_url: avatar_url || "guerrier-bariba",
      district: district || "Albarika",
    };

    const duel = findOrCreateRandomDuel(player);

    return NextResponse.json({
      success: true,
      duelId: duel.id,
      inviteCode: duel.inviteCode,
    });
  } catch (err: any) {
    return NextResponse.json({ error: "Erreur matchmaking" }, { status: 500 });
  }
}
