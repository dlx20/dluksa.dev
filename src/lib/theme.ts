import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

// Color scheme

// Themes
export const themes = [
  { name: "Ashlight", class: "ashlight", scheme: "light" },
  { name: "Cream", class: "cream", scheme: "light" },
  { name: "Palenight", class: "palenight", scheme: "dark" },
  { name: "Void", class: "void", scheme: "dark" },
  { name: "Cyberpunk", class: "cyberpunk", scheme: "dark" },
] as const satisfies readonly {
  name: string;
  class: string;
  scheme: Scheme;
}[];

export type Scheme = "light" | "dark";
export const THEME_IDS: string[] = themes.map((t) => t.scheme);
// Accent colors

export const AccentColors = [
  "--color-coral-rose",
  "--color-sage-green",
  "--color-amber-glow",
  "--color-glacier-blue",
  "--color-orchid-purple",
  "--color-sky-blue",
  "--color-steel-grey",
];

// accent caching ///////////////////////////////////////////////////////////////////////////////
const STORAGE_KEY = "accent-color";
const SCHEME_KEY = "scheme";
const LAST_KEY = (s: Scheme) => `last-${s}-theme`;

export function getScheme(id?: string): Scheme {
  return themes.find((t) => t.class === id)?.scheme ?? "dark";
}

export const DEFAULT_ACCENT = "--color-sage-green";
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
  return stored && AccentColors.includes(stored) ? stored : null;
};
export const restoreAccent = () => {
  const accent = getAccent();
  if (accent) applyAccent(accent)
};

export const getDefaultAccent = (): string => {
  return DEFAULT_ACCENT;
};

export const applyAccent = (accent: string): void => {
  document.documentElement.style.setProperty(
    "--color-accent",
    `var(${accent})`,
  );
};

export const setAccent = (accent: string): void => {
  localStorage.setItem(STORAGE_KEY, accent);

  applyAccent(accent);
  listeners.forEach((listener) => listener());
};
export const setScheme = (scheme: string): void => {
  localStorage.setItem(SCHEME_KEY, scheme);
  listeners.forEach((listener) => listener());
};


export const useAccent = () =>
  useSyncExternalStore(subscribe, getAccent, getDefaultAccent);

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
