"use client";

import type { ReactNode } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { themes, type Scheme } from "@/lib/themes";
import { useActiveTheme, useScheme } from "@/lib/theme";

type ThemeSwitcherProps = {
  children?: ReactNode;
  className?: string;
  size?: "normal" | "compact";
};

const SCHEMES: { id: Scheme; Icon: typeof FiMoon }[] = [
  { id: "dark", Icon: FiMoon },
  { id: "light", Icon: FiSun },
];

const ThemeSwitcher = ({
  children,
  className = "",
  size = "normal",
}: ThemeSwitcherProps) => {
  const { theme, setTheme } = useActiveTheme();
  const { scheme, setScheme } = useScheme();
  const compact = size === "compact";

  return (
    <div
      className={`flex flex-col text-ui ${compact ? "gap-3" : "gap-4"} ${className}`}
    >
      {/* heading + scheme toggle (homepage only) */}
      {!compact && (
        <div className="flex items-center justify-between gap-3">
          <h3>$ ls -l /themes</h3>
          <SchemeToggle scheme={scheme} onChange={setScheme} />
        </div>
      )}

      {/* theme pills */}
      <div
        role="radiogroup"
        aria-label="Theme"
        className="flex flex-wrap gap-1"
      >
        {themes.map(({ name, class: value, scheme: themeScheme }) => {
          const active = theme === value;
          const match = themeScheme === scheme;

          const style = active
            ? "border-accent bg-accent text-surface-base"
            : match
              ? "border-accent/40 text-fg-base hover:border-accent hover:bg-accent/10"
              : "border-dashed border-fg-muted/50 text-fg-muted hover:border-fg-muted hover:text-fg-base";

          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setTheme(value)}
              className={`inline-flex h-7 cursor-pointer items-center  border px-3 transition-colors duration-500 ${style}`}
            >
              {name}
            </button>
          );
        })}
      </div>

      {/* accents */}
      {children}
    </div>
  );
};

function SchemeToggle({
  scheme,
  onChange,
}: {
  scheme: Scheme;
  onChange: (next: Scheme) => void;
}) {
  return (
    <div
      role="radiogroup"
      aria-label="Color scheme"
      className="box relative grid grid-cols-2 p-1"
    >
      <span
        aria-hidden
        className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] bg-accent/20 transition-transform duration-300 ${
          scheme === "light" ? "translate-x-full" : ""
        }`}
      />
      {SCHEMES.map(({ id, Icon }) => (
        <button
          key={id}
          type="button"
          role="radio"
          aria-checked={scheme === id}
          onClick={() => onChange(id)}
          className="relative flex cursor-pointer items-center justify-center gap-1 px-3 py-1 text-fg-muted transition-colors duration-300 hover:text-fg-base aria-checked:text-fg-base"
        >
          <Icon aria-hidden />
          {id}
        </button>
      ))}
    </div>
  );
}

export default ThemeSwitcher;
