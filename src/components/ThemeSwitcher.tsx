"use client";

import { themes, useActiveTheme, useAccent,useScheme  } from "@/lib/theme";
import { ReactNode } from "react";

type ThemeSwitcherProps = {
  children?: ReactNode;
  className?: string;
};

const ThemeSwitcher = ({ children, className }: ThemeSwitcherProps) => {
  const {  theme, setTheme } = useActiveTheme();
  const scheme = useScheme();

  const activeAccent = useAccent().replace("--color-", "").replaceAll("-", " ");

  return (
    <div className={`${className}`}>
      {/* themes */}
      <div className=" flex gap-2 p-2 ">
        {/* Status */}
        <div className="flex-1 box bg-surface-elevated p-2">
          <h1 className="text-accent">ddev</h1>
          <span>-------------</span>
          <ul className="text-ui flex flex-col">
            <li className="flex justify-between">
              <span className="shrink-0 truncate">activeTheme</span>
              <span className="text-accent">{theme}</span>
            </li>
            <li className="flex justify-between">
              <span>activeAccent:</span>
              <span className="text-accent">{activeAccent}</span>
            </li>
            <li className="flex justify-between">
              <span>sheme</span>
              <span className="text-accent">{scheme}</span>
            </li>
            <li>font</li>
          </ul>
        </div>
        {/* themes */}
        <div className="flex flex-col flex-2 box bg-surface-elevated items-start p-2 gap-2">
          {themes.map(({ name, class: value, scheme }) => {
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
