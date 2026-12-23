"use client";
import { navLinks, SocialLinks } from "@/lib/constants";
import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Clock from "./Clock";
import { IoMdColorPalette } from "react-icons/io";
import SlidingPanel from "./SlidingPanel";
import ThemeSwitcher from "./ThemeSwitcher";
import AccentSwitcher from "./AccentSwitcher";
import Logo from "./Logo";
import { isActivePath } from "@/lib/nav";

// panel type
type Panel = "nav" | "settings" | null;

// Omarchy clock formats: "Wednesday 11:21:29 PM" and "11:21 PM"
const LONG_TIME: Intl.DateTimeFormatOptions = {
  weekday: "long",
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
};
const SHORT_TIME: Intl.DateTimeFormatOptions = {
  hour: "numeric",
  minute: "2-digit",
};

// Workspace-style link: bright number, dimmer name, accent when active.
// The active marker is an underline in the bar and a left edge in the phone menu.
const workspaceClass = (active: boolean, mobile = false) =>
  clsx(
    "flex items-center lowercase transition-colors hover:text-accent",
    mobile ? "h-12 gap-3.5 px-3.5 text-body" : "h-6.5 gap-1.5 px-2.5",
    !active && "text-fg-muted",
    active && "bg-accent/15 text-accent",
    active &&
      (mobile
        ? "shadow-[inset_3px_0_0_var(--color-accent)]"
        : "shadow-[inset_0_-2px_0_var(--color-accent)]"),
  );

// Tray icon: social links (external ones open in a new tab)
const TrayLinks = ({ size }: { size: "sm" | "lg" }) => (
  <div className="flex items-center">
    {SocialLinks.map(({ title, url, icon: Icon }) => {
      const external = url.startsWith("http");
      return (
        <a
          key={title}
          href={url}
          aria-label={external ? `${title} (opens in a new tab)` : title}
          {...(external && { target: "_blank", rel: "noopener noreferrer" })}
          className={clsx(
            "grid place-items-center text-fg-muted transition-colors hover:text-accent",
            size === "sm" ? "h-7 w-7.5" : "size-11",
          )}
        >
          <Icon size={size === "sm" ? 16 : 18} aria-hidden />
        </a>
      );
    })}
  </div>
);

// "open to roles" status dot
const Status = () => (
  <span className="flex items-center gap-1.5 text-smui text-fg-muted">
    <span aria-hidden className="size-1.5 rounded-full bg-success" />
    open to roles
  </span>
);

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

  // Current page, shown as the single workspace tab on phones
  const current = navLinks.find(({ url }) => isActivePath(pathname, url));

  // Render navigation links
  const renderLinks = (mobile: boolean) =>
    navLinks.map(({ id, title, url }) => {
      const active = isActivePath(pathname, url);

      return (
        <Link
          key={url}
          href={url}
          onClick={closePanel}
          aria-current={active ? "page" : undefined}
          className={clsx(workspaceClass(active, mobile), !mobile && "text-smui")}
        >
          <b className={clsx(!active && "text-fg-base", mobile && "w-3")}>{id}</b>
          {title}
        </Link>
      );
    });

  // Main component-header
  return (
    <header className="sticky top-0 z-50 grid h-(--header-h) w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-1 border-b border-fg-muted/15 bg-surface-base pr-1.5 pl-3.5 [--header-h:3.25rem] md:px-2.5 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:[--header-h:2.25rem]">
      {/* Left: logo + workspaces */}
      <div className="flex items-center gap-1">
        <Link
          href="/"
          onClick={closePanel}
          aria-label="Home"
          className="grid h-11 w-8 shrink-0 place-items-center transition-opacity duration-150 hover:opacity-85 md:h-7"
        >
          {/* 18px = the logo's own grid, so every block stays crisp */}
          <Logo className="size-[18px]" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 md:flex">
          {renderLinks(false)}
        </nav>

        {/* Phones: only the current workspace */}
        {current && (
          <span
            className={clsx(workspaceClass(true), "text-ui md:hidden")}
          >
            <b>{current.id}</b>
            {current.title.toLowerCase()}
          </span>
        )}
      </div>

      {/* Center: clock */}
      <div className="text-center text-smui tracking-wide">
        {/* Wrapped, because Clock's own inline-block would beat `hidden` */}
        <span className="text-fg-muted md:hidden">
          <Clock format={SHORT_TIME} locale="en-US" />
        </span>
        <span className="hidden md:inline">
          <Clock format={LONG_TIME} locale="en-US" />
        </span>
      </div>

      {/* Right: tray */}
      <div className="flex items-center justify-end">
        <div className="mr-2.5 hidden lg:block">
          <Status />
        </div>
        <div className="hidden md:block">
          <TrayLinks size="sm" />
        </div>
        <span aria-hidden className="mx-1.5 hidden h-3.5 w-px bg-fg-muted/30 md:block" />

        {/* Settings: full-width panel on phones, dropdown under the icon on desktop */}
        <div className="md:relative">
          <button
            type="button"
            aria-label="Theme Settings"
            aria-expanded={openPanel === "settings"}
            aria-controls="settings-panel"
            onClick={() => togglePanel("settings")}
            className={clsx(
              "grid size-11 cursor-pointer place-items-center transition-colors duration-150 hover:text-accent md:h-7 md:w-7.5",
              openPanel === "settings" ? "text-accent" : "text-fg-muted",
            )}
          >
            <IoMdColorPalette size={18} aria-hidden />
          </button>

          <SlidingPanel
            open={openPanel === "settings"}
            id="settings-panel"
            label="Themes"
            className="md:inset-x-auto md:top-[calc(100%+0.4rem)] md:right-0 md:z-10 md:w-80 md:pt-0"
          >
            <ThemeSwitcher className="p-4">
              <AccentSwitcher />
            </ThemeSwitcher>
          </SlidingPanel>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={openPanel === "nav"}
          aria-controls="mobile-nav"
          onClick={() => togglePanel("nav")}
          className={clsx(
            "grid size-11 cursor-pointer place-items-center transition-colors duration-150 hover:text-accent md:hidden",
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

      {/* Mobile navigation panel */}
      <SlidingPanel open={openPanel === "nav"} id="mobile-nav" label="Menu">
        <nav aria-label="Main" className="flex flex-col gap-0.5 p-2">
          {renderLinks(true)}
        </nav>
        <div className="flex flex-col gap-3 border-t border-fg-muted/20 px-3.5 pt-4 pb-5">
          <Clock
            format={LONG_TIME}
            locale="en-US"
            className="text-center text-ui tracking-wide"
          />
          <div className="flex items-center justify-between">
            <Status />
            <TrayLinks size="lg" />
          </div>
        </div>
      </SlidingPanel>
    </header>
  );
};

export default Header;
