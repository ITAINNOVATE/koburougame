export interface Tournament {
  id: string;
  title: string;
  edition: string;
  organizer: string;
  sponsorName: string;
  sponsorLogoUrl?: string;
  startDate: string;
  endDate: string;
  targetAudience: string;
  status: "upcoming" | "active" | "completed";
  participantsCount: number;
  maxParticipants: number;
  prizesDescription: string;
  rules: string[];
}

export const OFFICIAL_TOURNAMENTS: Tournament[] = [
  {
    id: "tourn-01",
    title: "Grand Tournoi Inter-Quartiers de Parakou",
    edition: "Édition Harmattan 2026",
    organizer: "Explore Parakou & Mairie de Parakou",
    sponsorName: "Écosystème Numérique Borgou",
    startDate: "2026-12-01",
    endDate: "2026-12-15",
    targetAudience: "Tous les résidents des 16 quartiers de Parakou",
    status: "upcoming",
    participantsCount: 142,
    maxParticipants: 500,
    prizesDescription: "Trophée Kobourou d'Or pour le quartier vainqueur, bourses de stages culturels et kits éducatifs.",
    rules: [
      "Participation 100% gratuite et ouverte à tous.",
      "Les points de chaque duel et quiz réussi s'additionnent au score global du quartier.",
      "Fair-play absolu et zéro tolérance pour la triche numérique.",
    ],
  },
  {
    id: "tourn-02",
    title: "Coupe de la Jeunesse Universitaire",
    edition: "Édition Campus UP 2026",
    organizer: "Université de Parakou & Explore Parakou",
    sponsorName: "Partenaires Académiques du Borgou",
    startDate: "2026-12-10",
    endDate: "2026-12-20",
    targetAudience: "Étudiants des facultés de l'Université de Parakou",
    status: "upcoming",
    participantsCount: 88,
    maxParticipants: 250,
    prizesDescription: "Certificats officiels d'Ambassadeur du Patrimoine, ordinateurs et équipements d'études.",
    rules: [
      "Quiz de culture générale approfondie sur l'histoire des royaumes du Nord-Bénin.",
      "Épreuves de rapidité par équipe de faculté.",
    ],
  },
];
