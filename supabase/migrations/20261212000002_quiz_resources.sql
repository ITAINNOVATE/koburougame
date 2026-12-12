-- =====================================================================
-- KOBUROU GAME — MIGRATION 002 : DOCUMENTS UTILES & RESSOURCES QUIZ
-- Permet aux administrateurs de stocker des documents PDF, images, audio,
-- fiches sources et de les lier directement aux questions des quiz.
-- =====================================================================

-- 1. TYPE DE RESSOURCE ÉDITORIALE
DO $$ BEGIN
  CREATE TYPE resource_kind AS ENUM ('document', 'image', 'audio', 'video', 'link', 'note');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE resource_status AS ENUM ('draft', 'validated', 'archived');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- 2. TABLE DES DOCUMENTS ET RESSOURCES UTILES POUR LES QUESTIONNAIRES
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

CREATE INDEX IF NOT EXISTS idx_quiz_resources_category ON public.quiz_resources(category_slug);
CREATE INDEX IF NOT EXISTS idx_quiz_resources_type ON public.quiz_resources(resource_type);
CREATE INDEX IF NOT EXISTS idx_quiz_resources_status ON public.quiz_resources(status);

-- 3. EXTENSION DE LA TABLE QUESTIONS (LIAISON DOCUMENT SOURCE & MÉDIA)
ALTER TABLE public.questions
  ADD COLUMN IF NOT EXISTS resource_id UUID REFERENCES public.quiz_resources(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS source_reference TEXT,
  ADD COLUMN IF NOT EXISTS media_url TEXT;

CREATE INDEX IF NOT EXISTS idx_questions_resource_id ON public.questions(resource_id);

-- 4. ROW LEVEL SECURITY (RLS)
ALTER TABLE public.quiz_resources ENABLE ROW LEVEL SECURITY;

-- Lecture publique des ressources validées (ex: sources affichées après réponse)
CREATE POLICY "Quiz resources validées lecture publique"
  ON public.quiz_resources
  FOR SELECT
  USING (status = 'validated');

-- Gestion complète réservée aux administrateurs (super_admin, editorial_admin, moderator)
CREATE POLICY "Quiz resources gestion admin"
  ON public.quiz_resources
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid()
      AND p.role IN ('super_admin', 'editorial_admin', 'moderator')
    )
  );

-- 5. BUCKET SUPABASE STORAGE (À activer dans Storage > Buckets)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'quiz-resources',
  'quiz-resources',
  true,
  10485760, -- 10 Mo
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
    'audio/ogg'
  ]
)
ON CONFLICT (id) DO NOTHING;
