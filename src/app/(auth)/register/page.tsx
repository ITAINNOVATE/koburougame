"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { KoburouLogo } from "@/components/brand/KoburouLogo";
import { KOBUROU_AVATARS } from "@/lib/avatars";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { PARAKOU_DISTRICTS } from "@/types";
import { 
  User, 
  Mail, 
  Lock, 
  MapPin, 
  School, 
  Sparkles, 
  ArrowRight, 
  AlertCircle, 
  CheckCircle, 
  ShieldCheck 
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function RegisterPage() {
  const router = useRouter();
  const { register, isAuthenticated } = useAuth();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(KOBUROU_AVATARS[0].id);
  const [district, setDistrict] = useState<string>(PARAKOU_DISTRICTS[0]);
  const [schoolOrOrg, setSchoolOrOrg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  if (isAuthenticated) {
    router.push("/dashboard");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!username.trim()) {
      setErrorMessage("Veuillez choisir un pseudonyme de joueur.");
      return;
    }
    if (!email.trim()) {
      setErrorMessage("Veuillez renseigner votre adresse e-mail.");
      return;
    }

    setIsLoading(true);
    const res = await register({
      email,
      password,
      username: username.trim(),
      avatarUrl: selectedAvatar,
      district,
      schoolOrOrg: schoolOrOrg.trim() || undefined,
    });
    setIsLoading(false);

    if (res.error) {
      setErrorMessage(res.error);
    } else {
      setSuccessMessage("Compte créé avec succès ! Bienvenue dans la cité des Kobourou (+100 XP offerts).");
      setTimeout(() => router.push("/dashboard"), 1500);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-koburou-pattern">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <KoburouLogo size="lg" variant="full" withBackground priority />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-koburou-green-950 font-display">
            Rejoignez l’aventure Kobourou
          </h2>
          <p className="text-sm text-gray-600 max-w-md mx-auto">
            Créez votre profil de joueur, choisissez votre avatar culturel et défendez les couleurs de votre quartier de Parakou !
          </p>
        </div>

        <Card className="border-koburou-green-900/15 shadow-xl">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl">Inscription Joueur</CardTitle>
              <Badge variant="gold" size="sm" className="gap-1">
                <Sparkles className="h-3 w-3" />
                <span>+100 XP de Bienvenue</span>
              </Badge>
            </div>
            <CardDescription>
              Remplissez les informations ci-dessous pour personnaliser votre expérience.
            </CardDescription>
          </CardHeader>

          <CardContent>
            {errorMessage && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="h-4 w-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {successMessage && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                <CheckCircle className="h-4 w-4 flex-shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* SÉLECTEUR D'AVATAR CULTUREL */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                  1. Choisissez votre Avatar Kobourou
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {KOBUROU_AVATARS.map((avatar) => {
                    const isSelected = selectedAvatar === avatar.id;
                    return (
                      <div
                        key={avatar.id}
                        onClick={() => setSelectedAvatar(avatar.id)}
                        className={cn(
                          "cursor-pointer p-3 rounded-2xl border-2 transition-all flex flex-col items-center text-center select-none",
                          isSelected
                            ? "border-koburou-gold-500 bg-koburou-gold-50/50 shadow-md scale-[1.02]"
                            : "border-gray-200 hover:border-koburou-green-300 bg-white"
                        )}
                      >
                        <div
                          className={cn(
                            "w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center mb-2 shadow-inner text-white",
                            avatar.bgColor
                          )}
                        >
                          <BrandIcon name={avatar.iconName} className="h-6 w-6 text-white" />
                        </div>
                        <div className="font-bold text-xs text-koburou-green-950">
                          {avatar.name}
                        </div>
                        <div className="text-[10px] text-gray-500 font-medium">
                          {avatar.title}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* IDENTIFIANTS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Pseudonyme Joueur *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <User className="h-4 w-4" />
                    </div>
                    <input
                      type="text"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="ex: BioGuerra216"
                      className="block w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-gray-300 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-koburou-green-600 focus:border-transparent transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Adresse e-mail *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <Mail className="h-4 w-4" />
                    </div>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ex: bio.chabi@gmail.com"
                      className="block w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-gray-300 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-koburou-green-600 focus:border-transparent transition"
                    />
                  </div>
                </div>
              </div>

              {/* MOT DE PASSE */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Mot de passe (facultatif si connexion sans mot de passe)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <Lock className="h-4 w-4" />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Au moins 6 caractères"
                    className="block w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-gray-300 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-koburou-green-600 focus:border-transparent transition"
                  />
                </div>
              </div>

              {/* QUARTIER & ÉTABLISSEMENT */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Votre Quartier de Parakou *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="block w-full pl-10 pr-8 py-2.5 text-sm rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-koburou-green-600 focus:border-transparent transition"
                    >
                      {PARAKOU_DISTRICTS.map((dist) => (
                        <option key={dist} value={dist}>
                          {dist}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Établissement / Université (Optionnel)
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <School className="h-4 w-4" />
                    </div>
                    <input
                      type="text"
                      value={schoolOrOrg}
                      onChange={(e) => setSchoolOrOrg(e.target.value)}
                      placeholder="ex: Université de Parakou (UP)"
                      className="block w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-gray-300 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-koburou-green-600 focus:border-transparent transition"
                    />
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-koburou-green-50 border border-koburou-green-200 text-xs text-koburou-green-900 flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-koburou-green-700 flex-shrink-0" />
                <span>
                  Vos données sont protégées. Aucune information personnelle n'est vendue ni partagée conformément à la politique de protection des joueurs.
                </span>
              </div>

              <Button
                type="submit"
                variant="gold"
                size="lg"
                isLoading={isLoading}
                className="w-full font-bold shadow-gold-glow"
                rightIcon={<ArrowRight className="h-5 w-5" />}
              >
                Créer mon compte joueur
              </Button>
            </form>
          </CardContent>

          <CardFooter className="justify-center border-t border-gray-100 pt-4">
            <p className="text-xs text-gray-600">
              Déjà inscrit ?{" "}
              <Link href="/login" className="font-bold text-koburou-green-800 hover:underline">
                Se connecter
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
