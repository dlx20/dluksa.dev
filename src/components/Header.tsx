"use client";
import { navLinks, SocialLinks } from "@/lib/constants";
import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect,useState } from "react";
import { FiGithub, FiMenu, FiX } from "react-icons/fi";
import Clock from "./Clock";
import { IoMdColorPalette } from "react-icons/io";
import SlidingPanel from "./SlidingPanel";
import ThemeSwitcher from "./ThemeSwitcher";
import AccentSwitcher from "./AccentSwitcher";
import Socials from "./Socials";
import Logo from "./Logo";
import { isActivePath } from "@/lib/nav";

// panel type
type Panel = "nav" | "settings" | null;

// github url
const gitUrl = SocialLinks.find(
  ({ title }) => title.toLocaleLowerCase() === "github",
)?.url;

const Header = () => {
  const pathname = usePathname();

  // Mobile panel /settings toggle
  const [openPanel, setOpenPanel] = useState<Panel>(null);
  const togglePanel = (panel: Exclude<Panel, null>) =>
    setOpenPanel((current) => (current === panel ? null : panel));
  const closePanel = () => setOpenPanel(null);

  useEffect(() => {
    if (!openPanel) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setOpenPanel(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openPanel]);

  // Render navigation links
  const renderLinks = (mobile: boolean) =>
    navLinks.map(({ id, title, url, icon: Icon }) => {
      const active = isActivePath(pathname, url);

      return (
        <Link
          key={url}
          href={url}
          onClick={closePanel}
          aria-current={active ? "page" : undefined}
          className={clsx(
            "flex items-center gap-3 p-2 text-ui lowercase hover:text-accent",
            mobile ? "justify-start" : "justify-center",
            active && "bg-accent/20 text-accent",
          )}
        >
          <Icon size={16} />
          <span>{`${id}:${title}`}</span>
        </Link>
      );
    });

  // Main component-header
  return (
    <header className="sticky top-0 z-50 flex h-(--header-h) w-full items-center justify-between bg-surface-base px-4 [--header-h:4rem] [--nav-h:2.6rem]">
      {/* Home logo */}
      <Link
        href="/"
        onClick={closePanel}
        aria-label="Home"
        className={clsx(
          "flex h-(--nav-h) shrink-0 items-center",
          "transition-opacity duration-150 hover:opacity-85",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        )}
      >
        {/* 36px = 2× the logo's 18px grid, so every block stays crisp */}
        <Logo className="size-9" />
      </Link>

      {/* Navigation pill */}
      <div className=" md:relative md:h-(--nav-h) md:bg-transparent">
        <div className="flex h-full items-center gap-2 p-2  md:p-0">
          <nav
            aria-label="Main"
            className="hidden gap-1 md:flex md:self-stretch"
          >
            {renderLinks(false)}
          </nav>

          {/* Current time  */}
          <div className="hidden border-l border-fg-base/20 pl-4 text-ui lg:flex ">
            <Clock />
          </div>

          {/* Settings toggle */}
          <button
            type="button"
            aria-label="Theme Settings"
            aria-expanded={openPanel === "settings"}
            aria-controls="settings-panel"
            onClick={() => togglePanel("settings")}
            className={clsx(
              "flex cursor-pointer items-center justify-center p-1 transition-colors duration-150 hover:text-accent md:mr-2",
              openPanel === "settings" && "text-accent",
            )}
          >
            <IoMdColorPalette size={20} aria-hidden />
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={openPanel === "nav"}
            aria-controls="mobile-nav"
            onClick={() => togglePanel("nav")}
            className={clsx(
              "flex cursor-pointer items-center justify-center p-1 transition-colors duration-150 hover:text-accent md:hidden",
              openPanel === "nav" && "text-accent",
            )}
          >
            {openPanel === "nav" ? (
              <FiX size={20} aria-hidden />
            ) : (
              <FiMenu size={20} aria-hidden />
            )}
          </button>
        </div>

        {/* Themes/Settings panel */}
        <SlidingPanel
          open={openPanel === "settings"}
          id="settings-panel"
          label="Themes"
          className="md:min-h-full md:pt-[calc(var(--nav-h)-3px)]"
          closedClassName="md:opacity-100"
        >
          <ThemeSwitcher className="p-4">
            <AccentSwitcher />
          </ThemeSwitcher>
        </SlidingPanel>
      </div>
      {/* Monbile navigation panel */}
      <SlidingPanel open={openPanel === "nav"} id="mobile-nav" label="Menu">
        <nav aria-label="nav-links" className="flex flex-col gap-1 p-2">
          {renderLinks(true)}
        </nav>
        <div className="flex items-center justify-between border-t border-fg-muted/20 p-4">
          <Socials />
          <Clock />
        </div>
      </SlidingPanel>

      {/* Link to github */}
      {gitUrl && (
        <Link
          href={gitUrl}
          aria-label="GitHub"
          className="hidden items-center justify-center text-fg-muted transition-colors duration-150 hover:text-accent md:flex"
        >
          <FiGithub size={20} />
        </Link>
      )}
    </header>
  );
};

export default Header;
