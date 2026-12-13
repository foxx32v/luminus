import { create } from "zustand";
import type { RecentColorStore } from "../dto/store.dto";

export const useRecentColorsStore = create<RecentColorStore>((set)=>({
    isOpenRecentMenu: false,
    setOpenRecentMenu: (isOpen) => set({isOpenRecentMenu:isOpen}),
}))