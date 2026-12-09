import { useEffect, useRef } from 'react';
import { colorHex, updateColors, useColor, useMatrix, useSettings } from '../';
import { CONSTANTS_CONFIG } from '../configs/constants.config';

export function useCanvasDraw() {
    const {GRID,SIZE_CANVAS} = useSettings()
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { matrix, pushMatrix } = useMatrix();
    const { currentColor, setColor } = useColor();
    const isDrawing = useRef(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.clearRect(0, 0, SIZE_CANVAS, SIZE_CANVAS);
        const cell = SIZE_CANVAS / GRID;
        matrix.forEach((c, i) => {
            const col = i % GRID;
            const row = Math.floor(i / GRID);
            ctx.fillStyle = colorHex(c);
            ctx.fillRect(col * cell, row * cell, cell, cell);
        });
    }, [matrix, SIZE_CANVAS]);

    const start = (e?: React.MouseEvent) => {
        const canvas = canvasRef.current;
        if (!canvas || !e) return null;
        const rect = canvas.getBoundingClientRect();
        const cell = rect.width / GRID;
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        if (x < 0 || y < 0 || x >= rect.width || y >= rect.height) return null;
        const i = Math.floor(y / cell) * GRID + Math.floor(x / cell);
        return { x, y, i, cell };
    };

    const paintAt = (e: React.MouseEvent, color: number) => {
        const pos = start(e);
        if (!pos) return;
        if (matrix[pos.i] === color) return;
        const next = [...matrix];
        next[pos.i] = color;
        pushMatrix(next)
    };

    const eyedropperAt = (e: React.MouseEvent) => {
        const pos = start(e);
        if (!pos) return;
        setColor(matrix[pos.i])
    }

    const toShaderAt = (e: React.MouseEvent, step: number) => {
        const pos = start(e);
        if (!pos) return;
        const newColor = updateColors(step, matrix[pos.i]);
        const next = [...matrix];
        next[pos.i] = newColor;
        pushMatrix(next);
    };

    const handlePaintStart = (e: React.MouseEvent, color: number) => {
        isDrawing.current = true;
        paintAt(e, color);
    };

    const handlePaintMove = (e: React.MouseEvent, color: number) => {
        if (isDrawing.current) paintAt(e, color);
    };

    const handlePaintEnd = () => {
        isDrawing.current = false;
    };

    return { canvasRef, currentColor, toShaderAt, eyedropperAt, handlePaintStart, handlePaintMove, handlePaintEnd };
}