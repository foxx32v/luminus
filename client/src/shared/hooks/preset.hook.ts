import { useEffect, useRef, useState } from 'react';
import { colorHex, useCanvasPresets, useMatrix, useMatrixSocket, useSettingsAdditionally, type PresetProps } from '..';

export function usePreset({ id, content }: PresetProps) {
    const { STEP_ANIMATION } = useSettingsAdditionally()
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { remove } = useCanvasPresets();
    const { matrix } = useMatrix();
    const { animate } = useMatrixSocket()
    const [isOpenMenu, setOpenMenu] = useState(false);
    const [posMenu, setPosMenu] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

    const removePreset = async (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!id) return;
        await remove(id);
    };

    const loadPreset = () => {
        animate(matrix, content, STEP_ANIMATION)
    };

    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        setPosMenu({ x: e.clientX, y: e.clientY });
        setOpenMenu(!isOpenMenu)
    };

    const handleLeave = () => {
        setOpenMenu(false);
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const cell = 64 / 16;
        content.forEach((color, i) => {
            const col = i % 16;
            const row = Math.floor(i / 16);
            ctx.fillStyle = colorHex(color);
            ctx.fillRect(col * cell, row * cell, cell, cell);
        });
    }, [content]);

    return { canvasRef, removePreset, loadPreset, isOpenMenu, posMenu, handleClick, handleLeave };
}