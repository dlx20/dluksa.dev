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
      className={`absolute top-0 z-[-1]  border-fg-muted/20 min-h-0 inset-x-0 overflow-y-auto bg-surface-elevated transition-[max-height,opacity]
         duration-700 md:box  md:left-[-1.5px] md:w-[calc(100%+3px)]
          ${open ? "max-h-80" : "pointer-events-none opacity-0 max-h-0"}`}
    >
      <ThemeSwitcher className="p-4 mt-20">
        <AccentSwitcher />
      </ThemeSwitcher>
    </div>
  );
};

export default SettingsBoard;
