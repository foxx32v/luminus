import { create } from "zustand";
import { CONSTANTS_CONFIG, type SettingsStore } from "../";
const Save = (key:string,value:string) => localStorage.setItem(key,value);
const Get = (value:string):number|null => {
    const res = Number(localStorage.getItem(value) || -1)
    if (res == -1) return null;
    return res;
}
export const useSettings = create<SettingsStore>((set, get)=>({
    currentContext: 'canvas',
    setContext: (context) => set({currentContext:context}),
////////////////////////////////////////////////////////////
    GRID: Get('grid') || CONSTANTS_CONFIG.GRID,
    SIZE_CANVAS: Get('sizeCanvas') || CONSTANTS_CONFIG.SIZE_CANVAS,
    STEP_SIZE: Get('stepSize') || CONSTANTS_CONFIG.STEP_SIZE,
    PAN_X: Get('panX') || CONSTANTS_CONFIG.PAN_X,
    PAN_Y: Get('panY') || CONSTANTS_CONFIG.PAN_Y,
    setGRID: (grid) => {
        if (grid > 1024 || grid < 1) return;
        set({GRID: grid})
        Save('grid',`${grid}`);
    },
    setSIZE_CANVAS: (sizeCanvas) => {
        if (sizeCanvas > 4096 || sizeCanvas < 64) return;
        set({SIZE_CANVAS: sizeCanvas})
        Save('sizeCanvas',`${sizeCanvas}`);
    },
    setSTEP_SIZE: (stepSize) => {
        if (stepSize > 256 || stepSize < 1) return;
        set({STEP_SIZE: stepSize})
        Save('stepSize',`${stepSize}`);
    },
    setPAN_X: (panX) => {
        set({PAN_X: panX})
        Save('panX',`${panX}`);
    },
    setPAN_Y: (panY) => {
        set({PAN_Y:panY})
        Save('panY',`${panY}`)
    },
}))