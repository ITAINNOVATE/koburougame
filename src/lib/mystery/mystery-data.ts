export interface MysteryChallenge {
  id: string;
  title: string;
  category: "monument" | "lieu" | "culture" | "patrimoine";
  imageUrl: string;
  acceptedAnswers: string[];
  description: string;
  historicalContext: string;
  hints: string[];
  basePoints: number;
}

export const MYSTERY_CHALLENGES: MysteryChallenge[] = [
  {
    id: "myst-01",
    title: "La Sentinelle des Carrefours",
    category: "monument",
    imageUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1000&q=80",
    acceptedAnswers: ["monument kobourou", "kobourou", "stele kobourou", "monument"],
    description: "Le symbole le plus emblématique de la concorde et de l'union des peuples à Parakou.",
    historicalContext: "Inauguré au croisement stratégique de la RNIE 2, il accueille tous les voyageurs entrant dans le Borgou.",
    hints: [
      "Indice 1 : Je me situe au carrefour le plus célèbre de la ville.",
      "Indice 2 : Mes formes rappellent trois flèches unies dressées vers le ciel.",
      "Indice 3 : Mon nom est le patronyme même de notre jeu et de la cité.",
    ],
    basePoints: 250,
  },
  {
    id: "myst-02",
    title: "Le Cœur Battant du Commerce",
    category: "lieu",
    imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
    acceptedAnswers: ["marche arzeke", "arzeke", "grand marche", "marche"],
    description: "Le grand marché international couvert qui anime la vie économique régionale.",
    historicalContext: "Carrefour historique où convergent caravanes et commerçants du Bénin, du Niger et du Nigéria.",
    hints: [
      "Indice 1 : Mon nom est un mot d'origine dendi/haoussa signifiant la fortune et la chance.",
      "Indice 2 : On y trouve le meilleur Wagashi frais et des épices uniques au petit matin.",
      "Indice 3 : C'est le plus grand marché couvert du septentrion béninois.",
    ],
    basePoints: 250,
  },
  {
    id: "myst-03",
    title: "L'Habitat Ancestral en Banco",
    category: "culture",
    imageUrl: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=1000&q=80",
    acceptedAnswers: ["musee de plein air", "musee plein air", "musee", "cases traditionnelles"],
    description: "Un village reconstitué sous les grands arbres préservant l'architecture en terre battue.",
    historicalContext: "Il regroupe les habitats traditionnels des peuples Baatonu, Peul, Fon et Dendi.",
    hints: [
      "Indice 1 : Je suis situé dans le quartier Résidentiel de Parakou.",
      "Indice 2 : Mes toits de chaume et mes greniers à mil ne craignent pas le temps.",
      "Indice 3 : C'est un musée sans murs clos, en plein air.",
    ],
    basePoints: 250,
  },
  {
    id: "myst-04",
    title: "Les Voies de l'Essor Économique",
    category: "patrimoine",
    imageUrl: "https://images.unsplash.com/photo-1541427468627-a89a96e5ca1d?auto=format&fit=crop&w=1000&q=80",
    acceptedAnswers: ["gare ferroviaire", "gare ocbn", "gare de parakou", "gare", "rails"],
    description: "Le terminus de l'ancienne ligne ferroviaire reliant Cotonou au grand Nord.",
    historicalContext: "C'est l'arrivée du chemin de fer dans les années 1930 qui a propulsé Parakou au rang de capitale marchande.",
    hints: [
      "Indice 1 : Un quartier entier de Parakou porte le nom de mes entrepôts.",
      "Indice 2 : L'OCBN y faisait circuler ses locomotives et wagons de marchandises.",
      "Indice 3 : Mes rails ont relié l'océan Atlantique à la porte du Sahel.",
    ],
    basePoints: 250,
  },
];
