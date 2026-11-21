import { UserProfile, KOBUROU_LEVELS, KoburouLevel } from "@/types";

export interface GameBadge {
  code: string;
  name: string;
  category: "level" | "quiz" | "exploration" | "duel" | "streak" | "special";
  description: string;
  icon: string;
  xpRequired: number;
  conditionDescription: string;
}

export const ALL_BADGES: GameBadge[] = [
  {
    code: "PASSPORT_KOOB",
    name: "Passeport Kobourou",
    category: "level",
    description: "Premiers pas dans la communauté des explorateurs de Parakou.",
    icon: "🧭",
    xpRequired: 0,
    conditionDescription: "Création du profil joueur",
  },
  {
    code: "CURIEUX_PARAKOU",
    name: "Curieux de Parakou",
    category: "level",
    description: "La ville commence à vous révéler ses premiers secrets.",
    icon: "📍",
    xpRequired: 500,
    conditionDescription: "Atteindre 500 XP (Niveau 2)",
  },
  {
    code: "PISTEUR_TRADITIONS",
    name: "Pisteur des Traditions",
    category: "level",
    description: "Vous sillonnez monuments et ruelles avec aisance.",
    icon: "🔍",
    xpRequired: 1500,
    conditionDescription: "Atteindre 1 500 XP (Niveau 3)",
  },
  {
    code: "FIERTE_BORGOU",
    name: "Fierté du Borgou",
    category: "level",
    description: "Porte-voix émérite de l'histoire et des saveurs locales.",
    icon: "🎖️",
    xpRequired: 4000,
    conditionDescription: "Atteindre 4 000 XP (Niveau 4)",
  },
  {
    code: "GARDIEN_CITE",
    name: "Gardien de la Cité",
    category: "level",
    description: "Connaissance pointue des rois, arts et mystères de la ville.",
    icon: "🛡️",
    xpRequired: 10000,
    conditionDescription: "Atteindre 10 000 XP (Niveau 5)",
  },
  {
    code: "ETOILE_SUPREME",
    name: "Étoile Suprême de Parakou",
    category: "level",
    description: "L'encyclopédie vivante et l'élite incontournable du jeu.",
    icon: "👑",
    xpRequired: 25000,
    conditionDescription: "Atteindre 25 000 XP (Niveau 6)",
  },
  {
    code: "EXPERT_ARZEKE",
    name: "Prince d'Arzèkè",
    category: "quiz",
    description: "Score parfait obtenu sur le grand marché international.",
    icon: "🪙",
    xpRequired: 1000,
    conditionDescription: "100% de bonnes réponses sur le quiz Marché Arzèkè",
  },
  {
    code: "CHAMPION_WAGASHI",
    name: "Connaisseur du Wagashi",
    category: "special",
    description: "Toutes les subtilités de la gastronomie du Borgou maîtrisées.",
    icon: "🧀",
    xpRequired: 1200,
    conditionDescription: "Réussir 3 parties en catégorie Gastronomie",
  },
  {
    code: "FLAMME_KOBOUROU",
    name: "Flamme du Borgou",
    category: "streak",
    description: "Une fidélité sans faille à la cité des Kobourou.",
    icon: "🔥",
    xpRequired: 500,
    conditionDescription: "Jouer 5 jours consécutifs (streak)",
  },
];

export function getLevelFromXP(xp: number): KoburouLevel {
  for (let i = KOBUROU_LEVELS.length - 1; i >= 0; i--) {
    if (xp >= KOBUROU_LEVELS[i].minXp) {
      return KOBUROU_LEVELS[i].level;
    }
  }
  return "Visiteur";
}

export function checkUnlockedBadges(profile: UserProfile): GameBadge[] {
  return ALL_BADGES.filter((badge) => {
    if (badge.category === "level") {
      return profile.xp >= badge.xpRequired;
    }
    if (badge.code === "FLAMME_KOBOUROU") {
      return profile.streak_days >= 5;
    }
    // Pour les autres badges spécifiques
    return profile.xp >= badge.xpRequired;
  });
}
