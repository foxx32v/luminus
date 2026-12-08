import type { ReactNode } from "react";
import { usePanelSettings, useSettings, type SettingsContextType } from "../../shared";

const SettingsContentCanvas = () => (
    <div className="settingsContent">
        <h2 className="settingsText">Полотно</h2>
    </div>
)
const SettingsContentTools = () => (
    <div className="settingsContent"><h2 className="settingsText">Инструменты</h2></div>
)
const SettingsContentPresets = () => (
    <div className="settingsContent"><h2 className="settingsText">Пресеты</h2></div>
)
const SettingsContentAnimations = () => (
    <div className="settingsContent"><h2 className="settingsText">Анимации</h2></div>
)
const SettingsContentTheme = () => (
    <div className="settingsContent"><h2 className="settingsText">Тема</h2></div>
)
const SettingsContentKeys = () => (
    <div className="settingsContent"><h2 className="settingsText">Горячие клавиши</h2></div>
)
const SettingsContentFirmware = () => (
    <div className="settingsContent"><h2 className="settingsText">Прошивка</h2></div>
)
const SettingsContentDocs = () => (
    <div className="settingsContent"><h2 className="settingsText">Документация</h2></div>
)
const SettingsContentAbout = () => (
    <div className="settingsContent"><h2 className="settingsText">О приложении</h2></div>
)

const CONTENT: Record<SettingsContextType, ReactNode> = {
    canvas:     <SettingsContentCanvas />,
    tools:      <SettingsContentTools />,
    presets:    <SettingsContentPresets />,
    animations: <SettingsContentAnimations />,
    theme:      <SettingsContentTheme />,
    keys:       <SettingsContentKeys />,
    firmware:   <SettingsContentFirmware />,
    docs:       <SettingsContentDocs />,
    about:      <SettingsContentAbout />,
};

export const SettingsOverlay = () => {
    return (
        <div>
            <Overlay/>
            <Content/>
        </div>
    )
}

const Overlay = () => {
    const {isOpen,currentWidth,currentX} = usePanelSettings();
    return (
        <div
            id="settingsOverlay"
            className={isOpen?'open':''}
            style={{marginLeft:`${currentWidth - currentX }px`}}
            >
        </div>
    )
}

const Content = () => {
    const { currentWidth,currentX,isOpen} = usePanelSettings();
    const { currentContext} = useSettings();
    const getContent = () => CONTENT[currentContext];
    return (
        <div id="settingsMainContent"
        className={isOpen?'open':''}
        style={{marginLeft:`${currentWidth - currentX}px`}}
        >
            {getContent()}
        </div>
    )
}