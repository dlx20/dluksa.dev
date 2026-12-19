"use client";
import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import {
  themes,
  getScheme,
  type Scheme,
  DEFAULT_ACCENT,
  type Accent,
  AccentColors,
  isAccent,
} from "./themes";

// accent caching ///////////////////////////////////////////////////////////////////////////////
const STORAGE_KEY = "accent-color";
const SCHEME_KEY = "scheme";
const LAST_KEY = (s: Scheme) => `last-${s}-theme`;

const listeners = new Set<() => void>();

export const subscribe = (listener: () => void) => {
  listeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
};

// Get stored accent
export const getAccent = (): string | null => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return isAccent(stored) ? stored : null;
};
export const restoreAccent = () => {
  const accent = getAccent();
  if (accent) applyAccent(accent);
};
export const resetAccent = () => {
  localStorage.removeItem(STORAGE_KEY);
  document.documentElement.style.removeProperty("--color-accent")
  listeners.forEach((l) => l())
}
export const applyAccent = (accent: string): void => {
  document.documentElement.style.setProperty(
    "--color-accent",
    `var(${accent})`,
  );
};

export const setAccent = (accent: Accent): void => {
  localStorage.setItem(STORAGE_KEY, accent);

  applyAccent(accent);
  listeners.forEach((listener) => listener());
};
export const setScheme = (scheme: string): void => {
  localStorage.setItem(SCHEME_KEY, scheme);
  listeners.forEach((listener) => listener());
};

export const useAccent = () =>
  useSyncExternalStore(subscribe, getAccent, () => null);

const subscribeNoop = () => () => {};

export const useActiveTheme = () => {
  const { theme, setTheme } = useTheme();
  const hydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
  return { theme: hydrated ? theme : undefined, setTheme };
};

// src/lib/theme.ts
export function useScheme() {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
  const scheme = getScheme(hydrated ? resolvedTheme : undefined);

  const setScheme = (next: Scheme) => {
    if (next === scheme) return;
    if (resolvedTheme) localStorage.setItem(LAST_KEY(scheme), resolvedTheme);

    const remembered = localStorage.getItem(LAST_KEY(next));
    const fallback = themes.find((t) => t.scheme === next)!.class;
    const target = themes.some(
      (t) => t.class === remembered && t.scheme === next,
    )
      ? remembered!
      : fallback;
    setTheme(target);
  };
  const toggleScheme = () => setScheme(scheme === "dark" ? "light" : "dark");
  return { scheme, setScheme, toggleScheme };
}

/////////////////////////////////////////////////////////////////////////////////////////////////
