import { create } from "zustand"
import type { SettingsAdditionallyStore } from "../dto/store.dto"
import { CONSTANTS_CONFIG } from "../configs/constants.config"

const CONSTANTS = CONSTANTS_CONFIG
const Get = (Key:string):number|null => Number(localStorage.getItem(Key))
const Save = (key:string,value:string|number) => localStorage.setItem(key,`${value}`)

export const useSettingsAdditionally = create<SettingsAdditionallyStore>((set)=>({
    SOCKET_TIMEOUT: Get('SOCKET_TIMEOUT') || CONSTANTS.SOCKET_TIMEOUT,
    ICON_SIZE: Get('ICON_SIZE') || CONSTANTS.ICON_SIZE,
    STEP_ANIMATION: Get('STEP_ANIMATION') || CONSTANTS.STEP_ANIMATION,
    STEP_SHADER: Get('STEP_SHADER') || CONSTANTS.STEP_SHADER,
    EXPERIMENTAL_POINT_MODE: Get('EXPERIMENTAL_POINT_MODE') || CONSTANTS.EXPERIMENTAL_POINT_MODE,
    setSOCKET_TIMEOUT: (socketTimeOut) => {
        set({SOCKET_TIMEOUT:socketTimeOut})
        Save('SOCKET_TIMEOUT',socketTimeOut)
    },
    setICON_SIZE: (iconSize) => {
        set({ICON_SIZE:iconSize})
        Save('ICON_SIZE',iconSize)
    },
    setSTEP_ANIMATION: (stepAnimation) => {
        set({STEP_ANIMATION:stepAnimation})
        Save('STEP_ANIMATION',stepAnimation)
    },
    setSTEP_SHADER: (stepShader) => {
        set({STEP_SHADER:stepShader})
        Save('STEP_SHADER',stepShader)
    },
    setEXPERIMENTAL_POINT_MODE: (pointMode) => {
        let alias = Number(Boolean(pointMode))
        set({EXPERIMENTAL_POINT_MODE: alias})
        Save('EXPERIMENTAL_POINT_MODE', alias)
    },
}))






















