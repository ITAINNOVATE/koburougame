import { QuizCategory, QuestionDifficulty } from "@/types";

export interface ServerQuestion {
  id: string;
  categorySlug: string;
  difficulty: QuestionDifficulty;
  questionText: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
  }[];
  explanation: string;
  timeLimitSeconds: number;
  basePoints: number;
  resourceId?: string;
  sourceReference?: string;
  mediaUrl?: string;
}

export const QUIZ_CATEGORIES: QuizCategory[] = [
  {
    id: "c-histoire",
    slug: "histoire-royaumes",
    name: "Histoire & Royaumes",
    description: "Légendes fondatrices, lignée des Akpaki et origines de la cité des Kobourou.",
    icon: "Crown",
    color: "#064E3B",
    question_count: 6,
    is_active: true,
  },
  {
    id: "c-monuments",
    slug: "monuments-lieux",
    name: "Monuments & Lieux",
    description: "Du Monument Kobourou au Musée de plein air et à la gare ferroviaire.",
    icon: "MapPin",
    color: "#D97706",
    question_count: 6,
    is_active: true,
  },
  {
    id: "c-economie",
    slug: "marche-arzeke",
    name: "Marché Arzèkè & Économie",
    description: "Le grand carrefour commercial du Nord-Bénin et les échanges régionaux.",
    icon: "Coins",
    color: "#059669",
    question_count: 5,
    is_active: true,
  },
  {
    id: "c-gastronomie",
    slug: "gastronomie",
    name: "Gastronomie du Borgou",
    description: "Wagashi frit, koba, télibo, igname pilée et délices des marchés parakois.",
    icon: "Utensils",
    color: "#EA580C",
    question_count: 5,
    is_active: true,
  },
  {
    id: "c-langues",
    slug: "langues-expressions",
    name: "Langues & Expressions",
    description: "Savoirs populaires en langues Baatonu, Dendi, Peule et Yoruba de Parakou.",
    icon: "BookOpen",
    color: "#4338CA",
    question_count: 5,
    is_active: true,
  },
];

export const QUESTIONS_DATABASE: ServerQuestion[] = [
  // 1. HISTOIRE & ROYAUMES
  {
    id: "q-hist-1",
    categorySlug: "histoire-royaumes",
    difficulty: "facile",
    questionText: "Que signifie traditionnellement l'expression dont est issu le nom de « Parakou » ?",
    options: [
      { id: "opt-h1-1", text: "« Para-kourou », signifiant la ville de tout le monde ou le carrefour hospitalier", isCorrect: true },
      { id: "opt-h1-2", text: "La colline où poussent les grands baobabs sauvages", isCorrect: false },
      { id: "opt-h1-3", text: "Le campement des braves guerriers de l'Alibori", isCorrect: false },
      { id: "opt-h1-4", text: "Le fleuve aux eaux limpides et poissonneuses", isCorrect: false },
    ],
    explanation: "Selon la tradition orale, Parakou dérive de « Para-kourou », ce qui traduit l'hospitalité légendaire d'une cité marchande ouverte où convergent voyageurs et marchands de tous horizons.",
    timeLimitSeconds: 20,
    basePoints: 50,
  },
  {
    id: "q-hist-2",
    categorySlug: "histoire-royaumes",
    difficulty: "moyen",
    questionText: "Quel est le titre traditionnel porté par le souverain coutumier suprême de Parakou ?",
    options: [
      { id: "opt-h2-1", text: "L'Akpaki de Parakou", isCorrect: true },
      { id: "opt-h2-2", text: "Le Sinaboko de Nikki", isCorrect: false },
      { id: "opt-h2-3", text: "Le Djaouro de Zongo", isCorrect: false },
      { id: "opt-h2-4", text: "Le Mogho Naaba", isCorrect: false },
    ],
    explanation: "L'Akpaki de Parakou est l'autorité traditionnelle et coutumière séculaire, gardien du trône des Kobourou et des rituels ancestraux de la cité.",
    timeLimitSeconds: 20,
    basePoints: 75,
  },
  {
    id: "q-hist-3",
    categorySlug: "histoire-royaumes",
    difficulty: "moyen",
    questionText: "Dans quel quartier historique se trouve traditionnellement le Palais royal de l'Akpaki de Parakou ?",
    options: [
      { id: "opt-h3-1", text: "Komiguéa / Kobourou", isCorrect: true },
      { id: "opt-h3-2", text: "Banikanni", isCorrect: false },
      { id: "opt-h3-3", text: "Albarika", isCorrect: false },
      { id: "opt-h3-4", text: "Tourou", isCorrect: false },
    ],
    explanation: "Le siège royal coutumier de l'Akpaki est situé à Komiguéa/Kobourou, quartier berceau historique des traditions de Parakou.",
    timeLimitSeconds: 20,
    basePoints: 75,
  },
  {
    id: "q-hist-4",
    categorySlug: "histoire-royaumes",
    difficulty: "difficile",
    questionText: "Quelle grande fête traditionnelle du Borgou célèbre avec faste la culture équestre et rassemble cavaliers et dignitaires à Parakou et Nikki ?",
    options: [
      { id: "opt-h4-1", text: "La fête de la Gaani", isCorrect: true },
      { id: "opt-h4-2", text: "La fête du Nonvitcha", isCorrect: false },
      { id: "opt-h4-3", text: "La fête des ignames de Savalou", isCorrect: false },
      { id: "opt-h4-4", text: "Le festival Vodun Days", isCorrect: false },
    ],
    explanation: "La Gaani est la grande fête culturelle et identitaire des peuples Baatonu et Boo, marquée par d'éblouissantes parades de cavaliers parés d'étoffes royales.",
    timeLimitSeconds: 25,
    basePoints: 100,
  },
  {
    id: "q-hist-5",
    categorySlug: "histoire-royaumes",
    difficulty: "expert",
    questionText: "Quel célèbre héros national et chef de résistance anticoloniale du Nord-Bénin a marqué l'histoire de la région du Borgou au début du XXe siècle ?",
    options: [
      { id: "opt-h5-1", text: "Bio Guerra", isCorrect: true },
      { id: "opt-h5-2", text: "Béhanzin", isCorrect: false },
      { id: "opt-h5-3", text: "Kaba", isCorrect: false },
      { id: "opt-h5-4", text: "Toffa 1er", isCorrect: false },
    ],
    explanation: "Bio Guerra (de son vrai nom Gbassidji) est le héros légendaire de la résistance bariba du Borgou, symbole éternel de courage et de refus de la domination.",
    timeLimitSeconds: 25,
    basePoints: 125,
  },

  // 2. MONUMENTS & LIEUX
  {
    id: "q-mon-1",
    categorySlug: "monuments-lieux",
    difficulty: "facile",
    questionText: "Que symbolise la stèle du Monument Kobourou située au carrefour névralgique de Parakou ?",
    options: [
      { id: "opt-m1-1", text: "L'union, la solidarité et la concorde entre tous les peuples de la cité", isCorrect: true },
      { id: "opt-m1-2", text: "Une balise maritime historique", isCorrect: false },
      { id: "opt-m1-3", text: "La commémoration d'un forage pétrolier", isCorrect: false },
      { id: "opt-m1-4", text: "L'hommage exclusif à un navigateur portugais", isCorrect: false },
    ],
    explanation: "Le Monument Kobourou avec ses pointes tournées vers le ciel incarne les forces vives, la concorde et la protection fraternelle accordée à tous les habitants de Parakou.",
    timeLimitSeconds: 20,
    basePoints: 50,
  },
  {
    id: "q-mon-2",
    categorySlug: "monuments-lieux",
    difficulty: "moyen",
    questionText: "Quelle est la particularité du Musée de Plein Air de Parakou situé en zone résidentielle ?",
    options: [
      { id: "opt-m2-1", text: "Il reconstitue grandeur nature les habitats traditionnels des peuples du Bénin dans un parc boisé", isCorrect: true },
      { id: "opt-m2-2", text: "C'est un musée entièrement sous-marin", isCorrect: false },
      { id: "opt-m2-3", text: "Il est consacré exclusivement aux avions civils", isCorrect: false },
      { id: "opt-m2-4", text: "Il expose uniquement des timbres postaux", isCorrect: false },
    ],
    explanation: "Le Musée de Plein Air de Parakou propose une immersion dans des concessions traditionnelles grandeur nature (habitats baatonu, fon, peul, dendi) entourées de végétation préservée.",
    timeLimitSeconds: 20,
    basePoints: 75,
  },
  {
    id: "q-mon-3",
    categorySlug: "monuments-lieux",
    difficulty: "moyen",
    questionText: "Quel quartier de Parakou doit son nom à l'implantation historique de la gare et des dépôts ferroviaires de l'OCBN ?",
    options: [
      { id: "opt-m3-1", text: "Le quartier Dépôt", isCorrect: true },
      { id: "opt-m3-2", text: "Le quartier Titirou", isCorrect: false },
      { id: "opt-m3-3", text: "Le quartier Madina", isCorrect: false },
      { id: "opt-m3-4", text: "Le quartier Guéma", isCorrect: false },
    ],
    explanation: "Le quartier Dépôt est né et s'est développé autour de la gare terminus historique et des ateliers techniques du chemin de fer reliant Cotonou à Parakou.",
    timeLimitSeconds: 20,
    basePoints: 75,
  },
  {
    id: "q-mon-4",
    categorySlug: "monuments-lieux",
    difficulty: "difficile",
    questionText: "Quelle grande université publique renommée a son campus principal établi dans la ville de Parakou ?",
    options: [
      { id: "opt-m4-1", text: "L'Université de Parakou (UP)", isCorrect: true },
      { id: "opt-m4-2", text: "L'Université d'Abomey-Calavi", isCorrect: false },
      { id: "opt-m4-3", text: "L'Université Nationale des Sciences de Porto-Novo", isCorrect: false },
      { id: "opt-m4-4", text: "L'Université de Natitingou", isCorrect: false },
    ],
    explanation: "Créée au début des années 2000, l'Université de Parakou (UP) est le grand pôle universitaire du septentrion béninois, formant des milliers d'étudiants chaque année.",
    timeLimitSeconds: 20,
    basePoints: 75,
  },

  // 3. MARCHÉ ARZÈKÈ & ÉCONOMIE
  {
    id: "q-eco-1",
    categorySlug: "marche-arzeke",
    difficulty: "facile",
    questionText: "Quelle est la signification du mot « Arzèkè » qui désigne le grand marché central de Parakou ?",
    options: [
      { id: "opt-e1-1", text: "La richesse, la fortune, la prospérité et la chance", isCorrect: true },
      { id: "opt-e1-2", text: "Le grand fleuve aux sables d'or", isCorrect: false },
      { id: "opt-e1-3", text: "Le repos du guerrier après la bataille", isCorrect: false },
      { id: "opt-e1-4", text: "La nuit des étoiles filantes", isCorrect: false },
    ],
    explanation: "D'origine dendi/haoussa, « Arzèkè » signifie la prospérité matérielle, l'abondance et la bonne fortune dans les affaires marchandes.",
    timeLimitSeconds: 20,
    basePoints: 50,
  },
  {
    id: "q-eco-2",
    categorySlug: "marche-arzeke",
    difficulty: "moyen",
    questionText: "Parakou est un carrefour stratégique pour le commerce transfrontalier avec quels grands pays voisins ?",
    options: [
      { id: "opt-e2-1", text: "Le Niger, le Nigéria et le Burkina Faso", isCorrect: true },
      { id: "opt-e2-2", text: "Le Cameroun et le Tchad uniquement", isCorrect: false },
      { id: "opt-e2-3", text: "Le Gabon et la Guinée équatoriale", isCorrect: false },
      { id: "opt-e2-4", text: "Le Sénégal et la Mauritanie", isCorrect: false },
    ],
    explanation: "Située sur la Route Nationale Inter-États 2 (RNIE 2), Parakou est le pivot logistique incontournable entre le port de Cotonou et les marchés du Niger et du Nigéria.",
    timeLimitSeconds: 20,
    basePoints: 75,
  },
  {
    id: "q-eco-3",
    categorySlug: "marche-arzeke",
    difficulty: "moyen",
    questionText: "Quelle filière agricole phare fait de la région de Parakou et du Borgou le poumon industriel du Bénin ?",
    options: [
      { id: "opt-e3-1", text: "Le coton (l'or blanc)", isCorrect: true },
      { id: "opt-e3-2", text: "La canne à sucre de mangrove", isCorrect: false },
      { id: "opt-e3-3", text: "Le thé noir des montagnes", isCorrect: false },
      { id: "opt-e3-4", text: "Le caoutchouc d'Amazonie", isCorrect: false },
    ],
    explanation: "Le Borgou est historiquement le premier bassin cotonnier du Bénin. Parakou abrite des usines d'égrenage de coton et des unités de transformation textile.",
    timeLimitSeconds: 20,
    basePoints: 75,
  },

  // 4. GASTRONOMIE DU BORGOU
  {
    id: "q-gas-1",
    categorySlug: "gastronomie",
    difficulty: "facile",
    questionText: "Quel célèbre fromage local, réputé pour sa texture ferme et sa croûte rouge naturelle, est emblématique de Parakou ?",
    options: [
      { id: "opt-g1-1", text: "Le Wagashi (fromage traditionnel peul)", isCorrect: true },
      { id: "opt-g1-2", text: "Le Camembert du Borgou", isCorrect: false },
      { id: "opt-g1-3", text: "Le Roquefort de savane", isCorrect: false },
      { id: "opt-g1-4", text: "Le Gouda de Komiguéa", isCorrect: false },
    ],
    explanation: "Le Wagashi est produit à partir de lait de vache frais caillé au jus végétal de calotropis procera. Il est couramment frit et accompagné d'une sauce pimentée savoureuse.",
    timeLimitSeconds: 20,
    basePoints: 50,
  },
  {
    id: "q-gas-2",
    categorySlug: "gastronomie",
    difficulty: "moyen",
    questionText: "Quel plat emblématique à base de tubercules pilés au mortier et servi avec une sauce arachide ou gombo fait la réputation de Parakou ?",
    options: [
      { id: "opt-g2-1", text: "L'igname pilée (Agoun)", isCorrect: true },
      { id: "opt-g2-2", text: "L'attieké d'Abidjan", isCorrect: false },
      { id: "opt-g2-3", text: "Le couscous de blé dur", isCorrect: false },
      { id: "opt-g2-4", text: "La polenta de maïs doux", isCorrect: false },
    ],
    explanation: "L'igname pilée du Borgou est réputée dans tout le Bénin pour sa texture onctueuse et blanche, pilée traditionnellement avec vigueur et servie bien chaude.",
    timeLimitSeconds: 20,
    basePoints: 75,
  },
  {
    id: "q-gas-3",
    categorySlug: "gastronomie",
    difficulty: "moyen",
    questionText: "Qu'appelle-t-on le « Koba » dans la gastronomie locale de Parakou et du septentrion béninois ?",
    options: [
      { id: "opt-g3-1", text: "Une pâte noire traditionnelle obtenue à base de farine de cossettes d'igname séchées", isCorrect: true },
      { id: "opt-g3-2", text: "Une variété de mangue sauvage greffée", isCorrect: false },
      { id: "opt-g3-3", text: "Un poisson d'eau douce séché au soleil", isCorrect: false },
      { id: "opt-g3-4", text: "Un thé infusé à la citronnelle", isCorrect: false },
    ],
    explanation: "Le Koba (ou Télibo) est confectionné à partir de cossettes d'ignames soigneusement séchées et moulues, donnant une pâte foncée très nutritive et appréciée.",
    timeLimitSeconds: 20,
    basePoints: 75,
  },

  // 5. LANGUES & EXPRESSIONS
  {
    id: "q-lan-1",
    categorySlug: "langues-expressions",
    difficulty: "facile",
    questionText: "Quelles sont les deux langues locales historiquement les plus parlées au quotidien dans la ville de Parakou ?",
    options: [
      { id: "opt-l1-1", text: "Le Baatonu (bariba) et le Dendi", isCorrect: true },
      { id: "opt-l1-2", text: "Le Wolof et le Lingala", isCorrect: false },
      { id: "opt-l1-3", text: "L'Espagnol et le Swahili", isCorrect: false },
      { id: "opt-l1-4", text: "Le Bambara et le Créole", isCorrect: false },
    ],
    explanation: "Parakou est une cité cosmopolite où le Baatonu (langue du royaume) et le Dendi (langue marchande séculaire) constituent les langues véhiculaires majeures aux côtés du Peul et du Yoruba.",
    timeLimitSeconds: 20,
    basePoints: 50,
  },
  {
    id: "q-lan-2",
    categorySlug: "langues-expressions",
    difficulty: "moyen",
    questionText: "Comment salue-t-on traditionnellement pour dire « Bonjour » ou « Comment ça va ? » en langue Dendi à Parakou ?",
    options: [
      { id: "opt-l2-1", text: "« Matin ni ? » ou « Ay ni watey »", isCorrect: true },
      { id: "opt-l2-2", text: "« Jambo bwana »", isCorrect: false },
      { id: "opt-l2-3", text: "« Namaste »", isCorrect: false },
      { id: "opt-l2-4", text: "« Bawo ni »", isCorrect: false },
    ],
    explanation: "En Dendi, la salutation courante du matin à Parakou est « Ay ni watey » ou « Matin ni ? », témoignant de la courtoisie chaleureuse des habitants.",
    timeLimitSeconds: 20,
    basePoints: 75,
  },
];

export function getClientQuestionsForCategory(categorySlug: string) {
  const questions = QUESTIONS_DATABASE.filter((q) => q.categorySlug === categorySlug);
  // Never expose isCorrect to the client payload!
  return questions.map((q) => ({
    id: q.id,
    categorySlug: q.categorySlug,
    difficulty: q.difficulty,
    questionText: q.questionText,
    timeLimitSeconds: q.timeLimitSeconds,
    basePoints: q.basePoints,
    options: q.options.map((opt) => ({
      id: opt.id,
      text: opt.text,
    })),
  }));
}
