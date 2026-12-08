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
          <div>
            <h3 className="text-accent font-bold">ddev</h3>
            <span className="flex border-px border-accent/20 border-b mb-2" />
          </div>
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
          <div className="flex w-full justify-evenly items-center gap-1 ">
            <div className="flex-2 rounded-full bg-accent h-1.25 " />
            <div className="flex-1 rounded-full bg-primary h-1.25 " />
            <div className="flex-1 rounded-full bg-fg-muted h-1.25  " />
          </div>
        </div>
        {/* themes */}
        <div className="flex flex-col flex-2 box bg-surface-elevated items-start">
          {themes.map(({ name, class: value, scheme }) => {
            const active = theme === value;
            return (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setTheme(value)}
                className={`relative cursor-pointer text-ui w-full flex ${active ? "bg-accent/30 text-accent" : ""}`}
              >
                <div className="p-1 px-2 flex ml-4 w-full ">
                  <span className="mr-3">&gt; </span>
                  <span className="w-full flex justify-between text-ui ">
                    <span>{name}</span>
                    <span className="">~/{scheme}</span>
                  </span>
                </div>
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
