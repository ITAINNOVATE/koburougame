import { ParakouLocation } from "@/types";

export interface ExplorePlace extends ParakouLocation {
  districtName: string;
  riddleAnswerKeywords: string[];
  historicalFact: string;
}

export const PARAKOU_LOCATIONS: ExplorePlace[] = [
  {
    id: "loc-01",
    name: "Monument Kobourou",
    slug: "monument-kobourou",
    category: "monument",
    districtName: "Centre / Carrefour Kobourou",
    description: "L'emblème le plus majestueux et reconnaissable de Parakou, trônant au carrefour principal de la RNIE 2. Il symbolise la concorde, l'union fraternelle et la force protectrice de la cité.",
    historicalFact: "Érigé pour immortaliser le nom séculaire de Kobourou, le monument arbore des formes inspirées des flèches guerrières unies et de la stèle sacrée.",
    latitude: 9.3366,
    longitude: 2.6167,
    address: "Carrefour Monument Kobourou, RNIE 2, Parakou",
    image_url: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1000&q=80",
    qr_code_key: "KOB-MONUMENT-001",
    riddle_hint: "Je me dresse au carrefour central où convergent toutes les voies du Borgou. Mes trois flèches pointent vers l'azur pour veiller sur la cité. Qui suis-je ?",
    riddleAnswerKeywords: ["monument kobourou", "kobourou", "stele kobourou"],
    points_reward: 150,
    is_verified: true,
  },
  {
    id: "loc-02",
    name: "Musée de Plein Air de Parakou",
    slug: "musee-plein-air",
    category: "culture",
    districtName: "Zone Résidentielle",
    description: "Un espace patrimonial unique s'étendant sur plusieurs hectares boisés, où sont reconstitués grandeur nature les habitats traditionnels des peuples Baatonu, Peul, Fon et Dendi.",
    historicalFact: "Créé pour préserver l'ingéniosité architecturale des cases rondes en banco, toits de chaume et greniers à mil des différentes ethnies du septentrion béninois.",
    latitude: 9.3486,
    longitude: 2.6183,
    address: "Quartier Résidentiel, Parakou",
    image_url: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=1000&q=80",
    qr_code_key: "KOB-MUSEE-002",
    riddle_hint: "Sans quitter les ombrages de la ville, je vous fais voyager dans les concessions ancestrales en terre cuite de nos ancêtres. Qui suis-je ?",
    riddleAnswerKeywords: ["musee de plein air", "musee plein air", "musee", "plein air"],
    points_reward: 200,
    is_verified: true,
  },
  {
    id: "loc-03",
    name: "Grand Marché International Arzèkè",
    slug: "grand-marche-arzeke",
    category: "gastronomie",
    districtName: "Centre-Ville",
    description: "Le cœur vibrant des affaires de Parakou. Immense marché couvert où s'échangent épices, tubercules d'igname, tissus indigo, wagashi frais et produits artisanaux venus du Sahel.",
    historicalFact: "Son nom « Arzèkè » d'origine dendi/haoussa célèbre la chance, la prospérité et la fertilité marchande qui irriguent la cité depuis des générations.",
    latitude: 9.3400,
    longitude: 2.6247,
    address: "Centre-Ville, Parakou",
    image_url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
    qr_code_key: "KOB-ARZEKE-003",
    riddle_hint: "Mon nom résonne comme une bénédiction de richesse et de chance. Sous mes halles animées, le Wagashi et les étoffes se négocient avec passion. Qui suis-je ?",
    riddleAnswerKeywords: ["marche arzeke", "arzeke", "grand marche", "marche"],
    points_reward: 150,
    is_verified: true,
  },
  {
    id: "loc-04",
    name: "Palais Royal du Kobourou (Siège de l'Akpaki)",
    slug: "palais-royal-akpaki",
    category: "histoire",
    districtName: "Komiguéa / Kobourou",
    description: "La cour traditionnelle et siège coutumier de l'Akpaki de Parakou, souverain ancestral et garant des valeurs morales et des rites séculaires de la cité.",
    historicalFact: "C'est en ce lieu saint que se tiennent les conseils des dignitaires et les cérémonies d'intronisation perpétuant la lignée royale des fondateurs de Parakou.",
    latitude: 9.3280,
    longitude: 2.6050,
    address: "Quartier Kobourou / Komiguéa, Parakou",
    image_url: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1000&q=80",
    qr_code_key: "KOB-PALAIS-004",
    riddle_hint: "Ici résonnent les tambours sacrés de la chefferie coutumière. C'est la demeure vénérée de l'Akpaki. Qui suis-je ?",
    riddleAnswerKeywords: ["palais royal", "palais akpaki", "cour akpaki", "palais kobourou", "akpaki"],
    points_reward: 250,
    is_verified: true,
  },
  {
    id: "loc-05",
    name: "Gare Ferroviaire Historique OCBN",
    slug: "gare-ferroviaire-ocbn",
    category: "monument",
    districtName: "Dépôt",
    description: "Terminus mythique de la ligne de chemin de fer Cotonou-Parakou, construite pour ouvrir le commerce du septentrion vers l'océan Atlantique.",
    historicalFact: "L'inauguration de la gare de Parakou dans les années 1930 a transformé la bourgade en capitale économique régionale et donné naissance au quartier Dépôt.",
    latitude: 9.3520,
    longitude: 2.6280,
    address: "Quartier Dépôt, Parakou",
    image_url: "https://images.unsplash.com/photo-1541427468627-a89a96e5ca1d?auto=format&fit=crop&w=1000&q=80",
    qr_code_key: "KOB-GARE-005",
    riddle_hint: "Mes rails d'acier ont relié le port de Cotonou à la savane et façonné le quartier Dépôt. Qui suis-je ?",
    riddleAnswerKeywords: ["gare ferroviaire", "gare ocbn", "gare de parakou", "gare", "ocbn"],
    points_reward: 175,
    is_verified: true,
  },
  {
    id: "loc-06",
    name: "Forêt Classée de Parakou",
    slug: "foret-classee-parakou",
    category: "nature",
    districtName: "Périphérie Nord",
    description: "Poumon vert écologique de la ville, abritant des essences végétales soudano-guinéennes préservées (néré, karité, khaya senegalensis) et sentiers de promenade.",
    historicalFact: "Protégée depuis l'époque coloniale, elle sert de réserve de biodiversité et de zone de recherche botanique pour les étudiants de l'Université de Parakou.",
    latitude: 9.3700,
    longitude: 2.6000,
    address: "Zone Nord, Route de Bembéréké, Parakou",
    image_url: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80",
    qr_code_key: "KOB-FORET-006",
    riddle_hint: "Je respire au nord de la cité, offrant mon ombre bienfaisante aux nérés et aux karités. Qui suis-je ?",
    riddleAnswerKeywords: ["foret classee", "foret de parakou", "foret classee de parakou", "foret"],
    points_reward: 180,
    is_verified: true,
  },
  {
    id: "loc-07",
    name: "Grande Mosquée Centrale de Zongo",
    slug: "grande-mosquee-zongo",
    category: "culture",
    districtName: "Zongo",
    description: "Édifice spirituel majeur et imposant au cœur du quartier historique de Zongo, carrefour de foi et de fraternité des communautés haoussa, dendi et yoruba.",
    historicalFact: "Témoin de la riche tradition islamique et du cosmopolitisme pacifique qui caractérise Parakou depuis des siècles.",
    latitude: 9.3425,
    longitude: 2.6210,
    address: "Quartier Zongo, Parakou",
    image_url: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80",
    qr_code_key: "KOB-MOSQUEE-007",
    riddle_hint: "Mes minarets s'élèvent au cœur du quartier commerçant de Zongo, appelant à la paix et à la prière. Qui suis-je ?",
    riddleAnswerKeywords: ["grande mosquee", "mosquee centrale", "mosquee zongo", "mosquee de parakou"],
    points_reward: 160,
    is_verified: true,
  },
  {
    id: "loc-08",
    name: "Cathédrale Saints-Pierre-et-Paul",
    slug: "cathedrale-saints-pierre-paul",
    category: "culture",
    districtName: "Ladji Farani / Centre",
    description: "Siège de l'archidiocèse de Parakou, remarquable par son architecture lumineuse et son rôle social dans l'éducation et l'accompagnement des familles du Borgou.",
    historicalFact: "Érigée au milieu du XXe siècle, elle a accueilli de nombreux événements historiques marquant la vie religieuse et culturelle de la région.",
    latitude: 9.3450,
    longitude: 2.6295,
    address: "Ladji Farani, RNIE 2, Parakou",
    image_url: "https://images.unsplash.com/photo-1548625361-195fe6175079?auto=format&fit=crop&w=1000&q=80",
    qr_code_key: "KOB-CATHEDRALE-008",
    riddle_hint: "Mes cloches carillonnent sur l'artère principale, placées sous le patronage des deux apôtres piliers. Qui suis-je ?",
    riddleAnswerKeywords: ["cathedrale", "saints pierre et paul", "cathedrale de parakou", "eglise"],
    points_reward: 160,
    is_verified: true,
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
