export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          role: "super_admin" | "editorial_admin" | "moderator" | "player";
          xp: number;
          level: string;
          district: string | null;
          school_or_org: string | null;
          streak_days: number;
          last_active_date: string | null;
          games_played: number;
          total_victories: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          username: string;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
          role?: "super_admin" | "editorial_admin" | "moderator" | "player";
          xp?: number;
          level?: string;
          district?: string | null;
          school_or_org?: string | null;
          streak_days?: number;
          last_active_date?: string | null;
          games_played?: number;
          total_victories?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          username?: string;
          email?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          role?: "super_admin" | "editorial_admin" | "moderator" | "player";
          xp?: number;
          level?: string;
          district?: string | null;
          school_or_org?: string | null;
          streak_days?: number;
          last_active_date?: string | null;
          games_played?: number;
          total_victories?: number;
          updated_at?: string;
        };
      };
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string;
          icon: string;
          color: string;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description: string;
          icon?: string;
          color?: string;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string;
          icon?: string;
          color?: string;
          is_active?: boolean;
        };
      };
      questions: {
        Row: {
          id: string;
          category_id: string;
          difficulty: "facile" | "moyen" | "difficile" | "expert";
          question_text: string;
          explanation: string;
          time_limit_seconds: number;
          points: number;
          is_active: boolean;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          category_id: string;
          difficulty?: "facile" | "moyen" | "difficile" | "expert";
          question_text: string;
          explanation: string;
          time_limit_seconds?: number;
          points?: number;
          is_active?: boolean;
          created_by?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          category_id?: string;
          difficulty?: "facile" | "moyen" | "difficile" | "expert";
          question_text?: string;
          explanation?: string;
          time_limit_seconds?: number;
          points?: number;
          is_active?: boolean;
        };
      };
      question_options: {
        Row: {
          id: string;
          question_id: string;
          option_text: string;
          is_correct: boolean;
        };
        Insert: {
          id?: string;
          question_id: string;
          option_text: string;
          is_correct?: boolean;
        };
        Update: {
          id?: string;
          question_id?: string;
          option_text?: string;
          is_correct?: boolean;
        };
      };
      game_sessions: {
        Row: {
          id: string;
          user_id: string;
          game_mode: "quiz" | "explore" | "mystery" | "duel";
          category_id: string | null;
          score: number;
          xp_earned: number;
          questions_total: number;
          questions_correct: number;
          duration_seconds: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          game_mode: "quiz" | "explore" | "mystery" | "duel";
          category_id?: string | null;
          score?: number;
          xp_earned?: number;
          questions_total?: number;
          questions_correct?: number;
          duration_seconds?: number;
          created_at?: string;
        };
      };
      locations: {
        Row: {
          id: string;
          name: string;
          slug: string;
          category: string;
          description: string;
          latitude: number;
          longitude: number;
          address: string;
          image_url: string;
          qr_code_key: string;
          riddle_hint: string | null;
          points_reward: number;
          is_verified: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          category: string;
          description: string;
          latitude: number;
          longitude: number;
          address: string;
          image_url: string;
          qr_code_key: string;
          riddle_hint?: string | null;
          points_reward?: number;
          is_verified?: boolean;
          created_at?: string;
        };
      };
      badges: {
        Row: {
          id: string;
          code: string;
          name: string;
          description: string;
          category: string;
          icon_name: string;
          xp_required: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          code: string;
          name: string;
          description: string;
          category: string;
          icon_name: string;
          xp_required?: number;
          created_at?: string;
        };
      };
      player_badges: {
        Row: {
          id: string;
          user_id: string;
          badge_id: string;
          unlocked_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          badge_id: string;
          unlocked_at?: string;
        };
      };
      xp_transactions: {
        Row: {
          id: string;
          user_id: string;
          amount: number;
          source_type: "quiz" | "mission" | "mystery" | "duel" | "daily_bonus";
          source_id: string | null;
          description: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          amount: number;
          source_type: "quiz" | "mission" | "mystery" | "duel" | "daily_bonus";
          source_id?: string | null;
          description: string;
          created_at?: string;
        };
      };
    };
  };
}
