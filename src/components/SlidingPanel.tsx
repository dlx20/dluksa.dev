import type { ReactNode } from "react";
import clsx from "clsx";

type SlidePanelProps = {
  open: boolean;
  id: string;
  label: string;
  children: ReactNode;
  className?: string;
  closedClassName?: string;
};

// Sliding panel
const SlidingPanel = ({
  open,
  id,
  label,
  children,
  className,
  closedClassName,
}: SlidePanelProps) => {
  return (
    <div
      id={id}
      role="region"
      aria-label={label}
      inert={!open}
      className={clsx(
        " box absolute inset-x-0 top-0 z-[-1] bg-surface-elevated pt-(--header-h)",
        "transition-opacity duration-150 ease-out motion-reduce:transition-none",
        !open && ["pointer-events-none opacity-0", closedClassName],
        className,
      )}
    >
      <div
        className={clsx(
          "grid transition-[grid-template-rows] duration-150 ease-out motion-reduce:transition-none",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0 overflow-hidden">{children}</div>
      </div>
    </div>
  );
};

export default SlidingPanel;
