"use client";

import { useEffect, useState } from "react";

function getDropTarget(): Date {
  const now = new Date();
  const target = new Date(now);
  target.setDate(target.getDate() + 5);
  target.setHours(20, 0, 0, 0);
  return target;
}

export function AnnouncementBar() {
  const [target] = useState(getDropTarget);
  const [remaining, setRemaining] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    function tick() {
      const ms = Math.max(0, target.getTime() - Date.now());
      const d = Math.floor(ms / 86_400_000);
      const h = Math.floor((ms % 86_400_000) / 3_600_000);
      const m = Math.floor((ms % 3_600_000) / 60_000);
      const s = Math.floor((ms % 60_000) / 1000);
      setRemaining({ d, h, m, s });
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <div className="bg-[color:var(--color-ink)] text-[color:var(--color-bg)] text-xs">
      <div className="mx-auto max-w-7xl px-6 py-2.5 flex items-center justify-between gap-4">
        <span className="hidden sm:inline-flex items-center gap-2 uppercase tracking-widest font-semibold">
          <span className="inline-block w-2 h-2 rounded-full bg-[color:var(--color-lime)] animate-pulse" />
          Free shipping over $100
        </span>
        <span className="inline-flex items-center gap-2 mx-auto sm:mx-0 uppercase tracking-widest font-semibold">
          Next drop in
          <span className="font-display italic text-base tabular-nums normal-case tracking-normal">
            {pad(remaining.d)}<span className="opacity-50">d</span> · {pad(remaining.h)}<span className="opacity-50">h</span> · {pad(remaining.m)}<span className="opacity-50">m</span> · {pad(remaining.s)}<span className="opacity-50">s</span>
          </span>
        </span>
        <span className="hidden md:inline-flex uppercase tracking-widest font-semibold opacity-80">
          60-day returns · carbon neutral
        </span>
      </div>
    </div>
  );
}
