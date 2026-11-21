"use client";

import React, { useState, useEffect } from "react";
import { AdminReport } from "@/lib/admin/admin-store";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AlertTriangle, CheckCircle, XCircle, Clock, Check } from "lucide-react";

export default function AdminReportsPage() {
  const [reports, setReports] = useState<AdminReport[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isLoading, setIsLoading] = useState(true);

  const fetchReports = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/reports");
      const data = await res.json();
      setReports(data.reports || []);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleUpdateStatus = async (reportId: string, newStatus: "resolved" | "dismissed") => {
    try {
      const res = await fetch("/api/admin/reports", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reportId, status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setReports((prev) =>
          prev.map((r) => (r.id === reportId ? { ...r, status: newStatus } : r))
        );
      }
    } catch (e) {
      alert("Erreur mise à jour statut.");
    }
  };

  const filtered = reports.filter(
    (r) => statusFilter === "all" || r.status === statusFilter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-koburou-green-950 font-display">
            Signalements & Modération
          </h1>
          <p className="text-xs text-gray-500">
            Traitez les suggestions, remarques culturelles et signalements des explorateurs de Parakou.
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs">
          {(["all", "pending", "resolved"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-xl font-bold transition ${
                statusFilter === s
                  ? "bg-koburou-green-800 text-white"
                  : "bg-koburou-sand-100 text-gray-600 hover:bg-koburou-sand-200"
              }`}
            >
              {s === "all" ? "Tous" : s === "pending" ? "En attente" : "Résolus"}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((report) => (
          <Card key={report.id} className="border-koburou-green-900/10 shadow-sm p-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-2">
              <div className="flex items-center gap-2">
                <Badge
                  variant={
                    report.status === "pending"
                      ? "gold"
                      : report.status === "resolved"
                      ? "green"
                      : "default"
                  }
                  size="sm"
                >
                  {report.status === "pending"
                    ? "En attente"
                    : report.status === "resolved"
                    ? "Résolu"
                    : "Classé"}
                </Badge>
                <span className="text-xs font-bold text-gray-700 capitalize">
                  Type : {report.itemType}
                </span>
                <span className="text-xs text-gray-400">• Par @{report.reportedBy}</span>
              </div>

              <div className="text-[11px] text-gray-400">
                {new Date(report.createdAt).toLocaleDateString("fr-FR")}
              </div>
            </div>

            <h4 className="font-bold text-sm text-koburou-green-950 mb-1">
              {report.itemTitle} — <span className="text-gray-500 font-normal">{report.reason}</span>
            </h4>
            <p className="text-xs text-gray-600 leading-relaxed bg-koburou-sand-50 p-2.5 rounded-xl border border-gray-100 mb-3">
              « {report.details} »
            </p>

            {report.status === "pending" && (
              <div className="flex items-center justify-end gap-2 pt-1 border-t border-gray-100">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleUpdateStatus(report.id, "dismissed")}
                  className="text-xs"
                >
                  Classer sans suite
                </Button>
                <Button
                  variant="gold"
                  size="sm"
                  onClick={() => handleUpdateStatus(report.id, "resolved")}
                  className="text-xs font-bold"
                  leftIcon={<Check className="h-3.5 w-3.5" />}
                >
                  Marquer comme résolu
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
