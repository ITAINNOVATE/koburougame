import { QUESTIONS_DATABASE, ServerQuestion } from "@/lib/quiz/questions-data";

export interface DuelPlayer {
  id: string;
  username: string;
  avatar_url: string;
  district: string;
  score: number;
  isReady: boolean;
  hasAnsweredCurrent: boolean;
  selectedOptionId?: string;
}

export interface LiveDuel {
  id: string;
  inviteCode: string;
  status: "waiting" | "active" | "finished";
  categoryName: string;
  creator: DuelPlayer;
  opponent: DuelPlayer | null;
  questions: {
    id: string;
    questionText: string;
    timeLimitSeconds: number;
    basePoints: number;
    explanation: string;
    options: { id: string; text: string; isCorrect: boolean }[];
  }[];
  currentQuestionIndex: number;
  winnerId: string | null;
  createdAt: string;
}

// Magasin en mémoire des duels actifs (partagé sur le serveur) avec purge automatique anti-fuite RAM
export const ACTIVE_DUELS: Map<string, LiveDuel> = new Map();
const DUEL_TTL_MS = 60 * 60 * 1000; // 1 heure
const MAX_ACTIVE_DUELS = 200;

function pruneExpiredDuels() {
  const now = Date.now();
  for (const [id, duel] of ACTIVE_DUELS.entries()) {
    const age = now - new Date(duel.createdAt).getTime();
    if (age > DUEL_TTL_MS) {
      ACTIVE_DUELS.delete(id);
    }
  }
  while (ACTIVE_DUELS.size > MAX_ACTIVE_DUELS) {
    const oldestKey = ACTIVE_DUELS.keys().next().value;
    if (!oldestKey) break;
    ACTIVE_DUELS.delete(oldestKey);
  }
}

// Générateur de code à 6 caractères (ex: KOB-742)
export function generateInviteCode(): string {
  const digits = Math.floor(100 + Math.random() * 900);
  return `KOB-${digits}`;
}

// Création d'une nouvelle partie de duel
export function createDuel(creator: {
  id: string;
  username: string;
  avatar_url: string;
  district: string;
}): LiveDuel {
  pruneExpiredDuels();
  const duelId = `duel-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const inviteCode = generateInviteCode();

  // Sélection de 4 questions variées sur Parakou avec options mélangées
  const shuffled = [...QUESTIONS_DATABASE].sort(() => 0.5 - Math.random());
  const selectedQuestions = shuffled.slice(0, 4).map((q) => ({
    ...q,
    options: [...q.options].sort(() => 0.5 - Math.random()),
  }));

  const duel: LiveDuel = {
    id: duelId,
    inviteCode,
    status: "waiting",
    categoryName: "Grand Défi Parakois",
    creator: {
      ...creator,
      score: 0,
      isReady: true,
      hasAnsweredCurrent: false,
    },
    opponent: null,
    questions: selectedQuestions,
    currentQuestionIndex: 0,
    winnerId: null,
    createdAt: new Date().toISOString(),
  };

  ACTIVE_DUELS.set(duelId, duel);
  return duel;
}

// Rejoindre un duel existant par code
export function joinDuelByCode(
  code: string,
  player: {
    id: string;
    username: string;
    avatar_url: string;
    district: string;
  }
): LiveDuel | null {
  const upperCode = code.trim().toUpperCase();

  for (const duel of ACTIVE_DUELS.values()) {
    if (duel.inviteCode.toUpperCase() === upperCode && !duel.opponent && duel.status === "waiting") {
      duel.opponent = {
        ...player,
        score: 0,
        isReady: true,
        hasAnsweredCurrent: false,
      };
      duel.status = "active";
      return duel;
    }
  }

  return null;
}

// Matchmaking aléatoire
export function findOrCreateRandomDuel(player: {
  id: string;
  username: string;
  avatar_url: string;
  district: string;
}): LiveDuel {
  // Chercher un salon en attente créé par un autre joueur
  for (const duel of ACTIVE_DUELS.values()) {
    if (duel.status === "waiting" && !duel.opponent && duel.creator.id !== player.id) {
      duel.opponent = {
        ...player,
        score: 0,
        isReady: true,
        hasAnsweredCurrent: false,
      };
      duel.status = "active";
      return duel;
    }
  }

  // Si aucun en attente, créer un salon avec un challenger IA/virtuel de Parakou en cas de solo
  const newDuel = createDuel(player);

  // Simuler l'arrivée d'un adversaire représentatif d'un autre quartier après un délai
  setTimeout(() => {
    if (newDuel.status === "waiting" && !newDuel.opponent) {
      newDuel.opponent = {
        id: "challenger-parakou-banikanni",
        username: "BioChallenger229",
        avatar_url: "reine-kobourou",
        district: player.district === "Albarika" ? "Banikanni" : "Albarika",
        score: 0,
        isReady: true,
        hasAnsweredCurrent: false,
      };
      newDuel.status = "active";
    }
  }, 1500);

  return newDuel;
}

// Obtenir l'état d'un duel expurgé des bonnes réponses pour le client
export function getClientDuelState(duel: LiveDuel, currentUserId: string) {
  const currentQ = duel.questions[duel.currentQuestionIndex];

  return {
    id: duel.id,
    inviteCode: duel.inviteCode,
    status: duel.status,
    categoryName: duel.categoryName,
    creator: {
      id: duel.creator.id,
      username: duel.creator.username,
      avatar_url: duel.creator.avatar_url,
      district: duel.creator.district,
      score: duel.creator.score,
      hasAnswered: duel.creator.hasAnsweredCurrent,
    },
    opponent: duel.opponent
      ? {
          id: duel.opponent.id,
          username: duel.opponent.username,
          avatar_url: duel.opponent.avatar_url,
          district: duel.opponent.district,
          score: duel.opponent.score,
          hasAnswered: duel.opponent.hasAnsweredCurrent,
        }
      : null,
    currentQuestionIndex: duel.currentQuestionIndex,
    totalQuestions: duel.questions.length,
    currentQuestion: currentQ
      ? {
          id: currentQ.id,
          questionText: currentQ.questionText,
          timeLimitSeconds: currentQ.timeLimitSeconds,
          basePoints: currentQ.basePoints,
          options: currentQ.options.map((o) => ({ id: o.id, text: o.text })),
        }
      : null,
    winnerId: duel.winnerId,
  };
}
