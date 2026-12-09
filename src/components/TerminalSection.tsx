import { ReactNode } from "react";
import { screenClass } from "@/lib/layout";

interface sectionProps {
  label: string;
  title: string[];
  id: string;
  children?: ReactNode;
  // Fill at least one screen (minus the header). Taller content still grows.
  fullScreen?: boolean;
}

const TerminalSection = ({
  label,
  title,
  id,
  children,
  fullScreen = false,
}: sectionProps) => {
  const formatTitle = (title: string[]) =>
    title.map((word, index) => (
      <span
        key={index}
        className={index % 2 === 1 && word.length < 3 ? "text-accent" : "text-fg-base"}
      >
        {word.charAt(0).toUpperCase() + word.slice(1) + ' '}
      </span>
    ));

  // The accent tick sits on the left rule, level with the label.
  // Full screen sections center their content, so the tick moves with it.
  const tick = (
    <div
      className={`absolute h-4 w-0.5 bg-accent ${
        fullScreen
          ? "top-0 -left-[calc(1.5rem+1px)] lg:-left-[calc(2.5rem+1px)]"
          : "-left-px top-0"
      }`}
    />
  );

  return (
    <section
      id={id}
      className={`relative border-l border-fg-base/10 pl-6 lg:pl-10 ${
        fullScreen ? `flex flex-col py-12 ${screenClass}` : "scroll-mt-[41px] pb-12"
      }`}
    >
      {!fullScreen && tick}
      <div
        className={`relative flex flex-col gap-4 lg:gap-6 ${
          fullScreen ? "my-auto" : ""
        }`}
      >
        {fullScreen && tick}
        <div className="flex items-center gap-4 mb-2">
          <span className="text-ui font-light text-fg-muted">{label}</span>
          <span className="h-px flex-1 bg-accent/20" />
        </div>
        <h1 className="font-bold">
          <span>
            <span className="text-accent/60">$ </span>
            {formatTitle(title)}
            </span>
        </h1>
      {children}
      </div>
    </section>
  );
};

export default TerminalSection;
