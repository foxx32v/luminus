export type MatrixType = number[]
export type PanOffsetType = {x:number,y:number}
export interface PointType {
    index: number;
    color: {
        red: number,
        green: number,
        blue: number,
    }
}

export type modesType =
    | 'drag'
    | 'draw'
    | 'clear'
    | 'filling'
    | 'eyedropper'
    | 'eraser'
    | 'toDarken'
    | 'toLighten'
    | null

export type ThemeType =
    | 'light'
    | 'dark'

export type SettingsContextType =
    | 'canvas'
    | 'tools'
    | 'keys'
    | 'additionally'
    // | 'firmware'
    // | 'animations'
    // | 'docs'
    // | 'about'

export type Tools =
    | 'drag'
    | 'draw'
    | 'clear'
    | 'filling'
    | 'eyedropper'
    | 'eraser'
    | 'toDarken'
    | 'toLighten'
    | 'undo'
    | 'redo'
    | 'theme'
    | 'colorMenu'
    | 'recentColor'

export type KeysType =
    | 'MODES_DRAG'
    | 'MODES_DRAW'
    | 'MODES_PIE'
    | 'MODES_ERASER'
    | 'MODES_TO_LIGHTEN'
    | 'MODES_TO_DARKEN'
    | 'COLOR_MENU_OPEN'
    | 'COLOR_MENU_CLOSE'
    | 'SOCKET_SET_IS_CONNECTION'
    | 'PRESETS_BAR_OPEN'
    | 'PRESETS_BAR_CLOSE'
    | 'GO_TO_UNDO'
    | 'GO_TO_REDO'
    | 'RECENT_COLOR_MENU_CLOSE'
    | 'RECENT_COLOR_MENU_OPEN'
