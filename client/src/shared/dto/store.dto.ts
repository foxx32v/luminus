import type { SocketHookStatusType } from "./socket.dto";
import type { modesType, MatrixType, ThemeType, SettingsContextType } from "./type.dto";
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
    goTo: (step:number) => void
    history: MatrixType[]
    pushMatrix: (newMatrix: MatrixType) => void
    isRemote: boolean
    setRemote: (isRemote: boolean) => void;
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
//////////////////////////////////////////////////////
    GRID: number;
    SIZE_CANVAS: number;
    STEP_SIZE: number;
    PAN_X: number;
    PAN_Y: number;
    setGRID: (grid:number) => void;
    setSIZE_CANVAS: (sizeCanvas:number) => void;
    setSTEP_SIZE: (stepSize:number) => void;
    setPAN_X:(panX:number) => void;
    setPAN_Y:(panY:number) => void;
//////////////////////////////////////////////////////
}