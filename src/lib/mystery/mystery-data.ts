export interface MysteryChallenge {
  id: string;
  title: string;
  mysteryQuestion: string;
  officialAnswer: string;
  category: "monument" | "lieu" | "culture" | "patrimoine";
  difficulty: "facile" | "moyen" | "difficile";
  imageUrl: string;
  acceptedAnswers: string[];
  quickChoices: string[];
  description: string;
  historicalContext: string;
  hints: string[];
  basePoints: number;
  locationLabel: string;
  sourceCredit: string;
  sourceUrl: string;
}

/**
 * Normalise une saisie joueur (minuscules, sans accents, sans ponctuation superflue)
 * pour accepter aussi bien "Place Bio Guéra" que "bio guera" ou "Wagassi" / "Wagashi".
 */
export function normalizeMysteryText(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’\-_.,!?;:()«»"]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function isMysteryAnswerMatch(userInput: string, challenge: MysteryChallenge): boolean {
  const cleanGuess = normalizeMysteryText(userInput);
  if (cleanGuess.length < 3) return false;

  const cleanOfficial = normalizeMysteryText(challenge.officialAnswer);
  if (cleanGuess === cleanOfficial || cleanGuess.includes(cleanOfficial)) {
    return true;
  }

  return challenge.acceptedAnswers.some((ans) => {
    const cleanAns = normalizeMysteryText(ans);
    return cleanGuess === cleanAns || cleanGuess.includes(cleanAns);
  });
}

export const MYSTERY_CHALLENGES: MysteryChallenge[] = [
  {
    id: "myst-01",
    title: "Le Cavalier Immortel de Ladji Farani",
    mysteryQuestion:
      "Quel monument équestre emblématique de Parakou, dédié au héros national de la résistance coloniale, se cache derrière ces tuiles ?",
    officialAnswer: "Place Bio Guéra",
    category: "monument",
    difficulty: "facile",
    imageUrl: "/images/mystery/place-bio-guera.webp",
    acceptedAnswers: [
      "place bio guera",
      "bio guera",
      "bio guerra",
      "statue bio guera",
      "monument bio guera",
      "gbaasi n guerra",
    ],
    quickChoices: [
      "Place Bio Guéra",
      "Carrefour Hubert Maga",
      "Monument Kobourou",
      "Place de l'Indépendance",
    ],
    description:
      "La Place Bio Guéra est l'un des espaces mémoriels les plus célèbres de Parakou, dominé par la statue équestre blanche du prince guerrier wassangari Bio Guéra (1856–1916).",
    historicalContext:
      "Érigé dans les années 1980 dans le quartier Ladji Farani, ce monument a été construit par Sa Majesté Dorosunon, chef traditionnel de Gonmè (commune de Pèrèrè).",
    hints: [
      "Indice 1 : Ce monument se dresse dans le quartier Ladji Farani à Parakou.",
      "Indice 2 : On y distingue un héros national monté sur un cheval blanc cabré, symbole sacré chez les Baatonu.",
      "Indice 3 : Il honore le résistant né à Gbaasi en 1856 et tombé au combat en 1916.",
    ],
    basePoints: 250,
    locationLabel: "Quartier Ladji Farani, Parakou",
    sourceCredit: "Explore Parakou • Tourisme & Patrimoine",
    sourceUrl: "https://exploreparakou.vercel.app/tourisme-bioguerra.html",
  },
  {
    id: "myst-02",
    title: "Les Neuf Cases Rondes Vues du Ciel",
    mysteryQuestion:
      "Quel haut lieu patrimonial de Parakou, organisé en blocs circulaires de 9 cases rondes, est photographié ici ?",
    officialAnswer: "Musée de Plein Air de Parakou",
    category: "patrimoine",
    difficulty: "facile",
    imageUrl: "/images/mystery/musee-plein-air.webp",
    acceptedAnswers: [
      "musee de plein air",
      "musee plein air",
      "musee ethnographique",
      "musee de parakou",
      "musee ethnographique et de plein air",
    ],
    quickChoices: [
      "Musée de Plein Air de Parakou",
      "Palais Royal de Kobourou",
      "Ferme de Sokounon",
      "Musée de la Musique IRSBAC-COM",
    ],
    description:
      "Le Musée Ethnographique et de Plein Air de Parakou reconstitue l'architecture traditionnelle circulaire du Nord-Bénin et conserve 563 objets ethnographiques inventoriés.",
    historicalContext:
      "Ouvert pour la première fois en 1968 avec son jardin botanique sur 55 hectares (route de Malanville, à 1,5 km du centre-ville), il a officiellement rouvert après rénovation le 28 juin 2004.",
    hints: [
      "Indice 1 : Je suis situé à 1,5 km du centre-ville sur la route de Malanville.",
      "Indice 2 : Mon architecture remarquable regroupe des blocs de 9 cases rondes en terre.",
      "Indice 3 : J'abrite 563 objets patrimoniaux et un vaste jardin botanique ouvert en 1968.",
    ],
    basePoints: 250,
    locationLabel: "Route de Malanville (1,5 km du centre), Parakou",
    sourceCredit: "Explore Parakou • Musée Ethnographique",
    sourceUrl: "https://exploreparakou.vercel.app/tourisme-musee.html",
  },
  {
    id: "myst-03",
    title: "La Demeure Séculaire des Akpaki",
    mysteryQuestion:
      "Quel édifice traditionnel historique, orné de fresques animales (lion, crocodile, python), abrite le trône des rois de Parakou ?",
    officialAnswer: "Palais Royal de Kobourou",
    category: "patrimoine",
    difficulty: "facile",
    imageUrl: "/images/mystery/palais-royal.webp",
    acceptedAnswers: [
      "palais royal de kobourou",
      "palais royal de parakou",
      "palais royal",
      "palais akpaki",
      "palais kobourou",
      "palais de l akpaki",
    ],
    quickChoices: [
      "Palais Royal de Kobourou",
      "Musée de Plein Air de Parakou",
      "Mairie de Parakou",
      "Espace Culturel Windekpe",
    ],
    description:
      "Le Palais Royal de Kobourou est le siège coutumier de la lignée des Akpaki, souverains politiques et administratifs de la cité depuis sa fondation au XVIe siècle.",
    historicalContext:
      "Situé au cœur du quartier historique Sinaguruu, le palais perpétue les traditions wassangari, les conseils de dignitaires et la conservation des attributs royaux (étriers en cuivre, Bente, Yankokoru).",
    hints: [
      "Indice 1 : Mes murs blancs portent des fresques de lion, crocodile et serpent.",
      "Indice 2 : Je suis niché au cœur du quartier historique Sinaguruu.",
      "Indice 3 : Je suis le siège du souverain traditionnel de Parakou, l'Akpaki.",
    ],
    basePoints: 250,
    locationLabel: "Quartier Sinaguruu, Parakou",
    sourceCredit: "Explore Parakou • Histoire & Royaumes",
    sourceUrl: "https://exploreparakou.vercel.app/histoire.html",
  },
  {
    id: "myst-04",
    title: "La Bassine Rouge du Borgou",
    mysteryQuestion:
      "Quelle spécialité gastronomique emblématique de Parakou, fabriquée au lait frais de vache et teintée au sorgho rouge, apparaît sur cette photo ?",
    officialAnswer: "Le Fromage Wagashi",
    category: "culture",
    difficulty: "facile",
    imageUrl: "/images/mystery/wagashi-parakou.jpg",
    acceptedAnswers: [
      "wagashi",
      "wagassi",
      "fromage wagashi",
      "fromage peulh",
      "fromage peul",
      "gashi",
    ],
    quickChoices: [
      "Le Fromage Wagashi",
      "Le Sokuru (igname pilée)",
      "Le Wasa-wasa",
      "Le Koba (Télibo)",
    ],
    description:
      "Le Wagashi (ou Wagassi) est le célèbre fromage traditionnel peulh du Nord-Bénin, emblème culinaire des marchés de Parakou.",
    historicalContext:
      "Fabriqué artisanalement à partir de lait frais de vache caillé au jus de feuilles de Calotropis procera, il tire sa couleur rouge caractéristique d'une teinture naturelle aux tiges de sorgho rouge.",
    hints: [
      "Indice 1 : C'est un produit laitier artisanal incontournable dans les marchés de Parakou.",
      "Indice 2 : Sa robe rouge vif provient d'une coloration naturelle au sorgho.",
      "Indice 3 : On le déguste frit, grillé ou mijoté en sauce : son nom commence par « Wa... ».",
    ],
    basePoints: 240,
    locationLabel: "Marchés & Terroir de Parakou",
    sourceCredit: "Destination Parakou • Mairie de Parakou",
    sourceUrl: "https://tourisme.parakou.bj/",
  },
  {
    id: "myst-05",
    title: "La Parade des Cavaliers du Borgou",
    mysteryQuestion:
      "Quelle grande fête identitaire et royale du Borgou est illustrée par cette parade authentique de chevaux richement caparaçonnés ?",
    officialAnswer: "La Fête de la Gaani",
    category: "culture",
    difficulty: "moyen",
    imageUrl: "/images/mystery/mairie-banner-2.jpg",
    acceptedAnswers: [
      "gaani",
      "fete de la gaani",
      "la gaani",
      "cavaliers baatonu",
      "fantasia baatonu",
      "fete gaani",
    ],
    quickChoices: [
      "La Fête de la Gaani",
      "La Danse Tèkè",
      "La Fête de l'Igname",
      "La Semaine Orléans-Parakou",
    ],
    description:
      "La Gaani est la plus grande célébration culturelle et identitaire des peuples Baatonu et Boo du Borgou, rythmée par les parades de cavaliers, les trompettes royales et les tambours sacrés.",
    historicalContext:
      "Célébrée avec faste dans toute l'aire culturelle du Borgou, elle rassemble dignitaires, chevaux parés de pompons multicolores et populations autour de l'unité et de la mémoire ancestrale.",
    hints: [
      "Indice 1 : Des dizaines de chevaux parés de harnais brodés et de pompons multicolores y défilent.",
      "Indice 2 : C'est la grande fête identitaire annuelle des peuples Baatonu et Boo du Borgou.",
      "Indice 3 : Son nom court en cinq lettres commence par « G ».",
    ],
    basePoints: 270,
    locationLabel: "Aire Culturelle du Borgou & Parakou",
    sourceCredit: "Mairie de Parakou • parakou.bj",
    sourceUrl: "https://parakou.bj/",
  },
  {
    id: "myst-06",
    title: "L'Étoffe Rayée des Tisserands",
    mysteryQuestion:
      "Comment appelle-t-on ce célèbre pagne tissé traditionnel à rayures noires et blanches, mis à l'honneur parmi les produits emblématiques de Parakou ?",
    officialAnswer: "Le Pagne Tissé Tako",
    category: "culture",
    difficulty: "moyen",
    imageUrl: "/images/mystery/pagne-tako.webp",
    acceptedAnswers: [
      "tako",
      "pagne tako",
      "pagne tisse tako",
      "tissu tako",
      "tenue tako",
      "kanvo",
    ],
    quickChoices: [
      "Le Pagne Tissé Tako",
      "Le Bente royal",
      "Le Koko céréalier",
      "Le Dibu traditionnel",
    ],
    description:
      "Le pagne tissé « Tako » est une étoffe artisanale emblématique de Parakou et du Nord-Bénin, tissée en bandes de coton robustes aux motifs géométriques sobres et élégants.",
    historicalContext:
      "Mis en avant sur le portail officiel Destination Parakou (Mairie de Parakou), il est porté en tunique, chapeau ou pagne lors des cérémonies officielles, mariages et fêtes traditionnelles.",
    hints: [
      "Indice 1 : C'est un savoir-faire textile ancestral tissé en bandes de coton à Parakou.",
      "Indice 2 : On le reconnaît ici à ses rayures noires et blanches élégantes en tunique et chapeau.",
      "Indice 3 : Son nom en 4 lettres est cité sur Destination Parakou : « Ta... ».",
    ],
    basePoints: 270,
    locationLabel: "Artisanat & Tisserands de Parakou",
    sourceCredit: "Destination Parakou • Mairie de Parakou",
    sourceUrl: "https://tourisme.parakou.bj/",
  },
  {
    id: "myst-07",
    title: "La Porte Commerçante du Rail",
    mysteryQuestion:
      "Quel marché historique de Parakou, né dans le quartier du terminus ferroviaire OCBN, accueille les visiteurs derrière ce portail ?",
    officialAnswer: "Marché Dépôt de Parakou",
    category: "lieu",
    difficulty: "moyen",
    imageUrl: "/images/mystery/marche-depot-parakou.png",
    acceptedAnswers: [
      "marche depot",
      "marche depot de parakou",
      "quartier depot",
      "depot",
    ],
    quickChoices: [
      "Marché Dépôt de Parakou",
      "Grand Marché Arzèkè",
      "Marché Moderne de Guéma",
      "Marché à Bétail d'Albarika",
    ],
    description:
      "Le Marché Dépôt est l'un des marchés de proximité les plus animés et historiques de Parakou, implanté au cœur du quartier Dépôt.",
    historicalContext:
      "Le quartier Dépôt s'est développé entre 1912 et 1934 autour de la gare terminus et des entrepôts de la ligne de chemin de fer Cotonou–Parakou (OCBN).",
    hints: [
      "Indice 1 : Je porte le nom d'un quartier historique lié aux entrepôts du chemin de fer OCBN.",
      "Indice 2 : Des étals d'agrumes, légumes et paniers accueillent les clients dès mon portail.",
      "Indice 3 : Mon nom associe « Marché » et « Dépôt ».",
    ],
    basePoints: 260,
    locationLabel: "Quartier Dépôt, Parakou",
    sourceCredit: "Destination Parakou • Mairie de Parakou",
    sourceUrl: "https://tourisme.parakou.bj/",
  },
  {
    id: "myst-08",
    title: "La Grande Artère de la RNIE 2",
    mysteryQuestion:
      "Quel célèbre carrefour de la traversée de Parakou (RNIE 2), reconnaissable à la statue du premier président du Dahomey (Bénin), apparaît sur cette photo ?",
    officialAnswer: "Carrefour Hubert Maga",
    category: "monument",
    difficulty: "moyen",
    imageUrl: "/images/mystery/mairie-banner-3.jpg",
    acceptedAnswers: [
      "carrefour hubert maga",
      "hubert maga",
      "statue hubert maga",
      "rond point hubert maga",
      "place hubert maga",
      "rnie 2",
      "maga",
    ],
    quickChoices: [
      "Carrefour Hubert Maga",
      "Place Bio Guéra",
      "Carrefour Albarika",
      "Carrefour Tourou",
    ],
    description:
      "Situé sur la grande voie double de la RNIE 2 traversant Parakou (415 km au nord de Cotonou), le Carrefour Hubert Maga rend hommage au premier Président de la République du Dahomey (Bénin), originaire de Parakou.",
    historicalContext:
      "Né à Parakou en 1916, Coutoucou Hubert Maga fut le premier président du pays à l'indépendance en 1960. Cette artère moderne éclairée à l'énergie solaire est l'épine dorsale routière de la ville.",
    hints: [
      "Indice 1 : Je me situe au milieu de la grande 2×2 voies RNIE 2 qui traverse Parakou.",
      "Indice 2 : La statue dorée au centre du rond-point honore un illustre natif de Parakou (né en 1916).",
      "Indice 3 : Il fut le tout premier président du Dahomey (Bénin) en 1960 : Hubert ...",
    ],
    basePoints: 280,
    locationLabel: "Axe RNIE 2, Centre-Ville de Parakou",
    sourceCredit: "Mairie de Parakou • parakou.bj",
    sourceUrl: "https://parakou.bj/",
  },
  {
    id: "myst-09",
    title: "La Mémoire des Rythmes Ancestraux",
    mysteryQuestion:
      "Dans quel musée spécialisé de Parakou est conservé cet authentique tam-tam traditionnel du patrimoine musical béninois ?",
    officialAnswer: "Musée de la Musique – IRSBAC-COM",
    category: "patrimoine",
    difficulty: "difficile",
    imageUrl: "/images/mystery/tamtam-parakou.jpg",
    acceptedAnswers: [
      "musee de la musique",
      "irsbac",
      "irsbac com",
      "musee musique",
      "tam tam",
      "tamtam",
      "tambour",
    ],
    quickChoices: [
      "Musée de la Musique – IRSBAC-COM",
      "Musée de Plein Air de Parakou",
      "Espace Culturel Radio Deeman",
      "Centre Socio-culturel Okouabo",
    ],
    description:
      "Le Musée de la Musique – IRSBAC-COM de Parakou est un espace patrimonial unique consacré à la sauvegarde des instruments, percussions et rythmes traditionnels du Bénin.",
    historicalContext:
      "Référencé par Explore Parakou et Destination Parakou, ce musée expose tam-tams royaux, calebasses, hochets et instruments rituels accompagnant les cérémonies du Borgou.",
    hints: [
      "Indice 1 : L'objet photographié est un tam-tam traditionnel exposé sur socle de musée.",
      "Indice 2 : Cet espace culturel de Parakou est dédié aux instruments et rythmes du Bénin.",
      "Indice 3 : Son nom associe « Musée de la Musique » et le sigle « IRSBAC-COM ».",
    ],
    basePoints: 300,
    locationLabel: "Parakou (IRSBAC-COM)",
    sourceCredit: "Destination Parakou • Mairie de Parakou",
    sourceUrl: "https://tourisme.parakou.bj/",
  },
  {
    id: "myst-10",
    title: "L'Oasis Verte Agro-Touristique",
    mysteryQuestion:
      "Quel domaine agricole et éco-touristique boisé de Parakou, répertorié par Destination Parakou, se cache derrière ce portail ombragé ?",
    officialAnswer: "Ferme de Sokounon",
    category: "lieu",
    difficulty: "difficile",
    imageUrl: "/images/mystery/ferme-sokounon.png",
    acceptedAnswers: [
      "ferme sokounon",
      "ferme de sokounon",
      "sokounon",
      "domaine sokounon",
    ],
    quickChoices: [
      "Ferme de Sokounon",
      "Forêt Classée de Parakou",
      "Jardin Botanique du Musée",
      "Parc de Tourou",
    ],
    description:
      "La Ferme de Sokounon est un site vert et agro-touristique de Parakou apprécié pour son calme, ses grands arbres fruitiers et sa valorisation de l'agriculture locale.",
    historicalContext:
      "Mise en valeur sur le portail officiel Destination Parakou (tourisme.parakou.bj), elle illustre le dynamisme agro-écologique de la périphérie verte de Parakou.",
    hints: [
      "Indice 1 : C'est un lieu calme entouré de grands arbres verts en périphérie de Parakou.",
      "Indice 2 : C'est une ferme agro-touristique citée parmi les sites à visiter sur Destination Parakou.",
      "Indice 3 : Son nom est inscrit sur le portail métallique : « Ferme de So... ».",
    ],
    basePoints: 300,
    locationLabel: "Périphérie de Parakou",
    sourceCredit: "Destination Parakou • Mairie de Parakou",
    sourceUrl: "https://tourisme.parakou.bj/",
  },
];
