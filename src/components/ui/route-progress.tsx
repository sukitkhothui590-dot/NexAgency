"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function RouteProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval>>();
  const prevPath = useRef(pathname);

  const start = useCallback(() => {
    setProgress(0);
    setVisible(true);
    clearInterval(timerRef.current);

    let p = 0;
    timerRef.current = setInterval(() => {
      p += (90 - p) * 0.1;
      setProgress(p);
      if (p > 88) clearInterval(timerRef.current);
    }, 80);
  }, []);

  const done = useCallback(() => {
    clearInterval(timerRef.current);
    setProgress(100);
    setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, 300);
  }, []);

  useEffect(() => {
    if (pathname !== prevPath.current) {
      done();
      prevPath.current = pathname;
    }
  }, [pathname, searchParams, done]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("http") ||
        href.startsWith("mailto:") ||
        anchor.target === "_blank"
      )
        return;

      if (href !== pathname) start();
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [pathname, start]);

  if (!visible && progress === 0) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[9999] h-[3px]"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 300ms" }}
    >
      <div
        className="h-full rounded-r-full"
        style={{
          width: `${progress}%`,
          background: "linear-gradient(90deg, var(--color-mkt-cta-bright), var(--color-mkt-cta))",
          boxShadow: "0 0 10px var(--color-mkt-cta-bright), 0 0 5px var(--color-mkt-cta)",
          transition: progress === 100 ? "width 200ms ease-out" : "width 80ms linear",
        }}
      />
    </div>
  );
}
