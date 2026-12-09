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

export type MatrixType = number[]

export type ThemeType =
    | 'light'
    | 'dark'

export type SettingsContextType =
    | 'canvas'
    | 'tools'
    | 'firmware'
    | 'keys'
    | 'animations'
    | 'presets'
    | 'theme'
    | 'docs'
    | 'about'
    | 'api'