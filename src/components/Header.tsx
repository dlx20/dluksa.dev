"use client";

import { useState, useSyncExternalStore } from "react";
import { navLinks } from "@/lib/constants";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiX, FiSettings, FiGithub } from "react-icons/fi";
import Socials from "./Socials";
import SettingsBoard from "./SettingsBoard";

// Current time, updated every second
const subscribeToClock = (onChange: () => void) => {
  const interval = setInterval(onChange, 1000);
  return () => clearInterval(interval);
};

const getTime = () =>
  new Date().toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

// Both are empty on the server and fill in once hydrated
const getEmptySnapshot = () => "";

type Panel = "nav" | "settings" | null;

const Header = () => {
  // current time
  const time = useSyncExternalStore(
    subscribeToClock,
    getTime,
    getEmptySnapshot,
  );

  // current path to identify active states
  const pathName = usePathname();

  // Sidebar controls
  const [openPanel, setOpenPanel] = useState<Panel>(null);
  const togglePanel = (panel: Exclude<Panel, null>) =>
    setOpenPanel((current) => (current === panel ? null : panel));
  const closePanel = () => setOpenPanel(null);

  const navOpen = openPanel === "nav";
  const settingsOpen = openPanel === "settings";

  const renderLinks = (mobile: boolean) =>
    navLinks.map(({ id, title, url, icon: Icon }) => {
      const active = pathName === url;

      return (
        <Link
          key={title}
          href={url}
          onClick={closePanel}
          className={`flex items-center gap-3 p-2 text-ui hover:text-accent ${mobile ? "justify-start" : "justify-center"} ${active ? "bg-accent/20 text-accent`" : ""}`}
        >
          <Icon />
          <span>
            {id + ":"}
            {title.toLocaleLowerCase()}
          </span>
        </Link>
      );
    });

  return (
    <header className="sticky top-0 z-50 flex w-full items-center justify-between p-4">
      {/* Logo */}
      <Link
        href="/"
        onClick={closePanel}
        className="flex items-center justify-center text-ui bg-accent text-surface-base p-3"
      >
        [ddev]
      </Link>

      {/* Navbar */}
      <div className="md:box md:bg-surface-elevated flex items-center gap-2 p-2 md:relative md:p-0">
        <nav className="hidden items-center justify-center gap-1 md:flex">
          {renderLinks(false)}
        </nav>

        {/* Current time  */}
        <div className="hidden border-l border-fg-base/20 pl-4 text-ui lg:flex">
          {time}
        </div>

        {/* Settings toggle */}
        <button
          type="button"
          onClick={() => togglePanel("settings")}
          aria-label="Settings"
          aria-expanded={settingsOpen}
          className={`flex items-center justify-center p-1 hover:text-accent md:mr-2 ${settingsOpen ? "text-accent" : ""}`}
        >
          <FiSettings size={20} className="hover:animate-spin" />
        </button>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => togglePanel("nav")}
          aria-label={navOpen ? "Close menu" : "Open Menu"}
          aria-expanded={navOpen}
          aria-controls="mobil;e-nav"
          className={`flex items-center justify-center p-1 hover:text-accent md:hidden ${navOpen ? "text-accent" : ""}`}
        >
          {navOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
        <SettingsBoard open={settingsOpen} onClose={closePanel} />
      </div>

      
      <div
        id="mobile-nav"
        inert={!navOpen}
        className={`box absolute inset-x-4 top-full overflow-hidden bg-surface-elevated transition-[max-height, opacity] duration-700 md:hidden ${navOpen ? "max-h-96" : "pointer-events-none opacity-0 max-h-0"}`}
      >
        <nav className="flex flex-col gap-1 p-2">{renderLinks(true)}</nav>
        <div className="flex items-center justify-between border-t border-fg-muted/20 p-4">
          <Socials />
          <span>{time}</span>
        </div>
      </div>
      <div className="hidden md:flex items-center justify-center">
        <FiGithub
          size={20}
          className="text-fg-muted hover:text-accent cursor-pointer "
        />
      </div>
    </header>
  );
};

export default Header;
