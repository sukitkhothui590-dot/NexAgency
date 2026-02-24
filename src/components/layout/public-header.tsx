"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid } from "lucide-react";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

const nav = [
  { label: "หน้าแรก", href: "/" },
  { label: "ฟีเจอร์", href: "/features" },
  { label: "ราคา", href: "/pricing" },
  { label: "รีวิว", href: "/testimonials" },
  { label: "ทรัพยากร", href: "/faq" },
  { label: "ติดต่อ", href: "/contact" },
];

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <div className="relative h-5 w-5">
      <motion.span
        className="absolute left-0 block h-[2px] w-5 rounded-full bg-current"
        animate={open ? { top: "9px", rotate: 45 } : { top: "3px", rotate: 0 }}
        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      />
      <motion.span
        className="absolute left-0 top-[9px] block h-[2px] w-5 rounded-full bg-current"
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.15 }}
      />
      <motion.span
        className="absolute left-0 block h-[2px] w-5 rounded-full bg-current"
        animate={open ? { top: "9px", rotate: -45 } : { top: "15px", rotate: 0 }}
        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      />
    </div>
  );
}

function NavLink({
  href,
  label,
  isActive,
  isHovered,
  onHover,
  linkRef,
}: {
  href: string;
  label: string;
  isActive: boolean;
  isHovered: boolean;
  onHover: () => void;
  linkRef: (el: HTMLAnchorElement | null) => void;
}) {
  return (
    <Link
      ref={linkRef}
      href={href}
      onMouseEnter={onHover}
      className="group relative z-10 rounded-lg px-4 py-2.5 text-sm font-medium"
    >
      {/* Text with hover lift */}
      <motion.span
        className="relative block"
        style={{ color: "var(--color-mkt-on-dark)" }}
        animate={{
          y: isHovered ? -1 : 0,
          opacity: isActive || isHovered ? 1 : 0.75,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        {label}
      </motion.span>

      {/* Glowing underline on hover */}
      <motion.span
        className="absolute bottom-0.5 left-1/2 h-[2.5px] rounded-full"
        style={{ backgroundColor: "var(--color-mkt-cta-bright)" }}
        initial={{ width: 0, x: "-50%", opacity: 0 }}
        animate={
          isActive
            ? { width: 20, x: "-50%", opacity: 1 }
            : isHovered
              ? { width: "60%", x: "-50%", opacity: 0.8 }
              : { width: 0, x: "-50%", opacity: 0 }
        }
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      />

      {/* Glow halo behind text on hover */}
      <motion.span
        className="pointer-events-none absolute inset-0 -z-10 rounded-lg"
        style={{ background: "radial-gradient(ellipse at 50% 80%, var(--color-mkt-cta-bright), transparent 70%)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered && !isActive ? 0.1 : 0 }}
        transition={{ duration: 0.2 }}
      />
    </Link>
  );
}

export function PublicHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 20));

  const activeIdx = nav.findIndex((item) => item.href === pathname);
  const pillIdx = hoveredIdx ?? activeIdx;

  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const el = linkRefs.current[pillIdx];
    const parent = navRef.current;
    if (el && parent) {
      const elRect = el.getBoundingClientRect();
      const parentRect = parent.getBoundingClientRect();
      setPillStyle({
        left: elRect.left - parentRect.left,
        width: elRect.width,
      });
    }
  }, [pillIdx, pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full",
        "text-mkt-on-dark transition-all duration-300"
      )}
    >
      {/* Scroll-aware background */}
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{
          boxShadow: scrolled
            ? "0 4px 30px rgba(0,0,0,0.15), 0 1px 3px rgba(0,0,0,0.1)"
            : "0 0 0 rgba(0,0,0,0)",
          backdropFilter: scrolled ? "blur(12px) saturate(1.4)" : "blur(0px) saturate(1)",
        }}
        transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
        style={{ backgroundColor: "var(--color-mkt-dark)", opacity: scrolled ? 0.97 : 1 }}
      />

      <div className="relative z-[60] mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[4.25rem] sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 shrink-0 text-mkt-on-dark focus:outline-none focus:ring-2 focus:ring-mkt-on-dark/50 focus:ring-offset-2 focus:ring-offset-mkt-dark rounded-lg"
          aria-label="NexAgency หน้าแรก"
        >
          <motion.span
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-mkt-on-dark/20 text-mkt-on-dark"
            whileHover={{ rotate: 90, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          >
            <LayoutGrid className="h-5 w-5" />
          </motion.span>
          <motion.span
            className="text-xl font-bold tracking-tight"
            whileHover={{ letterSpacing: "0.05em" }}
            transition={{ duration: 0.25 }}
          >
            NexAgency
          </motion.span>
        </Link>

        {/* Desktop nav */}
        <div className="flex flex-1 items-center justify-end gap-2">
          <nav
            ref={navRef}
            className="relative hidden items-center gap-0.5 md:flex"
            aria-label="เมนูหลัก"
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {/* Sliding pill background */}
            <AnimatePresence>
              {pillIdx >= 0 && pillStyle.width > 0 && (
                <motion.div
                  className="absolute top-1/2 -z-0 h-9 rounded-lg"
                  style={{
                    background: hoveredIdx !== null
                      ? "linear-gradient(135deg, color-mix(in srgb, var(--color-mkt-cta-bright) 15%, transparent), color-mix(in srgb, var(--color-mkt-on-dark) 8%, transparent))"
                      : "color-mix(in srgb, var(--color-mkt-on-dark) 12%, transparent)",
                    boxShadow: hoveredIdx !== null
                      ? "0 0 16px color-mix(in srgb, var(--color-mkt-cta-bright) 15%, transparent)"
                      : "none",
                  }}
                  layoutId="nav-pill"
                  initial={false}
                  animate={{
                    left: pillStyle.left,
                    width: pillStyle.width,
                    y: "-50%",
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 28 }}
                />
              )}
            </AnimatePresence>

            {nav.map((item, i) => (
              <NavLink
                key={item.href}
                href={item.href}
                label={item.label}
                isActive={pathname === item.href}
                isHovered={hoveredIdx === i}
                onHover={() => setHoveredIdx(i)}
                linkRef={(el) => { linkRefs.current[i] = el; }}
              />
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Login */}
            <motion.div className="hidden sm:block" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/login"
                className={cn(
                  "group relative inline-flex items-center overflow-hidden rounded-lg border border-mkt-on-dark/30 bg-transparent px-4 py-2.5 text-sm font-semibold text-mkt-on-dark",
                  "transition-all duration-200 hover:border-mkt-on-dark/60 hover:bg-mkt-on-dark/10",
                  "hover:shadow-[0_0_20px_rgba(255,255,255,0.08)]",
                  "focus:outline-none focus:ring-2 focus:ring-mkt-on-dark/50 focus:ring-offset-2 focus:ring-offset-mkt-dark"
                )}
              >
                <span className="relative z-10 transition-transform duration-200 group-hover:-translate-y-px">Login</span>
                <motion.span
                  className="absolute bottom-0 left-0 h-[2px] rounded-full"
                  style={{ backgroundColor: "var(--color-mkt-cta-bright)" }}
                  initial={{ width: "0%" }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
            </motion.div>

            {/* Sign up */}
            <motion.div className="hidden sm:block" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/signup"
                className={cn(
                  "group relative inline-flex items-center rounded-lg px-4 py-2.5 text-sm font-semibold text-mkt-dark overflow-hidden",
                  "bg-mkt-on-dark transition-all duration-200",
                  "hover:shadow-[0_0_28px_rgba(255,255,255,0.25)]",
                  "focus:outline-none focus:ring-2 focus:ring-mkt-on-dark/50 focus:ring-offset-2 focus:ring-offset-mkt-dark"
                )}
              >
                <span className="relative z-10 flex items-center gap-1.5 transition-transform duration-200 group-hover:-translate-y-px">
                  Sign up
                  <motion.svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ x: 0 }}
                    whileHover={{ x: 3 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </motion.svg>
                </span>
                {/* Shimmer sweep */}
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-mkt-on-dark/25 to-transparent"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
                />
                {/* Bottom glow line */}
                <span className="absolute bottom-0 left-0 h-[2px] w-full opacity-0 transition-opacity duration-200 group-hover:opacity-100" style={{ background: "linear-gradient(90deg, transparent, var(--color-mkt-cta-bright), transparent)" }} />
              </Link>
            </motion.div>

            <ThemeToggle className="text-mkt-on-dark hover:bg-mkt-on-dark/10 hover:text-mkt-on-dark focus:ring-offset-mkt-dark" />

            {/* Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? "ปิดเมนู" : "เปิดเมนู"}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-lg text-mkt-on-dark hover:bg-mkt-on-dark/10 focus:outline-none focus:ring-2 focus:ring-mkt-on-dark/50 md:hidden"
              )}
            >
              <HamburgerIcon open={mobileOpen} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              type="button"
              tabIndex={-1}
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
            />
            <motion.div
              id="mobile-nav"
              role="dialog"
              aria-label="เมนูมือถือ"
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="relative z-50 overflow-hidden border-t border-mkt-on-dark/10 bg-mkt-dark md:hidden"
            >
              <nav className="flex flex-col gap-0.5 px-4 py-4" aria-label="เมนูหลัก">
                {nav.map((item, i) => {
                  const isActive = pathname === item.href;
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i, duration: 0.25, ease: "easeOut" }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "group flex items-center gap-3 rounded-lg px-4 py-3 text-base font-medium text-mkt-on-dark transition-all duration-200",
                          isActive
                            ? "bg-mkt-on-dark/15"
                            : "hover:bg-mkt-on-dark/10 hover:pl-5"
                        )}
                      >
                        {isActive && (
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: "var(--color-mkt-cta-bright)" }}
                          />
                        )}
                        <span>{item.label}</span>
                        {!isActive && (
                          <span className="ml-auto text-mkt-on-dark/0 transition-all duration-200 group-hover:text-mkt-on-dark/40">
                            →
                          </span>
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
                <motion.div
                  className="mt-4 flex flex-col gap-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.25 }}
                >
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg border border-mkt-on-dark/40 py-3 text-center text-base font-semibold text-mkt-on-dark transition-all duration-200 hover:border-mkt-on-dark/60 hover:bg-mkt-on-dark/10"
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg bg-mkt-on-dark py-3 text-center text-base font-semibold text-mkt-dark transition-all duration-200 hover:opacity-90 hover:shadow-lg"
                  >
                    Sign up
                  </Link>
                </motion.div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
