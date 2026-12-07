"use client";

import { themes, useActiveTheme, useAccent, useScheme } from "@/lib/theme";
import { ReactNode } from "react";

type ThemeSwitcherProps = {
  children?: ReactNode;
  className?: string;
};

const ThemeSwitcher = ({ children, className }: ThemeSwitcherProps) => {
  const { theme, setTheme } = useActiveTheme();
  const scheme = useScheme();

  const activeAccent = useAccent().replace("--color-", "").replaceAll("-", " ");

  return (
    <div className={`${className}`}>
      {/* themes */}
      <div className=" flex gap-1 p-2 ">
        {/* Status */}
        <div className="flex-1 box bg-surface-elevated p-2">
          <h3 className="text-accent font-bold">ddev</h3>
          <span className="flex border-px border-accent/20 border-b mb-2" />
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
            <li className="flex justify-between">
              <span>font</span>
              <span className="text-accent">{`Ubuntu Mono`}</span>
            </li>
          </ul>
        </div>
        {/* themes */}
        <div className="flex flex-col flex-2 box bg-surface-elevated items-start p-2 gap-2">
          {themes.map(({ name, class: value }) => {
            const active = theme === value;
            return (
              <div className="border flex w-full box ">
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setTheme(value)}
                  className="flex gap-3 border-l-2 border-transparent pl-2 aria-checked:border-accent aria-checked:text-accent"
                >
                  <span>[{active ? "x" : "\u00a0"}]</span>
                  {name}
                </button>
              </div>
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
