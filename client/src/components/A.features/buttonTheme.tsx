import { MoonStar, SunDim } from "lucide-react"
import { useSettingsAdditionally, useTheme, useThemeStore } from "../../shared"
import { ButtonSvg } from "./buttonSvg";

export const ButtonTheme = () => {
    const { ICON_SIZE } = useSettingsAdditionally()
    const { currentTheme } = useThemeStore()
    const { toggleTheme } = useTheme()
    const handleClick = () => {
        toggleTheme()
    }
    const getIcon = () => currentTheme == 'light' ?
            <ButtonSvg title="Светлая" icon={<SunDim size={ICON_SIZE}/>}/> :
            <ButtonSvg title="Темная" icon={<MoonStar size={ICON_SIZE}/>}/>
    return (
        <div
        className="buttonTheme"
        onClick={handleClick}
        >
        {getIcon()}
        </div>
    )
}