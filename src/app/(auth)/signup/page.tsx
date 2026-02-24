"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, LayoutGrid, ArrowRight, Mail, Lock, User, Building2, Check } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const benefits = [
  "ทดลองใช้ฟรี 14 วัน",
  "ไม่ต้องผูกบัตรเครดิต",
  "ยกเลิกได้ตลอดเวลา",
  "รองรับทุกแพลตฟอร์ม",
];

export default function SignUpPage() {
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-mkt-border lg:grid-cols-5" style={{ backgroundColor: "var(--color-mkt-light-alt)" }}>

        {/* Left — Branding panel */}
        <div
          className="relative hidden flex-col justify-between overflow-hidden p-8 lg:col-span-2 lg:flex"
          style={{ backgroundColor: "var(--color-mkt-dark)" }}
        >
          <div>
            <Link href="/" className="flex items-center gap-2.5 text-mkt-on-dark">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-mkt-on-dark/20">
                <LayoutGrid className="h-5 w-5" />
              </span>
              <span className="text-xl font-bold tracking-tight">NexAgency</span>
            </Link>
            <motion.p
              className="mt-8 text-lg font-semibold leading-relaxed text-mkt-on-dark"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              เริ่มจัดการเอเจนซี่
              <br />
              แบบมืออาชีพวันนี้
            </motion.p>
          </div>

          {/* Benefits list */}
          <ul className="relative z-10 mt-8 space-y-3">
            {benefits.map((item, i) => (
              <motion.li
                key={item}
                className="flex items-center gap-2.5 text-sm text-mkt-on-dark-muted"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.35 }}
              >
                <span
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: "var(--color-mkt-cta)" }}
                >
                  <Check className="h-3 w-3 text-white" />
                </span>
                {item}
              </motion.li>
            ))}
          </ul>

          {/* Decorative */}
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full opacity-15" style={{ backgroundColor: "var(--color-mkt-cta-bright)" }} />
          <div className="pointer-events-none absolute -top-8 right-12 h-20 w-20 rounded-full opacity-10" style={{ backgroundColor: "var(--color-mkt-cta-bright)" }} />

          <div className="relative z-10 mt-auto pt-6">
            <div className="rounded-lg border border-mkt-on-dark/10 p-4" style={{ backgroundColor: "rgba(255,255,255,0.05)" }}>
              <p className="text-sm italic text-mkt-on-dark">&ldquo;ใช้ NexAgency แล้วทีมทำงานเร็วขึ้น 3 เท่า&rdquo;</p>
              <p className="mt-2 text-xs text-mkt-on-dark-muted">— คุณสมชาย, ผู้ก่อตั้ง Agency A</p>
            </div>
          </div>
        </div>

        {/* Right — Sign up form */}
        <motion.div
          className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-3 lg:p-10"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Mobile logo */}
          <Link href="/" className="mb-6 flex items-center gap-2 text-mkt-heading lg:hidden">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--color-mkt-cta)" }}>
              <LayoutGrid className="h-4 w-4 text-white" />
            </span>
            <span className="text-lg font-bold">NexAgency</span>
          </Link>

          <h1 className="text-2xl font-bold text-mkt-heading sm:text-3xl">สร้างบัญชีใหม่</h1>
          <p className="mt-2 text-sm text-mkt-body">
            เริ่มทดลองใช้ฟรี ไม่ต้องผูกบัตร
          </p>

          {/* Social login */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              type="button"
              className={cn(
                "flex items-center justify-center gap-2 rounded-lg border border-mkt-border px-4 py-2.5 text-sm font-medium text-mkt-heading",
                "transition-all duration-150 hover:border-mkt-border-strong hover:shadow-sm active:scale-[0.98]"
              )}
              style={{ backgroundColor: "var(--color-mkt-light)" }}
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              Google
            </button>
            <button
              type="button"
              className={cn(
                "flex items-center justify-center gap-2 rounded-lg border border-mkt-border px-4 py-2.5 text-sm font-medium text-mkt-heading",
                "transition-all duration-150 hover:border-mkt-border-strong hover:shadow-sm active:scale-[0.98]"
              )}
              style={{ backgroundColor: "var(--color-mkt-light)" }}
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
              GitHub
            </button>
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-mkt-border" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 text-mkt-caption" style={{ backgroundColor: "var(--color-mkt-light-alt)" }}>หรือใช้อีเมล</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="signup-name" className="block text-sm font-medium text-mkt-heading">
                  ชื่อ-นามสกุล
                </label>
                <div className="relative mt-1.5">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mkt-caption" />
                  <input
                    id="signup-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className={cn(
                      "block w-full rounded-lg border border-mkt-border bg-mkt-light py-2.5 pl-10 pr-4 text-sm text-mkt-heading",
                      "placeholder:text-mkt-caption transition-all duration-150",
                      "focus:border-mkt-cta-bright focus:outline-none focus:ring-2 focus:ring-mkt-cta-bright/25"
                    )}
                    placeholder="สมชาย ใจดี"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="signup-company" className="block text-sm font-medium text-mkt-heading">
                  ชื่อบริษัท / เอเจนซี่
                </label>
                <div className="relative mt-1.5">
                  <Building2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mkt-caption" />
                  <input
                    id="signup-company"
                    name="company"
                    type="text"
                    className={cn(
                      "block w-full rounded-lg border border-mkt-border bg-mkt-light py-2.5 pl-10 pr-4 text-sm text-mkt-heading",
                      "placeholder:text-mkt-caption transition-all duration-150",
                      "focus:border-mkt-cta-bright focus:outline-none focus:ring-2 focus:ring-mkt-cta-bright/25"
                    )}
                    placeholder="Agency ของคุณ"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="signup-email" className="block text-sm font-medium text-mkt-heading">
                อีเมล
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mkt-caption" />
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className={cn(
                    "block w-full rounded-lg border border-mkt-border bg-mkt-light py-2.5 pl-10 pr-4 text-sm text-mkt-heading",
                    "placeholder:text-mkt-caption transition-all duration-150",
                    "focus:border-mkt-cta-bright focus:outline-none focus:ring-2 focus:ring-mkt-cta-bright/25"
                  )}
                  placeholder="you@agency.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="signup-password" className="block text-sm font-medium text-mkt-heading">
                รหัสผ่าน
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mkt-caption" />
                <input
                  id="signup-password"
                  name="password"
                  type={showPw ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  className={cn(
                    "block w-full rounded-lg border border-mkt-border bg-mkt-light py-2.5 pl-10 pr-11 text-sm text-mkt-heading",
                    "placeholder:text-mkt-caption transition-all duration-150",
                    "focus:border-mkt-cta-bright focus:outline-none focus:ring-2 focus:ring-mkt-cta-bright/25"
                  )}
                  placeholder="อย่างน้อย 8 ตัวอักษร"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-mkt-caption transition-colors hover:text-mkt-heading"
                  aria-label={showPw ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                required
                className="mt-0.5 h-4 w-4 rounded border-mkt-border accent-[var(--color-mkt-cta)]"
              />
              <label htmlFor="terms" className="text-sm text-mkt-body">
                ฉันยอมรับ{" "}
                <Link href="#" className="font-medium underline" style={{ color: "var(--color-mkt-cta)" }}>
                  ข้อกำหนดการใช้งาน
                </Link>
                {" "}และ{" "}
                <Link href="#" className="font-medium underline" style={{ color: "var(--color-mkt-cta)" }}>
                  นโยบายความเป็นส่วนตัว
                </Link>
              </label>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              className={cn(
                "group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg py-3 text-sm font-semibold text-white",
                "transition-all duration-200 hover:shadow-lg disabled:opacity-70"
              )}
              style={{ backgroundColor: "var(--color-mkt-cta)" }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              {loading ? (
                <motion.div
                  className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                />
              ) : (
                <>
                  สร้างบัญชี
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </>
              )}
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent"
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
              />
            </motion.button>
          </form>

          <p className="mt-6 text-center text-sm text-mkt-body">
            มีบัญชีแล้ว?{" "}
            <Link
              href="/login"
              className="font-semibold hover:underline"
              style={{ color: "var(--color-mkt-cta)" }}
            >
              เข้าสู่ระบบ
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
