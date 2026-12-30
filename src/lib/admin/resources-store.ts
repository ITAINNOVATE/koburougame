import fs from "fs";
import path from "path";

export type ResourceKind = "document" | "image" | "audio" | "video" | "link" | "note";
export type ResourceStatus = "draft" | "validated" | "archived";

export interface QuizResource {
  id: string;
  title: string;
  description: string;
  categorySlug: string;
  resourceType: ResourceKind;
  fileUrl?: string;
  externalUrl?: string;
  fileName?: string;
  mimeType?: string;
  fileSizeBytes?: number;
  authorSource?: string;
  tags: string[];
  status: ResourceStatus;
  createdAt: string;
  updatedAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const RESOURCES_FILE = path.join(DATA_DIR, "admin-resources.json");

const DEFAULT_RESOURCES: QuizResource[] = [
  {
    id: "res-hist-akpaki",
    title: "Explore Parakou — Histoire, Royaumes Kɔrɔku Tem & Akpaki",
    description:
      "Portail historique officiel sur la fondation au XVIe siècle par Akpaki Dagbara, les trônes de Sinaguruu, Gbeeguruu Sunɔ et Kpébié Sunɔ, les attributs royaux (Bente, Yankokoru) et la chronologie de Parakou.",
    categorySlug: "histoire-royaumes",
    resourceType: "link",
    externalUrl: "https://exploreparakou.vercel.app/histoire.html",
    authorSource: "Explore Parakou • ITA INNOVATE",
    tags: ["Akpaki", "Sinaguruu", "Wassangari", "Histoire"],
    status: "validated",
    createdAt: "2026-12-30T10:00:00.000Z",
    updatedAt: "2026-12-30T10:00:00.000Z",
  },
  {
    id: "res-mairie-parakou",
    title: "Mairie de Parakou — Portail Officiel & Municipalité",
    description:
      "Site institutionnel officiel de la Commune à statut particulier de Parakou : 3 arrondissements, exécutif municipal (Maire Zul-Kifly ZAKARIE), services publics, projets et actualités.",
    categorySlug: "histoire-royaumes",
    resourceType: "link",
    externalUrl: "https://parakou.bj/",
    authorSource: "Mairie de Parakou (parakou.bj)",
    tags: ["Mairie", "Arrondissements", "Municipalité", "Parakou"],
    status: "validated",
    createdAt: "2026-12-30T10:05:00.000Z",
    updatedAt: "2026-12-30T10:05:00.000Z",
  },
  {
    id: "res-tourisme-sites",
    title: "Explore Parakou — Sites Touristiques (Musée de Plein Air, Bio Guéra, Arzèkè)",
    description:
      "Fiches officielles du Musée Ethnographique et de Plein Air (1968 / 28 juin 2004, 563 objets), de la Place Bio Guéra (Ladji Farani, statue par Sa Majesté Dorosunon) et du Marché Arzèkè.",
    categorySlug: "monuments-lieux",
    resourceType: "link",
    externalUrl: "https://exploreparakou.vercel.app/tourisme.html",
    authorSource: "Explore Parakou • Tourisme",
    tags: ["Musée de Plein Air", "Bio Guéra", "Monuments", "Tourisme"],
    status: "validated",
    createdAt: "2026-12-30T10:10:00.000Z",
    updatedAt: "2026-12-30T10:10:00.000Z",
  },
  {
    id: "res-eco-arzeke",
    title: "Explore Parakou — Investir, Marché Arzèkè & Filières du Borgou",
    description:
      "Dossier économique vérifié : Marché International Arzèkè (10 530 m², 1 700+ places, inauguré en juillet 1997), Université de Parakou (2001), Aéroport de Tourou (3 300 m) et agro-industrie.",
    categorySlug: "marche-arzeke",
    resourceType: "link",
    externalUrl: "https://exploreparakou.vercel.app/investir.html",
    authorSource: "Explore Parakou • Économie & Investir",
    tags: ["Arzèkè", "RNIE 2", "Tourou", "Anacarde", "Coton"],
    status: "validated",
    createdAt: "2026-12-30T10:15:00.000Z",
    updatedAt: "2026-12-30T10:15:00.000Z",
  },
  {
    id: "res-gas-wagashi",
    title: "Destination Parakou — Gastronomie & Produits Emblématiques",
    description:
      "Guide culinaire officiel de Parakou : Wagashi (Wagassi), Sokuru (igname pilée), Wasa-wasa, Koba, Mɔɔbu, Dibu, Koko, Tchoukoutou et pagne tissé Tako.",
    categorySlug: "gastronomie",
    resourceType: "link",
    externalUrl: "https://tourisme.parakou.bj/",
    authorSource: "Destination Parakou • Mairie de Parakou",
    tags: ["Wagashi", "Sokuru", "Wasa-wasa", "Tchoukoutou", "Tako"],
    status: "validated",
    createdAt: "2026-12-30T10:20:00.000Z",
    updatedAt: "2026-12-30T10:20:00.000Z",
  },
  {
    id: "res-lang-culture",
    title: "Explore Parakou — Culture, Danse Tèkè, Langues & Espaces Culturels",
    description:
      "Ressource sur le creuset culturel de Parakou (Baatonu, Dendi, Yoruba, Peulh, Fon), la danse Tèkè, le Musée de la Musique IRSBAC-COM, Windekpe (Nima), Okouabo (Albarika) et Radio Deeman (Ganou).",
    categorySlug: "langues-expressions",
    resourceType: "link",
    externalUrl: "https://exploreparakou.vercel.app/culture.html",
    authorSource: "Explore Parakou • Culture & Créativité",
    tags: ["Baatonu", "Dendi", "Tèkè", "IRSBAC-COM", "Windekpe"],
    status: "validated",
    createdAt: "2026-12-30T10:25:00.000Z",
    updatedAt: "2026-12-30T10:25:00.000Z",
  },
];

let memoryResources: QuizResource[] | null = null;

function ensureLoaded(): QuizResource[] {
  if (memoryResources) return memoryResources;
  try {
    if (fs.existsSync(RESOURCES_FILE)) {
      const raw = fs.readFileSync(RESOURCES_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        memoryResources = parsed;
        return memoryResources;
      }
    }
  } catch {
    // Fallback to defaults
  }
  memoryResources = [...DEFAULT_RESOURCES];
  persistResources(memoryResources);
  return memoryResources;
}

function persistResources(list: QuizResource[]) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(RESOURCES_FILE, JSON.stringify(list, null, 2), "utf-8");
  } catch {
    // Ignore on read-only serverless environments
  }
}

export function getAllResources(): QuizResource[] {
  return ensureLoaded();
}

export function getResourceById(id: string): QuizResource | undefined {
  return ensureLoaded().find((r) => r.id === id);
}

export function addResource(resource: QuizResource): QuizResource {
  const list = ensureLoaded();
  list.unshift(resource);
  persistResources(list);
  return resource;
}

export function updateResource(
  id: string,
  updates: Partial<Omit<QuizResource, "id" | "createdAt">>
): QuizResource | null {
  const list = ensureLoaded();
  const idx = list.findIndex((r) => r.id === id);
  if (idx === -1) return null;

  list[idx] = {
    ...list[idx],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  persistResources(list);
  return list[idx];
}

export function deleteResource(id: string): QuizResource | null {
  const list = ensureLoaded();
  const idx = list.findIndex((r) => r.id === id);
  if (idx === -1) return null;

  const [removed] = list.splice(idx, 1);
  persistResources(list);

  // Supprimer également le fichier local uploadé s'il appartient à /uploads/resources/
  if (removed.fileUrl && removed.fileUrl.startsWith("/uploads/resources/")) {
    const filePath = path.join(process.cwd(), "public", removed.fileUrl);
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    } catch {
      // Ignore file removal error
    }
  }

  return removed;
}
