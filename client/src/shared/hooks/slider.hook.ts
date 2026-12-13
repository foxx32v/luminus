import { useEffect, useState } from "react"
import { usePanelSettings, type SliderProps } from "../../shared"

export function useSlider({setFunc,title,width=500,start=0,end=100,value=0}:SliderProps) {
    const {isOpen} = usePanelSettings()
    const [currentPos,setPos] = useState(((value-start)/(end-start))*width)
    const [currentValue,setValue] = useState(value || 1)

    useEffect(()=>{
        if(!currentValue) return
        setFunc(currentValue)
    },[currentValue])

    useEffect(()=>{
        setValue(value)
        setPos(Math.max(0,Math.min(width,((value-start)/(end-start))*width)))
    },[isOpen])

    const handleDrag = (e: React.MouseEvent) => {
        const startX = e.clientX
        const startPos = currentPos
        const onMove = (ev: MouseEvent) => {
            let nextPos = startPos + ev.clientX - startX
            nextPos = Math.max(0, Math.min(width, nextPos))
            const nextValue = start + (nextPos / width) * (end - start)
            setValue(Math.round(nextValue))
            setPos(nextPos)
        }
        const onUp = () => {
            window.removeEventListener("mousemove", onMove)
            window.removeEventListener("mouseup", onUp)
        }
        window.addEventListener("mousemove", onMove)
        window.addEventListener("mouseup", onUp)
    }
    return { currentPos, currentValue, handleDrag, title, width, }
}