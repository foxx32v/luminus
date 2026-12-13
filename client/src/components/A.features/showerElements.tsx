import type { ShowerElementsProps } from "../../shared"

export const ShowerElements = ({title='Елемент',elementKey,element,showFunc,isShow=false}:ShowerElementsProps) => {
    const handleClick = () => {
        showFunc(elementKey,!isShow)
    }
    return (
        <div
        onClick={handleClick}
        className={`settingsShowerBox${isShow?'Show':''}`}
        >
            <div
            className="settingsShower">
                {element}
            </div>
            <p className="textSettingsShower">{`${title}: ${isShow?'Отображается':'Скрыт'}`}</p>
        </div>
    )
}