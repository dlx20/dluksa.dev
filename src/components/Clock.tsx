"use client";
import { useSyncExternalStore } from "react";
import clsx from "clsx";

// Ticks
const subscribe = (onChange: () => void) => {
  const interval = setInterval(onChange, 1000);
  return () => clearInterval(interval);
};

// Current time
const getTime = (timeZone?: string, seconds = true) =>
  new Date().toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    ...(seconds && { second: "2-digit" }),
    timeZone,
  });

type Props = { className?: string; timeZone?: string; seconds?: boolean };
const getServerTime = () => "";

const Clock = ({ className, timeZone, seconds = true }: Props) => {
  const time = useSyncExternalStore(subscribe, () => getTime(timeZone, seconds), getServerTime);

  return (
    <span className={clsx("inline-block min-w-[8ch] tabular-nums", className)}>
      {time}
    </span>
  );
};

export default Clock;
