export type Scheme = "light" | "dark";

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

export type ThemeId = (typeof themes)[number]["class"];
export const THEME_IDS: ThemeId[] = themes.map((t) => t.class);
export const DEFAULT_THEME: ThemeId = "void";

// Accent colors
export const AccentColors = [
  "--color-coral-rose",
  "--color-sage-green",
  "--color-amber-glow",
  "--color-glacier-blue",
  "--color-orchid-purple",
  "--color-sky-blue",
  "--color-steel-grey",
] as const;

export type Accent = (typeof AccentColors)[number];

export const DEFAULT_ACCENT: Accent = "--color-sage-green";

export const isAccent = (value: unknown): value is Accent =>
  typeof value === "string" && (AccentColors as readonly string[]).includes(value);

export const getScheme = (id?: string): Scheme =>
  themes.find((t) => t.class === id)?.scheme ?? "dark";