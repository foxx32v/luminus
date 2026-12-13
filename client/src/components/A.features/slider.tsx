import { useSlider, type SliderProps } from "../../shared";

export const Slider = (props:SliderProps) => {
    const {currentPos, currentValue, handleDrag, title, width,} = useSlider(props)
    return (
        <div
        className="sliderBox"
        >
            <p className="sliderText" >{`${title||'Значение'}: ${currentValue}`}</p>
            <div
            onDrag={handleDrag}
            onMouseUp={handleDrag}
            onMouseDown={handleDrag}
            style={{width:`${width}px`}}
            className="sliderBar"
            ><div
            className="sliderCircle"
            style={{left:`${currentPos}px`}}
            />
            </div>
        </div>
    )
}