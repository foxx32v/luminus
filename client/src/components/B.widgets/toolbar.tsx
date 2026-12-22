import { Paintbrush, Move, PaintBucket, Trash2, Pipette, Eraser, Sun, Moon, ArrowLeft, ArrowRight } from 'lucide-react';
import { ButtonMode, ButtonSvg, ButtonColor, RecentColors, ButtonTheme } from '../A.features';
import { useCanvas, useMatrix, useSettingsAdditionally, useSettingsTools } from '../../shared';

export const Toolbar = () => {
    const {ICON_SIZE} = useSettingsAdditionally()
    const { goTo } = useMatrix()
    const { tools } = useSettingsTools()
    const { clear, fill } = useCanvas()
    return (
        <div id="toolbar">
            {tools.drag && <ButtonMode icon={<Move size={ICON_SIZE} />} mode="drag" title="Переместить" />}
            {tools.draw && <ButtonMode icon={<Paintbrush size={ICON_SIZE} />} mode="draw" title="Кисть" />}
            {tools.eyedropper && <ButtonMode icon={<Pipette size={ICON_SIZE} />} mode="eyedropper" title="Пипетка" />}
            {tools.eraser && <ButtonMode icon={<Eraser size={ICON_SIZE} />} mode="eraser" title="Ластик" />}
            {tools.toLighten && <ButtonMode icon={<Sun size={ICON_SIZE} />} mode="toLighten" title="Осветлить" />}
            {tools.toDarken && <ButtonMode icon={<Moon size={ICON_SIZE} />} mode="toDarken" title="Затемнить" />}
            {tools.colorMenu && <ButtonColor />}
            {tools.recentColor && <RecentColors />}
            <div id='toolbarLeft'>
                {tools.undo && <ButtonSvg icon={<ArrowLeft size={ICON_SIZE} />} title="Назад" additionalClick={() => goTo(-1)} />}
                {tools.redo && <ButtonSvg icon={<ArrowRight size={ICON_SIZE} />} title="Вперёд" additionalClick={() => goTo(1)} />}
                {tools.filling && <ButtonSvg icon={<PaintBucket size={ICON_SIZE} />} title="Залить" additionalClick={fill} />}
                {tools.clear && <ButtonSvg icon={<Trash2 size={ICON_SIZE} />} title="Очистить" additionalClick={clear} />}
                {tools.theme && <ButtonTheme />}
            </div>
        </div>
    )
}