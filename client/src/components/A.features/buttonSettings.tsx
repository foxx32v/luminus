import { FileQuestion } from "lucide-react"
import { useSettings, type ButtonSettingsProps } from "../../shared/"

export const ButtonSettings = ({context,icon,title}:ButtonSettingsProps) => {
    const {currentContext,setContext} = useSettings()
    return (
        <div className={`buttonSettings ${currentContext==context&&'active'}`}
        onClick={()=>setContext(context)}
        >
            <div className="buttonSettingsIcon">
            {icon||<FileQuestion/>}
            </div>
            <p
            className="textSettings">
                {title||'Опция'}</p>
        </div>
    )
}