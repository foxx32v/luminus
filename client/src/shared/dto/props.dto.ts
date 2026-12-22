import type { JSX, ReactNode } from 'react';
import type { modesType, SettingsContextType } from './type.dto';

export interface ButtonModeProps {
    title?: string;
    mode: modesType;
    icon?: ReactNode;
    additionalClick?: () => void
}

export interface ButtonSvgProps extends Omit<ButtonModeProps, 'mode'> {
    additionalClick?: (e?: any) => void
    mode?: never;
    customClassName?: string;
    customId?: string;
}

export interface PresetProps {
    id: string;
    title?: string;
    content: number[];
}

export interface ColorProps {
    color: number;
}

export interface ButtonSettingsProps {
    icon?: ReactNode;
    title?: string;
    context: SettingsContextType;
}

export interface SliderProps {
    value?: number;
    width?: number;
    start?: number;
    end?: number;
    title: string;
    setFunc: (value: number) => void;
}

export interface ShowerElementsProps {
    title?: string
    element: JSX.Element
    elementKey: string
    showFunc: (key?:any,value?:any) => void
    isShow?: boolean
}

export interface KeyEditorProps {
    title: string,
    keyValue: string|null,
    ctrl?: boolean,
    variable: string,
    keyFunc: (key:any,value:any) => void,
}