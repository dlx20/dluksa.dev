"use client";

import {
  Children,
  isValidElement,
  useState,
  useRef,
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

  const itemRefs = useRef(new Map<string, HTMLLIElement>());

  const startDrag = (e: PointerEvent<HTMLLIElement>, index: number) => {
    if (e.button !== 0 || keys.length < 2) return;
    if (
      (e.target as HTMLElement).closest(
        "a, button, input, textarea, select, [data-no-drag]",
      )
    )
      return;

    const els = keys.map((key) => itemRefs.current.get(key));
    if (els.some((el) => !el)) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    updateDrag({
      from: index,
      to: index,
      dy: 0,
      startY: e.clientY,
      tops: els.map((el) => el!.offsetTop),
      heights: els.map((el) => el!.offsetHeight),
    });
  };

  const moveDrag = (e: PointerEvent<HTMLLIElement>) => {
    const drag = dragRef.current;
    if (!drag) return;

    const { from, tops, heights } = drag;
    const last = tops.length - 1;
    const dy = Math.min(
      Math.max(e.clientY - drag.startY, tops[0] - tops[from]),
      tops[last] + heights[last] - tops[from] - heights[from],
    );
    const top = tops[from] + dy;
    const bottom = top + heights[from];
    let to = from;
    tops.forEach((otherTop, i) => {
      const middle = otherTop + heights[i] / 2;
      if (i > from && bottom > middle) to++;
      if (i < from && top < middle) to--;
    });

    updateDrag({ ...drag, dy, to });
  };

  const endDrag = () => {
    const drag = dragRef.current;
    if (!drag) return;
    if (drag.to !== drag?.from) {
      const next = moveItem(keys, drag.from, drag.to);
      setOrder(next);
      onReorder?.(next.map(cleanKey));
    }
    updateDrag(null);
  };

  const offset = (index: number) => {
    if (!drag) return 0;
    if (index === drag.from) return drag.dy;
    const room = drag.heights[drag.from] + gap;
    if (drag.from < drag.to && index > drag.from && index <= drag.to)
      return -room;
    if (drag.from > drag.to && index >= drag.to && index < drag.from)
      return room;
    return 0;
  };
  return (
    <ul className={`relative flex flex-col gap-2 ${className}`}>
      {keys.map((key, index) => {
        const dragging = drag?.from === index;
        return (
          <li
            key={key}
            ref={(el) => {
              if (!el) return;
              itemRefs.current.set(key,el);
              return () => {
              itemRefs.current.delete(key);
              }
            }}
            onPointerDown={(e) => startDrag(e, index)}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={() => updateDrag(null)}
            style={{ transform: `translateY(${offset(index)}px)` }}
            className={`touch-none select-none ${dragging ? "relative z-10 cursor-grabbing opacity-90" : "cursor-grab"}
                ${drag && !dragging ? "transition-transform furation-150 ease-out" : ""}`}
          >
            {byKey.get(key)}
          </li>
        );
      })}
    </ul>
  );
}
