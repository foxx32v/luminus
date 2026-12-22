import { useResentColors, useRecentColorsStore, useSettingsAdditionally } from "../../shared"
import { ButtonSvg, ColorPreset } from "."
import { FolderClosed, FolderOpen } from "lucide-react"

export const RecentColors = () => {
    const {ICON_SIZE} = useSettingsAdditionally()
    const { isOpenRecentMenu } = useRecentColorsStore()
    const {handleClick, colors } = useResentColors()
    return (
        <div id="recentColorsBox">
        <ButtonSvg icon={isOpenRecentMenu?<FolderOpen size={ICON_SIZE}/>:<FolderClosed size={ICON_SIZE}/>} title={isOpenRecentMenu?'Закрыть':'Открыть'} additionalClick={handleClick} /><div
        className={`recentColorsMenu${isOpenRecentMenu?'Open':''}`}
        >
        {colors.map((c,i) => <ColorPreset key={i} color={c}/>)}
        </div>
        </div>
    )
}