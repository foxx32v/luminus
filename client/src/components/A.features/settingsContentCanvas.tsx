import { useSettingsCanvas } from "../../shared"
import { Slider } from "./slider"

export const SettingsContentCanvas = () => {
    const {SIZE_CANVAS,setSIZE_CANVAS,STEP_SIZE,setSTEP_SIZE,PAN_OFFSET,setPAN_X,setPAN_Y} = useSettingsCanvas()
    return (
    <div className="settingsContent">
        <h2 className="settingsDescription">Основное</h2>
        <Slider setFunc={setSTEP_SIZE} title="Размер шага зума" start={1} end={128} value={STEP_SIZE}/>
        <Slider setFunc={setSIZE_CANVAS} title="Размер полотна" start={128} end={1024} value={SIZE_CANVAS}/>
        <Slider setFunc={setPAN_X} title="Позиция по x" start={-500} end={500} value={PAN_OFFSET.x}/>
        <Slider setFunc={setPAN_Y} title="Позиция по y" start={-500} end={500} value={PAN_OFFSET.y}/>
    </div>
)}