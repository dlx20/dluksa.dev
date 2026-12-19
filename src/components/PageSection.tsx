import React, { ReactNode } from "react";

type PageSectionProps = {
  children: ReactNode;
  className?: string;
  className2?: string;
};
const PageSection = ({ children, className,className2 }: PageSectionProps) => {
  return (
    <section className={`${className ?? ""} w-full border-b border-fg-muted/20 `}>
      <div className={`${className2 ?? ""} mx-auto w-full max-w-7xl`}>
        {children}
      </div>
    </section>
  );
};

export default PageSection;
