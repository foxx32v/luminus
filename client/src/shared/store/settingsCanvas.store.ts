import { create } from "zustand";
import type { SettingsCanvasStore } from "../dto/store.dto";
import { CONSTANTS_CONFIG } from "../configs/constants.config";

const CONSTANTS = CONSTANTS_CONFIG

const Save = (key:string,value:string) => localStorage.setItem(key,value);
const Get = (key:string):number|null => {
    let res = Number(localStorage.getItem(key) || -1)
    if (res == -1) return null;
    return res;
}

export const useSettingsCanvas = create<SettingsCanvasStore>((set,get)=>({
    GRID: Get('grid') || CONSTANTS.GRID,
    SIZE_CANVAS: Get('sizeCanvas') || CONSTANTS.SIZE_CANVAS,
    STEP_SIZE: Get('stepSize') || CONSTANTS.STEP_SIZE,
    PAN_OFFSET: {x:Get('panX') || CONSTANTS.OFFSET.x,y:Get('panY') || CONSTANTS_CONFIG.OFFSET.y},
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
    setPAN_OFFSET: (panOffset) => {
        set({PAN_OFFSET:panOffset})
        Save('panX',`${panOffset.x}`)
        Save('panY',`${panOffset.y}`)
    },
    setPAN_X: (x) => {
        set({PAN_OFFSET:{x:x,y:get().PAN_OFFSET.y}})
        Save('panX',`${x}`)
    },
    setPAN_Y: (y) => {
        set({PAN_OFFSET:{x:get().PAN_OFFSET.x,y:y}})
        Save('panY',`${y}`)
    },
}))