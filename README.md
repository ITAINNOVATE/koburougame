# KOBUROU GAME — Explore Parakou
> **« La ville se découvre. Le savoir se joue. »**  
> *Plateforme ludique de découverte, de culture et de compétition de Parakou (Bénin)*

---

## 🌟 Présentation du Projet

**KOBUROU GAME** est la première plateforme web et PWA officielle dédiée à la valorisation du patrimoine, de l'histoire, des hauts lieux touristiques et de la culture vivante de la ville de Parakou, initiée par l'écosystème **Explore Parakou**.

Accessible aux habitants, jeunes, familles, scolaires, étudiants et touristes, l'application propose une expérience ludique, moderne et immersive sans aucun mécanisme de jeu de hasard ou de monétisation prédatrice.

---

## 🎮 Les 5 Modes de Jeu

1. **Quiz Kobourou :**  
   Moteur de quiz sécurisé avec évaluation strictly côté serveur (aucune bonne réponse n'est exposée au client avant validation). 5 thématiques vérifiées : *Histoire & Royaumes*, *Monuments & Lieux*, *Marché Arzèkè & Économie*, *Gastronomie du Borgou*, *Langues & Expressions (Baatonu, Dendi)*. Chronomètre configurable avec bonus de rapidité.

2. **Explore Parakou (Carte & Missions de Terrain) :**  
   Carte interactive OpenStreetMap / Leaflet haute précision centrée sur Parakou. Fiches patrimoniales détaillées de 8 lieux authentiques avec coordonnées GPS vérifiées. Système de déblocage triple :
   - Présence réelle par **proximité GPS** (facultative, rayon de 250m).
   - Validation par **Code QR** officiel sur plaque.
   - Résolution d'une **énigme de terrain** (accessible sans activer la géolocalisation).

3. **Photo Mystère :**  
   Grille de 16 tuiles amovibles masquant une photographie authentique d'un monument de Parakou. Dévoilement progressif, indices culturels déductifs et attribution de points d'XP décroissants récompensant la sagacité du joueur.

4. **Culture & Savoirs Kobourou :**  
   Encyclopédie vivante : gastronomie locale (*Wagashi*, *Koba/Télibo*, *Agoun*), lexique bilingue interactif (*Français / Baatonu / Dendi*) avec guide phonétique, traditions royales (*Fête de la Gaani*, *Lignée des Akpaki*), métiers et artisanat d'art (*Tissage bariba*).

5. **Arène Multijoueur & Duels en Direct :**  
   Duels face-à-face synchronisés en temps réel via Supabase Realtime / WebSocket :
   - Création de salon privé avec code d'invitation à 6 caractères (ex: `KOB-742`).
   - Matchmaking rapide entre quartiers de Parakou.
   - Chronométrage de 15s par round et calcul instantané des écarts.
   - Chaque victoire rapporte des points d'honneur au quartier du joueur.

---

## 🏆 Progression & Système de Niveaux

L'application intègre 6 niveaux officiels d'expérience (XP) vérifiés côté serveur :
1. **Visiteur** (0 XP) — *Badge : Passeport Kobourou*
2. **Découvreur** (500 XP) — *Badge : Curieux de Parakou*
3. **Explorateur** (1 500 XP) — *Badge : Pisteur des Traditions*
4. **Ambassadeur** (4 000 XP) — *Badge : Fierté du Borgou*
5. **Maître Kobourou** (10 000 XP) — *Badge : Gardien de la Cité*
6. **Légende Kobourou** (25 000 XP) — *Badge : Étoile Suprême de Parakou*

### Classements Multi-Critères :
- **Classement individuel :** Général, mensuel, hebdomadaire, quotidien avec podium Or/Argent/Bronze.
- **Classement des Quartiers :** *Albarika*, *Banikanni*, *Zongo*, *Titirou*, *Ladji Farani*, *Guéma*, *Kpébié*, *Tourou*, etc.
- **Classement des Établissements :** *Université de Parakou (UP)*, *Lycée Mathieu Bouké*, *Lycée des Jeunes Filles*, *Collège Les Hiboux*, *CEG Tourou*.

---

## 🛡️ Back-Office Administrateur

Accessible sur `/admin` avec gestion des rôles RBAC (*Super Administrateur*, *Administrateur Éditorial*, *Modérateur*) :
- Tableau de bord des métriques globales (joueurs, parties, XP, signalements).
- Gestionnaire de questions de quiz (ajout, modification, suppression).
- Gestionnaire des lieux GPS et clés QR.
- Console de traitement des signalements et requêtes des joueurs.

---

## 💻 Stack Technique

- **Front-end :** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Lucide Icons, Canvas Confetti.
- **Cartographie :** Leaflet & OpenStreetMap (tuiles vectorielles).
- **Back-end & BaaS :** Supabase PostgreSQL, Supabase Auth SSR (`@supabase/ssr`), Supabase Realtime Channels.
- **PWA :** Manifest PWA (`public/manifest.json`), responsive Mobile First.

---

## 🚀 Démarrage Rapide

### Prérequis
- Node.js version 18+ (testé avec Node.js v24.21.0)
- npm version 9+ (testé avec npm 11.19.0)

### Installation
```bash
# 1. Cloner ou naviguer dans le dossier du projet
cd "Koburou Game"

# 2. Installer les dépendances
npm install

# 3. Configurer les variables d'environnement dans .env.local
cp .env.example .env.local

# 4. Lancer le serveur de développement local
npm run dev
```

L'application est disponible immédiatement sur : `http://localhost:3000`.

### Compiler pour la production
```bash
npm run build
npm run start
```

---

## 📚 Documentation Complémentaire

- [`SUPABASE_SETUP.md`](file:///c:/Users/LENOVO%20X13/Desktop/ITA/Koburou%20Game/SUPABASE_SETUP.md) : Guide d'exécution des migrations SQL, politiques RLS et configuration Supabase.
- [`DEPLOYMENT.md`](file:///c:/Users/LENOVO%20X13/Desktop/ITA/Koburou%20Game/DEPLOYMENT.md) : Guide pas à pas de déploiement sur Vercel et configuration PWA.
- [`TEST_SCENARIOS.md`](file:///c:/Users/LENOVO%20X13/Desktop/ITA/Koburou%20Game/TEST_SCENARIOS.md) : Matrice des 8 scénarios de test fonctionnels et de sécurité.

---

## 🤝 Écosystème & Partenariats

Projet conçu et développé sous l'égide de **Explore Parakou**  
Ville de Parakou, Département du Borgou, République du Bénin.  
*Tous droits réservés.*
