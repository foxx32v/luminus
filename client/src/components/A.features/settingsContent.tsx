import { type ReactNode } from "react";
import { usePanelSettings, useSettings, type SettingsContextType } from "../../shared";
import { Slider } from "./";

const SettingsContentCanvas = () => {
    const {SIZE_CANVAS,setSIZE_CANVAS,STEP_SIZE,setSTEP_SIZE,GRID,setGRID,PAN_X,setPAN_X,PAN_Y,setPAN_Y} = useSettings()
    return (
    <div className="settingsContent">
        <h2 className="settingsText">Полотно</h2>
        <Slider setFunc={setGRID} title="Размер сетки" start={1} end={64} value={GRID}/>
        <Slider setFunc={setSTEP_SIZE} title="Размер шага зума" start={1} end={128} value={STEP_SIZE}/>
        <Slider setFunc={setSIZE_CANVAS} title="Размер полотна" start={128} end={1024} value={SIZE_CANVAS}/>

        <Slider setFunc={setPAN_X} title="Позиция по x" start={-500} end={500} value={PAN_X}/>
        <Slider setFunc={setPAN_Y} title="Позиция по y" start={-500} end={500} value={PAN_Y}/>
    </div>
)}

const SettingsContentTools = () => (
    <div className="settingsContent"><h2 className="settingsText">Инструменты</h2></div>
)
const SettingsContentPresets = () => (
    <div className="settingsContent"><h2 className="settingsText">Пресеты</h2></div>
)
const SettingsContentAnimations = () => (
    <div className="settingsContent"><h2 className="settingsText">Анимации</h2></div>
)
const SettingsContentTheme = () => (
    <div className="settingsContent"><h2 className="settingsText">Тема</h2></div>
)
const SettingsContentKeys = () => (
    <div className="settingsContent"><h2 className="settingsText">Горячие клавиши</h2></div>
)
const SettingsContentFirmware = () => (
    <div className="settingsContent"><h2 className="settingsText">Прошивка</h2></div>
)
const SettingsContentDocs = () => (
    <div className="settingsContent"><h2 className="settingsText">Документация</h2></div>
)
const SettingsContentAbout = () => (
    <div className="settingsContent"><h2 className="settingsText">О приложении</h2></div>
)

const SettingsContentApi = () => (
    <div className="settingsContent"><h2 className="settingsText">Application programming interface</h2></div>
)

const CONTENT: Record<SettingsContextType, ReactNode> = {
    canvas:     <SettingsContentCanvas />,
    tools:      <SettingsContentTools />,
    api:        <SettingsContentApi />,
    presets:    <SettingsContentPresets />,
    animations: <SettingsContentAnimations />,
    theme:      <SettingsContentTheme />,
    keys:       <SettingsContentKeys />,
    firmware:   <SettingsContentFirmware />,
    docs:       <SettingsContentDocs />,
    about:      <SettingsContentAbout />,
};

export const SettingsContent = () => {
    const { currentWidth,currentX,isOpen} = usePanelSettings();
    const { currentContext} = useSettings();
    const getContent = () => CONTENT[currentContext];
    return (
        <div id="settingsMainContent"
        className={isOpen?'open':''}
        style={{marginLeft:`${currentWidth - currentX}px`}}
        >
            {getContent()}
        </div>
    )
}