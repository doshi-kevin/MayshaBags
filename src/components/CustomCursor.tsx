"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let raf = 0;

    function loop() {
      pos.x += (target.x - pos.x) * 0.22;
      pos.y += (target.y - pos.y) * 0.22;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      }
      if (ring.current) {
        ring.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    }

    function onMove(e: MouseEvent) {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) setVisible(true);
    }

    function onOver(e: MouseEvent) {
      const el = e.target as HTMLElement | null;
      if (!el) return;
      setHover(Boolean(el.closest("a, button, [data-magnetic], input, textarea, select")));
    }

    document.documentElement.classList.add("has-custom-cursor");
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [visible]);

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className={`pointer-events-none fixed top-0 left-0 z-[9999] mix-blend-difference transition-[width,height,border-color,opacity] duration-200 ease-out -translate-x-1/2 -translate-y-1/2 rounded-full border-2 ${
          hover ? "w-12 h-12 border-[color:var(--color-lime)]" : "w-8 h-8 border-white"
        }`}
        style={{ opacity: visible ? 1 : 0 }}
      />
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999] mix-blend-difference w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
        style={{ opacity: visible ? 1 : 0 }}
      />
    </>
  );
}
