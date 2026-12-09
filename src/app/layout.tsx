import type { Metadata } from "next";
import { Ubuntu_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import type { ThemeProviderProps } from "next-themes";
import Header from "@/components/Header";
import { getWeather } from "@/lib/weather";
import { Suspense } from "react";

// Themes properties
const THEME_PROPS = {
  attribute: "class",
  defaultTheme: "void",
  themes: ["palenight", "void", "cyberpunk", "ashlight", "cream"],
} satisfies ThemeProviderProps;

// Site fonts
const ubuntuMono = Ubuntu_Mono({
  variable: "--font-ubuntu-mono",
  // latin-ext has the "š" in Lukša
  subsets: ["latin", "latin-ext"],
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
    <html
      lang="en"
      className={`${ubuntuMono.variable} snap-y snap-proximity`}
      suppressHydrationWarning
    >
      <body className="scrollbar min-h-screen font-ubuntu-mono bg-surface-base text-fg-base antialiased selection:bg-accent/30">
        <ThemeProvider {...THEME_PROPS}>
          <Suspense>
            {/* Not awaited: the menu's weather pane streams in on its own */}
            <Header weather={getWeather()} />
          </Suspense>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
