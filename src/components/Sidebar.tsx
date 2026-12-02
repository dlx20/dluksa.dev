"use client";

import { navLinks } from "@/lib/constants";
import { isActivePath } from "@/lib/nav";
import { themes, useActiveTheme } from "@/lib/theme";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import AccentSwitcher from "./AccentSwitcher";
import Socials from "./Socials";
import { time } from "console";
import SortableList from "./widgets/WidgetStack";
import WidgetStack from "./widgets/WidgetStack";
import WidgetsStack from "./widgets/WidgetsStack";

// Panes/Sections titles
const PANES = ["nav", "widgets", "theme", "accent", "net"] as const;

// Func props
type SidebarProps = {
  open: boolean;
  onClose: () => void;
  time?: string;
};

type PaneProps = {
  children?: ReactNode;
  className?: string;
  active?: boolean;
  onFocus?: () => void;
  action?: ReactNode;
  index: number;
};

// Panes
const Pane = ({
  children,
  className = "",
  active,
  onFocus,
  action,
  index,
}: PaneProps) => {
  return (
    <div
      role="group"
      onFocus={onFocus}
      className={`flex flex-col gap-3 p-3 ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className={`text-ui ${active ? "text-accent" : "text-fg-muted"}`}>
          {index}:{PANES[index]}
        </span>
        {action}
      </div>
      {children}
    </div>
  );
};

// main components
export default function Sidebar({ open, onClose, time }: SidebarProps) {
  const pathName = usePathname();
  const { theme, setTheme } = useActiveTheme();

  // Pane indexes
  const [activePane, setActivePane] = useState(0);
  const pane = (index: number) => ({
    index,
    active: activePane === index,
    onFocus: () => setActivePane(index),
  });

  return (
    <>
      <div>
        <div
          aria-hidden="true"
          onClick={onClose}
          inert={!open}
          id="overlay"
          className={`fixed inset-0 h-dvh bg-black/50 transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        />
        <aside
          id="sidebar"
          role="dialog"
          aria-label="Menu"
          inert={!open}
          className={`fixed top-0 right-0 bg-surface-elevated h-dvh flex flex-col w-96 border-l border-accent/20 transition-transform duration-300 ease-out ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          {/* Navigation pane */}
          <Pane
            {...pane(0)}
            className="flex flex-col gap-2 p-3 shrink-0"
            aria-label="nav"
            action={
              <button
                type="button"
                aria-label="Close menu"
                onClick={onClose}
                className="cursor-pointer rounded border border-accent/25 bg-accent/5 px-1.5 text-ui text-accent transition-colors hover:bg-accent/15"
              >
                esc
              </button>
            }
          >
            <nav className="flex flex-col" aria-label="menu">
              {navLinks.map(({ title, url }) => {
                const active = isActivePath(pathName, url);
                return (
                  <Link
                    key={url}
                    href={url}
                    className={`flex items-center justify-between rounded px-2 p-1 transition-colors hover:bg-surface-hovered ${active ? "bg-surface-hovered text-accent" : "text-fg-base"}`}
                  >
                    <span>
                      <span className="text-primary">~</span>
                      <span className="text-accent">/</span>
                      {title}
                    </span>
                    <span className="text-ui text-accent">●</span>
                  </Link>
                );
              })}
            </nav>
          </Pane>
          {/* Widgets Pane */}
          <Pane
            {...pane(1)}
            className="min-h-0 flex-1 overflow-scroll border-t border-accent/25"
          >
            <WidgetsStack
              className="w-80"
              onReorder={(keys) => console.log(keys)}
            >
              <div key="clock" className="rounded-xl border p-3">
                🕐 Clock
              </div>
              <div key="weather" className="rounded-xl border p-3">
                ☀️ Weather
                <p className="text-sm text-gray-500">This one is taller</p>
              </div>
              <div key="notes" className="rounded-xl border p-3">
                📝 Notes <button className="ml-2 underline">edit</button>
              </div>
                   <div key="notes1" className="rounded-xl border p-3">
                📝 Notes <button className="ml-2 underline">edit</button>
              </div>
                   <div key="notes2" className="rounded-xl border p-3">
                📝 Notes <button className="ml-2 underline">edit</button>
              </div>
                   <div key="notes3" className="rounded-xl border p-3">
                📝 Notes <button className="ml-2 underline">edit</button>
              </div>
                   <div key="notes4H" className="rounded-xl border p-3">
                📝 Notes <button className="ml-2 underline">edit</button>
              </div>
            </WidgetsStack>
          </Pane>
          {/* Theme pane */}
          <section className="flex border-t border-accent/25">
            <Pane {...pane(2)} className="flex-1">
              <div className="flex flex-col">
                {themes.map(({ name, class: value }) => {
                  const active = theme === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setTheme(value)}
                      className={`flex cursor-pointer items-center gap-2 rounded px-1 py-0.5 text-left transition-colors hover:text-accent ${active ? "text-accent" : "text-fg-muted"}`}
                    >
                      <span aria-hidden="true">{active ? "●" : "○"}</span>
                      {name.toLocaleLowerCase()}
                    </button>
                  );
                })}
              </div>
            </Pane>

            <Pane {...pane(3)} className="w-32 border-l border-accent/25">
              <AccentSwitcher className="flex-wrap" />
            </Pane>
          </section>
          {/* Socials */}
          <Pane {...pane(4)} className="border-t border-accent/25">
            <Socials />
          </Pane>

          {/* Status bar */}
          <div className="flex items-center justify-between gap-2 bg-accent px-2 py-0.5 text-ui text-surface-base">
            <span className="truncate">
              <span className="hidden lg:inline">[ddev]</span>
              {PANES.map(
                (name, index) =>
                  `${index}:${name}${index === activePane ? "*" : ""}`,
              ).join(" ")}
            </span>
            <span className="shrink-0">{time}</span>
          </div>
        </aside>
      </div>
    </>
  );
}
