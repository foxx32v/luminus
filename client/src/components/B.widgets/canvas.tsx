import { useCanvas, useSettingsCanvas } from '../../shared';

export const Canvas = () => {
    const { SIZE_CANVAS,PAN_OFFSET } = useSettingsCanvas()
    const { canvasRef, handleDropOver, handleDrop, getCursor, handleWheel, handleMouseDown, handleMouseMove, handleMouseUp} = useCanvas();
    return (
        <div id="canvasBox">
            <canvas
                ref={canvasRef}
                id="canvas"
                width={SIZE_CANVAS}
                height={SIZE_CANVAS}
                style={{
                    width: SIZE_CANVAS,
                    height: SIZE_CANVAS,
                    transform: `translate(${PAN_OFFSET.x}px, ${PAN_OFFSET.y}px)`,
                    cursor: getCursor(),
                }}
                onWheel={handleWheel}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onDrop={handleDrop}
                onDragOver={handleDropOver}
                onContextMenu={(e) => e.preventDefault()}
            />
        </div>
    );
};