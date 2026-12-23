"use client";

import { useEffect, useState, type ReactNode } from "react";
import clsx from "clsx";
import { FiCheck, FiCopy } from "react-icons/fi";

type Props = {
  email: string;
  className?: string;
  label?: ReactNode;
};

export default function CopyEmail({ email, className, label = "Copy address" }: Props) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard blocked: the address is still on screen to select
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className={clsx(
        "flex cursor-pointer items-center gap-2",
        className ?? "h-11 w-fit text-ui text-fg-muted hover:text-accent",
      )}
    >
      {copied ? <FiCheck aria-hidden /> : <FiCopy aria-hidden />}
      <span aria-live="polite">{copied ? "Copied!" : label}</span>
    </button>
  );
}
