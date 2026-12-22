import { useEffect, useState } from "react";
import { type LoaderProps, type LoaderElementProps, useSettingsAdditionally } from '../../shared';

const LoaderElement = ({go}: LoaderElementProps) => {
    return (
    <div
        className={`loaderElement${go?'Active':''}`}
        ></div>
    )
}

const ROWS = Array.from({length: 9}, (_,i)=>i+1);

export const Loader = ({isLoad}: LoaderProps) => {
    const {ICON_SIZE} = useSettingsAdditionally()
    const [index, setIndex] = useState(0)
    useEffect(() => {
        if (!isLoad) return
        const id = setInterval(()=>{
            setIndex(prev => prev % 9 + 1)
        },100)
        return () => clearInterval(id);
    },[isLoad])

    return (
        <div className={`loaderBox${isLoad?'Active':''}`}
        style={{width:ICON_SIZE,height:ICON_SIZE}}
        >
            {ROWS.map(i =>
            <LoaderElement key={i} size={ICON_SIZE} go={i == index}/>)}
        </div>
    )
}