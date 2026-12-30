import { ParakouLocation } from "@/types";

export interface ExplorePlace extends ParakouLocation {
  districtName: string;
  riddleAnswerKeywords: string[];
  historicalFact: string;
  missionTitle: string;
  missionObjective: string;
  missionDifficulty: "facile" | "moyen" | "difficile";
  sourceCredit: string;
}

export interface ExplorationCircuit {
  id: string;
  title: string;
  subtitle: string;
  locationIds: string[];
  bonusXp: number;
  badgeLabel: string;
}

export const PARAKOU_LOCATIONS: ExplorePlace[] = [
  {
    id: "loc-01",
    name: "Place Bio Guéra",
    slug: "place-bio-guera",
    category: "monument",
    districtName: "Ladji Farani",
    description:
      "Espace mémoriel incontournable de Parakou dédié au héros national Bio Guéra (1856–1916), dominé par sa célèbre statue équestre blanche et son arc monumental.",
    historicalFact:
      "Érigée dans les années 1980 dans le quartier Ladji Farani, la statue a été réalisée par Sa Majesté Dorosunon, chef traditionnel de Gonmè (Pèrèrè).",
    latitude: 9.3372,
    longitude: 2.6174,
    address: "Quartier Ladji Farani, Parakou",
    image_url: "/images/mystery/place-bio-guera.webp",
    qr_code_key: "KOB-BIOGUERA-001",
    riddle_hint:
      "Je veille sur le quartier Ladji Farani sur mon cheval blanc cabré. Héros wassangari né à Gbaasi en 1856, quel lieu porte mon nom ?",
    riddleAnswerKeywords: ["place bio guera", "bio guera", "bio guerra", "statue bio guera"],
    points_reward: 150,
    is_verified: true,
    missionTitle: "Sur les traces du Héros National",
    missionObjective: "Rendez-vous à la Place Bio Guéra et validez votre présence par GPS ou Code QR.",
    missionDifficulty: "facile",
    sourceCredit: "Explore Parakou • Tourisme",
  },
  {
    id: "loc-02",
    name: "Musée Ethnographique et de Plein Air",
    slug: "musee-plein-air",
    category: "culture",
    districtName: "Route de Malanville",
    description:
      "Site patrimonial unique organisé en blocs de 9 cases rondes en terre et entouré d'un vaste jardin botanique abritant 563 objets ethnographiques inventoriés.",
    historicalFact:
      "Ouvert en 1968 sous l'impulsion de l'IRAD puis officiellement rouvert après rénovation le 28 juin 2004, à 1,5 km du centre-ville.",
    latitude: 9.3486,
    longitude: 2.6183,
    address: "Route de Malanville (1,5 km du centre), Parakou",
    image_url: "/images/mystery/musee-plein-air.webp",
    qr_code_key: "KOB-MUSEE-002",
    riddle_hint:
      "Organisé en blocs de 9 cases rondes et riche de 563 objets, j'ai rouvert le 28 juin 2004 route de Malanville. Qui suis-je ?",
    riddleAnswerKeywords: ["musee de plein air", "musee plein air", "musee ethnographique", "musee"],
    points_reward: 200,
    is_verified: true,
    missionTitle: "L'Architecte des 9 Cases Rondes",
    missionObjective: "Validez votre visite au Musée de Plein Air par proximité GPS ou Code QR.",
    missionDifficulty: "facile",
    sourceCredit: "Explore Parakou • Musée Ethnographique",
  },
  {
    id: "loc-03",
    name: "Palais Royal de Kobourou",
    slug: "palais-royal-akpaki",
    category: "histoire",
    districtName: "Sinaguruu",
    description:
      "Siège coutumier de la lignée des Akpaki, souverains politiques et administratifs du royaume de Parakou (Kɔrɔku Tem) fondé au XVIe siècle.",
    historicalFact:
      "Orné de fresques animales emblématiques (lion, crocodile, python), le palais incarne l'équilibre coutumier entre les Akpaki et les chefs de terre.",
    latitude: 9.3295,
    longitude: 2.6112,
    address: "Quartier Sinaguruu, Parakou",
    image_url: "/images/mystery/palais-royal.webp",
    qr_code_key: "KOB-PALAIS-003",
    riddle_hint:
      "Mes murs portent un lion, un crocodile et un python au quartier Sinaguruu. Je suis la demeure officielle des souverains Akpaki. Qui suis-je ?",
    riddleAnswerKeywords: ["palais royal", "palais akpaki", "palais kobourou", "akpaki", "sinaguruu"],
    points_reward: 250,
    is_verified: true,
    missionTitle: "Audience au Trône des Akpaki",
    missionObjective: "Découvrez l'histoire du royaume Kɔrɔku Tem et validez la mission du Palais Royal.",
    missionDifficulty: "moyen",
    sourceCredit: "Explore Parakou • Histoire & Royaumes",
  },
  {
    id: "loc-04",
    name: "Carrefour Hubert Maga (RNIE 2)",
    slug: "carrefour-hubert-maga",
    category: "monument",
    districtName: "Centre-Ville / RNIE 2",
    description:
      "Grand rond-point emblématique de la traversée 2×2 voies RNIE 2 de Parakou, honorant Coutoucou Hubert Maga, premier Président du Dahomey (Bénin), né à Parakou en 1916.",
    historicalFact:
      "Situé à 415 km au nord de Cotonou, cet axe structurant relie le littoral béninois au septentrion et au Sahel.",
    latitude: 9.3388,
    longitude: 2.6258,
    address: "Axe RNIE 2, Centre-Ville, Parakou",
    image_url: "/images/mystery/mairie-banner-3.jpg",
    qr_code_key: "KOB-MAGA-004",
    riddle_hint:
      "Au cœur de la grande voie RNIE 2 de Parakou, ma statue honore le premier président du pays à l'indépendance en 1960. Quel carrefour suis-je ?",
    riddleAnswerKeywords: ["hubert maga", "carrefour hubert maga", "maga", "rnie 2"],
    points_reward: 160,
    is_verified: true,
    missionTitle: "Sentinelle du Corridor RNIE 2",
    missionObjective: "Identifiez le carrefour présidentiel sur la grande artère de Parakou.",
    missionDifficulty: "facile",
    sourceCredit: "Mairie de Parakou • parakou.bj",
  },
  {
    id: "loc-05",
    name: "Marché Dépôt & Quartier Ferroviaire",
    slug: "marche-depot-parakou",
    category: "gastronomie",
    districtName: "Dépôt",
    description:
      "Marché historique et vivant implanté dans le quartier Dépôt, né autour du terminus du chemin de fer Cotonou–Parakou (OCBN) entre 1912 et 1934.",
    historicalFact:
      "Le prolongement du rail a propulsé Parakou au rang de carrefour logistique régional vers le Niger et le Borgou.",
    latitude: 9.3515,
    longitude: 2.6285,
    address: "Quartier Dépôt, Parakou",
    image_url: "/images/mystery/marche-depot-parakou.png",
    qr_code_key: "KOB-DEPOT-005",
    riddle_hint:
      "Je porte le nom du quartier né autour des entrepôts et du terminus ferroviaire OCBN entre 1912 et 1934. Quel marché suis-je ?",
    riddleAnswerKeywords: ["marche depot", "depot", "gare", "ocbn"],
    points_reward: 175,
    is_verified: true,
    missionTitle: "Escale des Marchands du Rail",
    missionObjective: "Explorez le quartier historique Dépôt et validez votre visite par GPS ou Code QR.",
    missionDifficulty: "moyen",
    sourceCredit: "Destination Parakou • tourisme.parakou.bj",
  },
  {
    id: "loc-06",
    name: "Musée de la Musique – IRSBAC-COM",
    slug: "musee-musique-irsbac",
    category: "culture",
    districtName: "Parakou Centre",
    description:
      "Espace culturel et patrimonial dédié à la conservation des tam-tams royaux, percussions et instruments traditionnels du Bénin et du Borgou.",
    historicalFact:
      "Référencé par Explore Parakou et Destination Parakou, il transmet aux jeunes générations la mémoire vivante des rythmes ancestraux.",
    latitude: 9.3442,
    longitude: 2.6228,
    address: "Parakou (IRSBAC-COM)",
    image_url: "/images/mystery/tamtam-parakou.jpg",
    qr_code_key: "KOB-IRSBAC-006",
    riddle_hint:
      "Je conserve tam-tams, calebasses et instruments rituels du Bénin à Parakou sous le sigle IRSBAC-COM. Qui suis-je ?",
    riddleAnswerKeywords: ["musee de la musique", "irsbac", "irsbac com", "musique", "tam tam"],
    points_reward: 220,
    is_verified: true,
    missionTitle: "Gardien des Rythmes du Borgou",
    missionObjective: "Percez le secret des instruments sacrés du Musée de la Musique IRSBAC-COM.",
    missionDifficulty: "difficile",
    sourceCredit: "Destination Parakou • tourisme.parakou.bj",
  },
  {
    id: "loc-07",
    name: "Grand Marché International Arzèkè",
    slug: "grand-marche-arzeke",
    category: "gastronomie",
    districtName: "Baparapé",
    description:
      "Deuxième plus grand marché à ciel ouvert du Bénin après Dantokpa (10 530 m², plus de 1 700 places), temple du Wagashi, des épices et des pagnes tissés Tako et Kanvo.",
    historicalFact:
      "Ancienne cour des caravaniers dite « Marché en commun », il a été modernisé avec l'AFD dès 1996 et inauguré en juillet 1997.",
    latitude: 9.3400,
    longitude: 2.6247,
    address: "Quartier Baparapé, Parakou",
    image_url: "/images/mystery/wagashi-parakou.jpg",
    qr_code_key: "KOB-ARZEKE-007",
    riddle_hint:
      "Inauguré en juillet 1997 à Baparapé sur 10 530 m², je suis le 2e marché du Bénin et le royaume du Wagashi. Quel est mon nom ?",
    riddleAnswerKeywords: ["arzeke", "marche arzeke", "grand marche arzeke", "baparape"],
    points_reward: 180,
    is_verified: true,
    missionTitle: "Défi du Grand Marché Arzèkè",
    missionObjective: "Validez votre passage au cœur économique de Parakou (Baparapé).",
    missionDifficulty: "facile",
    sourceCredit: "Explore Parakou • Marché Arzèkè",
  },
  {
    id: "loc-08",
    name: "Ferme Agro-touristique de Sokounon",
    slug: "ferme-sokounon",
    category: "nature",
    districtName: "Périphérie de Parakou",
    description:
      "Domaine vert et agro-touristique boisé mis à l'honneur par Destination Parakou, célébrant la richesse agricole et écologique du Borgou.",
    historicalFact:
      "Lieu d'initiation nature et détente prisé des familles et visiteurs souhaitant découvrir le visage verdoyant de Parakou.",
    latitude: 9.3645,
    longitude: 2.6062,
    address: "Périphérie de Parakou",
    image_url: "/images/mystery/ferme-sokounon.png",
    qr_code_key: "KOB-SOKOUNON-008",
    riddle_hint:
      "Site vert et agro-touristique ombragé référencé sur Destination Parakou, mon nom commence par « Ferme de So... ». Qui suis-je ?",
    riddleAnswerKeywords: ["sokounon", "ferme sokounon", "ferme de sokounon"],
    points_reward: 200,
    is_verified: true,
    missionTitle: "Éco-Exploration à Sokounon",
    missionObjective: "Complétez la mission nature en périphérie verte de Parakou.",
    missionDifficulty: "moyen",
    sourceCredit: "Destination Parakou • tourisme.parakou.bj",
  },
];

export const EXPLORATION_CIRCUITS: ExplorationCircuit[] = [
  {
    id: "circuit-memoire",
    title: "Parcours Mémoire & Résistance",
    subtitle: "Place Bio Guéra + Carrefour Hubert Maga",
    locationIds: ["loc-01", "loc-04"],
    bonusXp: 250,
    badgeLabel: "Gardien de la Mémoire",
  },
  {
    id: "circuit-patrimoine",
    title: "Circuit Royal & Patrimoine Vivant",
    subtitle: "Palais Royal de Kobourou + Musée de Plein Air + Musée IRSBAC-COM",
    locationIds: ["loc-02", "loc-03", "loc-06"],
    bonusXp: 400,
    badgeLabel: "Ambassadeur du Borgou",
  },
  {
    id: "circuit-marches",
    title: "Route des Marchés & du Terroir",
    subtitle: "Grand Marché Arzèkè + Marché Dépôt + Ferme de Sokounon",
    locationIds: ["loc-05", "loc-07", "loc-08"],
    bonusXp: 350,
    badgeLabel: "Pisteur d'Arzèkè",
  },
];

// Calcul de la distance géodésique (Formule Haversine) en mètres
export function calculateDistanceMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371e3; // Rayon terrestre en mètres
  const phi1 = (lat1 * Math.PI) / 180;
  const phi2 = (lat2 * Math.PI) / 180;
  const deltaPhi = ((lat2 - lat1) * Math.PI) / 180;
  const deltaLambda = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c);
}
