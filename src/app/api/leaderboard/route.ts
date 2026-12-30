import { NextResponse } from "next/server";
import { createServerSupabaseClient, isServerSupabaseConfigured } from "@/lib/supabase/server";
import { withTimeout } from "@/lib/supabase/timeout";
import { PARAKOU_DISTRICTS } from "@/types";

export interface IndividualRank {
  rank: number;
  id: string;
  username: string;
  avatar_url: string;
  district: string;
  school_or_org?: string;
  xp: number;
  level: string;
  games_played: number;
  total_victories: number;
  streak_days: number;
}

export interface DistrictRank {
  rank: number;
  district: string;
  total_xp: number;
  player_count: number;
  top_player: string;
  badge_count: number;
}

export interface SchoolRank {
  rank: number;
  school_name: string;
  total_xp: number;
  student_count: number;
  top_student: string;
}

// Données de communauté représentatives de Parakou
const DEFAULT_INDIVIDUAL_LEADERBOARD: IndividualRank[] = [
  {
    rank: 1,
    id: "usr-par-01",
    username: "BioGuerra216",
    avatar_url: "guerrier-bariba",
    district: "Albarika",
    school_or_org: "Université de Parakou (UP)",
    xp: 14850,
    level: "Maître Kobourou",
    games_played: 68,
    total_victories: 54,
    streak_days: 12,
  },
  {
    rank: 2,
    id: "usr-par-02",
    username: "PrincesseNikki",
    avatar_url: "reine-kobourou",
    district: "Banikanni",
    school_or_org: "Lycée Mathieu Bouké",
    xp: 12300,
    level: "Maître Kobourou",
    games_played: 59,
    total_victories: 46,
    streak_days: 9,
  },
  {
    rank: 3,
    id: "usr-par-03",
    username: "ArzekeMaster",
    avatar_url: "marchand-arzeke",
    district: "Zongo",
    school_or_org: "Association Marchands Arzèkè",
    xp: 9750,
    level: "Ambassadeur",
    games_played: 45,
    total_victories: 37,
    streak_days: 7,
  },
  {
    rank: 4,
    id: "usr-par-04",
    username: "Koubourou_Knight",
    avatar_url: "sage-komiguea",
    district: "Titirou",
    school_or_org: "UP - FLASH",
    xp: 7600,
    level: "Ambassadeur",
    games_played: 38,
    total_victories: 29,
    streak_days: 5,
  },
  {
    rank: 5,
    id: "usr-par-05",
    username: "FaraniPisteur",
    avatar_url: "pisteur-foret",
    district: "Ladji Farani",
    school_or_org: "Collège Les Hiboux",
    xp: 6400,
    level: "Ambassadeur",
    games_played: 32,
    total_victories: 24,
    streak_days: 4,
  },
  {
    rank: 6,
    id: "usr-par-06",
    username: "GuemaExplorer",
    avatar_url: "etudiant-up",
    district: "Guéma",
    school_or_org: "Université de Parakou",
    xp: 5200,
    level: "Ambassadeur",
    games_played: 28,
    total_victories: 20,
    streak_days: 3,
  },
  {
    rank: 7,
    id: "usr-par-07",
    username: "WagashiLover229",
    avatar_url: "reine-kobourou",
    district: "Kpébié",
    school_or_org: "Lycée des Jeunes Filles",
    xp: 4100,
    level: "Ambassadeur",
    games_played: 22,
    total_victories: 17,
    streak_days: 6,
  },
  {
    rank: 8,
    id: "usr-par-08",
    username: "TourouChampion",
    avatar_url: "guerrier-bariba",
    district: "Tourou",
    school_or_org: "CEG Tourou",
    xp: 3200,
    level: "Explorateur",
    games_played: 18,
    total_victories: 14,
    streak_days: 2,
  },
];

const DEFAULT_DISTRICT_LEADERBOARD: DistrictRank[] = [
  {
    rank: 1,
    district: "Albarika",
    total_xp: 48950,
    player_count: 34,
    top_player: "BioGuerra216",
    badge_count: 86,
  },
  {
    rank: 2,
    district: "Banikanni",
    total_xp: 41200,
    player_count: 29,
    top_player: "PrincesseNikki",
    badge_count: 74,
  },
  {
    rank: 3,
    district: "Zongo",
    total_xp: 36700,
    player_count: 26,
    top_player: "ArzekeMaster",
    badge_count: 62,
  },
  {
    rank: 4,
    district: "Titirou",
    total_xp: 29400,
    player_count: 21,
    top_player: "Koubourou_Knight",
    badge_count: 51,
  },
  {
    rank: 5,
    district: "Ladji Farani",
    total_xp: 24800,
    player_count: 19,
    top_player: "FaraniPisteur",
    badge_count: 43,
  },
  {
    rank: 6,
    district: "Guéma",
    total_xp: 19300,
    player_count: 15,
    top_player: "GuemaExplorer",
    badge_count: 35,
  },
  {
    rank: 7,
    district: "Kpébié",
    total_xp: 16800,
    player_count: 14,
    top_player: "WagashiLover229",
    badge_count: 28,
  },
  {
    rank: 8,
    district: "Tourou",
    total_xp: 12500,
    player_count: 11,
    top_player: "TourouChampion",
    badge_count: 20,
  },
];

const DEFAULT_SCHOOL_LEADERBOARD: SchoolRank[] = [
  {
    rank: 1,
    school_name: "Université de Parakou (UP)",
    total_xp: 68400,
    student_count: 48,
    top_student: "BioGuerra216",
  },
  {
    rank: 2,
    school_name: "Lycée Mathieu Bouké",
    total_xp: 39500,
    student_count: 27,
    top_student: "PrincesseNikki",
  },
  {
    rank: 3,
    school_name: "Lycée des Jeunes Filles de Parakou",
    total_xp: 28200,
    student_count: 20,
    top_student: "WagashiLover229",
  },
  {
    rank: 4,
    school_name: "Collège Les Hiboux",
    total_xp: 21400,
    student_count: 16,
    top_student: "FaraniPisteur",
  },
  {
    rank: 5,
    school_name: "CEG Tourou",
    total_xp: 15800,
    student_count: 12,
    top_student: "TourouChampion",
  },
];

const CACHE_HEADERS = {
  "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120",
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") || "individual";
  const period = searchParams.get("period") || "all";

  if (type === "district") {
    return NextResponse.json(
      {
        type: "district",
        period,
        data: DEFAULT_DISTRICT_LEADERBOARD,
      },
      { headers: CACHE_HEADERS }
    );
  }

  if (type === "school") {
    return NextResponse.json(
      {
        type: "school",
        period,
        data: DEFAULT_SCHOOL_LEADERBOARD,
      },
      { headers: CACHE_HEADERS }
    );
  }

  if (isServerSupabaseConfigured()) {
    try {
      const supabase = await createServerSupabaseClient();
      const { data: dbProfiles, error } = await withTimeout(
        supabase
          .from("profiles")
          .select(
            "id, username, avatar_url, district, school_or_org, xp, level, games_played, total_victories, streak_days"
          )
          .order("xp", { ascending: false })
          .limit(50),
        2500
      );

      if (dbProfiles && dbProfiles.length > 0 && !error) {
        const ranked: IndividualRank[] = dbProfiles.map((p, idx) => ({
          rank: idx + 1,
          id: p.id,
          username: p.username,
          avatar_url: p.avatar_url || "guerrier-bariba",
          district: p.district || "Parakou",
          school_or_org: p.school_or_org || undefined,
          xp: p.xp,
          level: p.level,
          games_played: p.games_played,
          total_victories: p.total_victories,
          streak_days: p.streak_days,
        }));

        return NextResponse.json(
          {
            type: "individual",
            period,
            data: ranked,
          },
          { headers: CACHE_HEADERS }
        );
      }
    } catch {
      // Fallback immédiat en cas de lenteur réseau
    }
  }

  return NextResponse.json(
    {
      type: "individual",
      period,
      data: DEFAULT_INDIVIDUAL_LEADERBOARD,
    },
    { headers: CACHE_HEADERS }
  );
}
