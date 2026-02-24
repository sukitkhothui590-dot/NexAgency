"use client";

import { useState } from "react";
import { TrustedByLogo } from "./trusted-by-logo";

type Item = { name: string; logo?: string };

type TrustedByMarqueeProps = {
  items: Item[];
  /** ความเร็ว: ระยะทาง (px) ต่อวินาที — ยิ่งมากยิ่งเร็ว */
  speed?: number;
};

export function TrustedByMarquee({ items, speed = 60 }: TrustedByMarqueeProps) {
  const [paused, setPaused] = useState(false);
  if (items.length === 0) return null;

  const duration = Math.max(20, (items.length * 140) / speed);

  return (
    <div
      className="relative w-full overflow-hidden py-2"
      aria-hidden
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Gradient mask ซ้าย–ขวา ให้โลโก้จางที่ขอบ */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 shrink-0"
        style={{
          background: "linear-gradient(to right, var(--color-mkt-light) 0%, transparent 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 shrink-0"
        style={{
          background: "linear-gradient(to left, var(--color-mkt-light) 0%, transparent 100%)",
        }}
      />
      <div
        className="flex items-center gap-x-14"
        style={{
          width: "max-content",
          animation: `trusted-by-marquee ${duration}s linear infinite`,
          animationPlayState: paused ? "paused" : "running",
        }}
      >
        {items.map((item) => (
          <TrustedByLogo key={`a-${item.name}`} name={item.name} logo={item.logo} size={48} />
        ))}
        {items.map((item) => (
          <TrustedByLogo key={`b-${item.name}`} name={item.name} logo={item.logo} size={48} />
        ))}
      </div>
    </div>
  );
}
