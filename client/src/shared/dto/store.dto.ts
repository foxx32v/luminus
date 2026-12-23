import type { SocketHookStatusType } from "./socket.dto";
import type { modesType, MatrixType, ThemeType, SettingsContextType, PanOffsetType, Tools, KeysType, PointType } from "./type.dto";
export interface ModeState {
    currentMode: modesType;
    setMode: (mode: modesType) => void;
}

export interface ColorStore {
    currentColor: number
    setColor: (color: number) => void
}

export interface MatrixStore {
    matrix: MatrixType
    setMatrix: (newMatrix: number[]) => void
    index: number;
    changedPoint: PointType|null;
    goTo: (step:number) => void
    history: MatrixType[]
    pushMatrix: (newMatrix: MatrixType) => void
    isRemote: boolean
    setRemote: (isRemote: boolean) => void;
    setPoint: (point:PointType|null) => void;
}

export interface ColorMenuStore {
    isOpen: boolean;
    setOpen: (open: boolean) => void;
}

export interface LoaderProps {
    isLoad: boolean;
    size?: number;
}

export interface LoaderElementProps {
    go: boolean;
    size: number;
}

export interface SocketStore {
    status: SocketHookStatusType;
    setStatus: (status: SocketHookStatusType) => void;
    error: unknown | null;
    setError: (error: unknown | null) => void;
    isConnection: boolean;
    setIsConnection: (connect: boolean) => void;
}

export interface PresetsBarStore {
    isOpenSideBar: boolean;
    setOpenSideBar: (isOpen:boolean) => void;
}
export interface ThemeStore {
    currentTheme: ThemeType;
    setTheme: (theme: ThemeType) => void;
}

export interface PanelSettingsStore {
    isOpen: boolean;
    setOpen: (isOpen: boolean) => void;
    toggle: () => void;
    currentWidth: number;
    setWidth: (width:number) => void;
    currentX: number;
    setX: (x: number) => void;
}

export interface SettingsStore {
    currentContext: SettingsContextType;
    setContext: (context: SettingsContextType) => void;
}

export interface SettingsCanvasStore {
    GRID: number;
    SIZE_CANVAS: number;
    STEP_SIZE: number;
    PAN_OFFSET: PanOffsetType;
    setGRID: (grid:number) => void;
    setSIZE_CANVAS: (sizeCanvas:number) => void;
    setSTEP_SIZE: (stepSize:number) => void;
    setPAN_OFFSET:(panOffset:PanOffsetType) => void;
    setPAN_X: (x:number) => void;
    setPAN_Y: (y:number) => void;
}

export interface SettingsToolsStore {
    tools: Record<Tools,boolean>
    setShow: (key: Tools, isShow: boolean) => void;
}

export interface SettingsKeysStore {
    KEYS: Record<KeysType, string|null>
    setKEYS: (key: KeysType, value: string) => void
}

export interface RecentColorStore {
    isOpenRecentMenu: boolean,
    setOpenRecentMenu: (isOpen: boolean) => void
}

export interface SettingsAdditionallyStore {
    SOCKET_TIMEOUT: number,
    ICON_SIZE: number,
    STEP_ANIMATION: number,
    STEP_SHADER: number,
    EXPERIMENTAL_POINT_MODE: number,
    setSOCKET_TIMEOUT: (socketTimeOut:number) => void,
    setICON_SIZE: (iconSize:number) => void,
    setSTEP_ANIMATION: (stepAnimation:number) => void,
    setSTEP_SHADER: (stepShader:number) => void,
    setEXPERIMENTAL_POINT_MODE: (pointMode:number|boolean) => void,
}
