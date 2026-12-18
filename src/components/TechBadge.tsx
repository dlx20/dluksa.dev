import { getTech } from "@/lib/technologies";
import type { CSSProperties } from "react";

type TechBadgeProps = {
  name: string;
  size?: "sm" | "md";
};

const baseClasses = "inline-flex items-center text-smui gap-1 border border-fg-muted/40 text-fg-muted/80";
const sizeClasses = {
  sm: "flex justify-center gap-1.5 p-0.5 px-1 tracking-default",
  md: "gap-2 px-2.5 py-1.5 text-body leading-none tracking-default",
};

const TechBadge = ({ name, size = "sm" }: TechBadgeProps) => {
  const { label, icon: Icon, color } = getTech(name);

  return (
    <div
      className={`${baseClasses} ${sizeClasses[size]}`}
      style={{ "--tech": color } as CSSProperties}
    >
      <Icon className="" size={12}/>
      {label.toLocaleLowerCase()}
    </div>
  );
};

export default TechBadge;