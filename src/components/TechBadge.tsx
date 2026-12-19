import { getTech } from "@/lib/technologies";
import type { CSSProperties } from "react";

type TechBadgeProps = {
  name: string;
  size?: "sm" | "md";
};

const baseClasses = "inline-flex items-center border border-fg-muted/40 text-fg-muted/80 tracking-default";
const sizeClasses = {
  sm: "gap-1.5 px-1 py-0.5 text-smui",
  md: "gap-2 px-2.5 py-1.5 text-ui leading-none",
};

const TechBadge = ({ name, size = "sm" }: TechBadgeProps) => {
  const { label, icon: Icon} = getTech(name);

  return (
    <div
      className={`${baseClasses} ${sizeClasses[size]}`}>
      <Icon size={12}/>
      {label.toLocaleLowerCase()}
    </div>
  );
};

export default TechBadge;