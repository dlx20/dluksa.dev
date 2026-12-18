'use client'

import { useSyncExternalStore } from "react"

const UNITS = [
    ["y", 31536000],
    ["mo", 2592000],
    ["w", 604800],
    ["d", 86400],
    ["h", 3600],
    ["m", 60],
] as const;

const subscribe = (onChange: () => void) => {
    const id = setInterval(onChange, 60_000);
    return () => clearInterval(id)
};
const getMinute = () => Math.floor(Date.now() / 60_000);
const getServerMinute = () => null;

const format = (iso: string, nowMs: number) => {
    const seconds = (nowMs - new Date(iso).getTime()) / 1000;
    for (const [unit, size] of UNITS) {
        if (seconds >= size) return `${Math.floor(seconds / size)}${unit} ago`
    }
    return "just now";
}

const TimeAgo = ({date, className}: {date: string; className?: string}) => {
    const minute = useSyncExternalStore(subscribe, getMinute, getServerMinute);
    const label = minute === null ? date.slice(0,10) : format(date, minute * 60_000);

  return (
    <time dateTime={date} title={date} className={className}>
        {label}
    </time>
  )
}

export default TimeAgo