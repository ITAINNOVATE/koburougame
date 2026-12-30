"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { UserProfile, ParakouDistrict } from "@/types";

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

const DEMO_STORAGE_KEY = "koburou_demo_profile";

function safeStorageGet(key: string): string | null {
  try {
    if (typeof window === "undefined") return null;
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key: string, value: string): void {
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Mode navigation privée ou quota plein
  }
}

function safeStorageRemove(key: string): void {
  try {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignorer si stockage indisponible
  }
}

// Profil de démonstration officiel pour test immédiat hors ligne ou découverte rapide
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

  const supabase = useMemo(() => createClient(), []);
  const supabaseReady = isSupabaseConfigured();

  const fetchProfile = useCallback(
    async (userId: string) => {
      if (!supabaseReady) return;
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
    },
    [supabase, supabaseReady]
  );

  useEffect(() => {
    let active = true;

    // 1. Vérification session locale / démo (instantané, 0 ms)
    const savedDemo = safeStorageGet(DEMO_STORAGE_KEY);
    if (savedDemo) {
      try {
        const parsed = JSON.parse(savedDemo);
        setProfile(parsed);
        setUser({ id: parsed.id, email: parsed.email });
        setIsLoading(false);
        return;
      } catch {
        safeStorageRemove(DEMO_STORAGE_KEY);
      }
    }

    if (!supabaseReady) {
      setIsLoading(false);
      return;
    }

    // 2. Vérification Supabase Auth avec timeout de sécurité (3 s max)
    async function loadUser() {
      try {
        const result = await Promise.race([
          supabase.auth.getSession(),
          new Promise<null>((resolve) => setTimeout(() => resolve(null), 3000)),
        ]);

        if (!active) return;

        const session = result && "data" in result ? result.data.session : null;
        if (session?.user) {
          setUser(session.user);
          await fetchProfile(session.user.id);
        } else {
          setUser(null);
          setProfile(null);
        }
      } catch (err) {
        console.error("Erreur chargement session Supabase:", err);
      } finally {
        if (active) setIsLoading(false);
      }
    }

    loadUser();

    // 3. Écoute des changements d'état d'authentification
    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (_event: string, session: any) => {
        if (!active) return;
        if (session?.user) {
          setUser(session.user);
          await fetchProfile(session.user.id);
        } else if (!safeStorageGet(DEMO_STORAGE_KEY)) {
          setUser(null);
          setProfile(null);
        }
      }
    );

    return () => {
      active = false;
      authListener?.subscription?.unsubscribe();
    };
  }, [supabase, supabaseReady, fetchProfile]);

  const login = useCallback(
    async (email: string, password?: string) => {
      if (!supabaseReady) {
        return { error: "Supabase n'est pas configuré sur cet environnement." };
      }
      setIsLoading(true);
      try {
        if (!password) {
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
        return { error: err?.message || "Erreur de connexion" };
      } finally {
        setIsLoading(false);
      }
    },
    [supabase, supabaseReady, fetchProfile]
  );

  const register = useCallback(
    async (data: {
      email: string;
      password?: string;
      username: string;
      fullName?: string;
      avatarUrl: string;
      district: string;
      schoolOrOrg?: string;
    }) => {
      if (!supabaseReady) {
        return { error: "Supabase n'est pas configuré sur cet environnement." };
      }
      setIsLoading(true);
      try {
        const password = data.password || "KoburouParakou2026!";
        const { data: authData, error } = await supabase.auth.signUp({
          email: data.email,
          password,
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
          const newProfile: Partial<UserProfile> = {
            id: authData.user.id,
            email: data.email,
            username: data.username,
            full_name: data.fullName,
            avatar_url: data.avatarUrl,
            role: "player",
            xp: 100,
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
        return { error: err?.message || "Erreur d'inscription" };
      } finally {
        setIsLoading(false);
      }
    },
    [supabase, supabaseReady]
  );

  const updateProfile = useCallback(
    async (updates: Partial<UserProfile>) => {
      if (!profile) return { error: "Non connecté" };

      try {
        const updated = { ...profile, ...updates, updated_at: new Date().toISOString() };
        setProfile(updated);

        if (safeStorageGet(DEMO_STORAGE_KEY)) {
          safeStorageSet(DEMO_STORAGE_KEY, JSON.stringify(updated));
          return {};
        }

        if (!supabaseReady) return {};

        const { error } = await supabase
          .from("profiles")
          .update(updates)
          .eq("id", profile.id);

        if (error) return { error: error.message };
        return {};
      } catch (err: any) {
        return { error: err?.message || "Erreur mise à jour profil" };
      }
    },
    [profile, supabase, supabaseReady]
  );

  const loginAsDemoPlayer = useCallback(() => {
    safeStorageSet(DEMO_STORAGE_KEY, JSON.stringify(DEMO_PROFILE));
    setProfile(DEMO_PROFILE);
    setUser({ id: DEMO_PROFILE.id, email: DEMO_PROFILE.email });
    setIsLoading(false);
  }, []);

  const logout = useCallback(async () => {
    safeStorageRemove(DEMO_STORAGE_KEY);
    if (supabaseReady) {
      await supabase.auth.signOut().catch(() => null);
    }
    setUser(null);
    setProfile(null);
  }, [supabase, supabaseReady]);

  const contextValue = useMemo(
    () => ({
      user,
      profile,
      isLoading,
      isAuthenticated: Boolean(user && profile),
      login,
      register,
      logout,
      updateProfile,
      loginAsDemoPlayer,
    }),
    [user, profile, isLoading, login, register, logout, updateProfile, loginAsDemoPlayer]
  );

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth doit être utilisé à l'intérieur d'un AuthProvider");
  }
  return context;
}
