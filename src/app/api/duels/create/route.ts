import { NextResponse } from "next/server";
import { createDuel } from "@/lib/duels/duel-engine";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { id, username, avatar_url, district } = body;

    if (!username) {
      return NextResponse.json({ error: "Pseudonyme requis." }, { status: 400 });
    }

    const player = {
      id: id || `player-${Date.now()}`,
      username,
      avatar_url: avatar_url || "guerrier-bariba",
      district: district || "Albarika",
    };

    const duel = createDuel(player);

    return NextResponse.json({
      success: true,
      duelId: duel.id,
      inviteCode: duel.inviteCode,
    });
  } catch (err: any) {
    return NextResponse.json({ error: "Erreur création salon" }, { status: 500 });
  }
}
