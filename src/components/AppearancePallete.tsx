"use client";

import { MdOutlinePalette } from "react-icons/md";
import {
  AccentColors,
  setAccent,
  themes,
  useAccent,
  useActiveTheme,
} from "@/lib/theme";

// "--color-coral-rose" -> "coral rose"
const accentName = (color: string) =>
  color.replace("--color-", "").replaceAll("-", " ");

export default function AppearanceSection() {
  const { theme, setTheme } = useActiveTheme();
  const activeAccent = useAccent();

  return (
    <div className="box flex w-full flex-col gap-4 p-4">
      {/* header, same as your current one */}
      <div className="flex items-center gap-2">
        <MdOutlinePalette
          size={40}
          className="fill-accent box p-1.5 bg-accent/10 border-none"
        />
        <h3 className="flex flex-col text-accent">
          Appearance <span className="text-fg-muted">Themes and accents</span>
        </h3>
      </div>

      {/* theme tabs, like tmux windows */}
      <div
        role="tablist"
        aria-label="Theme"
        className="flex flex-wrap gap-px overflow-hidden rounded-card border-accent/20 bg-accent/20 text-ui"
      >
        {themes.map(({ name, class: value }, index) => {
          const active = theme === value;
          return (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTheme(value)}
              className={`flex-1 basis-1/3 cursor-pointer px-3 py-1.5 transition-colors sm:basis-0 ${
                active
                  ? "bg-accent text-surface-base"
                  : "bg-surface-elevated text-fg-muted hover:bg-surface-hovered hover:text-accent"
              }`}
            >
              {index}:{name.toLowerCase()}
              {active ? "*" : ""}
            </button>
          );
        })}
      </div>

      {/* accent strip */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-4">
          <span className="text-ui uppercase tracking-wide text-accent/60">accent</span>
          <span className="h-px flex-1 bg-accent/20" />
        </div>
        <div role="group" aria-label="Accent color" className="flex gap-1.5">
          {AccentColors.map((color) => {
            const isActive = activeAccent === color;
            return (
              <button
                key={color}
                type="button"
                aria-label={accentName(color)}
                aria-pressed={isActive}
                onClick={() => setAccent(color)}
                className={`group flex h-16 min-w-0 cursor-pointer flex-col justify-end rounded-card p-1.5 text-left transition-[flex-grow,opacity] duration-300 ${
                  isActive ? "flex-[3]" : "flex-1 opacity-60 hover:opacity-100"
                }`}
                style={{ backgroundColor: `var(${color})` }}
              >
                <span
                  className={`hidden truncate text-ui text-surface-base sm:block ${
                    isActive ? "" : "sm:opacity-0 sm:group-hover:opacity-100"
                  }`}
                >
                  {accentName(color)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* echo line showing the current choice */}
      <p className="text-body">
        <span className="text-accent/60">$ </span>
        echo <span className="emphasize">{theme ?? "void"}</span>
        <span className="text-fg-muted"> --accent </span>
        <span className="text-accent">
          {activeAccent ? accentName(activeAccent).replace(" ", "-") : "default"}
        </span>
        <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-accent" />
      </p>
    </div>
  );
}