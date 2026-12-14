import type { Metadata } from "next";
import { Ubuntu_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import type { ThemeProviderProps } from "next-themes";
import Header from "@/components/Header";
import { Suspense } from "react";
import { THEME_IDS } from "@/lib/theme";

// Themes properties
const THEME_PROPS = {
  attribute: "class",
  defaultTheme: "void",
  themes: ["palenight", "void", "cyberpunk", "ashlight", "cream"],
} satisfies ThemeProviderProps;

// Site fonts
const ubuntuMono = Ubuntu_Mono({
  variable: "--font-ubuntu-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

// Metadata
export const metadata: Metadata = {
  title: {
    default: "ddev -zsh",
    template: "~/%s — dluksa.dev",
  },
  description: "Personal Website",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={ubuntuMono.variable} suppressHydrationWarning>
      <body className="isolate flex flex-col md:px-3 lg:px-5 scrollbar min-h-svh font-ubuntu-mono bg-surface-base text-fg-base antialiased selection:bg-accent/30">
        <ThemeProvider {...THEME_PROPS}>
          <Header />
          <div className="flex-1 flex flex-col">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
