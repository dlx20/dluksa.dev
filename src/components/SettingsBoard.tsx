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
      // Mobile: full-width dropdown under the header. Desktop: attached to the navbar box.
      className={`absolute top-full inset-x-4 min-h-0 overflow-y-auto bg-surface-elevated transition-[max-height] duration-700 md:inset-x-auto md:left-[-1.5px] md:w-[calc(100%+3px)] md:border-[1.5px] md:border-t-0 md:border-fg-muted/20 ${open ? "max-h-80 max-md:border-[1.5px] max-md:border-fg-muted/20" : "pointer-events-none max-h-0"}`}
    >
      <ThemeSwitcher className="p-4">
        <AccentSwitcher />
      </ThemeSwitcher>
    </div>
  );
};

export default SettingsBoard;
