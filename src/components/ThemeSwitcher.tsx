"use client";

import { themes, useActiveTheme, useAccent, useScheme } from "@/lib/theme";
import { act, ReactNode } from "react";
import { FiSun, FiMoon } from "react-icons/fi";

type ThemeSwitcherProps = {
  children?: ReactNode;
  className?: string;
};

const ThemeSwitcher = ({ children, className }: ThemeSwitcherProps) => {
  const { theme, setTheme } = useActiveTheme();
  const { scheme, setScheme, toggleScheme } = useScheme();
  const accent = useAccent()

  return (
    <div className={`${className} p-4 text-ui`}>
      {/* themes */}
      <div className=" flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="">$ ls -l /themes</h3>

          <button
            onClick={toggleScheme}
            className={`cursor-pointer flex items-center justify-between  gap-6 box p-2 w-30`}
          >
            <span
              className={`absolute box w-14 rounded-md inset-1 bg-accent/20 h-[calc(100%-8px)]  transition-transform ${scheme === "light" ? "translate-x-full" : "translate-x-0"}`}
            />
            <div className="flex items-center w-full justify-between">
              <span className="flex items-center gap-1">
                <FiMoon />
                dark
              </span>
              <span className="flex items-center gap-1">
                <FiSun />
                light
              </span>
            </div>
          </button>
        </div>
        {/* themes */}
        <div className="flex flex-wrap gap-2">
          {themes.map(({ name, class: value, scheme: themeScheme }) => {
            const active = theme === value;
            return (
              <button
                disabled={scheme != themeScheme}
                key={name}
                onClick={() => setTheme(value)}
                className={`border-[1.5px] border-accent/30 p-1 px-3 box rounded-full ${scheme !== themeScheme ? "cursor-not-allowed border-fg-base/30 text-fg-base/50 opacity-40" : "cursor-pointer "} ${active ? "bg-accent/10 border-accent" : ""}`}
              >
                {name}
              </button>
            );
          })}
        </div>
      </div>
      {/* accents */}
      <div className="">{children}</div>
      <div className="sm:hidden">accent: <span className="text-accent">{accent}</span></div>
    </div>
  );
};

export default ThemeSwitcher;
