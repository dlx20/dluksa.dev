"use client";

import { useState, useSyncExternalStore } from "react";
import { navLinks } from "@/lib/constants";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBars, FaChevronDown } from "react-icons/fa";
import { FiSettings } from "react-icons/fi";
import Sidebar from "./Sidebar";
import Socials from "./Socials";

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
      <header className="sticky top-0 z-100 bg-surface-base/90 flex items-center justify-between w-full p-4">
        {/* <div className="box p-3">Hire me</div> */}
                  <div className="flex items-center justify-center text-ui  bg-accent text-surface-base p-3">
            [ddev]
          </div>
        <div className="flex items-center h-full bg-surface-elevated gap-1 box border-fg-muted/20 border-[1.5px]  p-1">
          {/* <div className="flex items-center justify-center text-ui  bg-accent text-surface-base p-2">
            [ddev]
          </div> */}

          <ol className="flex items-center justify-center gap-1">
            {navLinks.map(({ id, title, url, icon: Icon }) => {
              const active = url === pathName;
              return (
                <Link
                  key={title}
                  className={`flex items-center justify-center p-2 gap-2 text-ui  ${active ? "bg-accent/20 text-accent" : ""} hover:text-accent`}
                  href={url}
                >
                  <Icon />
                  <li>
                    {id + ":"}
                    {title.toLocaleLowerCase()}
                  </li>
                </Link>
              );
            })}
          </ol>
          <div className="flex items-center gap-4">
            <div className="pl-4 text-ui border-fg-muted/20  border-l">
              {time}
            </div>
            <div
              onClick={toggleSidebar}
              className="flex h-full cursor-pointer items-center text-ui gap-1"
            >
              <FiSettings className="hover:text-accent hover:animate-spin" />
              {/* <FaChevronDown className="hover:text-accent" /> */}
              <Sidebar open={isOpen} onClose={closeSidebar} />
            </div>
          </div>
        </div>
        <Socials className="border-none bg-transparent flex gap-1 "/>
      </header>
    </>
  );
};

export default Header;
