import { MessageCircleWarning } from "lucide-react";
import { useSettingsAdditionally } from "../../shared"
import { Slider } from "./slider"
export interface CheckBoxProps {
    value: boolean;
    title?: string;
    warning: {value?: boolean, text: string};
    setFunc: (value: any) => void;
}
export const CheckBox = ({value, title, warning, setFunc}: CheckBoxProps) => {
    const { ICON_SIZE } = useSettingsAdditionally()
    const handleClick = () => {
        setFunc(!value)
    }
    return (
        <div className="checkBoxSettings" onClick={handleClick}>
            <>
            <button className={`checkBoxSettingsButton${value?`Active`:``}`}/>
            <p className="checkBoxSettingsTitle">{`${value?`Включено`:`Выключено`}: ${title}`}</p>
            </>
            {warning.value == value && <>
            <MessageCircleWarning size={ICON_SIZE}/>
            <p className="checkBoxSettingsDescription">{`Предупреждение: ${warning.text}`}</p>
            </>}
        </div>
    )
}

export const SettingsContentAdditionally = () => {
    const {ICON_SIZE,SOCKET_TIMEOUT,STEP_ANIMATION,STEP_SHADER,setICON_SIZE,setSOCKET_TIMEOUT,setSTEP_ANIMATION,setSTEP_SHADER, setEXPERIMENTAL_POINT_MODE, EXPERIMENTAL_POINT_MODE} = useSettingsAdditionally()
    return (
        <div className="settingsContent">
            <Slider title="Размер иконок" setFunc={setICON_SIZE} value={ICON_SIZE} start={8} end={32} />
            <Slider title="Шаг анимации" setFunc={setSTEP_ANIMATION} value={STEP_ANIMATION} start={1} end={100} />
            <Slider title="Шаг затемнения/осветления" setFunc={setSTEP_SHADER} value={STEP_SHADER} start={1} end={64} />
            <Slider title="Таймаут сокета" setFunc={setSOCKET_TIMEOUT} value={SOCKET_TIMEOUT} start={0} end={1000} />
            <CheckBox title="Эксепериментальная передача" warning={{value:true,text:"Данные могут передаваться с потерями"}} value={EXPERIMENTAL_POINT_MODE == 1} setFunc={setEXPERIMENTAL_POINT_MODE} />
        </div>
    )
}
