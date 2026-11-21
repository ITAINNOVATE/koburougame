export type UserRole = "super_admin" | "editorial_admin" | "moderator" | "player";

export type KoburouLevel = 
  | "Visiteur"
  | "Découvreur"
  | "Explorateur"
  | "Ambassadeur"
  | "Maître Kobourou"
  | "Légende Kobourou";

export interface LevelThreshold {
  level: KoburouLevel;
  levelNumber: number;
  minXp: number;
  badgeName: string;
  description: string;
  iconName: string;
}

export const KOBUROU_LEVELS: LevelThreshold[] = [
  {
    level: "Visiteur",
    levelNumber: 1,
    minXp: 0,
    badgeName: "Passeport Kobourou",
    description: "Premiers pas dans la cité des Kobourou",
    iconName: "Compass",
  },
  {
    level: "Découvreur",
    levelNumber: 2,
    minXp: 500,
    badgeName: "Curieux de Parakou",
    description: "La ville commence à vous révéler ses secrets",
    iconName: "MapPin",
  },
  {
    level: "Explorateur",
    levelNumber: 3,
    minXp: 1500,
    badgeName: "Pisteur des Traditions",
    description: "Vous sillonnez ruelles et monuments avec aisance",
    iconName: "Search",
  },
  {
    level: "Ambassadeur",
    levelNumber: 4,
    minXp: 4000,
    badgeName: "Fierté du Borgou",
    description: "Porte-voix émérite de l'histoire et des saveurs locales",
    iconName: "Award",
  },
  {
    level: "Maître Kobourou",
    levelNumber: 5,
    minXp: 10000,
    badgeName: "Gardien de la Cité",
    description: "Connaissance pointue des rois, arts et mystères de la ville",
    iconName: "ShieldCheck",
  },
  {
    level: "Légende Kobourou",
    levelNumber: 6,
    minXp: 25000,
    badgeName: "Étoile Suprême de Parakou",
    description: "L'encyclopédie vivante et l'élite incontournable du jeu",
    iconName: "Crown",
  },
];

export const PARAKOU_DISTRICTS = [
  "Albarika",
  "Banikanni",
  "Zongo",
  "Titirou",
  "Ladji Farani",
  "Guéma",
  "Kpébié",
  "Madina",
  "Gah",
  "Dépôt",
  "Bakpérou",
  "Tourou",
  "Amawignon",
  "Wansirou",
  "Baparape",
  "Arafat",
] as const;

export type ParakouDistrict = (typeof PARAKOU_DISTRICTS)[number];

export interface UserProfile {
  id: string;
  email: string;
  username: string;
  full_name?: string;
  avatar_url?: string;
  role: UserRole;
  xp: number;
  level: KoburouLevel;
  district?: ParakouDistrict | string;
  school_or_org?: string;
  streak_days: number;
  games_played: number;
  total_victories: number;
  created_at: string;
  updated_at: string;
}

export interface QuizCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  question_count?: number;
  is_active: boolean;
}

export type QuestionDifficulty = "facile" | "moyen" | "difficile" | "expert";

export interface QuestionOption {
  id: string;
  option_text: string;
}

export interface QuestionClient {
  id: string;
  category_id: string;
  difficulty: QuestionDifficulty;
  question_text: string;
  time_limit_seconds: number;
  options: QuestionOption[];
}

export interface QuizSessionResult {
  session_id: string;
  score: number;
  xp_earned: number;
  total_questions: number;
  correct_count: number;
  accuracy_rate: number;
  time_spent_seconds: number;
  new_badges: string[];
  new_level?: KoburouLevel;
}

export interface ParakouLocation {
  id: string;
  name: string;
  slug: string;
  category: "monument" | "culture" | "histoire" | "gastronomie" | "nature" | "artisanat";
  description: string;
  latitude: number;
  longitude: number;
  address: string;
  image_url: string;
  qr_code_key: string;
  riddle_hint?: string;
  points_reward: number;
  is_verified: boolean;
}

export interface MysteryPhoto {
  id: string;
  title: string;
  description: string;
  image_url: string;
  category: string;
  hints: string[];
  points_base: number;
}
