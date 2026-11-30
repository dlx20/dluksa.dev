"use client";
import { useRef, useState, type ReactNode, type PointerEvent } from "react";

type WidgetProps = {
  children: ReactNode;
  initialY: number;
  className?: string;
};

export default function WidgetStack({
  children,
  initialY = 0,
  className = "",
}: WidgetProps) {
  const [y, setY] = useState(initialY);
  const [dragging, setDragging] = useState(false);
  const offsetY = useRef<number | null>(null);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    offsetY.current = e.clientY - y;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (offsetY.current === null) return;
    setY(e.clientY - offsetY.current);
  };

  const onPointerUp = () => {
    offsetY.current = null;
    setDragging(false);
  };
  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      style={{ transform: `translateY(${y}px)` }}
      className={`absolute left-0 top-0 touch-none select-none ${
        dragging
          ? "cursor-grabbing z-50 sclae-105 shadow-2xl"
          : "cursor-grab shadow-md"
      } transition-[scale,box-shadow] duration-150 ${className}`}
    >
      {children}
    </div>
  );
}
