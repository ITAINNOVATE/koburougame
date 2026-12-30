"use client";

import React from "react";
import {
  Shield,
  Crown,
  Coins,
  ScrollText,
  GraduationCap,
  Compass,
  MapPin,
  Search,
  Award,
  Utensils,
  Flame,
  Trophy,
  Landmark,
  Users,
  Sparkles,
} from "lucide-react";
import { getAvatarById } from "@/lib/avatars";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Shield,
  Crown,
  Coins,
  ScrollText,
  GraduationCap,
  Compass,
  MapPin,
  Search,
  Award,
  Utensils,
  Flame,
  Trophy,
  Landmark,
  Users,
  Sparkles,
};

export function BrandIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name] || Shield;
  return <Icon className={className} />;
}

export function AvatarIcon({
  avatarId,
  className = "h-5 w-5 text-white",
}: {
  avatarId?: string | null;
  className?: string;
}) {
  const avatar = getAvatarById(avatarId || "guerrier-bariba");
  return <BrandIcon name={avatar.iconName} className={className} />;
}
