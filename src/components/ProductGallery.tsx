"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

type Props = {
  images: string[];
  color: string;
  name: string;
};

export function ProductGallery({ images, color, name }: Props) {
  const [idx, setIdx] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });

  const current = images[idx];

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }

  return (
    <div className="grid grid-cols-[80px_1fr] sm:grid-cols-[100px_1fr] gap-4">
      <ul className="flex flex-col gap-3 max-h-[600px] overflow-y-auto">
        {images.length > 0 ? (
          images.map((src, i) => (
            <li key={src + i}>
              <button
                onClick={() => setIdx(i)}
                className={`block w-full aspect-square rounded-xl overflow-hidden border-[1.5px] transition ${
                  i === idx
                    ? "border-[color:var(--color-ink)] shadow-[4px_4px_0_0_var(--color-ink)]"
                    : "border-[color:var(--color-ink)]/40 hover:border-[color:var(--color-ink)]"
                }`}
                style={{ background: color }}
              >
                <img
                  src={src}
                  alt={`${name} view ${i + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = "none")}
                />
              </button>
            </li>
          ))
        ) : (
          <li>
            <div className="w-full aspect-square rounded-xl border-[1.5px] border-[color:var(--color-ink)]" style={{ background: color }} />
          </li>
        )}
      </ul>

      <div
        className="card aspect-square relative overflow-hidden flex items-center justify-center hover:!translate-y-0 hover:!shadow-none cursor-zoom-in"
        style={{ background: color }}
        onMouseEnter={() => setZoom(true)}
        onMouseLeave={() => setZoom(false)}
        onMouseMove={onMove}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            {current ? (
              <img
                src={current}
                alt={name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-200"
                style={
                  zoom
                    ? { transform: `scale(1.6)`, transformOrigin: `${pos.x}% ${pos.y}%` }
                    : undefined
                }
                onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = "none")}
              />
            ) : (
              <BagFallback color={color} />
            )}
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-4 left-4 flex items-center gap-2 pointer-events-none">
          <span className="sticker">{idx + 1} / {Math.max(images.length, 1)}</span>
        </div>
      </div>
    </div>
  );
}

function BagFallback({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 200 240" className="w-2/3 h-2/3 drop-shadow-[10px_12px_0_rgba(10,10,15,1)]">
      <path d="M55 30 C55 10, 145 10, 145 30 L145 60" fill="none" stroke="#0a0a0f" strokeWidth="6" strokeLinecap="round" />
      <rect x="25" y="55" width="150" height="160" rx="18" fill={color} stroke="#0a0a0f" strokeWidth="3" />
    </svg>
  );
}
