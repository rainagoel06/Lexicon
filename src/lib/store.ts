"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AnalysisResult, DatasetSummary } from "@/lib/types";

interface AppState {
  history: AnalysisResult[];
  datasets: DatasetSummary[];
  hasHydrated: boolean;
  addAnalysis: (result: AnalysisResult) => void;
  addAnalyses: (results: AnalysisResult[]) => void;
  removeAnalysis: (id: string) => void;
  clearHistory: () => void;
  addDataset: (summary: DatasetSummary) => void;
  removeDataset: (id: string) => void;
  setHasHydrated: (v: boolean) => void;
}

import { useAuthStore } from "@/lib/auth-store";

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      history: [],
      datasets: [],
      hasHydrated: false,
      addAnalysis: (result) => {
        const currentUserId = useAuthStore.getState().user?.id;
        const itemWithUser = { ...result, userId: result.userId || currentUserId };
        set((state) => ({ history: [itemWithUser, ...state.history].slice(0, 500) }));
      },
      addAnalyses: (results) => {
        const currentUserId = useAuthStore.getState().user?.id;
        const itemsWithUser = results.map((r) => ({ ...r, userId: r.userId || currentUserId }));
        set((state) => ({ history: [...itemsWithUser.slice().reverse(), ...state.history].slice(0, 500) }));
      },
      removeAnalysis: (id) =>
        set((state) => ({ history: state.history.filter((h) => h.id !== id) })),
      clearHistory: () => set({ history: [], datasets: [] }),
      addDataset: (summary) => {
        const currentUserId = useAuthStore.getState().user?.id;
        const itemWithUser = { ...summary, userId: summary.userId || currentUserId };
        set((state) => ({ datasets: [itemWithUser, ...state.datasets].slice(0, 20) }));
      },
      removeDataset: (id) =>
        set((state) => ({ datasets: state.datasets.filter((d) => d.id !== id) })),
      setHasHydrated: (v) => set({ hasHydrated: v }),
    }),
    {
      name: "text-intel-platform-store",
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
