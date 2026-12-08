import { create } from "zustand"
import type { PanelSettingsStore } from ".."
const base: number = 300;
export const usePanelSettings = create<PanelSettingsStore>((set,get) => ({
    isOpen: false,
    setOpen: (open) => {set({isOpen:open})},
    toggle: () => {set({isOpen:!get().isOpen})},
    currentWidth: base,
    setWidth: (width) => set({currentWidth:width}),
    currentX: -base,
    setX: (x) => set({currentX:x}),
}))