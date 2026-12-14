import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AppSettings } from "@/types/progress";

interface SettingsStore extends AppSettings {
  setTheme: (theme: AppSettings["theme"]) => void;
  setReducedMotion: (value: boolean) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (value: boolean) => void;
  setName: (name: string) => void;
  resetSettings: () => void;
  importSettings: (settings: AppSettings) => void;
}

const initial: AppSettings = {
  theme: "system",
  reducedMotion: false,
  sidebarCollapsed: false,
  currency: "INR",
  name: "",
};

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      ...initial,
      setTheme: (theme) => set({ theme }),
      setReducedMotion: (reducedMotion) => set({ reducedMotion }),
      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
      setName: (name) => set({ name }),
      resetSettings: () => set({ ...initial }),
      importSettings: (settings) => set({ ...initial, ...settings }),
    }),
    { name: "money-mastery-settings-v1", version: 1 },
  ),
);
