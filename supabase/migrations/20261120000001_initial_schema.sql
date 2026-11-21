-- =====================================================================
-- KOBUROU GAME — INITIAL SCHEMA MIGRATION
-- Plateforme ludique de découverte, de culture et de compétition de Parakou
-- Porté par l'écosystème Explore Parakou
-- =====================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. ENUMS
CREATE TYPE user_role AS ENUM ('super_admin', 'editorial_admin', 'moderator', 'player');
CREATE TYPE question_difficulty AS ENUM ('facile', 'moyen', 'difficile', 'expert');
CREATE TYPE game_mode_type AS ENUM ('quiz', 'explore', 'mystery', 'duel');
CREATE TYPE duel_status AS ENUM ('waiting', 'active', 'finished', 'cancelled');

-- 3. PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  role user_role DEFAULT 'player'::user_role NOT NULL,
  xp INTEGER DEFAULT 0 NOT NULL,
  level TEXT DEFAULT 'Visiteur' NOT NULL,
  district TEXT,
  school_or_org TEXT,
  streak_days INTEGER DEFAULT 0 NOT NULL,
  last_active_date DATE DEFAULT CURRENT_DATE,
  games_played INTEGER DEFAULT 0 NOT NULL,
  total_victories INTEGER DEFAULT 0 NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 4. CATEGORIES TABLE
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

-- 5. QUESTIONS TABLE
CREATE TABLE IF NOT EXISTS public.questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES public.categories(id) ON DELETE CASCADE NOT NULL,
  difficulty question_difficulty DEFAULT 'moyen' NOT NULL,
  question_text TEXT NOT NULL,
  explanation TEXT NOT NULL,
  time_limit_seconds INTEGER DEFAULT 20 NOT NULL,
  points INTEGER DEFAULT 50 NOT NULL,
  is_active BOOLEAN DEFAULT TRUE NOT NULL,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 6. QUESTION OPTIONS TABLE
CREATE TABLE IF NOT EXISTS public.question_options (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id UUID REFERENCES public.questions(id) ON DELETE CASCADE NOT NULL,
  option_text TEXT NOT NULL,
  is_correct BOOLEAN DEFAULT FALSE NOT NULL
);

-- 7. GAME SESSIONS TABLE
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

-- 8. PLAYER ANSWERS (AUDIT)
CREATE TABLE IF NOT EXISTS public.player_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES public.game_sessions(id) ON DELETE CASCADE NOT NULL,
  question_id UUID REFERENCES public.questions(id) ON DELETE CASCADE NOT NULL,
  selected_option_id UUID REFERENCES public.question_options(id) ON DELETE CASCADE,
  is_correct BOOLEAN NOT NULL,
  time_taken_seconds NUMERIC(5,2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 9. LOCATIONS TABLE (EXPLORE PARAKOU)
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

-- 10. EXPLORATION MISSIONS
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

-- 11. MISSION COMPLETIONS
CREATE TABLE IF NOT EXISTS public.mission_completions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  mission_id UUID REFERENCES public.exploration_missions(id) ON DELETE CASCADE NOT NULL,
  completed_via TEXT NOT NULL, -- 'gps' ou 'qr_code' ou 'riddle'
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id, mission_id)
);

-- 12. MYSTERY PHOTOS TABLE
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

-- 13. BADGES TABLE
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

-- 14. PLAYER BADGES TABLE
CREATE TABLE IF NOT EXISTS public.player_badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  badge_id UUID REFERENCES public.badges(id) ON DELETE CASCADE NOT NULL,
  unlocked_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id, badge_id)
);

-- 15. XP TRANSACTIONS TABLE (IMMUTABLE AUDIT LOG)
CREATE TABLE IF NOT EXISTS public.xp_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  amount INTEGER NOT NULL,
  source_type TEXT NOT NULL, -- 'quiz', 'mission', 'mystery', 'duel', 'bonus'
  source_id UUID,
  description TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 16. DUELS TABLE (MULTIPLAYER)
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

-- 17. REPORTS & SUGGESTIONS TABLE
CREATE TABLE IF NOT EXISTS public.reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  item_type TEXT NOT NULL, -- 'question', 'location', 'user', 'bug'
  item_id TEXT,
  reason TEXT NOT NULL,
  details TEXT,
  status TEXT DEFAULT 'pending' NOT NULL, -- 'pending', 'reviewed', 'resolved'
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 18. APP SETTINGS TABLE
CREATE TABLE IF NOT EXISTS public.app_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  description TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- =====================================================================
-- FONCTIONS & TRIGGERS POUR LA GESTION DES NIVEAUX ET XP
-- =====================================================================

CREATE OR REPLACE FUNCTION public.calculate_koburou_level(total_xp INTEGER)
RETURNS TEXT AS $$
BEGIN
  IF total_xp >= 25000 THEN
    RETURN 'Légende Kobourou';
  ELSIF total_xp >= 10000 THEN
    RETURN 'Maître Kobourou';
  ELSIF total_xp >= 4000 THEN
    RETURN 'Ambassadeur';
  ELSIF total_xp >= 1500 THEN
    RETURN 'Explorateur';
  ELSIF total_xp >= 500 THEN
    RETURN 'Découvreur';
  ELSE
    RETURN 'Visiteur';
  END IF;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

-- Trigger d'application atomique d'XP depuis la table xp_transactions
CREATE OR REPLACE FUNCTION public.handle_xp_transaction()
RETURNS TRIGGER AS $$
DECLARE
  new_total_xp INTEGER;
  new_level TEXT;
BEGIN
  UPDATE public.profiles
  SET 
    xp = xp + NEW.amount,
    level = public.calculate_koburou_level(xp + NEW.amount),
    updated_at = NOW()
  WHERE id = NEW.user_id
  RETURNING xp, level INTO new_total_xp, new_level;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_xp_transaction_added ON public.xp_transactions;
CREATE TRIGGER on_xp_transaction_added
AFTER INSERT ON public.xp_transactions
FOR EACH ROW
EXECUTE FUNCTION public.handle_xp_transaction();

-- =====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =====================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_options ENABLE ROW LEVEL SECURITY;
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

-- Profiles: lecture publique (pour classements), mise à jour uniquement de son propre profil
CREATE POLICY "Profiles lecture publique" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Profiles modification par propriétaire" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Categories & Lieux: lecture publique des éléments actifs
CREATE POLICY "Categories actives lecture publique" ON public.categories FOR SELECT USING (is_active = true);
CREATE POLICY "Locations vérifiés lecture publique" ON public.locations FOR SELECT USING (is_verified = true);
CREATE POLICY "Badges lecture publique" ON public.badges FOR SELECT USING (true);

-- Sessions de jeu: lecture et création par le joueur propriétaire
CREATE POLICY "Game sessions par propriétaire" ON public.game_sessions FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Mission completions par propriétaire" ON public.mission_completions FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "XP Transactions lecture propriétaire" ON public.xp_transactions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Player Badges lecture publique" ON public.player_badges FOR SELECT USING (true);
