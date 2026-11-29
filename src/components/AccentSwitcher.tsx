"use client";

import { AccentColors, setAccent, useAccent } from "@/lib/theme";

const sizes = {
  sm: "size-5",
  lg: "size-8",
} as const;

type accentSwitcherProps = {
  size?: keyof typeof sizes;
  className?: string;
};


const accentName = (color: string) =>
  color.replace("--color-", " ").replaceAll("-", " ");

export default function AccentSwitcher({
  size = "sm",
  className,
}: accentSwitcherProps) {
  const activeAccent = useAccent();

  return (
    <div
      role="group"
      aria-label="Accent color"
      className={`flex gap-2 ${className}`}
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
            className={`shrink-0 cursor-pointer rounded ${sizes[size]} ${isActive ? `outline-2 outline-offset-2` : ""}`}
            style={{
              backgroundColor: `var(${color}) `,
              outlineColor: `var(${color})`,
            }}
          >
            {}
          </button>
        );
      })}
    </div>
  );
}
