# GUIDE DE CONFIGURATION SUPABASE — KOBUROU GAME

Ce guide détaille pas à pas la mise en place de la base de données PostgreSQL, de l'authentification SSR, des politiques de sécurité Row Level Security (RLS) et du moteur Realtime sur Supabase.

---

## 1. Création du Projet Supabase

1. Rendez-vous sur la console [database.new](https://database.new) ou connectez-vous à votre tableau de bord Supabase.
2. Créez un nouveau projet :
   - **Name :** `Koburou Game - Explore Parakou`
   - **Database Password :** Choisissez un mot de passe robuste (conservez-le précieusement).
   - **Region :** Choisissez la région la plus proche de l'Afrique de l'Ouest (ex: `eu-central-1` Francfort ou `eu-west-1` Irlande).
3. Une fois le projet provisionné (environ 2 minutes), notez dans vos paramètres API (`Settings > API`) :
   - **Project URL :** `https://<votre-id-projet>.supabase.co`
   - **Project API Anon Key :** `eyJh...`

---

## 2. Configuration des Variables d'Environnement

Dans le dossier racine du projet `Koburou Game`, modifiez le fichier `.env.local` :

```env
NEXT_PUBLIC_SUPABASE_URL=https://<votre-id-projet>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...votre_cle_anon_publique...
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME="KOBUROU GAME"
```

> [!CAUTION]
> **Règle de sécurité absolue :** Ne renseignez **jamais** la clé `service_role` (clé secrète avec privilèges administrateur) dans le fichier client `.env.local`. Utilisez exclusivement la clé `anon` publique protégée par les règles RLS.

---

## 3. Exécution de la Migration SQL

1. Dans votre console Supabase, ouvrez l'onglet **SQL Editor** (dans le menu latéral gauche).
2. Cliquez sur **New query**.
3. Copiez l'intégralité du contenu du fichier de migration :  
   [`supabase/migrations/20261120000001_initial_schema.sql`](file:///c:/Users/LENOVO%20X13/Desktop/ITA/Koburou%20Game/supabase/migrations/20261120000001_initial_schema.sql)
4. Collez le code dans l'éditeur SQL et cliquez sur **Run** (ou `Ctrl + Entrée`).
5. Vérifiez que toutes les tables sont créées dans **Table Editor** :
   - `profiles`
   - `categories`
   - `questions`
   - `question_options`
   - `game_sessions`
   - `player_answers`
   - `locations`
   - `exploration_missions`
   - `mission_completions`
   - `mystery_photos`
   - `badges`
   - `player_badges`
   - `xp_transactions`
   - `duels`
   - `reports`
   - `app_settings`

---

## 4. Injection des Données de Démonstration Réelles (Seed)

1. Toujours dans **SQL Editor**, ouvrez une nouvelle requête (**New query**).
2. Copiez le contenu du fichier de données réelles de Parakou :  
   [`supabase/seed.sql`](file:///c:/Users/LENOVO%20X13/Desktop/ITA/Koburou%20Game/supabase/seed.sql)
3. Collez le code et cliquez sur **Run**.
4. Cela insérera immédiatement :
   - Les 5 catégories de quiz officielles.
   - Les premières questions vérifiées sur les rois de Parakou, le marché Arzèkè et le Wagashi.
   - Les 5 monuments vérifiés avec leurs coordonnées GPS réelles.
   - Les 8 badges d'honneur officiels.

---

## 5. Configuration de l'Authentification (Supabase Auth)

1. Rendez-vous dans **Authentication > URL Configuration** :
   - **Site URL :** `http://localhost:3000` (ou votre URL de production Vercel)
   - **Redirect URLs :** Ajoutez :
     - `http://localhost:3000/auth/callback`
     - `https://<votre-domaine-vercel>.vercel.app/auth/callback`
2. Dans **Authentication > Providers** :
   - Assurez-vous que le provider **Email** est activé.
   - Pour les tests de développement, vous pouvez désactiver temporairement l'option **Confirm email** dans **Email Auth** afin de tester l'inscription instantanée sans attendre la réception d'e-mail de confirmation.

---

## 6. Activation de la Réplication Realtime (Pour les Duels)

Pour permettre la synchronisation temps réel des salons multijoueurs :
1. Rendez-vous dans **Database > Publications**.
2. Cliquez sur `supabase_realtime`.
3. Assurez-vous que la table `duels` est cochée dans les tables surveillées en Realtime.
4. Si nécessaire, exécutez cette commande dans l'éditeur SQL :
   ```sql
   ALTER PUBLICATION supabase_realtime ADD TABLE public.duels;
   ```

---

## 7. Vérification des Politiques de Sécurité (RLS)

Toutes les tables créées intègrent l'instruction `ALTER TABLE ... ENABLE ROW LEVEL SECURITY;`.
- **Lecture publique :** Les tables `categories`, `locations`, `badges` et `profiles` sont consultables publiquement (nécessaire pour afficher les classements des quartiers et les fiches culturelles).
- **Modification réservée :** Un utilisateur ne peut modifier que sa propre ligne dans `profiles` (`auth.uid() = id`).
- **Antitriche XP :** Seul le trigger serveur `handle_xp_transaction()` calcule les niveaux et incrémente l'XP lors d'une insertion validée dans `xp_transactions`. Les clients ne peuvent pas mettre à jour leur XP de manière arbitraire.
