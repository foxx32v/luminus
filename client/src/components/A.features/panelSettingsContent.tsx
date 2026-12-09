import { BookOpen, Code, Cpu, Info, Keyboard, Layers, Palette, PenTool, Play, Wrench } from "lucide-react";
import { ButtonSettings } from "./";
import { usePanelSettings } from "../../shared";
import { useEffect, useRef } from "react";

export const PanelSettingsContent = () => {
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
            <ButtonSettings title="Полотно" icon={<PenTool />} context={'canvas'}/>
            <ButtonSettings title="Инструменты" icon={<Wrench />} context={'tools'} />
            <ButtonSettings title="Пресеты" icon={<Layers />} context={'presets'}/>
            <ButtonSettings title="API" icon={<Code/>} context={'api'}/>
            <ButtonSettings title="Анимации" icon={<Play />} context={'animations'}/>
            <ButtonSettings title="Тема" icon={<Palette />} context={'theme'}/>
            <ButtonSettings title="Горячие клавиши" icon={<Keyboard />} context={'keys'}/>
            <ButtonSettings title="Прошивка" icon={<Cpu />} context={'firmware'}/>
            <ButtonSettings title="Документация" icon={<BookOpen />} context={'docs'}/>
            <ButtonSettings title="О приложении" icon={<Info />} context={'about'}/>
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