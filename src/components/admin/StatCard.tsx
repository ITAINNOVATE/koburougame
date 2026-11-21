import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  trend?: string;
  colorClass?: string;
}

export function StatCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  colorClass = "text-koburou-green-700 bg-koburou-green-100",
}: StatCardProps) {
  return (
    <Card className="border-koburou-green-900/10 shadow-sm hover:shadow-md transition">
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
            {title}
          </span>
          <div className={`p-2.5 rounded-xl ${colorClass}`}>
            <Icon className="h-5 w-5" />
          </div>
        </div>

        <div className="flex items-baseline justify-between gap-2">
          <div className="text-2xl sm:text-3xl font-extrabold text-koburou-green-950 font-display">
            {value}
          </div>
          {trend && (
            <Badge variant="green" size="sm" className="text-[10px]">
              {trend}
            </Badge>
          )}
        </div>

        <p className="text-xs text-gray-500 mt-1">{description}</p>
      </CardContent>
    </Card>
  );
}
