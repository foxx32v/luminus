import { BookOpen, Cpu, Info, Keyboard, PenTool, Play, Settings2, Wrench } from "lucide-react";
import { ButtonSettings } from "./";
import { usePanelSettings, useSettingsAdditionally } from "../../shared";

export const PanelSettingsContent = () => {
    const {ICON_SIZE} = useSettingsAdditionally()
    const {isOpen, currentWidth,currentX,setWidth} = usePanelSettings();
    const handleDrag = (e: React.MouseEvent) => {
    const startX = e.clientX;
    const startWidth = currentWidth;
    const onMove = (ev: MouseEvent) => {
        let nextPos = startWidth + ev.clientX - startX
        nextPos = Math.max(200, Math.min(500, nextPos))
        setWidth(nextPos);
    }
    const onUp = () => {
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
    }
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    }
    return (
        <div id="panelSettings"
        className={isOpen?'open':''}
        style={{width:`${currentWidth}px`, left:`${currentX}px`,}}
        >
        <div id="panelSettingsContent">
            <ButtonSettings title="Полотно" icon={<PenTool size={ICON_SIZE}/>} context={'canvas'}/>
            <ButtonSettings title="Инструменты" icon={<Wrench size={ICON_SIZE} />} context={'tools'} />
            <ButtonSettings title="Горячие клавиши" icon={<Keyboard size={ICON_SIZE} />} context={'keys'}/>
            <ButtonSettings title="Дополнительно" icon={<Settings2 size={ICON_SIZE} />} context={"additionally"}/>
            {/* <ButtonSettings title="Анимации" icon={<Play size={ICON_SIZE} />} context={'animations'}/>
            <ButtonSettings title="Прошивка" icon={<Cpu size={ICON_SIZE} />} context={'firmware'}/>
            <ButtonSettings title="Документация" icon={<BookOpen size={ICON_SIZE} />} context={'docs'}/>
            <ButtonSettings title="О приложении" icon={<Info size={ICON_SIZE} />} context={'about'}/> */}
        </div>
        <div
        id="panelSettingsGrab"
        onDrag={handleDrag}
        onMouseDown={handleDrag}
        onMouseUp={handleDrag}
        />
        </div>
    )
}