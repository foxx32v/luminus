import { useEffect } from 'react';
import { useMode, useColorMenu, useSocketStore, usePresetsBar, useMatrix, useSettingsKeys, useRecentColorsStore } from '../';

export function useHotkeys() {
    const { goTo } = useMatrix()
    const { setMode } = useMode();
    const { isOpen, setOpen } = useColorMenu();
    const { isConnection, setIsConnection } = useSocketStore();
    const { isOpenSideBar, setOpenSideBar } = usePresetsBar();
    const { isOpenRecentMenu, setOpenRecentMenu } = useRecentColorsStore()
    
    const {KEYS} = useSettingsKeys()

    useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        if (e.repeat) return;
        switch (e.code) {
            case KEYS.MODES_DRAG: setMode('drag'); break;
            case KEYS.MODES_DRAW: setMode('draw'); break;
            case KEYS.MODES_PIE: setMode('eyedropper'); break;
            case KEYS.MODES_ERASER: setMode('eraser'); break;
            case KEYS.MODES_TO_LIGHTEN: setMode('toLighten'); break;
            case KEYS.MODES_TO_DARKEN: setMode('toDarken'); break;
            }
            if (e.ctrlKey && e.code == KEYS.GO_TO_UNDO) {goTo(-1);return};
            if (e.ctrlKey && e.code == KEYS.GO_TO_REDO) {goTo(1);return};
            if (e.code == KEYS.COLOR_MENU_CLOSE && isOpen) {setOpen(false);return}
            if (e.code == KEYS.COLOR_MENU_OPEN && !isOpen) {setOpen(true);return}
            if (e.code == KEYS.PRESETS_BAR_CLOSE && isOpenSideBar) {setOpenSideBar(false);return};
            if (e.code == KEYS.PRESETS_BAR_OPEN && !isOpenSideBar) {setOpenSideBar(true);return}
            if (e.code == KEYS.RESENT_COLOR_MENU_CLOSE && isOpenRecentMenu) {setOpenRecentMenu(false);return}
            if (e.code == KEYS.RESENT_COLOR_MENU_OPEN && !isOpenRecentMenu) {setOpenRecentMenu(true);return;}
        }
        window.addEventListener('keydown', handleKeyDown)
        return (() => window.removeEventListener('keydown', handleKeyDown))
    },[setMode, setOpen, setOpenSideBar, setIsConnection, isOpen, isOpenSideBar, isConnection, isOpenRecentMenu, KEYS])
}