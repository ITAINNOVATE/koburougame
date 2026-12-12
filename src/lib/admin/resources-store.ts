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
    title: "Chronique de la dynastie des Akpaki de Parakou",
    description:
      "Fiche historique de référence sur l'intronisation des souverains traditionnels de Parakou, l'origine du nom Para-kourou et le rôle du quartier Komiguéa.",
    categorySlug: "histoire-royaumes",
    resourceType: "note",
    authorSource: "Comité Patrimoine Explore Parakou",
    tags: ["Akpaki", "Komiguéa", "Royaume", "Histoire"],
    status: "validated",
    createdAt: "2026-11-20T10:00:00.000Z",
    updatedAt: "2026-11-20T10:00:00.000Z",
  },
  {
    id: "res-eco-arzeke",
    title: "Dossier économique : Le Grand Marché International Arzèkè",
    description:
      "Synthèse documentaire sur les flux commerciaux entre Parakou, le Niger et le Nigéria, la filière coton et les spécialités vendues sous les halles d'Arzèkè.",
    categorySlug: "marche-arzeke",
    resourceType: "note",
    authorSource: "Observatoire Local du Commerce – Borgou",
    tags: ["Arzèkè", "Commerce", "RNIE 2", "Coton"],
    status: "validated",
    createdAt: "2026-11-22T14:30:00.000Z",
    updatedAt: "2026-11-22T14:30:00.000Z",
  },
  {
    id: "res-gas-wagashi",
    title: "Guide gastronomique : Fabrication artisanale du Wagashi & Koba",
    description:
      "Documentation culinaire validée sur la coagulation au calotropis procera, la teinture au sorgho rouge et la préparation du Koba à base de cossettes d'igname.",
    categorySlug: "gastronomie",
    resourceType: "note",
    authorSource: "Collectif Femmes Artisanes du Borgou",
    tags: ["Wagashi", "Koba", "Gastronomie", "Peul"],
    status: "validated",
    createdAt: "2026-11-25T09:15:00.000Z",
    updatedAt: "2026-11-25T09:15:00.000Z",
  },
  {
    id: "res-lang-lexique",
    title: "Lexique bilingue vérifié : Salutations Baatonu & Dendi",
    description:
      "Répertoire phonétique des salutations, proverbes et expressions usuelles utilisées dans les quartiers de Parakou pour concevoir les quiz linguistiques.",
    categorySlug: "langues-expressions",
    resourceType: "note",
    authorSource: "Département Langues & Cultures – UP",
    tags: ["Baatonu", "Dendi", "Phonétique", "Salutations"],
    status: "validated",
    createdAt: "2026-11-28T16:45:00.000Z",
    updatedAt: "2026-11-28T16:45:00.000Z",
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
