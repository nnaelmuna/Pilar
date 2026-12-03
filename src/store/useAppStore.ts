import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SubjectId } from "@/types/stem";

interface AppState {
  selectedSubject: SubjectId;
  xp: number;
  streakDays: number;
  reducedMotion: boolean;
  selectSubject: (subject: SubjectId) => void;
  toggleReducedMotion: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      selectedSubject: "fisika",
      xp: 120,
      streakDays: 3,
      reducedMotion: false,
      selectSubject: (selectedSubject) => set({ selectedSubject }),
      toggleReducedMotion: () =>
        set((state) => ({ reducedMotion: !state.reducedMotion })),
    }),
    {
      name: "pilar-app-storage",
    },
  ),
);
