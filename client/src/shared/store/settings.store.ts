import { create } from "zustand";
import type { SettingsStore } from "../";

export const useSettings = create<SettingsStore>((set, get)=>({
    currentContext: 'canvas',
    setContext: (context) => set({currentContext:context}),
}))