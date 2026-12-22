import { useSettingsAdditionally, useSettingsTools } from "../../shared";
import { ButtonColor, ButtonMode, ButtonSvg, ButtonTheme, RecentColors, ShowerElements } from "./";
import { ArrowLeft, ArrowRight, Eraser, Moon, Move, Paintbrush, PaintBucket, Pipette, Sun, Trash2 } from "lucide-react";

export const SettingsContentTools = () => {
    const {ICON_SIZE} = useSettingsAdditionally()
    const { tools, setShow } = useSettingsTools()
    return (
        <div className="settingsContent">
            <h2 className="settingsDescription">Инструменты</h2>
            <ShowerElements elementKey="drag" isShow={tools.drag} showFunc={setShow} title="Кнопка захвата" element={<ButtonMode icon={<Move size={ICON_SIZE} />} mode="drag" title="Переместить" />} />
            <ShowerElements elementKey="draw" isShow={tools.draw} showFunc={setShow} title="Кисть" element={<ButtonMode icon={<Paintbrush size={ICON_SIZE} />} mode="draw" title="Кисть" />} />
            <ShowerElements elementKey="eyedropper" isShow={tools.eyedropper} showFunc={setShow} title="Пипетка" element={<ButtonMode icon={<Pipette size={ICON_SIZE} />} mode="eyedropper" title="Пипетка" />} />
            <ShowerElements elementKey="eraser" isShow={tools.eraser} showFunc={setShow} title="Ластик" element={<ButtonMode icon={<Eraser size={ICON_SIZE} />} mode="eraser" title="Ластик" />} />
            <ShowerElements elementKey="toLighten" isShow={tools.toLighten} showFunc={setShow} title="Осветлить" element={<ButtonMode icon={<Sun size={ICON_SIZE} />} mode="toLighten" title="Осветлить" />} />
            <ShowerElements elementKey="toDarken" isShow={tools.toDarken} showFunc={setShow} title="Затемнить" element={<ButtonMode icon={<Moon size={ICON_SIZE} />} mode="toDarken" title="Затемнить" />} />
            <ShowerElements elementKey="colorMenu" isShow={tools.colorMenu} showFunc={setShow} title="Палитра" element={<ButtonColor />} />
            <ShowerElements elementKey="recentColor" isShow={tools.recentColor} showFunc={setShow} title="Недавние цвета" element={<RecentColors />} />
            <ShowerElements elementKey="undo" isShow={tools.undo} showFunc={setShow} title="Назад" element={<ButtonSvg icon={<ArrowLeft size={ICON_SIZE} />} title="Назад" additionalClick={() => {}} />} />
            <ShowerElements elementKey="redo" isShow={tools.redo} showFunc={setShow} title="Вперёд" element={<ButtonSvg icon={<ArrowRight size={ICON_SIZE} />} title="Вперёд" additionalClick={() => {}} />} />
            <ShowerElements elementKey="filling" isShow={tools.filling} showFunc={setShow} title="Залить" element={<ButtonSvg icon={<PaintBucket size={ICON_SIZE} />} title="Залить" additionalClick={() => {}} />} />
            <ShowerElements elementKey="clear" isShow={tools.clear} showFunc={setShow} title="Очистить" element={<ButtonSvg icon={<Trash2 size={ICON_SIZE} />} title="Очистить" additionalClick={() => {}} />} />
            <ShowerElements elementKey="theme" isShow={tools.theme} showFunc={setShow} title="Тема" element={<ButtonTheme />} />
        </div>
    )
}