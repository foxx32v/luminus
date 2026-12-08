import { usePanelSettings } from "../../shared";
import { ButtonPanelSettings, PanelSettingsContent, SettingsOverlay } from "../A.features";

export const PanelSettings = () => {
    const {isOpen} = usePanelSettings();
    return (
        <div id="panelSettingBox" className={isOpen?'open':''}>
            <PanelSettingsContent/>
            <SettingsOverlay/>
            <ButtonPanelSettings/>
        </div>
    )
}