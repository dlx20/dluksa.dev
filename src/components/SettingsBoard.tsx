import React from "react";
import ThemeSwitcher from "./ThemeSwitcher";
import AccentSwitcher from "./AccentSwitcher";

type SettingsBoardProps = {
  open: boolean;
  onClose: () => void;
};

const SettingsBoard = ({ open, onClose }: SettingsBoardProps) => {
  return (
    <div
      inert={!open}
      className={`absolute  box min-h-0 w-[calc(100%+3px)] left-[-1.5px] top-full p-4 transition-height duration-600 ${open ? "translate-height" : "pointer-events-none opacity-0"}`}
    >
        <ThemeSwitcher className="p-3">
            <AccentSwitcher />
        </ThemeSwitcher>

    </div>
  );
};

export default SettingsBoard;
