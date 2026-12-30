"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { KoburouLogo } from "@/components/brand/KoburouLogo";
import { Mail, Lock, Sparkles, ArrowRight, AlertCircle, CheckCircle } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login, loginAsDemoPlayer, isAuthenticated } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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

    if (!email) {
      setErrorMessage("Veuillez renseigner votre adresse e-mail.");
      return;
    }

    setIsLoading(true);
    const res = await login(email, password);
    setIsLoading(false);

    if (res.error) {
      setErrorMessage(res.error);
    } else {
      setSuccessMessage("Connexion réussie ! Redirection vers votre tableau de bord...");
      setTimeout(() => router.push("/dashboard"), 1000);
    }
  };

  const handleDemoLogin = () => {
    loginAsDemoPlayer();
    router.push("/dashboard");
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-koburou-pattern">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <KoburouLogo size="lg" variant="full" withBackground priority />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-koburou-green-950 font-display">
            Bon retour parmi nous !
          </h2>
          <p className="text-sm text-gray-600">
            Connectez-vous pour retrouver vos points d’XP, badges et classements.
          </p>
        </div>

        <Card className="border-koburou-green-900/15 shadow-xl">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Connexion Joueur</CardTitle>
              <Badge variant="gold" size="sm">
                Explore Parakou
              </Badge>
            </div>
            <CardDescription>
              Entrez vos identifiants pour accéder à votre espace de jeu.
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

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Adresse e-mail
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

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                    Mot de passe
                  </label>
                  <span className="text-[11px] text-koburou-green-700 hover:underline cursor-pointer">
                    Mot de passe oublié ?
                  </span>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <Lock className="h-4 w-4" />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="block w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-gray-300 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-koburou-green-600 focus:border-transparent transition"
                  />
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="md"
                isLoading={isLoading}
                className="w-full font-bold mt-2"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Se connecter
              </Button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-400 font-medium">Ou test direct</span>
              </div>
            </div>

            {/* Accès rapide joueur démo */}
            <Button
              type="button"
              variant="gold"
              size="md"
              onClick={handleDemoLogin}
              className="w-full font-bold shadow-sm"
              leftIcon={<Sparkles className="h-4 w-4" />}
            >
              Tester immédiatement en mode Joueur Démo
            </Button>
          </CardContent>

          <CardFooter className="justify-center border-t border-gray-100 pt-4">
            <p className="text-xs text-gray-600">
              Pas encore de compte ?{" "}
              <Link href="/register" className="font-bold text-koburou-green-800 hover:underline">
                Créer un compte joueur
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
