"use client";

import { useEffect, useRef, useState } from "react";
import { navLinks, SocialLinks } from "@/lib/constants";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiX, FiGithub } from "react-icons/fi";
import { IoMdColorPalette } from "react-icons/io";
import Socials from "./Socials";
import SettingsBoard from "./SettingsBoard";
import Clock from "./Clock";
import SlidingPanel from "./SlidingPanel";

const NAV_ID = "mobile-nav";
const SETTINGS_ID = "settings-panel";
const githubUrl = SocialLinks.find(({ title }) => title === "GitHub")?.url;

type Panel = "nav" | "settings" | null;

// Sidebar controls
const [openPanel, setOpenPanel] = useState<Panel>(null);
const togglePanel = (panel: Exclude<Panel, null>) =>
  setOpenPanel((current) => (current === panel ? null : panel));
const closePanel = () => setOpenPanel(null);
const navOpen = openPanel === "nav";
const settingsOpen = openPanel === "settings";

// Active states
const isActive = (pathname: string, url: string) =>
  url === "/" ? pathname === "/" : pathname.startsWith(url);

// close panel on escape
const headerRef = useRef<HTMLElement>(null);

useEffect(() => {
  if (!openPanel) return;

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") setOpenPanel(null);
  };
  const onPointerDown = (e: PointerEvent) => {
    if (!headerRef.current?.contains(e.target as Node)) setOpenPanel(null);
  };

  document.addEventListener("keydown", onKeyDown);
  document.addEventListener("pointerdown", onPointerDown);
  return () => {
    document.removeEventListener("keydown", onKeyDown);
    document.removeEventListener("pointerdown", onPointerDown);
  };
}, [openPanel]);

const Header = () => {
  // current path to identify active states
  const pathName = usePathname();

  const renderLinks = (mobile: boolean) =>
    navLinks.map(({ id, title, url, icon: Icon }) => {
      const active = pathName === url;

      return (
        <Link
          key={title}
          href={url}
          onClick={closePanel}
          className={`flex items-center gap-3 p-2 text-ui hover:text-accent ${mobile ? "justify-start" : "justify-center"} ${active ? "bg-accent/20 text-accent" : ""}`}
        >
          <Icon size={16} />
          <span>
            {id + ":"}
            {title.toLocaleLowerCase()}
          </span>
        </Link>
      );
    });

  return (
    <header className="sticky top-0 z-50 flex w-full items-center justify-between p-4 bg-surface-base">
      {/* Logo */}
      <Link
        href="/"
        onClick={closePanel}
        className="flex items-center justify-center text-ui bg-accent text-surface-base p-3"
      >
        [ddev]
      </Link>

      {/* Navbar */}
      <div
        className={`md:box md:bg-surface-elevated  flex items-center gap-2 p-2 md:relative md:p-0 ${settingsOpen ? " delay-700 md:border-b-transparent" : ""}`}
      >
        <nav className="hidden items-center justify-center gap-1 md:flex">
          {renderLinks(false)}
        </nav>

        {/* Current time  */}
        <div className="hidden border-l border-fg-base/20 pl-4 text-ui lg:flex">
          <Clock />
        </div>

        {/* Settings toggle */}
        <button
          type="button"
          onClick={() => togglePanel("settings")}
          aria-label="Settings"
          aria-expanded={settingsOpen}
          className={`flex items-center justify-center p-1 hover:text-accent md:mr-2 ${settingsOpen ? "text-accent" : ""}`}
        >
          <IoMdColorPalette size={16} className="cursor-pointer" />
        </button>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => togglePanel("nav")}
          aria-label={navOpen ? "Close menu" : "Open Menu"}
          aria-expanded={navOpen}
          aria-controls="mobile-nav"
          className={`flex items-center justify-center cursor-pointer p-1 hover:text-accent md:hidden transition-all duration-700 ${navOpen ? "text-accent" : ""}`}
        >
          {navOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
        <SettingsBoard open={settingsOpen} onClose={closePanel} />
      </div>

      <div
        id="mobile-nav"
        inert={!navOpen}
        className={`absolute inset-x-0 top-0 z-[-1] overflow-hidden bg-surface-elevated border-b border-fg-muted/20  transition-[max-height,opacity] duration-700 md:hidden ${navOpen ? "max-h-96 opacity-100" : "pointer-events-none opacity-0 max-h-0"}`}
      >
        <nav className="flex flex-col gap-1 p-2 mt-20">{renderLinks(true)}</nav>
        <div className="flex items-center justify-between border-t border-fg-muted/20 p-4">
          <Socials />
          <Clock />
        </div>
      </div>
      <div className="hidden md:flex items-center justify-center">
        <Link href={"https://github.com/dlx20"}>
          <FiGithub
            size={20}
            className="text-fg-muted hover:text-accent cursor-pointer "
          />
        </Link>
      </div>
    </header>
  );
};

export default Header;
