import { useRef } from 'react';
import { useSettingsCanvas } from '../';

export function useCanvasPan() {
    const {STEP_SIZE,SIZE_CANVAS,setSIZE_CANVAS,PAN_OFFSET,setPAN_OFFSET} = useSettingsCanvas()
    const dragRef = useRef<{ x: number; y: number } | null>(null);
    const handleWheel = (e: React.WheelEvent) => {
        const next = SIZE_CANVAS + (e.deltaY < 0 ? STEP_SIZE : -STEP_SIZE);
        setSIZE_CANVAS(Math.min(2048, Math.max(128, next)));
    }

    const handlePanStart = (e: React.MouseEvent) => {
        dragRef.current = { x: e.clientX - PAN_OFFSET.x, y: e.clientY - PAN_OFFSET.y };
        const onMove = (ev: MouseEvent) => {
            if (!dragRef.current) return;
            setPAN_OFFSET({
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

    return { handleWheel, handlePanStart };
}