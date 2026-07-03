import { create } from "zustand";

export type ViewMode = "mobile" | "desktop";

interface ViewModeState {
  mode: ViewMode;
  setMode: (m: ViewMode) => void;
}

export const useViewModeStore = create<ViewModeState>((set) => ({
  mode: "mobile",
  setMode: (m) => set({ mode: m }),
}));