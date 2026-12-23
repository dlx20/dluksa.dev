"use clien";

import { useEffect, useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";

export default function CopyEmail({ email }: { email: string }) {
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
    } catch (error) {
      // N/a
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="flex h-11 w-fit cursor-pointer items-center gap-2 text-ui text-fg-muted hover:text-accent"
    >
      {copied ? <FiCheck aria-hidden /> : <FiCopy aria-hidden />}
      <span aria-live="polite">{copied ? "Copied!" : "Copy address"}</span>
    </button>
  );
}
