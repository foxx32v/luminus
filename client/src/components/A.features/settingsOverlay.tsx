import { usePanelSettings, useSettings, type SettingsContextType } from "../../shared";
import { SettingsContent } from "./settingsContent";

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

export const SettingsOverlay = () => {
    return (
        <div>
            <Overlay/>
            <SettingsContent/>
        </div>
    )
}