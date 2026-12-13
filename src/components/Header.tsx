"use client";

import { useState, useSyncExternalStore } from "react";
import { navLinks } from "@/lib/constants";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiSettings } from "react-icons/fi";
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

const Header = () => {
  const time = useSyncExternalStore(
    subscribeToClock,
    getTime,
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
    <header className="sticky top-0 z-50 flex justify-between items-center w-full p-4">
      {/* Logo */}
      <div className="flex items-center justify-center text-ui bg-accent text-surface-base p-3">
        [ddev]
      </div>

      {/* Navbar */}
      <div className="md:relative h-full box md:flex md:items-center border gap-2 p-1">
        {/* Links */}
        <nav className="hidden items-center justify-center gap-1 md:flex ">
          {navLinks.map(({ id, title, url, icon: Icon }) => {
            const active = url === pathName;
            return (
              <Link
                key={title}
                className={`flex items-center justify-center p-2 gap-2 text-ui  ${active ? "bg-accent/20 text-accent" : ""} hover:text-accent`}
                href={url}
              >
                <Icon />
                <span>
                  {id + ":"}
                  {title.toLocaleLowerCase()}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* current time */}
        <div className="hidden pl-4 text-ui border-fg-muted/20 border-l lg:flex">
          {time}
        </div>

        {/* Settings toggle */}
        <div
          onClick={toggleSidebar}
          className="flex h-full cursor-pointer items-center text-ui gap-1"
        >
          <FiSettings className="hover:text-accent hover:animate-spin" />
        </div>

        {/* Settings board */}
        <div className="">
          <SettingsBoard open={isOpen} onClose={closeSidebar} />
        </div>
      </div>
      {/* Socials */}
      <div className="hidden md:flex">
        <Socials className="" />
      </div>
    </header>
  );
};

export default Header;
