import { useEffect, useRef, useState } from "react";
import type { SliderProps } from "../../shared";

export const Slider = ({setFunc,title,width=500,start=0,end=100,value=0}:SliderProps) => {
    useEffect(()=> {
        setValue(value)
        setPos(Math.min(width,((value-start)/(end-start))*width))
    },[value])
    const [currentPos,setPos] = useState(((value-start)/(end-start))*width);
    const [currentValue,setValue] = useState(value);
    const refCircle = useRef<HTMLDivElement>(null)
    const handleDrag = (e: React.MouseEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const startPos = currentPos;
    setFunc(currentValue);
    const onMove = (ev: MouseEvent) => {
        let nextPos = startPos +ev.clientX-startX
        nextPos = Math.max(0, Math.min(width, nextPos))
        const nextValue = start + (nextPos / width) * (end - start);
        setPos(nextPos);
        setValue(Math.round(nextValue));
    }
    const onUp = () => {
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
    }
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    }
    return (
        <div
        className="sliderBox"
        onDrag={handleDrag}
            onMouseUp={handleDrag}
            onMouseDown={handleDrag}
        >
            <p className="sliderText">{`${title||'Значение'}: ${currentValue}`}</p>
            <div
            style={{width:`${width}px`}}
            className="sliderBar"
            ><div
            className="sliderCircle"
            style={{left:`${currentPos}px`}}
            ref={refCircle}
            />
            </div>
        </div>
    )
}