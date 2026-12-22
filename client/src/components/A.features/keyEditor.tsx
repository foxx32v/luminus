import { RotateCcw } from "lucide-react"
import { useSettingsAdditionally, type KeyEditorProps } from "../../shared"
import { ButtonSvg } from "./buttonSvg"
export const KeyEditor = ({variable,keyFunc,title,keyValue,ctrl=false}:KeyEditorProps) => {
    const {ICON_SIZE} = useSettingsAdditionally()
    const handleChange = (e: React.KeyboardEvent<HTMLInputElement>) => {
        e.preventDefault()
        keyFunc(variable,e.key)
    }
    const handleClear = () => {
        keyFunc(variable, null)
    }
    return (
        <div
        className="settingsKeyEditor"
        >
            <p className="textSettingsKeyEditor" >{`${title}`}</p>
            <p className="textSettingsShower">{`${ctrl?'Ctrl + ':''}`}</p>
            <input className="settingsKeyEditorInput"
            value={keyValue||''}
            onKeyDown={handleChange}
            />
            <ButtonSvg
            customClassName="buttonSettingsKeyEditor"
            additionalClick={handleClear}
            icon={<RotateCcw size={ICON_SIZE}/>}
            />
        </div>
    )
}