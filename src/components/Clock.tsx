"use client";
import { useSyncExternalStore } from "react";
import clsx from "clsx";

// Ticks
const subscribe = (onChange: () => void) => {
  const interval = setInterval(onChange, 1000);
  return () => clearInterval(interval);
};

// Current time
const getTime = () =>
  new Date().toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

const getServerTime = () => "";

const Clock = ({ className }: { className?: string }) => {
  const time = useSyncExternalStore(subscribe, getTime, getServerTime);

  return (
    <span className={clsx("inline-block min-w-[8ch] tabular-nums", className)}>
      {time}
    </span>
  );
};

export default Clock;
