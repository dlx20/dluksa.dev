"use client";

import {
  Children,
  isValidElement,
  useState,
  useRef,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  ReactElement,
} from "react";

// Spacing gap - between widgets in px;
// edge - spacing between top and bottom of the box to get it scrolling
const gap = 8;
// const edge = 32;

type Drag = {
  from: number;
  to: number;
  dy: number;
  startY: number;
  tops: number[];
  heights: number[];
};

// Move items
const moveItem = <T,>(list: T[], from: number, to: number) => {
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
};

// Clean up the keys from $
const cleanKey = (key: string) => key.replace(/^\.\$/, "");

type WidgetsStackProps = {
  children: ReactNode;
  onReorder?: (keys: string[]) => void;
  className?: string;
};

export default function WidgetsStack({
  children,
  onReorder,
  className = "",
}: WidgetsStackProps) {
  const items = Children.toArray(children).filter(
    isValidElement,
  ) as ReactElement[];
  const childKeys = items.map((child) => child.key!);
  const byKey = new Map(items.map((child) => [child.key!, child]));

  const [order, setOrder] = useState(childKeys);
  const keys = [
    ...order.filter((key) => byKey.has(key)),
    ...childKeys.filter((key) => !order.includes(key)),
  ];

  const [drag, setDrag] = useState<Drag | null>(null);

  const dragRef = useRef<Drag | null>(null);
  const updateDrag = (next: Drag | null) => {
    dragRef.current = next;
    setDrag(next);
  };

  const scrollRef = useRef<HTMLDivElement>(null);

  return <div>WidgetsStack</div>;
}
