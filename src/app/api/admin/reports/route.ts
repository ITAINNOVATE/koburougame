import { NextResponse } from "next/server";
import { ADMIN_REPORTS, updateReportStatus } from "@/lib/admin/admin-store";

export async function GET() {
  return NextResponse.json({
    reports: ADMIN_REPORTS,
    total: ADMIN_REPORTS.length,
    pendingCount: ADMIN_REPORTS.filter((r) => r.status === "pending").length,
  });
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { reportId, status } = body;

    if (!reportId || !status) {
      return NextResponse.json(
        { error: "Identifiant reportId et statut requis." },
        { status: 400 }
      );
    }

    const updated = updateReportStatus(reportId, status);

    if (!updated) {
      return NextResponse.json({ error: "Signalement introuvable." }, { status: 404 });
    }

    return NextResponse.json({ success: true, report: updated });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Erreur mise à jour signalement." },
      { status: 500 }
    );
  }
}
