"use client";
import { useSyncExternalStore } from "react";
import clsx from "clsx";

// Ticks
const subscribe = (onChange: () => void) => {
  const interval = setInterval(onChange, 1000);
  return () => clearInterval(interval);
};

// Current time. A custom `format` (e.g. weekday + 12h) replaces the default HH:MM(:SS)
const getTime = (
  timeZone?: string,
  seconds = true,
  format?: Intl.DateTimeFormatOptions,
  locale = "en-GB",
) =>
  format
    ? new Date().toLocaleString(locale, { ...format, timeZone })
    : new Date().toLocaleTimeString(locale, {
        hour: "2-digit",
        minute: "2-digit",
        ...(seconds && { second: "2-digit" }),
        timeZone,
      });

type Props = {
  className?: string;
  timeZone?: string;
  seconds?: boolean;
  format?: Intl.DateTimeFormatOptions;
  locale?: string;
};
const getServerTime = () => "";

const Clock = ({ className, timeZone, seconds = true, format, locale }: Props) => {
  const time = useSyncExternalStore(
    subscribe,
    () => getTime(timeZone, seconds, format, locale),
    getServerTime,
  );

  return (
    <span className={clsx("inline-block min-w-[8ch] tabular-nums", className)}>
      {time}
    </span>
  );
};

export default Clock;
