import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { 
  Sparkles, 
  MapPin, 
  HelpCircle, 
  Camera, 
  BookOpen, 
  Swords, 
  Trophy, 
  ShieldCheck, 
  Compass, 
  Award, 
  ArrowRight,
  Flame,
  CheckCircle2
} from "lucide-react";
import { KOBUROU_LEVELS, PARAKOU_DISTRICTS } from "@/types";

export default function HomePage() {
  const modes = [
    {
      title: "Quiz Kobourou",
      description: "Testez votre culture générale sur l'histoire, les rois, les quartiers et l'économie de Parakou avec validation instantanée.",
      icon: HelpCircle,
      href: "/quiz",
      color: "from-emerald-600 to-green-700",
      accent: "text-emerald-600",
      bgLight: "bg-emerald-50",
      badge: "Mode Solo & Chrono",
    },
    {
      title: "Photo Mystère",
      description: "Une vraie photographie de Parakou se dévoile tuile par tuile. Serez-vous le plus rapide à reconnaître le lieu, monument ou produit ?",
      icon: Camera,
      href: "/mystery",
      color: "from-teal-600 to-cyan-700",
      accent: "text-teal-600",
      bgLight: "bg-teal-50",
      badge: "Observation & Rapidité",
    },
    {
      title: "Explore Parakou",
      description: "Carte interactive et missions d'exploration de Parakou. Validez vos découvertes sur le terrain par GPS, QR code ou énigmes.",
      icon: MapPin,
      href: "/explore",
      color: "from-amber-500 to-amber-700",
      accent: "text-amber-600",
      bgLight: "bg-amber-50",
      badge: "Carte & Missions",
    },
    {
      title: "Duels Multijoueur",
      description: "Défiez vos amis ou des joueurs de votre quartier en temps réel. Salons privés par code ou parties aléatoires synchronisées.",
      icon: Swords,
      href: "/duels",
      color: "from-red-600 to-rose-700",
      accent: "text-rose-600",
      bgLight: "bg-rose-50",
      badge: "Temps Réel",
    },
    {
      title: "Classements & Fierté",
      description: "Faites briller votre quartier (Albarika, Banikanni, Zongo...) et votre collège ou université dans les classements officiels.",
      icon: Trophy,
      href: "/leaderboard",
      color: "from-yellow-500 to-amber-600",
      accent: "text-yellow-600",
      bgLight: "bg-yellow-50",
      badge: "Compétition Saine",
    },
    {
      title: "Tournois Officiels",
      description: "Rejoignez les compétitions inter-quartiers et inter-établissements de Parakou pour remporter des distinctions d'honneur.",
      icon: Award,
      href: "/tournaments",
      color: "from-emerald-700 to-teal-800",
      accent: "text-emerald-700",
      bgLight: "bg-emerald-50",
      badge: "Défis Collectifs",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-koburou-green-900 via-koburou-green-800 to-koburou-green-950 text-white pt-12 pb-20 px-4 sm:px-6 lg:px-8">
        {/* Motifs géométriques subtils en arrière-plan */}
        <div className="absolute inset-0 bg-koburou-geometric opacity-20 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-koburou-gold-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-koburou-green-400/20 blur-3xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto text-center space-y-6">
          {/* Logo officiel KOBUROU GAME agrandi (sans fond, contour blanc lumineux) */}
          <div className="flex justify-center">
            <Image
              src="/images/logos/koburou-logo-transparent.png"
              alt="KOBUROU GAME by Explore Parakou"
              width={960}
              height={320}
              priority
              sizes="(max-width: 640px) 300px, 420px"
              className="h-24 sm:h-32 w-auto object-contain drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]"
            />
          </div>

          {/* Badge officiel Explore Parakou */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold text-koburou-gold-300 shadow-inner">
            <Sparkles className="h-4 w-4 text-koburou-gold-400 animate-pulse" />
            <span>Porté par l’écosystème Explore Parakou</span>
            <span className="hidden sm:inline text-white/40">|</span>
            <span className="hidden sm:inline text-emerald-200">Borgou, Bénin</span>
          </div>

          {/* Titre principal */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight font-display leading-[1.1]">
            La ville se découvre. <br />
            <span className="bg-gradient-to-r from-koburou-gold-300 via-koburou-gold-400 to-amber-200 bg-clip-text text-transparent drop-shadow-sm">
              Le savoir se joue.
            </span>
          </h1>

          {/* Description */}
          <p className="max-w-2xl mx-auto text-base sm:text-xl text-emerald-100 font-normal leading-relaxed">
            Bienvenue sur <strong>KOBUROU GAME</strong>, la première plateforme ludique dédiée à la valorisation du patrimoine, des hauts lieux touristiques et de l’histoire vivante de Parakou.
          </p>

          {/* Boutons d'Action Principaux */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/quiz" className="w-full sm:w-auto">
              <Button
                variant="gold"
                size="lg"
                className="w-full sm:w-auto text-base px-8 py-6 font-bold shadow-gold-glow"
                rightIcon={<ArrowRight className="h-5 w-5" />}
              >
                Jouer au Quiz Kobourou
              </Button>
            </Link>

            <Link href="/explore" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto text-base px-8 py-6 border-white/40 text-white hover:bg-white/10"
                leftIcon={<Compass className="h-5 w-5 text-koburou-gold-400" />}
              >
                Explorer la Carte de Parakou
              </Button>
            </Link>
          </div>

          {/* Métriques clés en réassurance */}
          <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto border-t border-white/15">
            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
              <div className="text-2xl sm:text-3xl font-extrabold text-koburou-gold-400 font-display">6</div>
              <div className="text-xs text-emerald-200">Niveaux de Maîtrise</div>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
              <div className="text-2xl sm:text-3xl font-extrabold text-koburou-gold-400 font-display">100%</div>
              <div className="text-xs text-emerald-200">Lieux Réels Vérifiés</div>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
              <div className="text-2xl sm:text-3xl font-extrabold text-koburou-gold-400 font-display">16+</div>
              <div className="text-xs text-emerald-200">Quartiers de Parakou</div>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
              <div className="text-2xl sm:text-3xl font-extrabold text-koburou-gold-400 font-display">0 FCFA</div>
              <div className="text-xs text-emerald-200">100% Éducatif & Gratuit</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION MODES DE JEU */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <Badge variant="gold" size="md">
            Une Expérience Multidimensionnelle
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-koburou-green-950 font-display">
            5 Façons Uniques d’Explorer Parakou
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            Que vous soyez seul, entre amis ou en famille, chaque mode propose une immersion captivante dans les richesses de la cité du Borgou.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modes.map((mode) => {
            const Icon = mode.icon;
            return (
              <Link key={mode.title} href={mode.href} className="group">
                <Card interactive className="h-full flex flex-col justify-between">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-3">
                      <div className={`p-3 rounded-2xl ${mode.bgLight} ${mode.accent} transition-transform group-hover:scale-110`}>
                        <Icon className="h-7 w-7" />
                      </div>
                      <Badge variant="green" size="sm">
                        {mode.badge}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl group-hover:text-koburou-gold-600 transition-colors">
                      {mode.title}
                    </CardTitle>
                    <CardDescription className="pt-2 text-sm">
                      {mode.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-2">
                    <div className="flex items-center text-sm font-semibold text-koburou-green-700 group-hover:text-koburou-gold-600 transition-colors gap-1.5">
                      <span>Découvrir ce mode</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SECTION PROGRESSION & 6 NIVEAUX KOBUROU */}
      <section className="py-16 bg-koburou-sand-100 border-y border-koburou-green-900/10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <Badge variant="green" size="md">
              Système de Niveaux & Badges
            </Badge>
            <h2 className="text-3xl font-extrabold text-koburou-green-950 font-display">
              De Visiteur à Légende Kobourou
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Gagnez des points d’expérience (XP) vérifiés côté serveur à chaque quiz réussi, énigme résolue et monument visité.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {KOBUROU_LEVELS.map((lvl) => (
              <div
                key={lvl.level}
                className="bg-white p-5 rounded-2xl border border-koburou-green-900/10 shadow-sm flex items-start gap-4 hover:border-koburou-gold-400 transition"
              >
                <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-gradient-to-br from-koburou-green-700 to-koburou-green-900 text-koburou-gold-400 font-bold flex items-center justify-center font-display text-lg shadow-sm">
                  {lvl.levelNumber}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-koburou-green-950 text-base">{lvl.level}</h3>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-koburou-gold-100 text-koburou-gold-800">
                      {lvl.minXp} XP
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-koburou-green-700">Badge : {lvl.badgeName}</p>
                  <p className="text-xs text-gray-500">{lvl.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION QUARTIERS DE PARAKOU */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="bg-gradient-to-r from-koburou-green-900 to-koburou-green-800 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-koburou-gold-300">
              <Award className="h-4 w-4" />
              <span>Fierté Communautaire</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-display leading-tight">
              Représentez Votre Quartier à Parakou
            </h2>
            <p className="text-emerald-100 text-base sm:text-lg leading-relaxed">
              Que vous résidiez à <strong>Albarika</strong>, <strong>Banikanni</strong>, <strong>Zongo</strong>, <strong>Titirou</strong> ou <strong>Ladji Farani</strong>, vos victoires rapportent des points d'honneur à votre communauté sur le classement général des quartiers !
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {PARAKOU_DISTRICTS.slice(0, 10).map((district) => (
                <span
                  key={district}
                  className="px-3 py-1 rounded-lg bg-white/10 text-xs font-medium border border-white/15"
                >
                  #{district}
                </span>
              ))}
              <span className="px-3 py-1 rounded-lg bg-koburou-gold-500/20 text-koburou-gold-300 text-xs font-semibold">
                + bien d'autres
              </span>
            </div>

            <div className="pt-4">
              <Link href="/leaderboard">
                <Button variant="gold" size="lg" className="font-bold">
                  Consulter les Classements des Quartiers
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
