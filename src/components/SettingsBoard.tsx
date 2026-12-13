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
      className={`absolute overflow-scroll bg-surface-elevated border-none min-h-0 md:box w-[calc(100%+3px)] left-[-1.5px] top-full border-t-0  transition-[max-height] transition-border duration-700 ${open ? "max-h-80" : "pointer-events-none max-h-0"}`}
    >
      <ThemeSwitcher className="p-4">
        <AccentSwitcher />
      </ThemeSwitcher>
    </div>
  );
};

export default SettingsBoard;
