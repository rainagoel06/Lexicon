"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useAppStore } from "@/lib/store";

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  createdAt: string;
}

interface AuthState {
  user: User | null;
  usersRegistry: { user: User; passwordHash: string }[];
  hasHydrated: boolean;
  login: (email: string, password: string) => { success: boolean; error?: string };
  signup: (name: string, email: string, password: string) => { success: boolean; error?: string };
  demoLogin: () => void;
  logout: () => void;
  setHasHydrated: (v: boolean) => void;
}

const DEFAULT_DEMO_USER: User = {
  id: "usr_demo_01",
  name: "Raina Goel",
  email: "raina@lexicon.ai",
  avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
  createdAt: new Date().toISOString(),
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      usersRegistry: [
        {
          user: DEFAULT_DEMO_USER,
          passwordHash: "password123",
        },
      ],
      hasHydrated: false,

      login: (email, password) => {
        const cleanEmail = email.trim().toLowerCase();
        const registry = get().usersRegistry;
        const found = registry.find(
          (entry) => entry.user.email.toLowerCase() === cleanEmail && entry.passwordHash === password
        );

        if (!found) {
          return { success: false, error: "Invalid email or password credentials." };
        }

        set({ user: found.user });
        return { success: true };
      },

      signup: (name, email, password) => {
        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();

        if (!cleanName || !cleanEmail || !password) {
          return { success: false, error: "Please fill in all required fields." };
        }
        if (password.length < 6) {
          return { success: false, error: "Password must be at least 6 characters long." };
        }

        const registry = get().usersRegistry;
        const exists = registry.some((entry) => entry.user.email.toLowerCase() === cleanEmail);
        if (exists) {
          return { success: false, error: "An account with this email address already exists." };
        }

        const newUser: User = {
          id: `usr_${Date.now().toString(36)}`,
          name: cleanName,
          email: cleanEmail,
          createdAt: new Date().toISOString(),
        };

        // Clear history for new session
        useAppStore.getState().clearHistory();

        set({
          user: newUser,
          usersRegistry: [...registry, { user: newUser, passwordHash: password }],
        });

        return { success: true };
      },

      demoLogin: () => {
        // Clear history so demo login starts with a fresh dashboard
        useAppStore.getState().clearHistory();
        set({ user: DEFAULT_DEMO_USER });
      },

      logout: () => {
        useAppStore.getState().clearHistory();
        set({ user: null });
      },

      setHasHydrated: (v) => set({ hasHydrated: v }),
    }),
    {
      name: "lexicon-auth-store",
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
