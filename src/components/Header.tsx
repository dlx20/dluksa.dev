"use client";

import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/lib/constants";
import { isActivePath } from "@/lib/nav";
import { useClock, useScrolled } from "@/lib/header-utils";
import type { Weather } from "@/lib/weather";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu } from "react-icons/fi";
import MenuPanes from "./MenuPanes";
import MenuSheet from "./MenuSheet";

type HeaderProps = {
  // London weather for the menu, loaded on the server
  weather: Promise<Weather | null>;
};

// tmux status line that melts into the page: same background and same
// container as the page, a border and blur only appear once you scroll
const Header = ({ weather }: HeaderProps) => {
  const time = useClock();
  const scrolled = useScrolled(8);
  const pathName = usePathname();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close the menu whenever the page changes, from any link or the back button
  const [menuPath, setMenuPath] = useState(pathName);
  if (menuPath !== pathName) {
    setMenuPath(pathName);
    setIsOpen(false);
  }

  // Escape closes the menu and returns focus to its button
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsOpen(false);
      menuButtonRef.current?.focus();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen((open) => !open);
  };
  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-10">
      {/* The bar always has a 1px bottom border (transparent at the top), so
          its height never changes on scroll. The blur lives on this inner div,
          never on <header>, because it would trap the fixed menus. */}
      <div
        className={`border-b transition-colors duration-200 ${
          scrolled
            ? "border-border/30 bg-surface-base/80 backdrop-blur-md"
            : "border-transparent bg-surface-base"
        }`}
      >
        {/* same container as the page's <main>, so the edges line up */}
        <div className="mx-auto flex h-10 max-w-7xl items-center gap-1 px-4 text-ui sm:px-6 lg:px-10">
          {/* session */}
          <Link
            href="/"
            className="mr-2 flex h-6 shrink-0 items-center rounded-sm bg-accent px-2 font-bold text-surface-base"
          >
            [ddev]
          </Link>

          {/* windows */}
          <nav className="flex items-center gap-1">
            {navLinks.map(({ title, url }, index) => {
              const active = isActivePath(pathName, url);
              return (
                <Link
                  key={url}
                  href={url}
                  aria-current={active ? "page" : undefined}
                  className={`hidden h-6 items-center rounded-sm px-2 transition-colors sm:flex ${
                    active
                      ? "bg-accent/15 font-bold text-accent"
                      : "text-fg-muted hover:bg-fg-base/5 hover:text-fg-base"
                  }`}
                >
                  {index}:{title.toLowerCase()}
                  {active ? "*" : ""}
                </Link>
              );
            })}
          </nav>

          <span className="flex-1" />

          {/* right side */}
          <span className="hidden px-2 text-fg-muted md:block">dluksa.dev</span>
          <span className="hidden px-2 tabular-nums text-fg-muted md:block">
            {time}
          </span>
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="menu-panes menu-sheet"
            onClick={toggleMenu}
            className={`flex h-6 cursor-pointer items-center gap-2 rounded-sm px-2 font-bold text-accent transition-colors ${
              isOpen ? "bg-accent/30" : "bg-accent/15 hover:bg-accent/25"
            }`}
          >
            <FiMenu />
            menu
          </button>
        </div>
      </div>

      {/* Menus: tmux panes drawer on desktop, bottom sheet on mobile.
          Kept outside the blurred bar, because backdrop-blur would trap
          their fixed positioning inside the bar */}
      <MenuPanes
        open={isOpen}
        onClose={closeMenu}
        time={time}
        weather={weather}
      />
      <MenuSheet open={isOpen} onClose={closeMenu} />
    </header>
  );
};

export default Header;
