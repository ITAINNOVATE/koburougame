import fs from "fs";
import path from "path";
import { QUESTIONS_DATABASE, ServerQuestion } from "@/lib/quiz/questions-data";
import { PARAKOU_LOCATIONS, ExplorePlace } from "@/lib/explore/locations-data";

export interface AdminReport {
  id: string;
  itemType: "question" | "location" | "user" | "bug";
  itemId: string;
  itemTitle: string;
  reason: string;
  details: string;
  status: "pending" | "resolved" | "dismissed";
  reportedBy: string;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const QUESTIONS_FILE = path.join(DATA_DIR, "admin-questions.json");

let memoryQuestions: ServerQuestion[] | null = null;

function ensureQuestionsLoaded(): ServerQuestion[] {
  if (memoryQuestions) return memoryQuestions;
  try {
    if (fs.existsSync(QUESTIONS_FILE)) {
      const raw = fs.readFileSync(QUESTIONS_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        memoryQuestions = parsed;
        return memoryQuestions;
      }
    }
  } catch {
    // Fallback
  }
  memoryQuestions = [...QUESTIONS_DATABASE];
  persistQuestions(memoryQuestions);
  return memoryQuestions;
}

function persistQuestions(list: ServerQuestion[]) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(QUESTIONS_FILE, JSON.stringify(list, null, 2), "utf-8");
  } catch {
    // Ignore on read-only environments
  }
}

export function getAllAdminQuestions(): ServerQuestion[] {
  return ensureQuestionsLoaded();
}

export function getAdminQuestionById(id: string): ServerQuestion | undefined {
  return ensureQuestionsLoaded().find((q) => q.id === id);
}

export function addAdminQuestion(question: ServerQuestion): ServerQuestion {
  const list = ensureQuestionsLoaded();
  list.unshift(question);
  persistQuestions(list);
  return question;
}

export function addManyAdminQuestions(questions: ServerQuestion[]): ServerQuestion[] {
  const list = ensureQuestionsLoaded();
  list.unshift(...questions);
  persistQuestions(list);
  return questions;
}

export function updateAdminQuestion(
  id: string,
  updates: Partial<Omit<ServerQuestion, "id">>
): ServerQuestion | null {
  const list = ensureQuestionsLoaded();
  const idx = list.findIndex((q) => q.id === id);
  if (idx === -1) return null;

  list[idx] = { ...list[idx], ...updates };
  persistQuestions(list);
  return list[idx];
}

export function deleteAdminQuestion(id: string): boolean {
  const list = ensureQuestionsLoaded();
  const before = list.length;
  memoryQuestions = list.filter((q) => q.id !== id);
  persistQuestions(memoryQuestions);
  return memoryQuestions.length < before;
}

// Lieux & Signalements
export let ADMIN_LOCATIONS: ExplorePlace[] = [...PARAKOU_LOCATIONS];

export let ADMIN_REPORTS: AdminReport[] = [
  {
    id: "rep-01",
    itemType: "question",
    itemId: "q-hist-1",
    itemTitle: "Origine du nom Parakou",
    reason: "Précision historique",
    details: "Certains anciens suggèrent de mentionner également la variante Boo du terme.",
    status: "pending",
    reportedBy: "Koubourou_Knight",
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
  {
    id: "rep-02",
    itemType: "location",
    itemId: "loc-05",
    itemTitle: "Gare Ferroviaire Historique OCBN",
    reason: "Signalement horaire d'accès",
    details: "La cour extérieure est ouverte en permanence mais les bureaux historiques ouvrent à 8h.",
    status: "resolved",
    reportedBy: "FaraniPisteur",
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: "rep-03",
    itemType: "bug",
    itemId: "gps-accuracy",
    itemTitle: "Signal GPS sous les arbres du Musée",
    reason: "Précision de position",
    details: "Le couvert végétal dense du musée de plein air atténue parfois le GPS. Le mode énigme a parfaitement fonctionné.",
    status: "pending",
    reportedBy: "BioGuerra216",
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
];

export function addAdminLocation(location: ExplorePlace) {
  ADMIN_LOCATIONS.unshift(location);
  return location;
}

export function updateReportStatus(reportId: string, status: "pending" | "resolved" | "dismissed") {
  const report = ADMIN_REPORTS.find((r) => r.id === reportId);
  if (report) {
    report.status = status;
  }
  return report;
}
