export interface CultureItem {
  id: string;
  category: "gastronomie" | "langues" | "traditions" | "artisanat";
  title: string;
  subtitle: string;
  description: string;
  origin: string;
  details: string[];
  imageUrl: string;
  badgeTag: string;
}

export interface LexiconWord {
  french: string;
  baatonu: string;
  dendi: string;
  phonetic: string;
  context: string;
}

export const CULTURE_ITEMS: CultureItem[] = [
  {
    id: "cult-wagashi",
    category: "gastronomie",
    title: "Le Wagashi de Parakou",
    subtitle: "Fromage traditionnel peul au lait frais",
    description: "Joyau de l'élevage pastoral du Borgou, le Wagashi est fabriqué artisanalement par les femmes peules à partir de lait de vache frais coagulé à l'aide de la sève de calotropis procera (arbre à soie).",
    origin: "Tradition pastorale Peule du Borgou",
    details: [
      "Souvent coloré en rouge carmin naturel grâce aux tiges de sorgho tinctorial.",
      "Se déguste frais, bouilli ou frit et assaisonné d'un mélange de piment et d'épices locales.",
      "Spécialité incontournable rapportée par tous les voyageurs visitant Parakou.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    badgeTag: "Patrimoine Culinaire",
  },
  {
    id: "cult-koba",
    category: "gastronomie",
    title: "Le Koba (Télibo)",
    subtitle: "Pâte noire nutritive à base de cossettes d'igname",
    description: "Plat traditionnel du terroir parakois, obtenu en pilant des cossettes d'ignames soigneusement séchées au soleil. La farine donne une pâte foncée, souple et savoureuse.",
    origin: "Bassin agricole de Parakou et du Borgou",
    details: [
      "Accompagné idéalement d'une sauce gluante de gombo frais ou de graines de baobab.",
      "Riche en fibres lentes et en nutriments, prisé des travailleurs et agriculteurs.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
    badgeTag: "Saveur du Terroir",
  },
  {
    id: "cult-gaani",
    category: "traditions",
    title: "La Fête de la Gaani",
    subtitle: "Célébration identitaire et parade équestre royale",
    description: "La plus grande fête traditionnelle du Borgou. Cavaliers majestueux parés de riches étoffes et harnachements de cuivre, tambours sacrés et danses guerrières honorent l'histoire séculaire.",
    origin: "Royaume des Bariba / Nikki et Parakou",
    details: [
      "Manifestation de la dignité, de la vaillance et du respect des ancêtres.",
      "Rassemble chaque année des milliers de dignitaires, fils du Borgou et touristes.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=800&q=80",
    badgeTag: "Fête Royale",
  },
  {
    id: "cult-tissage",
    category: "artisanat",
    title: "Le Tissage Bariba",
    subtitle: "Étoffes traditionnelles sur métiers à tisser manuels",
    description: "Les maîtres tisserands de Parakou perpétuent la fabrication de bandes d'étoffes en coton filé à la main, ornées de motifs géométriques racontant la lignée et les titres de noblesse.",
    origin: "Quartiers Komiguéa et Kpébié",
    details: [
      "Utilisation de teintures végétales naturelles à base d'indigo et d'écorces.",
      "Vêtement porté lors des intronisations et des grandes cérémonies de la cité.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=800&q=80",
    badgeTag: "Artisanat d'Art",
  },
];

export const PARAKOU_LEXICON: LexiconWord[] = [
  {
    french: "Bonjour / Bienvenue",
    baatonu: "Gouassi / Koba",
    dendi: "Ay ni watey / Matin ni",
    phonetic: "A-yi ni wa-té / Gou-as-si",
    context: "Salutation chaleureuse courante le matin",
  },
  {
    french: "Comment vas-tu ?",
    baatonu: "Ka ya yari ?",
    dendi: "Ay goro baani ?",
    phonetic: "A-yi go-ro baa-ni",
    context: "Demander des nouvelles de la famille et de la santé",
  },
  {
    french: "Merci beaucoup",
    baatonu: "San san",
    dendi: "Fofo nda koba",
    phonetic: "San san / Fo-fo",
    context: "Expression de gratitude sincère",
  },
  {
    french: "La paix / La concorde",
    baatonu: "Alafia",
    dendi: "Baani / Alafia",
    phonetic: "A-la-fi-a",
    context: "Vœu suprême d'harmonie partagé dans tout le septentrion",
  },
  {
    french: "L'eau fraîche",
    baatonu: "Nima",
    dendi: "Hari",
    phonetic: "Ni-ma / Ha-ri",
    context: "Offerte traditionnellement au voyageur dès son arrivée",
  },
];
