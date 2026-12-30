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
    title: "Le Wagashi (Wagassi) de Parakou",
    subtitle: "Fromage traditionnel peul au lait frais de vache",
    description: "Joyau de l'élevage pastoral du Borgou, le Wagashi est fabriqué artisanalement à partir de lait de vache frais coagulé à la sève de calotropis procera (arbre à soie), puis souvent teinté en rouge au sorgho.",
    origin: "Tradition pastorale Peulh du Borgou • Destination Parakou",
    details: [
      "Cité parmi les trois produits emblématiques de Parakou avec le Tchoukoutou et le pagne Tako.",
      "Se déguste frais, bouilli ou frit et assaisonné d'un mélange d'épices locales.",
      "Spécialité incontournable rapportée par tous les voyageurs visitant Parakou.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    badgeTag: "Patrimoine Culinaire",
  },
  {
    id: "cult-sokuru",
    category: "gastronomie",
    title: "Le Sokuru & le Wasa-wasa",
    subtitle: "Igname pilée onctueuse & semoule de cossettes d'igname",
    description: "Le Sokuru (igname pilée au mortier) et le Wasa-wasa (semoule de cossettes d'igname cuite à la vapeur) incarnent la générosité culinaire du septentrion béninois, servis avec sauces arachide, sésame ou feuilles de gombo.",
    origin: "Terroir agricole de Parakou • Explore Parakou",
    details: [
      "Le Sokuru est accompagné des sauces parfumées à l'arachide, au sésame (bwɛɛbwɛɛru) ou au gombo (Kobusa).",
      "Le Wasa-wasa valorise les cossettes d'ignames séchées, tout comme le Koba (Télibo).",
      "Complétés dans les habitudes parakoises par le Mɔɔbu (akassa), le Dibu (pâte locale) et le Koko (bouillie matinale).",
    ],
    imageUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
    badgeTag: "Incontournable du Borgou",
  },
  {
    id: "cult-tchoukoutou",
    category: "gastronomie",
    title: "Le Tchoukoutou",
    subtitle: "Boisson conviviale artisanale de sorgho",
    description: "Boisson traditionnelle brassée localement à base de sorgho ou de mil, le Tchoukoutou accompagne les moments de partage, de retrouvailles et d'hospitalité à Parakou.",
    origin: "Savoir-faire brassicole traditionnel du Septentrion",
    details: [
      "Mis en avant sur les portails Explore Parakou et Destination Parakou (Mairie de Parakou).",
      "Servie traditionnellement dans des calebasses gravées par les artisans locaux.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    badgeTag: "Convivialité Locale",
  },
  {
    id: "cult-gaani-teke",
    category: "traditions",
    title: "La Fête de la Gaani & la Danse Tèkè",
    subtitle: "Faste équestre royal et danse festive Baatonu",
    description: "Célébration identitaire majeure du Borgou, la Gaani rassemble cavaliers parés d'étoffes royales (Bente, étriers blancs en cuivre) et dignitaires, rythmée par la danse Tèkè et le gon Yankokoru.",
    origin: "Aire culturelle Baatonu • Royaume Kɔrɔku Tem",
    details: [
      "Le cheval incarne la noblesse, la puissance et le courage guerrier dans la culture baatonu.",
      "La danse Tèkè anime les retrouvailles et grandes cérémonies liées à la tradition royale.",
      "La mémoire musicale est conservée au Musée de la Musique – IRSBAC-COM de Parakou.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=800&q=80",
    badgeTag: "Fête Royale",
  },
  {
    id: "cult-tissage",
    category: "artisanat",
    title: "Les Pagnes Tissés Tako & Kanvo",
    subtitle: "Artisanat textile et espaces culturels vivants",
    description: "Les maîtres tisserands de Parakou perpétuent la confection des pagnes traditionnels Tako et Kanvo, vendus au Marché Arzèkè et valorisés dans les espaces culturels comme Windekpe (Nima).",
    origin: "Artisans de Parakou • Marché Arzèkè & Espace Windekpe",
    details: [
      "Bandes de coton filées et tissées manuellement avec motifs géométriques d'honneur.",
      "Exposés au Musée Ethnographique et de Plein Air (563 objets inventoriés) et à l'Espace Windekpe.",
      "Complétés par la poterie, la maroquinerie, la vannerie et les calebasses gravées.",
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
  {
    french: "L'igname pilée",
    baatonu: "Sokuru",
    dendi: "Busu / Igname pilée",
    phonetic: "So-kou-rou",
    context: "Plat emblématique des grandes occasions à Parakou",
  },
];
