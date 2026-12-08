import { Canvas, Toolbar, PanelPresets, MainLoader, PanelSettings } from "../B.widgets"

export const Page = () => {
    return (
        <div id="page">
            <Toolbar/>
            <Canvas/>
            <PanelPresets/>
            <PanelSettings/>
            <MainLoader/>
        </div>
    )
}