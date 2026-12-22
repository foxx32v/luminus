import { Settings } from "lucide-react";
import { usePanelSettings, useSettingsAdditionally } from "../../shared";

export const ButtonPanelSettings = () => {
    const {ICON_SIZE} = useSettingsAdditionally()
    const {isOpen,toggle,setX,currentWidth,currentX} = usePanelSettings()
    const handleClick = () => {
        toggle()
        isOpen ? setX(-currentWidth) : setX(0)
    }
    return (
        <button
        id="buttonPanelSettings"
        className={`buttonMode ${isOpen?'open':''}`}
        onClick={handleClick}
        style={{left:`${currentX + currentWidth}px`}}
        >
        {<Settings size={ICON_SIZE}/>}
        </button>
    )
}