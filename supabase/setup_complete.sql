-- =====================================================================
-- KOBUROU GAME — SCRIPT D'INITIALISATION COMPLET SUPABASE (IDEMPOTENT)
-- Projet : https://egiuksmtdkcakfwcikzy.supabase.co
-- Copiez-collez ce fichier entier dans Supabase > SQL Editor > New query > Run
-- =====================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. TYPES ENUM (création sécurisée idempotente)
DO $$ BEGIN
  CREATE TYPE user_role AS ENUM ('super_admin', 'editorial_admin', 'moderator', 'player');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE question_difficulty AS ENUM ('facile', 'moyen', 'difficile', 'expert');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE game_mode_type AS ENUM ('quiz', 'explore', 'mystery', 'duel');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE duel_status AS ENUM ('waiting', 'active', 'finished', 'cancelled');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE resource_kind AS ENUM ('document', 'image', 'audio', 'video', 'link', 'note');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE resource_status AS ENUM ('draft', 'validated', 'archived');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- 3. TABLES PRINCIPALES
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT DEFAULT 'guerrier-bariba',
  role user_role DEFAULT 'player'::user_role NOT NULL,
  xp INTEGER DEFAULT 100 NOT NULL,
  level TEXT DEFAULT 'Visiteur' NOT NULL,
  district TEXT DEFAULT 'Albarika',
  school_or_org TEXT,
  streak_days INTEGER DEFAULT 1 NOT NULL,
  last_active_date DATE DEFAULT CURRENT_DATE,
  games_played INTEGER DEFAULT 0 NOT NULL,
  total_victories INTEGER DEFAULT 0 NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  icon TEXT DEFAULT 'HelpCircle' NOT NULL,
  color TEXT DEFAULT '#10B981' NOT NULL,
  display_order INTEGER DEFAULT 0 NOT NULL,
  is_active BOOLEAN DEFAULT TRUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.quiz_resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  category_slug TEXT NOT NULL,
  resource_type resource_kind NOT NULL DEFAULT 'document',
  file_url TEXT,
  external_url TEXT,
  file_name TEXT,
  mime_type TEXT,
  file_size_bytes BIGINT,
  author_source TEXT,
  tags TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
  status resource_status NOT NULL DEFAULT 'validated',
  uploaded_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES public.categories(id) ON DELETE CASCADE NOT NULL,
  difficulty question_difficulty DEFAULT 'moyen' NOT NULL,
  question_text TEXT NOT NULL,
  explanation TEXT NOT NULL,
  time_limit_seconds INTEGER DEFAULT 20 NOT NULL,
  points INTEGER DEFAULT 50 NOT NULL,
  resource_id UUID REFERENCES public.quiz_resources(id) ON DELETE SET NULL,
  source_reference TEXT,
  media_url TEXT,
  is_active BOOLEAN DEFAULT TRUE NOT NULL,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.question_options (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id UUID REFERENCES public.questions(id) ON DELETE CASCADE NOT NULL,
  option_text TEXT NOT NULL,
  is_correct BOOLEAN DEFAULT FALSE NOT NULL
);

CREATE TABLE IF NOT EXISTS public.game_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  game_mode game_mode_type DEFAULT 'quiz' NOT NULL,
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  score INTEGER DEFAULT 0 NOT NULL,
  xp_earned INTEGER DEFAULT 0 NOT NULL,
  questions_total INTEGER DEFAULT 0 NOT NULL,
  questions_correct INTEGER DEFAULT 0 NOT NULL,
  duration_seconds INTEGER DEFAULT 0 NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.player_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES public.game_sessions(id) ON DELETE CASCADE NOT NULL,
  question_id UUID REFERENCES public.questions(id) ON DELETE CASCADE NOT NULL,
  selected_option_id UUID REFERENCES public.question_options(id) ON DELETE CASCADE,
  is_correct BOOLEAN NOT NULL,
  time_taken_seconds NUMERIC(5,2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  latitude NUMERIC(10, 7) NOT NULL,
  longitude NUMERIC(10, 7) NOT NULL,
  address TEXT NOT NULL,
  image_url TEXT NOT NULL,
  qr_code_key TEXT UNIQUE NOT NULL,
  riddle_hint TEXT,
  points_reward INTEGER DEFAULT 100 NOT NULL,
  is_verified BOOLEAN DEFAULT TRUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.exploration_missions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location_id UUID REFERENCES public.locations(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  instructions TEXT NOT NULL,
  riddle_question TEXT,
  riddle_answer_hash TEXT,
  reward_xp INTEGER DEFAULT 150 NOT NULL,
  is_active BOOLEAN DEFAULT TRUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.mission_completions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  mission_id UUID REFERENCES public.exploration_missions(id) ON DELETE CASCADE NOT NULL,
  completed_via TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id, mission_id)
);

CREATE TABLE IF NOT EXISTS public.mystery_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  accepted_answers TEXT[] NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT NOT NULL,
  category TEXT NOT NULL,
  hints TEXT[] NOT NULL,
  points_base INTEGER DEFAULT 200 NOT NULL,
  is_active BOOLEAN DEFAULT TRUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  icon_name TEXT NOT NULL,
  xp_required INTEGER DEFAULT 0 NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.player_badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  badge_id UUID REFERENCES public.badges(id) ON DELETE CASCADE NOT NULL,
  unlocked_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id, badge_id)
);

CREATE TABLE IF NOT EXISTS public.xp_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  amount INTEGER NOT NULL,
  source_type TEXT NOT NULL,
  source_id UUID,
  description TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.duels (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invite_code VARCHAR(8) UNIQUE NOT NULL,
  creator_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  opponent_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  status duel_status DEFAULT 'waiting' NOT NULL,
  creator_score INTEGER DEFAULT 0 NOT NULL,
  opponent_score INTEGER DEFAULT 0 NOT NULL,
  winner_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  finished_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS public.reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  item_type TEXT NOT NULL,
  item_id TEXT,
  reason TEXT NOT NULL,
  details TEXT,
  status TEXT DEFAULT 'pending' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.app_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  description TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 4. INDEX DE PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_profiles_xp ON public.profiles(xp DESC);
CREATE INDEX IF NOT EXISTS idx_profiles_district ON public.profiles(district);
CREATE INDEX IF NOT EXISTS idx_questions_category ON public.questions(category_id);
CREATE INDEX IF NOT EXISTS idx_questions_resource ON public.questions(resource_id);
CREATE INDEX IF NOT EXISTS idx_question_options_question ON public.question_options(question_id);
CREATE INDEX IF NOT EXISTS idx_quiz_resources_category ON public.quiz_resources(category_slug);

-- 5. FONCTIONS & TRIGGERS (Niveaux, XP, Création automatique de profil à l'inscription)
CREATE OR REPLACE FUNCTION public.calculate_koburou_level(total_xp INTEGER)
RETURNS TEXT AS $$
BEGIN
  IF total_xp >= 25000 THEN RETURN 'Légende Kobourou';
  ELSIF total_xp >= 10000 THEN RETURN 'Maître Kobourou';
  ELSIF total_xp >= 4000 THEN RETURN 'Ambassadeur';
  ELSIF total_xp >= 1500 THEN RETURN 'Explorateur';
  ELSIF total_xp >= 500 THEN RETURN 'Découvreur';
  ELSE RETURN 'Visiteur';
  END IF;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

CREATE OR REPLACE FUNCTION public.handle_xp_transaction()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.profiles
  SET
    xp = xp + NEW.amount,
    level = public.calculate_koburou_level(xp + NEW.amount),
    updated_at = NOW()
  WHERE id = NEW.user_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_xp_transaction_added ON public.xp_transactions;
CREATE TRIGGER on_xp_transaction_added
AFTER INSERT ON public.xp_transactions
FOR EACH ROW EXECUTE FUNCTION public.handle_xp_transaction();

-- Création automatique du profil joueur lors d'une inscription Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, username, full_name, avatar_url, district, school_or_org, xp, level)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1) || '_' || substr(NEW.id::text, 1, 4)),
    NEW.raw_user_meta_data->>'full_name',
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', 'guerrier-bariba'),
    COALESCE(NEW.raw_user_meta_data->>'district', 'Albarika'),
    NEW.raw_user_meta_data->>'school_or_org',
    100,
    'Visiteur'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 6. ROW LEVEL SECURITY (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.player_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exploration_missions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mission_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mystery_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.player_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.xp_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.duels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_settings ENABLE ROW LEVEL SECURITY;

-- Nettoyage puis création propre des politiques RLS
DROP POLICY IF EXISTS "Profiles lecture publique" ON public.profiles;
DROP POLICY IF EXISTS "Profiles insertion par propriétaire" ON public.profiles;
DROP POLICY IF EXISTS "Profiles modification par propriétaire" ON public.profiles;
CREATE POLICY "Profiles lecture publique" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Profiles insertion par propriétaire" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Profiles modification par propriétaire" ON public.profiles FOR UPDATE USING (auth.uid() = id);

DROP POLICY IF EXISTS "Categories actives lecture publique" ON public.categories;
CREATE POLICY "Categories actives lecture publique" ON public.categories FOR SELECT USING (is_active = true);

DROP POLICY IF EXISTS "Questions actives lecture" ON public.questions;
DROP POLICY IF EXISTS "Questions gestion admin" ON public.questions;
CREATE POLICY "Questions actives lecture" ON public.questions FOR SELECT USING (is_active = true);
CREATE POLICY "Questions gestion admin" ON public.questions FOR ALL USING (
  EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role IN ('super_admin', 'editorial_admin', 'moderator'))
);

DROP POLICY IF EXISTS "Options lecture" ON public.question_options;
DROP POLICY IF EXISTS "Options gestion admin" ON public.question_options;
CREATE POLICY "Options lecture" ON public.question_options FOR SELECT USING (true);
CREATE POLICY "Options gestion admin" ON public.question_options FOR ALL USING (
  EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role IN ('super_admin', 'editorial_admin', 'moderator'))
);

DROP POLICY IF EXISTS "Quiz resources lecture" ON public.quiz_resources;
DROP POLICY IF EXISTS "Quiz resources gestion admin" ON public.quiz_resources;
CREATE POLICY "Quiz resources lecture" ON public.quiz_resources FOR SELECT USING (status = 'validated');
CREATE POLICY "Quiz resources gestion admin" ON public.quiz_resources FOR ALL USING (
  EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role IN ('super_admin', 'editorial_admin', 'moderator'))
);

DROP POLICY IF EXISTS "Locations vérifiés lecture publique" ON public.locations;
CREATE POLICY "Locations vérifiés lecture publique" ON public.locations FOR SELECT USING (is_verified = true);

DROP POLICY IF EXISTS "Badges lecture publique" ON public.badges;
CREATE POLICY "Badges lecture publique" ON public.badges FOR SELECT USING (true);

DROP POLICY IF EXISTS "Player Badges lecture publique" ON public.player_badges;
CREATE POLICY "Player Badges lecture publique" ON public.player_badges FOR SELECT USING (true);

DROP POLICY IF EXISTS "Game sessions par propriétaire" ON public.game_sessions;
CREATE POLICY "Game sessions par propriétaire" ON public.game_sessions FOR ALL USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Mission completions par propriétaire" ON public.mission_completions;
CREATE POLICY "Mission completions par propriétaire" ON public.mission_completions FOR ALL USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "XP Transactions lecture propriétaire" ON public.xp_transactions;
DROP POLICY IF EXISTS "XP Transactions insertion propriétaire" ON public.xp_transactions;
CREATE POLICY "XP Transactions lecture propriétaire" ON public.xp_transactions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "XP Transactions insertion propriétaire" ON public.xp_transactions FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Reports insertion joueurs" ON public.reports;
DROP POLICY IF EXISTS "Reports gestion admin" ON public.reports;
CREATE POLICY "Reports insertion joueurs" ON public.reports FOR INSERT WITH CHECK (auth.uid() = reporter_id);
CREATE POLICY "Reports gestion admin" ON public.reports FOR ALL USING (
  EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role IN ('super_admin', 'editorial_admin', 'moderator'))
);

-- 7. BUCKET SUPABASE STORAGE POUR LES DOCUMENTS & MÉDIAS QUIZ
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'quiz-resources',
  'quiz-resources',
  true,
  10485760,
  ARRAY[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
    'text/csv',
    'application/json',
    'image/jpeg',
    'image/png',
    'image/webp',
    'audio/mpeg',
    'audio/wav',
    'audio/ogg',
    'video/mp4'
  ]
)
ON CONFLICT (id) DO NOTHING;

-- 8. DONNÉES INITIALES AUTHENTIQUES DE PARAKOU (SEED — UUID hexadécimaux valides)
INSERT INTO public.categories (id, name, slug, description, icon, color, display_order, is_active)
VALUES
  ('c1000000-0000-4000-8000-000000000001', 'Histoire & Royaumes', 'histoire-royaumes', 'Légendes fondatrices, lignée des Akpaki et origines de la cité des Kobourou.', 'Crown', '#064E3B', 1, true),
  ('c1000000-0000-4000-8000-000000000002', 'Monuments & Lieux', 'monuments-lieux', 'Du monument Kobourou au Musée de plein air et à la gare ferroviaire.', 'MapPin', '#D97706', 2, true),
  ('c1000000-0000-4000-8000-000000000003', 'Marché Arzèkè & Économie', 'marche-arzeke', 'Le grand carrefour commercial du Nord-Bénin et les échanges régionaux.', 'Coins', '#059669', 3, true),
  ('c1000000-0000-4000-8000-000000000004', 'Gastronomie du Borgou', 'gastronomie', 'Wagashi frit, koba, pâte d''igname pilée et délices des marchés parakois.', 'Utensils', '#EA580C', 4, true),
  ('c1000000-0000-4000-8000-000000000005', 'Langues & Expressions', 'langues-expressions', 'Savoirs populaires en langues Baatonu, Dendi, Peule et Yoruba.', 'BookOpen', '#4338CA', 5, true)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.quiz_resources (id, title, description, category_slug, resource_type, author_source, tags, status)
VALUES
  ('d1000000-0000-4000-8000-000000000001', 'Chronique de la dynastie des Akpaki de Parakou', 'Fiche historique de référence sur l''intronisation des souverains traditionnels de Parakou, l''origine du nom Para-kourou et le rôle du quartier Komiguéa.', 'histoire-royaumes', 'note', 'Comité Patrimoine Explore Parakou', ARRAY['Akpaki', 'Komiguéa', 'Histoire'], 'validated'),
  ('d1000000-0000-4000-8000-000000000002', 'Dossier économique : Le Grand Marché International Arzèkè', 'Synthèse documentaire sur les flux commerciaux entre Parakou, le Niger et le Nigéria et la filière coton.', 'marche-arzeke', 'note', 'Observatoire Local du Commerce – Borgou', ARRAY['Arzèkè', 'Commerce', 'RNIE 2'], 'validated'),
  ('d1000000-0000-4000-8000-000000000003', 'Guide gastronomique : Fabrication artisanale du Wagashi & Koba', 'Documentation culinaire validée sur la coagulation au calotropis procera et la préparation du Koba.', 'gastronomie', 'note', 'Collectif Femmes Artisanes du Borgou', ARRAY['Wagashi', 'Koba', 'Peul'], 'validated'),
  ('d1000000-0000-4000-8000-000000000004', 'Lexique bilingue vérifié : Salutations Baatonu & Dendi', 'Répertoire phonétique des salutations, proverbes et expressions usuelles de Parakou.', 'langues-expressions', 'note', 'Département Langues & Cultures – UP', ARRAY['Baatonu', 'Dendi', 'Phonétique'], 'validated')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.questions (id, category_id, difficulty, question_text, explanation, time_limit_seconds, points, resource_id, source_reference, is_active)
VALUES
  ('a1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'facile', 'Que signifie traditionnellement le terme « Parakou » dans l''histoire locale ?', 'Le nom Parakou dérive de l''expression « Para-kourou » signifiant « la ville de tout le monde » ou le carrefour hospitalier où convergent tous les voyageurs.', 20, 50, 'd1000000-0000-4000-8000-000000000001', 'Chronique des Akpaki', true),
  ('a1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'moyen', 'Quel est le titre traditionnel porté par le roi ou dignitaire suprême de Parakou ?', 'Le souverain traditionnel de Parakou porte le titre d''Akpaki de Parakou, gardien coutumier séculaire du trône des Kobourou.', 20, 75, 'd1000000-0000-4000-8000-000000000001', 'Chronique des Akpaki', true),
  ('a1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000002', 'facile', 'Que représente le célèbre Monument Kobourou situé au carrefour central de Parakou ?', 'Le Monument Kobourou symbolise la concorde, l''union et les forces vives des peuples du Borgou, érigé comme l''emblème protecteur de la ville.', 20, 50, NULL, 'Explore Parakou', true),
  ('a1000000-0000-4000-8000-000000000004', 'c1000000-0000-4000-8000-000000000003', 'facile', 'Comment s''appelle le grand marché international couvert qui anime le cœur de Parakou ?', 'Le marché international Arzèkè (terme signifiant la prospérité, la richesse et la chance) est l''un des plus grands carrefours marchands d''Afrique de l''Ouest.', 20, 50, 'd1000000-0000-4000-8000-000000000002', 'Dossier Arzèkè', true),
  ('a1000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000004', 'facile', 'Quel célèbre fromage traditionnel à pâte molle, souvent teinté en rouge, est une spécialité renommée de Parakou et du Borgou ?', 'Le Wagashi est le fromage traditionnel peul fabriqué à base de lait frais de vache et coagulé avec la sève du calotropis procera.', 20, 50, 'd1000000-0000-4000-8000-000000000003', 'Guide gastronomique Borgou', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.question_options (id, question_id, option_text, is_correct)
VALUES
  ('e1000000-0000-4000-8000-000000000011', 'a1000000-0000-4000-8000-000000000001', 'La ville de tout le monde / Le carrefour hospitalier', true),
  ('e1000000-0000-4000-8000-000000000012', 'a1000000-0000-4000-8000-000000000001', 'La forêt impénétrable des guerriers', false),
  ('e1000000-0000-4000-8000-000000000013', 'a1000000-0000-4000-8000-000000000001', 'Le fleuve aux eaux limpides', false),
  ('e1000000-0000-4000-8000-000000000014', 'a1000000-0000-4000-8000-000000000001', 'La montagne sacrée du tonnerre', false),

  ('e1000000-0000-4000-8000-000000000021', 'a1000000-0000-4000-8000-000000000002', 'L''Akpaki de Parakou', true),
  ('e1000000-0000-4000-8000-000000000022', 'a1000000-0000-4000-8000-000000000002', 'L''Altesse Sinaboko', false),
  ('e1000000-0000-4000-8000-000000000023', 'a1000000-0000-4000-8000-000000000002', 'Le Djaouro de Banikanni', false),
  ('e1000000-0000-4000-8000-000000000024', 'a1000000-0000-4000-8000-000000000002', 'Le Mogho Naaba', false),

  ('e1000000-0000-4000-8000-000000000031', 'a1000000-0000-4000-8000-000000000003', 'L''union, la solidarité et les forces protectrices de la cité', true),
  ('e1000000-0000-4000-8000-000000000032', 'a1000000-0000-4000-8000-000000000003', 'La victoire maritime coloniale', false),
  ('e1000000-0000-4000-8000-000000000033', 'a1000000-0000-4000-8000-000000000003', 'Une réserve pétrolière historique', false),
  ('e1000000-0000-4000-8000-000000000034', 'a1000000-0000-4000-8000-000000000003', 'Un ancien phare de guidage fluvial', false),

  ('e1000000-0000-4000-8000-000000000041', 'a1000000-0000-4000-8000-000000000004', 'Marché Arzèkè', true),
  ('e1000000-0000-4000-8000-000000000042', 'a1000000-0000-4000-8000-000000000004', 'Marché Dantokpa', false),
  ('e1000000-0000-4000-8000-000000000043', 'a1000000-0000-4000-8000-000000000004', 'Marché Ouando', false),
  ('e1000000-0000-4000-8000-000000000044', 'a1000000-0000-4000-8000-000000000004', 'Marché Saint-Michel', false),

  ('e1000000-0000-4000-8000-000000000051', 'a1000000-0000-4000-8000-000000000005', 'Le Wagashi', true),
  ('e1000000-0000-4000-8000-000000000052', 'a1000000-0000-4000-8000-000000000005', 'Le Roquefort de savane', false),
  ('e1000000-0000-4000-8000-000000000053', 'a1000000-0000-4000-8000-000000000005', 'L''Akpan fermenté', false),
  ('e1000000-0000-4000-8000-000000000054', 'a1000000-0000-4000-8000-000000000005', 'Le Kpètè', false)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.locations (id, name, slug, category, description, latitude, longitude, address, image_url, qr_code_key, riddle_hint, points_reward, is_verified)
VALUES
  ('f1000000-0000-4000-8000-000000000001', 'Monument Kobourou', 'monument-kobourou', 'monument', 'L''emblème majestueux trônant au grand carrefour de Parakou, symbole de la protection et de l''union fraternelle des peuples.', 9.3366000, 2.6167000, 'Carrefour Monument Kobourou, RNIE 2, Parakou', 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80', 'KOB-MONUMENT-001', 'Je veille sur le grand carrefour où convergent les routes du Borgou et de l''Alibori. Mes trois flèches pointent vers les cieux.', 150, true),
  ('f1000000-0000-4000-8000-000000000002', 'Musée de Plein Air de Parakou', 'musee-plein-air', 'culture', 'Un espace muséal exceptionnel reconstituant les habitats traditionnels Baatonu, Peul, Dendi et Fon dans un cadre naturel ombragé.', 9.3486000, 2.6183000, 'Quartier Résidentiel, Parakou', 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=800&q=80', 'KOB-MUSEE-002', 'Mes cours traditionnelles en terre cuite et chaume font revivre l''architecture ancestrale sans quitter la ville.', 200, true),
  ('f1000000-0000-4000-8000-000000000003', 'Grand Marché International Arzèkè', 'grand-marche-arzeke', 'gastronomie', 'Le cœur battant du commerce régional, avec ses étals d''épices, de tissus indigo, de wagashi frais et de produits du sahel.', 9.3400000, 2.6247000, 'Centre-ville, Parakou', 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80', 'KOB-ARZEKE-003', 'Mon nom signifie la fortune et la prospérité. Des milliers de commerçants y échangent chaque jour leurs trésors.', 150, true),
  ('f1000000-0000-4000-8000-000000000004', 'Palais Royal du Kobourou (Cour de l''Akpaki)', 'palais-royal-akpaki', 'histoire', 'Résidence et siège coutumier du souverain traditionnel Akpaki de Parakou, lieu sacré des cérémonies et jugements d''honneur.', 9.3280000, 2.6050000, 'Quartier Kobourou / Komiguea, Parakou', 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=800&q=80', 'KOB-PALAIS-004', 'Ici bat le cœur coutumier séculaire et les tambours sacrés de la royauté parakoise.', 250, true),
  ('f1000000-0000-4000-8000-000000000005', 'Gare Ferroviaire Historique OCBN', 'gare-ferroviaire-ocbn', 'monument', 'Terminus emblématique du chemin de fer béninois reliant le port de Cotonou à la porte du grand Nord.', 9.3520000, 2.6280000, 'Quartier Dépôt, Parakou', 'https://images.unsplash.com/photo-1541427468627-a89a96e5ca1d?auto=format&fit=crop&w=800&q=80', 'KOB-GARE-005', 'Les rails d''acier y ont forgé l''essor économique de la cité et le développement du quartier Dépôt.', 175, true)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.badges (id, code, name, description, category, icon_name, xp_required)
VALUES
  ('b1000000-0000-4000-8000-000000000001', 'PASSPORT_KOOB', 'Passeport Kobourou', 'Création de profil et premiers pas dans la communauté.', 'level', 'Compass', 0),
  ('b1000000-0000-4000-8000-000000000002', 'CURIEUX_PARAKOU', 'Curieux de Parakou', 'Avoir atteint le niveau 2 et réussi 3 quiz.', 'level', 'MapPin', 500),
  ('b1000000-0000-4000-8000-000000000003', 'PISTEUR_TRADITIONS', 'Pisteur des Traditions', 'Avoir résolu sa première énigme de terrain Explore Parakou.', 'exploration', 'Search', 1500),
  ('b1000000-0000-4000-8000-000000000004', 'FIERTE_BORGOU', 'Fierté du Borgou', 'Avoir représenté son quartier dans un duel multijoueur.', 'duel', 'Award', 4000),
  ('b1000000-0000-4000-8000-000000000005', 'GARDIEN_CITE', 'Gardien de la Cité', 'Maîtrise complète des quiz de l''histoire royale des Akpaki.', 'level', 'ShieldCheck', 10000),
  ('b1000000-0000-4000-8000-000000000006', 'ETOILE_SUPREME', 'Étoile Suprême de Parakou', 'Atteindre le rang ultime de Légende Kobourou.', 'level', 'Crown', 25000),
  ('b1000000-0000-4000-8000-000000000007', 'EXPERT_ARZEKE', 'Prince d''Arzèkè', 'Score parfait sur le quiz économique du Marché International.', 'special', 'Coins', 1000),
  ('b1000000-0000-4000-8000-000000000008', 'CHAMPION_WAGASHI', 'Connaisseur du Wagashi', 'Avoir exploré toutes les fiches gastronomiques de la région.', 'special', 'Utensils', 1200)
ON CONFLICT (code) DO NOTHING;

-- 9. PERMISSIONS POSTGRESQL (GRANTS) POUR RÔLES ANON & AUTHENTICATED (protégés par RLS)
GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT SELECT ON
  public.profiles,
  public.categories,
  public.questions,
  public.question_options,
  public.quiz_resources,
  public.locations,
  public.exploration_missions,
  public.mystery_photos,
  public.badges,
  public.player_badges,
  public.app_settings,
  public.duels,
  public.reports
TO anon, authenticated;

GRANT INSERT, UPDATE, DELETE ON
  public.profiles,
  public.game_sessions,
  public.player_answers,
  public.mission_completions,
  public.xp_transactions,
  public.duels,
  public.reports,
  public.questions,
  public.question_options,
  public.quiz_resources,
  public.locations,
  public.categories,
  public.player_badges
TO authenticated;

GRANT EXECUTE ON FUNCTION public.calculate_koburou_level(INTEGER) TO anon, authenticated;

-- 10. ACTIVER REALTIME POUR LES DUELS
DO $$ BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE public.duels;
EXCEPTION WHEN others THEN NULL; END $$;

NOTIFY pgrst, 'reload schema';
