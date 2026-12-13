import { create } from "zustand"
import { TOOLS_CONFIG } from "../configs/tools.config"
import type { SettingsToolsStore } from "../dto/store.dto"
import type { Tools } from "../dto/type.dto"

const CONFIG = TOOLS_CONFIG

const Save = (key: string, tools: Record<Tools, boolean>) => {
    localStorage.setItem(key, JSON.stringify(tools))
}

const Get = (key: Tools): boolean | null => {
    const raw = localStorage.getItem('tools')
    if (!raw || raw == null) return null
    return JSON.parse(raw)[key]
}

export const useSettingsTools = create<SettingsToolsStore>((set, get) => ({
    tools: {
        drag: Get('drag') ?? CONFIG.drag,
        draw: Get('draw') ?? CONFIG.draw,
        clear: Get('clear') ?? CONFIG.clear,
        filling: Get('filling') ?? CONFIG.filling,
        eyedropper: Get('eyedropper') ?? CONFIG.eyedropper,
        eraser: Get('eraser') ?? CONFIG.eraser,
        toDarken: Get('toDarken') ?? CONFIG.toDarken,
        toLighten: Get('toLighten') ?? CONFIG.toLighten,
        undo: Get('undo') ?? CONFIG.undo,
        redo: Get('redo') ?? CONFIG.redo,
        theme: Get('theme') ?? CONFIG.theme,
        colorMenu: Get('colorMenu') ?? CONFIG.colorMenu,
        recentColor: Get('recentColor') ?? CONFIG.recentColor,
    },
    setShow: (key, isShow) => {
        set((t) => ({ tools: { ...t.tools, [key]: isShow } }))
        Save('tools', get().tools)
    },
}))