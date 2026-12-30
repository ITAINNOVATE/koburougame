-- =====================================================================
-- KOBUROU GAME — PERMISSIONS POSTGRESQL (GRANTS) POUR RÔLES ANON & AUTHENTICATED
-- Les politiques RLS continuent de contrôler strictement l'accès ligne par ligne.
-- =====================================================================

GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Lecture autorisée (filtrée par les politiques RLS)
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
  public.duels
TO anon, authenticated;

-- Écriture autorisée uniquement aux utilisateurs authentifiés (contrôlée par RLS)
GRANT SELECT, INSERT, UPDATE, DELETE ON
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

-- Lecture des signalements filtrée par RLS (admin uniquement)
GRANT SELECT ON public.reports TO anon;

-- Exécution de la fonction de calcul de niveau
GRANT EXECUTE ON FUNCTION public.calculate_koburou_level(INTEGER) TO anon, authenticated;

-- Recharger le cache PostgREST
NOTIFY pgrst, 'reload schema';
