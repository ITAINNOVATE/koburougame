import { NextResponse } from "next/server";
import { PARAKOU_LOCATIONS, calculateDistanceMeters } from "@/lib/explore/locations-data";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      locationId,
      userId,
      method, // 'gps' | 'qr_code' | 'riddle'
      userLat,
      userLon,
      qrCodeKey,
      userAnswer,
    } = body;

    const location = PARAKOU_LOCATIONS.find((l) => l.id === locationId);

    if (!location) {
      return NextResponse.json(
        { error: "Lieu introuvable à Parakou." },
        { status: 404 }
      );
    }

    let isSuccess = false;
    let message = "";
    let distanceCalculated: number | null = null;

    // 1. VALIDATION GPS
    if (method === "gps") {
      if (typeof userLat !== "number" || typeof userLon !== "number") {
        return NextResponse.json(
          { error: "Coordonnées GPS utilisateur non fournies." },
          { status: 400 }
        );
      }

      const distance = calculateDistanceMeters(
        userLat,
        userLon,
        location.latitude,
        location.longitude
      );
      distanceCalculated = distance;

      // Rayon d'acceptation : 250 mètres autour du monument
      if (distance <= 250) {
        isSuccess = true;
        message = `Position confirmée sur place ! Vous êtes à ${distance}m du ${location.name}.`;
      } else {
        return NextResponse.json({
          success: false,
          distanceMeters: distance,
          message: `Vous êtes encore à ${distance}m du ${location.name}. Rapprochez-vous (rayon de 250m requis) ou résolvez l'énigme culturelle sans GPS.`,
        });
      }
    }

    // 2. VALIDATION QR CODE
    else if (method === "qr_code") {
      if (!qrCodeKey || typeof qrCodeKey !== "string") {
        return NextResponse.json(
          { error: "Clé QR code manquante." },
          { status: 400 }
        );
      }

      if (qrCodeKey.trim().toUpperCase() === location.qr_code_key.toUpperCase()) {
        isSuccess = true;
        message = `Code QR Explore Parakou validé avec succès pour le ${location.name} !`;
      } else {
        return NextResponse.json({
          success: false,
          message: "Code QR invalide ou ne correspondant pas à ce monument de Parakou.",
        });
      }
    }

    // 3. VALIDATION ÉNIGME (tolérante aux accents et majuscules)
    else if (method === "riddle") {
      if (!userAnswer || typeof userAnswer !== "string") {
        return NextResponse.json(
          { error: "Veuillez saisir votre réponse à l'énigme." },
          { status: 400 }
        );
      }

      const normalize = (str: string) =>
        str
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/['’\-_.,!?;:()]/g, " ")
          .replace(/\s+/g, " ")
          .trim();

      const cleanAnswer = normalize(userAnswer);
      const isMatch = location.riddleAnswerKeywords.some((kw) =>
        cleanAnswer.includes(normalize(kw))
      );

      if (isMatch) {
        isSuccess = true;
        message = `Énigme résolue avec brio ! Vous avez percé le mystère du ${location.name}.`;
      } else {
        return NextResponse.json({
          success: false,
          message: "Ce n'est pas la bonne réponse. Relisez attentivement l'indice culturel et réessayez !",
        });
      }
    }

    if (isSuccess) {
      // Enregistrer dans la base Supabase
      try {
        const supabase = await createServerSupabaseClient();
        if (userId && !userId.startsWith("demo-")) {
          await supabase.from("xp_transactions").insert({
            user_id: userId,
            amount: location.points_reward,
            source_type: "mission",
            description: `Lieu découvert : ${location.name} (${method.toUpperCase()})`,
          });
        }
      } catch (dbErr) {
        // Enregistrement fallback
      }

      return NextResponse.json({
        success: true,
        pointsEarned: location.points_reward,
        distanceMeters: distanceCalculated,
        message,
      });
    }

    return NextResponse.json(
      { error: "Méthode de validation non supportée." },
      { status: 400 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { error: "Erreur serveur lors de la validation de mission." },
      { status: 500 }
    );
  }
}
