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

      {/* Tablist */}
      <div
        role="tablist"
        aria-label="Theme"
        className="flex flex-wrap gap-px overflow-hidden rounded-card border border-accent/20 bg-accent/20 text-ui"
      >
        {themes.map(({ name, class: value }) => {
          const active = theme === value;
          return (
            <button
              key={value}
              onClick={() => setTheme(value)}
              className={`flex-1 basis-1/3 cursor-pointer px-3 py-1.5 transition-colors sm:basis-0
                   ${active ? "bg-accent text-surface-base" : "bg-surface-elevated text-fg-muted hover:bg-surface-hovered hover:text-accent"}`}
            >
              <span aria-hidden="true">{active ? "●" : "○"}</span>
              {name.toLocaleLowerCase()}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ThemeSwitcher;
