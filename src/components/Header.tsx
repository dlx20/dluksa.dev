"use client";

import { useState, useSyncExternalStore } from "react";
import { navLinks } from "@/lib/constants";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBars } from "react-icons/fa";
import Sidebar from "./Sidebar";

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

// Viewport size, updated on resize
const subscribeToResize = (onChange: () => void) => {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
};

const getViewport = () => `${window.innerWidth}x${window.innerHeight}`;

// Both are empty on the server and fill in once hydrated
const getEmptySnapshot = () => "";

const Header = () => {
  const time = useSyncExternalStore(
    subscribeToClock,
    getTime,
    getEmptySnapshot,
  );
  const viewport = useSyncExternalStore(
    subscribeToResize,
    getViewport,
    getEmptySnapshot,
  );
  const pathName = usePathname();

  // Sidebar controls
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };
  const closeSidebar = () => {
    setIsOpen(false);
  };

  return (
    <>
      <header className="flex items-center justify-center w-full p-4">
        {/* Lower header */}
        <div className="flex justify-between items-center w-full max-w-7xl">
          <div className="flex justify-center items-center box p-1 px-2">
            <span>[ddev]</span>
          </div>

          {/* site navigation */}
          <nav className="flex items-center justify-center gap-6 lg:gap-10">
            {navLinks.map(({ title, url }) => (
              <Link
                key={title}
                href={url}
                className={`hidden text-ui uppercase tracking-wide transition-colors hover:text-accent sm:inline-flex ${
                  pathName === url || (url !== "/" && pathName.startsWith(url))
                    ? "text-accent underline underline-offset-4"
                    : "text-accent/60"
                }`}
              >
                {title}
              </Link>
            ))}

            <button
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="sidebar"
              className="flex items-center justify-center size-9 shrink-0 cursor-pointer rounded-card border border-accent/25 bg-accent/5 text-accent transition-colors hover:bg-accent/15"
              onClick={toggleSidebar}
            >
              <FaBars size={14} />
            </button>
          </nav>
        </div>
        {/* <Sidebar open={isOpen} onClose={closeSidebar} /> */}

        <Sidebar open={isOpen} onClose={closeSidebar} time={time}></Sidebar>
      </header>
    </>
  );
};

export default Header;
