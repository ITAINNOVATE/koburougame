# CAHIER DES SCÉNARIOS DE TEST — KOBUROU GAME

Ce document définit les 8 scénarios d'essais fonctionnels, de sécurité et d'ergonomie garantissant la conformité de la plateforme avec le cahier des charges officiel d'**Explore Parakou**.

---

### SCÉNARIO 1 : Inscription, Avatar Culturel & Quartier
- **Objectif :** Valider l'onboarding complet du joueur et la personnalisation de son profil.
- **Étapes :**
  1. Accéder à `/register`.
  2. Sélectionner l'un des 6 avatars culturels (*Cavalier Bariba*, *Princesse Kobourou*, etc.).
  3. Renseigner un pseudonyme (ex: `BioGuerra216`), un e-mail et choisir son quartier d'attache à Parakou (ex: `Albarika`).
  4. Valider le formulaire.
- **Résultat attendu :**
  - Redirection automatique vers `/dashboard`.
  - Attribution du bonus de bienvenue de `+100 XP` et du badge `Passeport Kobourou` (Niveau 1 : *Visiteur*).
  - Affichage immédiat du quartier et de l'avatar dans la barre de navigation.

---

### SCÉNARIO 2 : Moteur de Quiz Solo & Sécurité Anti-Triche
- **Objectif :** S'assurer que le joueur peut jouer un quiz complet et que les réponses ne fuient pas dans le code source client.
- **Étapes :**
  1. Accéder à `/quiz` et sélectionner la catégorie `Histoire & Royaumes`.
  2. Ouvrir les outils de développement navigateur (`F12 > Network / Console`).
  3. Inspecter la charge utile reçue : vérifier que **seules** les questions et options sont présentes, sans aucune propriété `is_correct`.
  4. Répondre à une question avant la fin du chronomètre (20 secondes).
  5. Observer l'appel réseau vers `POST /api/quiz/validate-answer`.
- **Résultat attendu :**
  - L'option choisie s'illumine en vert (si correcte) ou en rouge (si fausse).
  - La bannière d'explication culturelle détaillée s'affiche immédiatement.
  - Bonus de vélocité attribué si la réponse est donnée en moins de 10 secondes.
  - À la 4ème question, l'écran de résultats s'affiche avec explosion de confettis et mise à jour de l'XP.

---

### SCÉNARIO 3 : Explore Parakou (GPS vs QR Code vs Énigme)
- **Objectif :** Valider la découverte d'un monument avec ou sans géolocalisation.
- **Étapes :**
  1. Accéder à `/explore` et basculer entre la **Vue Carte** et la **Vue Fiches**.
  2. Cliquer sur le monument emblématique *Monument Kobourou*.
  3. **Test 1 (Énigme) :** Ouvrir l'onglet *Énigme de Terrain*, saisir « Monument Kobourou » et valider.
  4. **Test 2 (Code QR) :** Dans l'onglet *Code QR*, saisir la clé `KOB-MONUMENT-001` et valider.
  5. **Test 3 (GPS) :** Cliquer sur *Vérifier ma position actuelle*.
- **Résultat attendu :**
  - Si sur place (< 250m) ou si l'énigme/QR code est validé : confetti de victoire, passage du monument en statut *Découvert ✓*, et ajout de `+150 XP` au profil.
  - La jauge d'exploration passe à `1 / 8 Lieux découverts`.

---

### SCÉNARIO 4 : Mode Photo Mystère & Déduction
- **Objectif :** Tester la révélation progressive des tuiles masquantes et la déduction.
- **Étapes :**
  1. Accéder à `/mystery`.
  2. Constater que 2 tuiles sont ouvertes au départ et que les points sont à 250 XP.
  3. Cliquer sur *Dévoiler une tuile* : une tuile supplémentaire disparaît et le score potentiel passe à 240 XP.
  4. Cliquer sur *Révéler un indice* : l'indice textuel apparaît et le score potentiel passe à 220 XP.
  5. Saisir « Monument Kobourou » et valider.
- **Résultat attendu :**
  - L'image entière est révélée sans voile.
  - Message de félicitations avec attribution des points calculés au profil.
  - Bouton permettant de passer au défi mystère suivant.

---

### SCÉNARIO 5 : Multijoueur & Duel en Direct
- **Objectif :** Vérifier la création d'un salon privé et le matchmaking aléatoire.
- **Étapes :**
  1. Accéder à `/duels`.
  2. Cliquer sur *Créer mon Salon* : un code à 6 caractères (ex: `KOB-489`) est généré.
  3. Dans un deuxième onglet (ou fenêtre privée), accéder à `/duels`, saisir ce code et cliquer sur *Rejoindre*.
  4. Observer la transition automatique du lobby vers l'arène de duel.
  5. Répondre aux questions des 4 rounds face-à-face.
- **Résultat attendu :**
  - Synchronisation en direct des scores des deux joueurs.
  - À la fin du 4ème round, proclamation du vainqueur ou de l'égalité.
  - Les points de victoire sont crédités au classement du quartier du vainqueur.

---

### SCÉNARIO 6 : Classements Multi-Critères & Quartiers
- **Objectif :** Tester le filtrage des classements par catégorie et par période.
- **Étapes :**
  1. Accéder à `/leaderboard`.
  2. Consulter l'onglet *Joueurs* : vérifier la présence du podium Or/Argent/Bronze et de la liste complète.
  3. Basculer sur l'onglet *Quartiers* : constater les scores cumulés de chaque quartier de Parakou (*Albarika*, *Banikanni*, *Zongo*, *Titirou*...).
  4. Basculer sur l'onglet *Établissements* : vérifier la position de l'Université de Parakou et des lycées.
  5. Tester les filtres temporels (*Général*, *Ce mois*, *Cette semaine*, *Aujourd'hui*).
- **Résultat attendu :**
  - Données actualisées sans rechargement de page.
  - La ligne du joueur connecté est surlignée avec le tag « Vous ».

---

### SCÉNARIO 7 : Back-Office Administrateur & Rôles RBAC
- **Objectif :** Vérifier l'autonomie éditoriale sans intervention de développement.
- **Étapes :**
  1. Accéder à `/admin`.
  2. Vérifier les compteurs de statistiques globales.
  3. Accéder à `/admin/questions` et cliquer sur *Ajouter une Question*.
  4. Remplir le formulaire avec énoncé, 4 options (en cochant la bonne réponse) et explication culturelle, puis valider.
  5. Accéder à `/admin/reports` et marquer un signalement comme *Résolu*.
- **Résultat attendu :**
  - La nouvelle question apparaît immédiatement dans la banque de questions.
  - Le statut du signalement passe au vert *Résolu*.
  - Sélecteur de rôle RBAC fonctionnel.

---

### SCÉNARIO 8 : Sécurité, Vie Privée & Protection des Mineurs
- **Objectif :** Auditer les garde-fous éthiques et la conformité légale.
- **Contrôles :**
  1. **Absence de jeux de hasard / argent :** Aucun mécanisme payant ou lootbox monétaire n'existe dans le jeu.
  2. **Protection des données personnelles :** La géolocalisation n'est jamais stockée de manière persistante ; seules les validations de missions sont enregistrées.
  3. **Row Level Security (RLS) :** La clé secrète `service_role` n'est pas présente dans les bundles JavaScript clients (vérification par recherche de texte dans `.next/static`).
- **Résultat attendu :**
  - Conformité totale avec les directives d'Explore Parakou et les normes de protection des mineurs.
