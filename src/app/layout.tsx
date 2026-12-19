import type { Metadata } from "next";
import { Ubuntu_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import type { ThemeProviderProps } from "next-themes";
import Header from "@/components/Header";
import { DEFAULT_THEME, THEME_IDS } from "@/lib/themes";
import { SITE_URL } from "@/lib/constants";

// Themes properties
const THEME_PROPS = {
  attribute: "class",
  defaultTheme: DEFAULT_THEME,
  themes: THEME_IDS,
  enableSystem: false,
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
  metadataBase: new URL(SITE_URL),
  title: { default: "ddev -zsh", template: "~/%s — dluksa.dev",},
  description: "Aspiring full-stack Next.js engineer",
  openGraph: {type: "website", siteName: "dluksa.dev"}
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={ubuntuMono.variable} suppressHydrationWarning>
      <head>
        {/* Apply stored accent before page renders */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var a=localStorage.getItem("accent-color");if(a&&/^--color-[a-z-]+$/.test(a))document.documentElement.style.setProperty("--color-accent","var("+a+")")}catch(e){}`,
          }}
        />
      </head>
      <body className="isolate flex flex-col scrollbar min-h-svh font-ubuntu-mono bg-surface-base text-fg-base antialiased selection:bg-accent/30">
        <ThemeProvider {...THEME_PROPS}>
          <Header />
          <div className="flex-1 flex flex-col">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
