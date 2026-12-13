import { colorHex, useColor, useMode, type ColorProps } from '../../shared';

export const ColorPreset = ({color}:ColorProps) => {
    const { setMode } = useMode()
    const { currentColor, setColor } = useColor()
    const handleClick = () => {
        setColor(color)
        setMode('draw')
    }
    return (
        <div
        onClick={handleClick}
        id={currentColor == color && 'chosenColor' || ''}
        className="colorPreset"
        style={{ background: colorHex(color)}}
        />
    )
}