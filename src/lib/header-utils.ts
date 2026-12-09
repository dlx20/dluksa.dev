"use client";

import { useSyncExternalStore } from "react";

// Current time, updated every second ("" on the server, fills in after hydration)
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

const getEmpty = () => "";

export const useClock = () =>
  useSyncExternalStore(subscribeToClock, getTime, getEmpty);

// True once the page has scrolled further than `offset` pixels
const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

export const useScrolled = (offset = 16) =>
  useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > offset,
    () => false,
  );
