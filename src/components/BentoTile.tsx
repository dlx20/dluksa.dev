import clsx from "clsx";
import { Span } from "next/dist/trace";
import type { ReactNode } from "react";

export const tileClass = (highlight = false) =>
  clsx(
    "flex flex-col justify-between gap-3 border-[1.5px] p-4 lg:p-6",
    highlight
      ? "border-accent bg-accent/10"
      : "border-fg-muted/20 bg-surface-elevated",
  );

type Props = {
  label?: string;
  highlight?: boolean;
  className?: string;
  children: ReactNode;
};

export default function BentoTile({
  label,
  highlight,
  className,
  children,
}: Props) {
  return (
    <div className={clsx(tileClass(highlight), className)}>
      {label && <span className="text-smui text-fg-muted">{label}</span>}
      {children}
    </div>
  );
}
