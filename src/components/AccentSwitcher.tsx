"use client";
import { setAccent, useAccent } from "@/lib/theme";
import { AccentColors } from "@/lib/themes";

type accentSwitcherProps = {
  className?: string;
};

const accentName = (color: string) =>
  color.replace("--color-", "").replaceAll("-", " ");

export default function AccentSwitcher({ className }: accentSwitcherProps) {
  const activeAccent = useAccent();

  return (
    <div
      role="group"
      aria-label="Accent color"
      className={`flex gap-1.5 ${className ?? ""}`}
    >
      {AccentColors.map((color) => {
        const isActive = activeAccent === color;
        return (
          <button
            key={color}
            type="button"
            aria-label={accentName(color)}
            aria-pressed={isActive}
            onClick={() => setAccent(color)}
            className={`group flex h-10 min-w-0 cursor-pointer flex-col justify-end p-1.5 text-left transition-[flex-grow,opacity,colors] duration-150
              ${isActive ? "flex-3" : "flex-1 opacity-60 hover:opacity-100"}`}
            style={{
              backgroundColor: `var(${color})`,
              outlineColor: `var(${color})`,
            }}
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
  );
}
