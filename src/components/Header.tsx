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

  const pathName = usePathname();
  console.log(pathName);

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
        <div className="flex items-center h-full bg-surface-elevated gap-1 box rounded-sm p-1">
          <div className="flex items-center justify-center text-ui rounded-sm bg-accent text-surface-base p-2">
            [ddev]
          </div>

          <nav className="flex items-center justify-center gap-1" >
            {navLinks.map(({ title, url, icon: Icon }) => {
              const active = url === pathName;
              return (
                <Link
                  key={title}
                  className={`flex items-center justify-center p-2 gap-2 text-ui  ${active ? "bg-accent/30 rounded-sm" : ""}`}
                  href={url}
                >
                  <Icon />
                  {title.toLocaleLowerCase()}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-4">
            <div className="pl-4 text-ui border-fg-muted/20  border-l">
              {time}
            </div>
            <div
              onClick={toggleSidebar}
              className="flex h-full items-center text-ui gap-1"
            >
              <FaBars  />
              <Sidebar open={isOpen} onClose={closeSidebar} />
              menu
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
