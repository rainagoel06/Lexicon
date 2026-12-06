"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface LanguageOption {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  quote: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  {
    code: "en",
    name: "English",
    nativeName: "English",
    flag: "🇺🇸",
    quote: "Every language opens a new way to connect.",
  },
  {
    code: "es",
    name: "Spanish",
    nativeName: "Español",
    flag: "🇪🇸",
    quote: "Cada idioma abre una nueva forma de conectar.",
  },
  {
    code: "fr",
    name: "French",
    nativeName: "Français",
    flag: "🇫🇷",
    quote: "Chaque langue ouvre une nouvelle voie pour se connecter.",
  },
  {
    code: "de",
    name: "German",
    nativeName: "Deutsch",
    flag: "🇩🇪",
    quote: "Jede Sprache eröffnet eine neue Möglichkeit zur Verbindung.",
  },
  {
    code: "ja",
    name: "Japanese",
    nativeName: "日本語",
    flag: "🇯🇵",
    quote: "すべての言語は、つながるための新しい道を開きます。",
  },
  {
    code: "ar",
    name: "Arabic",
    nativeName: "العربية",
    flag: "🇸🇦",
    quote: "كل لغة تفتح طريقة جديدة للتواصل.",
  },
  {
    code: "hi",
    name: "Hindi",
    nativeName: "हिन्दी",
    flag: "🇮🇳",
    quote: "हर भाषा जुड़ने का एक नया रास्ता खोलती है।",
  },
  {
    code: "zh",
    name: "Mandarin Chinese",
    nativeName: "中文",
    flag: "🇨🇳",
    quote: "每种语言都开辟了一种新的连接方式。",
  },
];

interface SettingsState {
  preferredLanguage: string; // language code
  autoDetect: boolean;
  learningStage: number; // 1, 2, 3
  progress: {
    vocabulary: number;
    reading: number;
    listening: number;
    conversation: number;
  };
  setPreferredLanguage: (code: string) => void;
  setAutoDetect: (v: boolean) => void;
  setLearningStage: (stage: number) => void;
  updateProgress: (key: keyof SettingsState["progress"], value: number) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      preferredLanguage: "en",
      autoDetect: true,
      learningStage: 2,
      progress: {
        vocabulary: 50,
        reading: 44,
        listening: 38,
        conversation: 20,
      },
      setPreferredLanguage: (code) => set({ preferredLanguage: code }),
      setAutoDetect: (v) => set({ autoDetect: v }),
      setLearningStage: (stage) => set({ learningStage: stage }),
      updateProgress: (key, value) =>
        set((state) => ({
          progress: { ...state.progress, [key]: value },
        })),
    }),
    {
      name: "lingo-settings-store",
    }
  )
);
