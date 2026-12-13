import { useCanvasPan } from './canvasPan.hook';
import { useCanvasDraw } from './canvasDraw.hook';
import { useCanvasActions } from './canvasActions';
import { useMode, useMatrixSocket } from '../';
import { CONSTANTS_CONFIG } from '../configs/constants.config';

const STEP_SHADER = CONSTANTS_CONFIG.STEP_SHADER

export function useCanvas() {
    const matrixSocket = useMatrixSocket()
    const { currentMode } = useMode();
    const pan = useCanvasPan();
    const draw = useCanvasDraw();
    const actions = useCanvasActions();

    const getCursor = (): string => {
        switch (currentMode) {
            case 'drag': return 'grab';
            case 'draw': return 'crosshair';
            case 'eyedropper': return 'pointer';
            case 'eraser': return 'cell';
            case 'filling': return 'cell';
            default: return 'default';
        }
    };

    const handleMouseDown = (e: React.MouseEvent) => {
        switch (currentMode) {
            case 'drag': pan.handlePanStart(e); break;
            case 'draw': draw.handlePaintStart(e, draw.currentColor); break;
            case 'eraser': draw.handlePaintStart(e, 0xffffff); break;
            case 'toLighten': draw.toShaderAt(e, STEP_SHADER);break;
            case 'toDarken': draw.toShaderAt(e, -STEP_SHADER);break;
            case 'eyedropper': draw.eyedropperAt(e); break;
        }
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (currentMode === 'draw') draw.handlePaintMove(e, draw.currentColor);
        else if (currentMode === 'eraser') draw.handlePaintMove(e, 0xffffff);
    };

    const handleMouseUp = () => {
        draw.handlePaintEnd();
    };

    return { ...pan, ...draw, ...actions, ...matrixSocket, getCursor, handleMouseDown, handleMouseMove, handleMouseUp, }
}