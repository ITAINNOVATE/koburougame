"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { UserProfile, KoburouLevel, ParakouDistrict } from "@/types";

interface AuthContextType {
  user: any | null;
  profile: UserProfile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password?: string) => Promise<{ error?: string }>;
  register: (data: {
    email: string;
    password?: string;
    username: string;
    fullName?: string;
    avatarUrl: string;
    district: string;
    schoolOrOrg?: string;
  }) => Promise<{ error?: string }>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<{ error?: string }>;
  loginAsDemoPlayer: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Profil de démonstration officiel pour test immédiat hors ligne ou avant configuration de Supabase
const DEMO_PROFILE: UserProfile = {
  id: "demo-player-parakou-001",
  email: "joueur.parakou@exploreparakou.bj",
  username: "BioGuerra216",
  full_name: "Bio Chabi",
  avatar_url: "guerrier-bariba",
  role: "player",
  xp: 1850,
  level: "Explorateur",
  district: "Albarika",
  school_or_org: "Université de Parakou (UP)",
  streak_days: 4,
  games_played: 12,
  total_victories: 9,
  created_at: new Date(Date.now() - 86400000 * 14).toISOString(),
  updated_at: new Date().toISOString(),
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const supabase = createClient();

  useEffect(() => {
    // 1. Vérification session locale / démo
    const savedDemo = localStorage.getItem("koburou_demo_profile");
    if (savedDemo) {
      try {
        const parsed = JSON.parse(savedDemo);
        setProfile(parsed);
        setUser({ id: parsed.id, email: parsed.email });
        setIsLoading(false);
        return;
      } catch (e) {
        localStorage.removeItem("koburou_demo_profile");
      }
    }

    // 2. Vérification Supabase Auth réelle
    async function loadUser() {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        if (session?.user) {
          setUser(session.user);
          await fetchProfile(session.user.id);
        } else {
          // Aucun compte connecté par défaut
          setUser(null);
          setProfile(null);
        }
      } catch (err) {
        console.error("Erreur chargement session Supabase:", err);
      } finally {
        setIsLoading(false);
      }
    }

    loadUser();

    // 3. Écoute des changements d'état d'authentification
    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event: string, session: any) => {
        if (session?.user) {
          setUser(session.user);
          await fetchProfile(session.user.id);
        } else if (!localStorage.getItem("koburou_demo_profile")) {
          setUser(null);
          setProfile(null);
        }
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  async function fetchProfile(userId: string) {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

      if (data && !error) {
        setProfile(data as UserProfile);
      }
    } catch (err) {
      console.error("Erreur récupération profil:", err);
    }
  }

  async function login(email: string, password?: string) {
    setIsLoading(true);
    try {
      if (!password) {
        // Envoi d'un Magic Link / OTP si sans mot de passe
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (error) return { error: error.message };
        return {};
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) return { error: error.message };

      if (data.user) {
        setUser(data.user);
        await fetchProfile(data.user.id);
      }
      return {};
    } catch (err: any) {
      return { error: err.message || "Erreur de connexion" };
    } finally {
      setIsLoading(false);
    }
  }

  async function register(data: {
    email: string;
    password?: string;
    username: string;
    fullName?: string;
    avatarUrl: string;
    district: string;
    schoolOrOrg?: string;
  }) {
    setIsLoading(true);
    try {
      const password = data.password || "KoburouParakou2026!";
      const { data: authData, error } = await supabase.auth.signUp({
        email: data.email,
        password: password,
        options: {
          data: {
            username: data.username,
            full_name: data.fullName,
            avatar_url: data.avatarUrl,
            district: data.district,
            school_or_org: data.schoolOrOrg,
          },
        },
      });

      if (error) return { error: error.message };

      if (authData.user) {
        // Créer l'entrée correspondante dans la table profiles
        const newProfile: Partial<UserProfile> = {
          id: authData.user.id,
          email: data.email,
          username: data.username,
          full_name: data.fullName,
          avatar_url: data.avatarUrl,
          role: "player",
          xp: 100, // Bonus de bienvenue !
          level: "Visiteur",
          district: data.district as ParakouDistrict,
          school_or_org: data.schoolOrOrg,
          streak_days: 1,
          games_played: 0,
          total_victories: 0,
        };

        const { error: profileError } = await supabase
          .from("profiles")
          .upsert(newProfile);

        if (profileError) {
          console.warn("Profil auto-créé par trigger Supabase ou en attente:", profileError);
        }

        setUser(authData.user);
        setProfile(newProfile as UserProfile);
      }

      return {};
    } catch (err: any) {
      return { error: err.message || "Erreur d'inscription" };
    } finally {
      setIsLoading(false);
    }
  }

  async function updateProfile(updates: Partial<UserProfile>) {
    if (!profile) return { error: "Non connecté" };

    try {
      const updated = { ...profile, ...updates, updated_at: new Date().toISOString() };
      setProfile(updated);

      if (localStorage.getItem("koburou_demo_profile")) {
        localStorage.setItem("koburou_demo_profile", JSON.stringify(updated));
        return {};
      }

      const { error } = await supabase
        .from("profiles")
        .update(updates)
        .eq("id", profile.id);

      if (error) return { error: error.message };
      return {};
    } catch (err: any) {
      return { error: err.message || "Erreur mise à jour profil" };
    }
  }

  function loginAsDemoPlayer() {
    localStorage.setItem("koburou_demo_profile", JSON.stringify(DEMO_PROFILE));
    setUser({ id: DEMO_PROFILE.id, email: DEMO_PROFILE.email });
    setProfile(DEMO_PROFILE);
  }

  async function logout() {
    localStorage.removeItem("koburou_demo_profile");
    await supabase.auth.signOut().catch(() => {});
    setUser(null);
    setProfile(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isLoading,
        isAuthenticated: !!profile,
        login,
        register,
        logout,
        updateProfile,
        loginAsDemoPlayer,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
