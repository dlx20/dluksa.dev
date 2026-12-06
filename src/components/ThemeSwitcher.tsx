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
    <div className={`${className}`}>
      <div className="flex items-center p-0 h-6 bg-accent px-3">
        <span></span>
        <p className="text-black overflow-clip pr-2 text-ui">Appearance</p>
        <div className="flex items-center bg-black h-px w-full" />
        <p className="pl-2 text-ui">Hello</p>
      </div>
      <p className="text-ui p-3">Select a color scheme and accent </p>
      {/* themes */}
      <div className=" flex flex-col items-start overflow-scroll h-40 border border-accent/20 m-3">
        {themes.map(({ name, class: value }) => {
          const active = theme === value;
          return (
            <button className="" onClick={() => setTheme(value)}>
              <span className={`${active ? 'text-accent' : ''}`}>
                <span className="mr-2">[{active ? <span>x</span> : " "}]</span>
                {name}
              </span>
            </button>
          );
        })}
      </div>
      {/* accents */}
      <div className="p-3">{children}</div>
    </div>
  );
};

export default ThemeSwitcher;
