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

  const activeAccent = useAccent().replace("--color-", "").replaceAll("-", " ");

  return (
    <div className={`${className} p-4 text-ui`}>
      {/* themes */}
      <div className=" flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="">$ ls -l /themes</h3>

          <button
            onClick={toggleScheme}
            className={`flex items-center justify-between  gap-6 box p-2 w-30`}
          >
            <span
              className={`absolute box w-14 rounded-md inset-1 bg-accent/20 h-[calc(100%-8px)]  transition-transform ${scheme === "dark" ? "translate-x-full" : "translate-x-0"}`}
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
        <div className="flex gap-2">
          {themes.map(({ name, class: value, scheme }) => {
            const active = theme === value;
            return (
              <button
                key={name}
                onClick={() => setTheme(value)}
                className={`cursor-pointer p-1 px-3 box rounded-full ${active ? "bg-accent/10 border-accent" : ""}`}
              >
                {name}
              </button>
            );
          })}
        </div>
      </div>
      {/* accents */}
      <div className="">{children}</div>
    </div>
  );
};

export default ThemeSwitcher;
