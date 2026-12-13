import { CONSTANTS_CONFIG, useResentColors, useRecentColorsStore } from "../../shared"
import { ButtonSvg, ColorPreset } from "."
import { FolderClosed, FolderOpen } from "lucide-react"

const ICON_SIZE = CONSTANTS_CONFIG.ICON_SIZE

export const RecentColors = () => {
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