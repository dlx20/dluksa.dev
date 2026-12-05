"use client";

import { themes, useActiveTheme } from "@/lib/theme";
import { ReactNode } from "react";
import { MdOutlinePalette } from "react-icons/md";

type ThemeSwitcherProps = {
  children?: ReactNode;
  className?: string;
};

const ThemeSwitcher = ({ children, className }: ThemeSwitcherProps) => {
  const { theme, setTheme } = useActiveTheme();

  return (
    <div className="flex flex-col w-full gap-3">
      <div className="flex items-center gap-2">
        <MdOutlinePalette
          size={40}
          className="fill-accent box p-1.5 bg-accent/10 border-none"
        />
        <h3 className="flex flex-col text-accent">
          Appearance <span className="text-fg-muted">Themes and accents</span>
        </h3>
      </div>
      <div className={`${className}`}>
        <div className="w-full flex flex-col">
          {themes.map(({ name, class: value }) => {
            const active = theme === value;
            return (
              <button
                key={value}
                onClick={() => setTheme(value)}
                className={`flex cursor-pointer items-center gap-2 px-1 py-0.5 transition-colors hover:text-accent ${active ? "text-accent" : "text-fg-muted"}`}
              >
                <span aria-hidden="true">{active ? "●" : "○"}</span>
                {name.toLocaleLowerCase()}
              </button>
            );
          })}
        </div>
        {children}
      </div>
    </div>
  );
};

export default ThemeSwitcher;
