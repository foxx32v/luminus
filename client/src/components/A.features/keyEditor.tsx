import type { KeyEditorProps } from "../../shared"

export const KeyEditor = ({variable,keyFunc,title,keyValue,ctrl=false}:KeyEditorProps) => {
    const handleChange = (e: React.KeyboardEvent<HTMLInputElement>) => {
        e.preventDefault()
        keyFunc(variable,e.key)
    }
    return (
        <div
        className="settingsKeyEditor"
        >
            <p className="textSettingsShower" >{`${title}`}</p>
            <p className="textSettingsShower">{`${ctrl?'Ctrl + ':''}`}</p>
            <input className="settingsKeyEditorInput" value={keyValue}
            onKeyDown={handleChange}
            />
        </div>
    )
}