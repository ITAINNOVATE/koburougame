-- =====================================================================
-- KOBUROU GAME — SEED DATA RÉEL & AUTHENTIQUE DE PARAKOU
-- =====================================================================

-- 1. CATÉGORIES DE QUIZ
INSERT INTO public.categories (id, name, slug, description, icon, color, display_order, is_active)
VALUES
  ('c1000000-0000-0000-0000-000000000001', 'Histoire & Royaumes', 'histoire-royaumes', 'Légendes fondatrices, lignée des Akpaki et origines de la cité des Kobourou.', 'Crown', '#064E3B', 1, true),
  ('c1000000-0000-0000-0000-000000000002', 'Monuments & Lieux', 'monuments-lieux', 'Du monument Kobourou au Musée de plein air et à la gare ferroviaire.', 'MapPin', '#D97706', 2, true),
  ('c1000000-0000-0000-0000-000000000003', 'Marché Arzèkè & Économie', 'marche-arzeke', 'Le grand carrefour commercial du Nord-Bénin et les échanges régionaux.', 'Coins', '#059669', 3, true),
  ('c1000000-0000-0000-0000-000000000004', 'Gastronomie du Borgou', 'gastronomie', 'Wagashi frit, koba, pâte d''igname pilée et délices des marchés parakois.', 'Utensils', '#EA580C', 4, true),
  ('c1000000-0000-0000-0000-000000000005', 'Langues & Expressions', 'langues-expressions', 'Savoirs populaires en langues Baatonu, Dendi, Peule et Yoruba.', 'BookOpen', '#4338CA', 5, true)
ON CONFLICT (slug) DO NOTHING;

-- 2. QUESTIONS HISTOIRE & ROYAUMES
INSERT INTO public.questions (id, category_id, difficulty, question_text, explanation, time_limit_seconds, points, is_active)
VALUES
  (
    'q1000000-0000-0000-0000-000000000001',
    'c1000000-0000-0000-0000-000000000001',
    'facile',
    'Que signifie traditionnellement le terme « Parakou » dans l''histoire locale ?',
    'Le nom Parakou dérive de l''expression « Para-kourou » signifiant « la ville de tout le monde » ou le carrefour hospitalier où convergent tous les voyageurs.',
    20,
    50,
    true
  ),
  (
    'q1000000-0000-0000-0000-000000000002',
    'c1000000-0000-0000-0000-000000000001',
    'moyen',
    'Quel est le titre traditionnel porté par le roi ou dignitaire suprême de Parakou ?',
    'Le souverain traditionnel de Parakou porte le titre d''Akpaki de Parakou, gardien coutumier séculaire du trône des Kobourou.',
    20,
    75,
    true
  ),
  (
    'q1000000-0000-0000-0000-000000000003',
    'c1000000-0000-0000-0000-000000000002',
    'facile',
    'Que représente le célèbre Monument Kobourou situé au carrefour central de Parakou ?',
    'Le Monument Kobourou symbolise la concorde, l''union et les forces vives des peuples du Borgou, érigé comme l''emblème protecteur de la ville.',
    20,
    50,
    true
  ),
  (
    'q1000000-0000-0000-0000-000000000004',
    'c1000000-0000-0000-0000-000000000003',
    'facile',
    'Comment s''appelle le grand marché international couvert qui anime le cœur de Parakou ?',
    'Le marché international Arzèkè (terme signifiant la prospérité, la richesse et la chance) est l''un des plus grands carrefours marchands d''Afrique de l''Ouest.',
    20,
    50,
    true
  ),
  (
    'q1000000-0000-0000-0000-000000000005',
    'c1000000-0000-0000-0000-000000000004',
    'facile',
    'Quel célèbre fromage traditionnel à pâte molle, souvent teinté en rouge, est une spécialité renommée de Parakou et du Borgou ?',
    'Le Wagashi est le fromage traditionnel peul fabriqué à base de lait frais de vache et coagulé avec la sève du calotropis procera.',
    20,
    50,
    true
  )
ON CONFLICT (id) DO NOTHING;

-- 3. OPTIONS DES QUESTIONS
INSERT INTO public.question_options (id, question_id, option_text, is_correct)
VALUES
  -- Question 1
  ('o1000000-0000-0000-0000-000000000011', 'q1000000-0000-0000-0000-000000000001', 'La ville de tout le monde / Le carrefour hospitalier', true),
  ('o1000000-0000-0000-0000-000000000012', 'q1000000-0000-0000-0000-000000000001', 'La forêt impénétrable des guerriers', false),
  ('o1000000-0000-0000-0000-000000000013', 'q1000000-0000-0000-0000-000000000001', 'Le fleuve aux eaux limpides', false),
  ('o1000000-0000-0000-0000-000000000014', 'q1000000-0000-0000-0000-000000000001', 'La montagne sacrée du tonnerre', false),

  -- Question 2
  ('o1000000-0000-0000-0000-000000000021', 'q1000000-0000-0000-0000-000000000002', 'L''Akpaki de Parakou', true),
  ('o1000000-0000-0000-0000-000000000022', 'q1000000-0000-0000-0000-000000000002', 'L''Altesse Sinaboko', false),
  ('o1000000-0000-0000-0000-000000000023', 'q1000000-0000-0000-0000-000000000002', 'Le Djaouro de Banikanni', false),
  ('o1000000-0000-0000-0000-000000000024', 'q1000000-0000-0000-0000-000000000002', 'Le Mogho Naaba', false),

  -- Question 3
  ('o1000000-0000-0000-0000-000000000031', 'q1000000-0000-0000-0000-000000000003', 'L''union, la solidarité et les forces protectrices de la cité', true),
  ('o1000000-0000-0000-0000-000000000032', 'q1000000-0000-0000-0000-000000000003', 'La victoire maritime coloniale', false),
  ('o1000000-0000-0000-0000-000000000033', 'q1000000-0000-0000-0000-000000000003', 'Une réserve pétrolière historique', false),
  ('o1000000-0000-0000-0000-000000000034', 'q1000000-0000-0000-0000-000000000003', 'Un ancien phare de guidage fluvial', false),

  -- Question 4
  ('o1000000-0000-0000-0000-000000000041', 'q1000000-0000-0000-0000-000000000004', 'Marché Arzèkè', true),
  ('o1000000-0000-0000-0000-000000000042', 'q1000000-0000-0000-0000-000000000004', 'Marché Dantokpa', false),
  ('o1000000-0000-0000-0000-000000000043', 'q1000000-0000-0000-0000-000000000004', 'Marché Ouando', false),
  ('o1000000-0000-0000-0000-000000000044', 'q1000000-0000-0000-0000-000000000004', 'Marché Saint-Michel', false),

  -- Question 5
  ('o1000000-0000-0000-0000-000000000051', 'q1000000-0000-0000-0000-000000000005', 'Le Wagashi', true),
  ('o1000000-0000-0000-0000-000000000052', 'q1000000-0000-0000-0000-000000000005', 'Le Roquefort de savane', false),
  ('o1000000-0000-0000-0000-000000000053', 'q1000000-0000-0000-0000-000000000005', 'L''Akpan fermenté', false),
  ('o1000000-0000-0000-0000-000000000054', 'q1000000-0000-0000-0000-000000000005', 'Le Kpètè', false)
ON CONFLICT (id) DO NOTHING;

-- 4. LIEUX AUTHENTIQUES VÉRIFIÉS DE PARAKOU (EXPLORE PARAKOU)
INSERT INTO public.locations (id, name, slug, category, description, latitude, longitude, address, image_url, qr_code_key, riddle_hint, points_reward, is_verified)
VALUES
  (
    'l1000000-0000-0000-0000-000000000001',
    'Monument Kobourou',
    'monument-kobourou',
    'monument',
    'L''emblème majestueux trônant au grand carrefour de Parakou, symbole de la protection et de l''union fraternelle des peuples.',
    9.3366000,
    2.6167000,
    'Carrefour Monument Kobourou, RNIE 2, Parakou',
    'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    'KOB-MONUMENT-001',
    'Je veille sur le grand carrefour où convergent les routes du Borgou et de l''Alibori. Mes trois flèches pointent vers les cieux.',
    150,
    true
  ),
  (
    'l1000000-0000-0000-0000-000000000002',
    'Musée de Plein Air de Parakou',
    'musee-plein-air',
    'culture',
    'Un espace muséal exceptionnel reconstituant les habitats traditionnels Baatonu, Peul, Dendi et Fon dans un cadre naturel ombragé.',
    9.3486000,
    2.6183000,
    'Quartier Résidentiel, Parakou',
    'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=800&q=80',
    'KOB-MUSEE-002',
    'Mes cours traditionnelles en terre cuite et chaume font revivre l''architecture ancestrale sans quitter la ville.',
    200,
    true
  ),
  (
    'l1000000-0000-0000-0000-000000000003',
    'Grand Marché International Arzèkè',
    'grand-marche-arzeke',
    'gastronomie',
    'Le cœur battant du commerce régional, avec ses étals d''épices, de tissus indigo, de wagashi frais et de produits du sahel.',
    9.3400000,
    2.6247000,
    'Centre-ville, Parakou',
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    'KOB-ARZEKE-003',
    'Mon nom signifie la fortune et la prospérité. Des milliers de commerçants y échangent chaque jour leurs trésors.',
    150,
    true
  ),
  (
    'l1000000-0000-0000-0000-000000000004',
    'Palais Royal du Kobourou (Cour de l''Akpaki)',
    'palais-royal-akpaki',
    'histoire',
    'Résidence et siège coutumier du souverain traditionnel Akpaki de Parakou, lieu sacré des cérémonies et jugements d''honneur.',
    9.3280000,
    2.6050000,
    'Quartier Kobourou / Komiguea, Parakou',
    'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=800&q=80',
    'KOB-PALAIS-004',
    'Ici bat le cœur coutumier séculaire et les tambours sacrés de la royauté parakoise.',
    250,
    true
  ),
  (
    'l1000000-0000-0000-0000-000000000005',
    'Gare Ferroviaire Historique OCBN',
    'gare-ferroviaire-ocbn',
    'monument',
    'Terminus emblématique du chemin de fer béninois reliant le port de Cotonou à la porte du grand Nord.',
    9.3520000,
    2.6280000,
    'Quartier Dépôt, Parakou',
    'https://images.unsplash.com/photo-1541427468627-a89a96e5ca1d?auto=format&fit=crop&w=800&q=80',
    'KOB-GARE-005',
    'Les rails d''acier y ont forgé l''essor économique de la cité et le développement du quartier Dépôt.',
    175,
    true
  )
ON CONFLICT (slug) DO NOTHING;

-- 5. BADGES DU JEU
INSERT INTO public.badges (id, code, name, description, category, icon_name, xp_required)
VALUES
  ('b1000000-0000-0000-0000-000000000001', 'PASSPORT_KOOB', 'Passeport Kobourou', 'Création de profil et premiers pas dans la communauté.', 'level', 'Compass', 0),
  ('b1000000-0000-0000-0000-000000000002', 'CURIEUX_PARAKOU', 'Curieux de Parakou', 'Avoir atteint le niveau 2 et réussi 3 quiz.', 'level', 'MapPin', 500),
  ('b1000000-0000-0000-0000-000000000003', 'PISTEUR_TRADITIONS', 'Pisteur des Traditions', 'Avoir résolu sa première énigme de terrain Explore Parakou.', 'exploration', 'Search', 1500),
  ('b1000000-0000-0000-0000-000000000004', 'FIERTE_BORGOU', 'Fierté du Borgou', 'Avoir représenté son quartier dans un duel multijoueur.', 'duel', 'Award', 4000),
  ('b1000000-0000-0000-0000-000000000005', 'GARDIEN_CITE', 'Gardien de la Cité', 'Maîtrise complète des quiz de l''histoire royale des Akpaki.', 'level', 'ShieldCheck', 10000),
  ('b1000000-0000-0000-0000-000000000006', 'ETOILE_SUPREME', 'Étoile Suprême de Parakou', 'Atteindre le rang ultime de Légende Kobourou.', 'level', 'Crown', 25000),
  ('b1000000-0000-0000-0000-000000000007', 'EXPERT_ARZEKE', 'Prince d''Arzèkè', 'Score parfait sur le quiz économique du Marché International.', 'special', 'Coins', 1000),
  ('b1000000-0000-0000-0000-000000000008', 'CHAMPION_WAGASHI', 'Connaisseur du Wagashi', 'Avoir exploré toutes les fiches gastronomiques de la région.', 'special', 'Utensils', 1200)
ON CONFLICT (code) DO NOTHING;
