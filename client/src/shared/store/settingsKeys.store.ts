import { create } from "zustand";
import { KEYS_CONFIG } from "../configs/keys.config";
import type { SettingsKeysStore } from "../dto/store.dto";

const Save = (key: string, value: string|null) => localStorage.setItem(key, value || ' ');
const Get = (key: string): string|null => {
    const res = localStorage.getItem(key)
    if (res == ' ') return ' ';
    if (!res || res == null) return null
    return res
}

const CONFIG = KEYS_CONFIG;

export const useSettingsKeys = create<SettingsKeysStore>((set, get) => ({
    KEYS: {
        MODES_DRAG: Get('MODES_DRAG') || CONFIG.MODES.DRAG,
        MODES_DRAW: Get('MODES_DRAW') || CONFIG.MODES.DRAW,
        MODES_PIE: Get('MODES_PIE') || CONFIG.MODES.PIE,
        MODES_ERASER: Get('MODES_ERASER') || CONFIG.MODES.ERASER,
        MODES_TO_LIGHTEN: Get('MODES_TO_LIGHTEN') || CONFIG.MODES.TO_LIGHTEN,
        MODES_TO_DARKEN: Get('MODES_TO_DARKEN') || CONFIG.MODES.TO_DARKEN,
        COLOR_MENU_OPEN: Get('COLOR_MENU_OPEN') || CONFIG.COLOR_MENU.OPEN || '',
        COLOR_MENU_CLOSE: Get('COLOR_MENU_CLOSE') || CONFIG.COLOR_MENU.CLOSE,
        SOCKET_SET_IS_CONNECTION: Get('SOCKET_SET_IS_CONNECTION') || CONFIG.SOCKET.SET_IS_CONNECTION,
        PRESETS_BAR_OPEN: Get('PRESETS_BAR_OPEN') || CONFIG.PRESETS_BAR.OPEN || '',
        PRESETS_BAR_CLOSE: Get('PRESETS_BAR_CLOSE') || CONFIG.PRESETS_BAR.CLOSE,
        GO_TO_UNDO: Get('GO_TO_UNDO') || CONFIG.GO_TO.UNDO,
        GO_TO_REDO: Get('GO_TO_REDO') || CONFIG.GO_TO.REDO,
        RECENT_COLOR_MENU_CLOSE: Get('RECENT_COLOR_MENU_CLOSE') || CONFIG.RECENT_COLOR_MENU.CLOSE,
        RECENT_COLOR_MENU_OPEN: Get('RECENT_COLOR_MENU_OPEN') || CONFIG.RECENT_COLOR_MENU.OPEN,
    },
    setKEYS: (key, value) => {
        if (value == null) {
            Save(key, null);
            set((k) => ({ KEYS: { ...k.KEYS, [key]: null }}));
        }
        let validValue: string;
        if (/^[a-z]$/i.test(value)) validValue = `Key${value.toUpperCase()}`;
        else if (/^\d$/.test(value)) validValue = `Digit${value}`;
        else validValue = value;
        Save(key, validValue);
        set((k) => ({ KEYS: { ...k.KEYS, [key]: validValue }}));
    },
}));