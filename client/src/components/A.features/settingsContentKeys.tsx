import { useSettingsKeys } from "../../shared";
import { KeyEditor } from "./keyEditor";

export const SettingsContentKeys = () => {
    const { KEYS, setKEYS } = useSettingsKeys();
    return (
        <div className="settingsContent">
            <h1 className="settingsText">Горячие клавиши</h1>
            <h2 className="settingsDescription">Инструменты</h2>
            <div className="autoGrid">
            <KeyEditor variable="MODES_DRAG" keyFunc={setKEYS} title="Режим захвата" keyValue={KEYS.MODES_DRAG} />
            <KeyEditor variable="MODES_DRAW" keyFunc={setKEYS} title="Режим рисования" keyValue={KEYS.MODES_DRAW} />
            <KeyEditor variable="MODES_PIE" keyFunc={setKEYS} title="Пипетка" keyValue={KEYS.MODES_PIE} />
            <KeyEditor variable="MODES_ERASER" keyFunc={setKEYS} title="Ластик" keyValue={KEYS.MODES_ERASER} />
            <KeyEditor variable="MODES_TO_LIGHTEN" keyFunc={setKEYS} title="Осветлить" keyValue={KEYS.MODES_TO_LIGHTEN} />
            <KeyEditor variable="MODES_TO_DARKEN" keyFunc={setKEYS} title="Затемнить" keyValue={KEYS.MODES_TO_DARKEN} />
            <KeyEditor variable="GO_TO_UNDO" keyFunc={setKEYS} title="Отменить" keyValue={KEYS.GO_TO_UNDO} ctrl />
            <KeyEditor variable="GO_TO_REDO" keyFunc={setKEYS} title="Повторить" keyValue={KEYS.GO_TO_REDO} ctrl />
            </div>
            <h2 className="settingsDescription">Палитра</h2>
            <div className="autoGrid">
            <KeyEditor variable="COLOR_MENU_OPEN" keyFunc={setKEYS} title="Открыть меню цвета" keyValue={KEYS.COLOR_MENU_OPEN} />
            <KeyEditor variable="COLOR_MENU_CLOSE" keyFunc={setKEYS} title="Закрыть меню цвета" keyValue={KEYS.COLOR_MENU_CLOSE} />
            </div>
            <h2 className="settingsDescription">Недавние цвета</h2>
            <div className="autoGrid">
            <KeyEditor variable="RESENT_COLOR_MENU_OPEN" keyFunc={setKEYS} title="Открыть панель недавних цветов" keyValue={KEYS.RESENT_COLOR_MENU_OPEN} />
            <KeyEditor variable="RESENT_COLOR_MENU_CLOSE" keyFunc={setKEYS} title="Закрыть недавних цветов" keyValue={KEYS.RESENT_COLOR_MENU_CLOSE} />
            </div>
            <h2 className="settingsDescription">Пресеты</h2>
            <div className="autoGrid">
            <KeyEditor variable="PRESETS_BAR_OPEN" keyFunc={setKEYS} title="Открыть панель пресетов" keyValue={KEYS.PRESETS_BAR_OPEN} />
            <KeyEditor variable="PRESETS_BAR_CLOSE" keyFunc={setKEYS} title="Закрыть панель пресетов" keyValue={KEYS.PRESETS_BAR_CLOSE} />
            </div>
        </div>
    )
}