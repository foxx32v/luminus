import { type ReactNode } from "react";
import { usePanelSettings, useSettings,  type SettingsContextType } from "../../shared";
import { SettingsContentCanvas } from "./settingsContentCanvas";
import { SettingsContentTools } from "./settingsContentTools";
import { SettingsContentKeys } from "./settingsContentKeys";
import { SettingsContentAdditionally } from "./settingsContentAdditionally";

const SettingsContentAnimations = () => (
    <div className="settingsContent"><h2 className="settingsText">Анимации</h2></div>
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
    keys:       <SettingsContentKeys />,
    additionally: <SettingsContentAdditionally />,
    // animations: <SettingsContentAnimations />,
    // firmware:   <SettingsContentFirmware />,
    // docs:       <SettingsContentDocs />,
    // about:      <SettingsContentAbout />,
};

export const SettingsContent = () => {
    const { currentWidth,currentX,isOpen} = usePanelSettings();
    const { currentContext} = useSettings();
    const getContent = () => {
        const content = CONTENT[currentContext]
        return (
            <>
            {content}
            </>
        )
    }
    return (
        <div id="settingsMainContent"
        className={isOpen?'open':''}
        style={{marginLeft:`${currentWidth - currentX}px`}}
        >
            {getContent()}
        </div>
    )
}