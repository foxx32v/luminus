import { useEffect, useState } from "react"
import { useColor } from "../store/color.store"
import { useRecentColorsStore } from "../"

export const useResentColors = () => {
    const { isOpenRecentMenu, setOpenRecentMenu } = useRecentColorsStore()
    const { currentColor } = useColor()
    const [colors, setColors] = useState<number[]>([currentColor])
    useEffect(() => {
        if (colors.includes(currentColor)) return
        if (colors.length <= 10) setColors(prev => [...prev, currentColor])
        else setColors(prev => [...prev.slice(1), currentColor])
    },[currentColor])
    const handleClick = () => {
        setOpenRecentMenu(!isOpenRecentMenu)
    }
    return {handleClick,currentColor, colors, setColors}
}