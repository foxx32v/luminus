import { useSettingsAdditionally } from "../../shared"
import { Slider } from "./slider"

export const SettingsContentAdditionally = () => {
    const {ICON_SIZE,SOCKET_TIMEOUT,STEP_ANIMATION,STEP_SHADER,setICON_SIZE,setSOCKET_TIMEOUT,setSTEP_ANIMATION,setSTEP_SHADER} = useSettingsAdditionally()
    return (
        <div className="settingsContent">
            <Slider title="Размер иконок" setFunc={setICON_SIZE} value={ICON_SIZE} start={8} end={32}/>
            <Slider title="Шаг анимации" setFunc={setSTEP_ANIMATION} value={STEP_ANIMATION} start={1} end={100}/>
            <Slider title="Шаг затемнения/осветления" setFunc={setSTEP_SHADER} value={STEP_SHADER} start={1} end={64}/>
            <Slider title="Таймаут сокета" setFunc={setSOCKET_TIMEOUT} value={SOCKET_TIMEOUT} start={0} end={1000}/>
        </div>
    )
}