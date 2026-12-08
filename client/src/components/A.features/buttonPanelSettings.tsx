import { Settings } from "lucide-react";
import { CONSTANTS_CONFIG, usePanelSettings } from "../../shared";
import { ButtonSvg } from "./buttonSvg";

const size = CONSTANTS_CONFIG.ICON_SIZE;
export const ButtonPanelSettings = () => {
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
        {<Settings size={size}/>}
        </button>
    )
}