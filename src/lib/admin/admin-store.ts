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

// Données modifiables en session admin
export let ADMIN_QUESTIONS: ServerQuestion[] = [...QUESTIONS_DATABASE];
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

export function addAdminQuestion(question: ServerQuestion) {
  ADMIN_QUESTIONS.unshift(question);
  return question;
}

export function deleteAdminQuestion(id: string) {
  ADMIN_QUESTIONS = ADMIN_QUESTIONS.filter((q) => q.id !== id);
}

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
