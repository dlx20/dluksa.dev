"use client";

import { themes, useActiveTheme, useAccent } from "@/lib/theme";
import { ReactNode } from "react";

type ThemeSwitcherProps = {
  children?: ReactNode;
  className?: string;
};

const ThemeSwitcher = ({ children, className }: ThemeSwitcherProps) => {
  const { theme, setTheme } = useActiveTheme();
  const activeAccent = useAccent().replace("--color-", "").replaceAll("-", " ");

  return (
    <div className={`${className}`}>
      {/* themes */}
      <div className=" flex gap-2 p-2 ">
        {/* Status */}
        <div className="flex-1 box bg-surface-elevated p-2">
          <h1 className="text-accent">ddev</h1>
          <span>-------------</span>
          <ul className="text-accent text-ui flex flex-col">
            <li className="flex justify-between">
              <span className="shrink-0 truncate">activeTheme</span>
              <span>{theme}</span>
            </li>
            <li className="flex justify-between"><span>activeAccent:</span> {activeAccent}</li>
            <li>scheme</li>
            <li>wm</li>
            <li>font</li>
            <li>accent</li>
          </ul>
        </div>
        {/* themes */}
        <div className="flex flex-col flex-2 box bg-surface-elevated items-start p-2 gap-2">
          {themes.map(({ name, class: value }) => {
            const active = theme === value;
            return (
              <button key={name} className="" onClick={() => setTheme(value)}>
                <span className={`${active ? "text-accent" : ""}`}>
                  <span className="mr-2">
                    [{active ? <span>x</span> : " "}]
                  </span>
                  {name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      {/* accents */}
      <div className="p-3">{children}</div>
    </div>
  );
};

export default ThemeSwitcher;
