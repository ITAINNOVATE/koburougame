export interface KoburouAvatar {
  id: string;
  name: string;
  title: string;
  description: string;
  bgColor: string;
  iconName: string;
}

export const KOBUROU_AVATARS: KoburouAvatar[] = [
  {
    id: "guerrier-bariba",
    name: "Cavalier Bariba",
    title: "Guerrier Noble",
    description: "Inspiré par la bravoure des cavaliers et princes du Borgou",
    bgColor: "from-amber-600 to-amber-800",
    iconName: "Shield",
  },
  {
    id: "reine-kobourou",
    name: "Princesse Kobourou",
    title: "Gardienne des Coutumes",
    description: "Porteuse de la sagesse ancestrale et de la dignité royale",
    bgColor: "from-emerald-600 to-teal-800",
    iconName: "Crown",
  },
  {
    id: "marchand-arzeke",
    name: "Maître d'Arzèkè",
    title: "Stratège du Grand Marché",
    description: "Habile négociateur et connaisseur des richesses régionales",
    bgColor: "from-yellow-500 to-amber-700",
    iconName: "Coins",
  },
  {
    id: "sage-komiguea",
    name: "Sage de Komiguéa",
    title: "Érudit des Légendes",
    description: "Mémoire vivante des récits de fondation de la cité",
    bgColor: "from-green-700 to-emerald-950",
    iconName: "ScrollText",
  },
  {
    id: "etudiant-up",
    name: "Étudiant de l'UP",
    title: "Jeunesse Innovante",
    description: "La force vive de l'Université de Parakou bâtissant l'avenir",
    bgColor: "from-blue-600 to-indigo-800",
    iconName: "GraduationCap",
  },
  {
    id: "pisteur-foret",
    name: "Pisteur du Borgou",
    title: "Explorateur de Terrain",
    description: "Toujours prêt à arpenter les ruelles et sentiers de la région",
    bgColor: "from-orange-600 to-amber-900",
    iconName: "Compass",
  },
];

export function getAvatarById(id: string): KoburouAvatar {
  return KOBUROU_AVATARS.find((a) => a.id === id) || KOBUROU_AVATARS[0];
}
