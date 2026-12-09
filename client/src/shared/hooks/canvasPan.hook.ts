import { useEffect, useRef, useState } from 'react';
import { CONSTANTS_CONFIG } from '../configs/constants.config';
import { useSettings } from '../store/settings.store';

export function useCanvasPan() {
    const {STEP_SIZE,SIZE_CANVAS,setSIZE_CANVAS,PAN_X,PAN_Y} = useSettings()
    const [offset, setOffset] = useState({ x: PAN_X, y: PAN_Y });
    const dragRef = useRef<{ x: number; y: number } | null>(null);
    const handleWheel = (e: React.WheelEvent) => {
        const next = SIZE_CANVAS + (e.deltaY < 0 ? STEP_SIZE : -STEP_SIZE);
        setSIZE_CANVAS(Math.min(2048, Math.max(128, next)));
    }

    useEffect(()=>{
        setOffset({x:PAN_X,y:-PAN_Y})
    },[PAN_X,PAN_Y])

    const handlePanStart = (e: React.MouseEvent) => {
        dragRef.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
        const onMove = (ev: MouseEvent) => {
            if (!dragRef.current) return;
            setOffset({
                x: ev.clientX - dragRef.current.x,
                y: ev.clientY - dragRef.current.y,
            })
        }

        const onUp = () => {
            dragRef.current = null;
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('mouseup', onUp);
        }
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onUp);
    }

    return { offset, handleWheel, handlePanStart };
}