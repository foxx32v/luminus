import { colorHex, useButtonColor, useSettingsAdditionally } from '../../shared';
import { ColorPreset } from '.';

export const ButtonColor = () => {
    const { colors, currentColor, isOpen, pos, handleButtonClick, handleDragStart } = useButtonColor();
    const { ICON_SIZE } = useSettingsAdditionally()
    return (
        <div>
            <div
                id="colorMenu"
                className={isOpen ? 'open' : ''}
                style={{ left: pos.x-180, top: pos.y + 30 }}
                onMouseDown={handleDragStart}
            >
                {colors.map((c, i) => <ColorPreset key={i} color={c} />)}
            </div>
            <button className="buttonMode" onClick={handleButtonClick}>
                <div
                    className="svgBox"
                    style={{ background: colorHex(currentColor), width:`${ICON_SIZE}px`,height:`${ICON_SIZE}px` }}
                />
                <p className="buttonModeText">Цвет</p>
            </button>
        </div>
    )
}