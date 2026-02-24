"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { WaveDivider } from "@/components/ui/wave-divider";
import { cn } from "@/lib/utils";

const stats = [
  { value: "500+", label: "เอเจนซี่ที่ใช้อยู่" },
  { value: "50+", label: "ประเทศ" },
  { value: "12K+", label: "ผู้ใช้รายเดือน" },
];

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden font-heading"
      style={{ backgroundColor: "var(--color-mkt-dark)", color: "var(--color-mkt-on-dark)" }}
    >
      {/* Subtle floating orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -left-20 top-1/4 h-64 w-64 rounded-full opacity-[0.07] blur-3xl"
          style={{ backgroundColor: "var(--color-mkt-cta-bright)" }}
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-0 bottom-1/3 h-80 w-80 rounded-full opacity-[0.06] blur-3xl"
          style={{ backgroundColor: "var(--color-mkt-cta-bright)" }}
          animate={{
            x: [0, -25, 0],
            y: [0, 15, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-24 sm:px-6 sm:pt-16 sm:pb-28 lg:px-8 lg:pt-20 lg:pb-32">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12 lg:items-center">
          <div>
            <motion.h1
              className="text-mkt-display font-mkt-heading leading-tight sm:text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              เพราะการจัดการเอเจนซี่
              <motion.span
                className="mt-2 block font-extrabold tracking-tight"
                style={{ color: "var(--color-mkt-cta-bright)" }}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
              >
                ซับซ้อนพอแล้ว
              </motion.span>
            </motion.h1>

            <motion.div
              className="mt-4 flex items-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.4 }}
            >
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.4 + i * 0.06 }}
                  >
                    <Star
                      className="h-5 w-5"
                      style={{ color: "var(--color-mkt-cta-bright)", fill: "var(--color-mkt-cta-bright)" }}
                    />
                  </motion.div>
                ))}
              </div>
              <span className="text-mkt-caption font-mkt-body" style={{ color: "var(--color-mkt-on-dark-muted)" }}>
                (5.0) รีวิวจากลูกค้า
              </span>
            </motion.div>

            <motion.p
              className="mt-6 max-w-xl text-mkt-body-lg font-mkt-body"
              style={{ color: "var(--color-mkt-on-dark-muted)" }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              ลอง NexAgency — จัดการโปรเจค CRM โซเชียล แคมเปญโฆษณา และการเงินในที่เดียว
              เริ่มใช้ฟรี ไม่ต้องผูกบัตร
            </motion.p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.4 }}
              >
                <Link
                  href="/signup"
                  className={cn(
                    "group relative inline-flex items-center gap-2 overflow-hidden rounded-xl px-6 py-3.5 text-base font-bold text-white",
                    "transition-all duration-200 active:scale-[0.98]",
                    "hover:shadow-[0_0_32px_color-mix(in_srgb,var(--color-mkt-cta)_40%,transparent)]"
                  )}
                  style={{ backgroundColor: "var(--color-mkt-cta)" }}
                >
                  <span className="relative z-10">เริ่มใช้ฟรี</span>
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.4 }}
              >
                <Link
                  href="/pricing"
                  className={cn(
                    "group inline-flex items-center rounded-xl border-2 border-mkt-on-dark/60 bg-transparent px-6 py-3.5 text-base font-bold text-mkt-on-dark",
                    "transition-all duration-200 hover:border-mkt-on-dark/80 hover:bg-mkt-on-dark/10",
                    "hover:shadow-[0_0_24px_rgba(255,255,255,0.08)]"
                  )}
                >
                  ดูราคา
                </Link>
              </motion.div>
            </div>

            <motion.div
              className="mt-10 flex flex-wrap gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.5 }}
            >
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + i * 0.1, duration: 0.4 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="cursor-default"
                >
                  <span className="block text-2xl font-extrabold sm:text-3xl" style={{ color: "var(--color-mkt-on-dark)" }}>
                    {s.value}
                  </span>
                  <span className="text-mkt-caption font-mkt-body" style={{ color: "var(--color-mkt-on-dark-muted)" }}>
                    {s.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right — Decorative circle with animations */}
          <motion.div
            className="relative flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative h-64 w-64 sm:h-80 sm:w-80 lg:h-96 lg:w-96">
              {/* Outer ring — slow rotate */}
              <motion.div
                className="absolute inset-0 rounded-full ring-4"
                style={{ borderColor: "color-mix(in srgb, var(--color-mkt-on-dark) 20%, transparent)", backgroundColor: "var(--color-mkt-dark-soft)" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              />
              {/* Inner gradient circle */}
              <motion.div
                className="absolute inset-4 flex items-center justify-center rounded-full bg-gradient-to-br from-mkt-on-dark/15 to-mkt-on-dark/5"
                animate={{
                  boxShadow: [
                    "0 0 40px color-mix(in srgb, var(--color-mkt-cta-bright) 15%, transparent)",
                    "0 0 60px color-mix(in srgb, var(--color-mkt-cta-bright) 25%, transparent)",
                    "0 0 40px color-mix(in srgb, var(--color-mkt-cta-bright) 15%, transparent)",
                  ],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <motion.span
                  className="text-6xl font-extrabold sm:text-8xl select-none"
                  style={{ color: "var(--color-mkt-on-dark-muted)", opacity: 0.5 }}
                  animate={{ scale: [1, 1.03, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  N
                </motion.span>
              </motion.div>
              {/* Floating star badges */}
              <motion.div
                className="absolute -right-2 -top-2 rounded-full p-2"
                style={{ backgroundColor: "var(--color-mkt-cta-bright)" }}
                animate={{ y: [0, -6, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Star className="h-6 w-6 fill-mkt-on-dark text-mkt-on-dark" />
              </motion.div>
              <motion.div
                className="absolute -bottom-1 -left-1 rounded-full p-2"
                style={{ backgroundColor: "var(--color-mkt-cta-bright)" }}
                animate={{ y: [0, 4, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              >
                <Star className="h-5 w-5 fill-mkt-on-dark text-mkt-on-dark" />
              </motion.div>
              {/* Orbiting dot */}
              <motion.div
                className="absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              >
                <span
                  className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full shadow-lg"
                  style={{ backgroundColor: "var(--color-mkt-cta-bright)", boxShadow: "0 0 12px var(--color-mkt-cta-bright)" }}
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      <WaveDivider className="-mb-px" style={{ color: "var(--color-mkt-light)" }} />
    </section>
  );
}
