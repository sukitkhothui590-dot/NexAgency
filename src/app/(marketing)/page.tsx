import Link from "next/link";
import dynamic from "next/dynamic";
import { ChevronRight, Quote, LayoutGrid, Share2, DollarSign, HelpCircle, Star, Lock, Users, FolderKanban, TrendingUp, Calendar, Bell, Megaphone, ArrowUpRight, ArrowDownRight, Circle } from "lucide-react";
import { HeroSection } from "@/components/landing/hero-section";
import { IntegrationIcon } from "@/components/landing/integration-icons";
import { TrustedByMarquee } from "@/components/landing/trusted-by-marquee";
import { cn } from "@/lib/utils";

const CardSwap = dynamic(() => import("@/components/landing/card-swap"), { ssr: false });
const SwapCard = dynamic(() => import("@/components/landing/card-swap").then(m => ({ default: m.Card })), { ssr: false });
const MagicBento = dynamic(() => import("@/components/landing/magic-bento"), { ssr: false });

const steps = [
  {
    title: "เลือกแพ็คเกจ",
    description: "เปรียบเทียบ Starter / Pro / Enterprise แล้วเลือกแพ็คเกจที่เหมาะกับขนาดทีมและงบประมาณ",
    icon: LayoutGrid,
    accent: "#818cf8",
  },
  {
    title: "สมัครและเริ่มใช้ฟรี",
    description: "กรอกข้อมูลแค่ 30 วินาที ไม่ต้องผูกบัตรเครดิต ระบบพร้อมใช้ทันที",
    icon: Users,
    accent: "#38bdf8",
  },
  {
    title: "เชื่อมแพลตฟอร์ม",
    description: "เชื่อม Facebook, Google, TikTok, LINE, Shopee ภายในไม่กี่คลิก แล้วเริ่มจัดการงานจริง",
    icon: Share2,
    accent: "#34d399",
  },
];

const popularFeatures = [
  { title: "โปรเจค & งาน", desc: "Kanban, Gantt, Calendar จัดการ deadline ครบ", href: "/features" },
  { title: "โซเชียล & แคมเปญ", desc: "วางแผนโพสต์ ยิงแอดทุกแพลตฟอร์ม", href: "/features" },
  { title: "CRM & ลูกค้า", desc: "Pipeline ใบเสนอราคา เซ็นดิจิทัลได้", href: "/features" },
];

// เอเจนซี่และทีมครีเอทีฟชั้นนำ — วางไฟล์โลโก้ใน public/logos/ ตาม path ด้านล่าง
const trustedBy: { name: string; logo?: string }[] = [
  { name: "Ogilvy", logo: "/logos/ogilvy.png" },
  { name: "Dentsu", logo: "/logos/dentsu.png" },
  { name: "WPP", logo: "/logos/wpp.png" },
  { name: "Publicis", logo: "/logos/publicis.png" },
  { name: "Leo Burnett", logo: "/logos/leo-burnett.png" },
  { name: "BBDO", logo: "/logos/bbdo.png" },
  { name: "TBWA", logo: "/logos/tbwa.png" },
  { name: "McCann", logo: "/logos/mccann.png" },
];

const testimonialsSnippet = [
  {
    quote: "ใช้ NexAgency แล้วทีมทำงานเป็นระบบ เดดไลน์ไม่หลุด ลูกค้าเห็นความโปร่งใส",
    author: "คุณสมชาย ใจดี",
    role: "ผู้ก่อตั้ง Agency A",
    avatar: "ส",
  },
  {
    quote: "โซเชียลกับแคมเปญอยู่ที่เดียว ไม่ต้องสลับหลายเครื่องมือ ประหยัดเวลามาก",
    author: "คุณสมหญิง รักงาน",
    role: "Social Lead, Brand B",
    avatar: "ส",
  },
  {
    quote: "ก่อนใช้ระบบนี้ เราใช้สเปรดชีตหลายไฟล์ ตอนนี้ทุกอย่างอยู่ในแดชบอร์ดเดียวแล้ว",
    author: "คุณพิมพ์แข จัดจ้าน",
    role: "Managing Director, Creative Studio C",
    avatar: "พ",
  },
  {
    quote: "Media Buyer เห็นงบ Ads และ ROAS รวมทุกแพลตฟอร์มในที่เดียว ตัดสินใจง่ายขึ้นเยอะ",
    author: "คุณมานพ ยิงแอด",
    role: "Head of Performance, Digital Agency D",
    avatar: "ม",
  },
  {
    quote: "Client Portal ลดงานตอบไลน์ลูกค้าลงไปเยอะ เพราะลูกค้าเข้ามาเช็คงานเองได้",
    author: "คุณจอย เออี",
    role: "Account Director, Brand Agency E",
    avatar: "จ",
  },
  {
    quote: "Time Tracking ช่วยให้เห็นต้นทุน Man-hour ต่อโปรเจค ทำให้เราตั้งราคาได้แม่นขึ้น",
    author: "คุณตั้ม โปรเจค",
    role: "Project Manager, Media House F",
    avatar: "ต",
  },
  {
    quote: "สรุปรายงานปลายเดือนแบบ One-Click ประหยัดเวลาเตรียม Deck ไปหลายชั่วโมงทุกเดือน",
    author: "คุณฝน พรีเซนต์",
    role: "Strategy Lead, Agency G",
    avatar: "ฝ",
  },
  {
    quote: "ทีมครีเอทีฟชอบ Creative Proofing มาก เพราะคอมเมนต์ชัดเจนและย้อนดูเวอร์ชันเก่าได้ง่าย",
    author: "คุณคิว ครีเอทีฟ",
    role: "Creative Director, Production House H",
    avatar: "ค",
  },
  {
    quote: "โมดูลการเงินช่วยให้เราเห็นกำไรจริงต่อโปรเจคแบบ Real-time ไม่ต้องรอฝ่ายบัญชี",
    author: "คุณแป้ง การเงิน",
    role: "Finance Manager, Agency I",
    avatar: "ป",
  },
  {
    quote: "ตั้งกฎ Automation ง่ายมาก เช่น งบใกล้เต็มก็ให้แจ้งเตือน AE อัตโนมัติ",
    author: "คุณบอส เจ้าของเอเจนซี่",
    role: "CEO, NexDigital J",
    avatar: "บ",
  },
];

const integrations = [
  { slug: "facebook", name: "Facebook & Instagram" },
  { slug: "google", name: "Google Ads" },
  { slug: "tiktok", name: "TikTok Ads" },
  { slug: "shopee", name: "Shopee" },
  { slug: "lazada", name: "Lazada" },
  { slug: "line", name: "LINE OA" },
];

const faqSnippet = [
  { q: "ทดลองใช้ฟรีได้ไหม?", a: "ได้ — เริ่มใช้ได้ทันที ไม่ต้องผูกบัตรเครดิต" },
  { q: "รองรับแพลตฟอร์มอะไรบ้าง?", a: "โซเชียล (FB, IG, TikTok, LINE), แคมเปญ (Meta, Google, TikTok Ads), E-Commerce (Shopee, Lazada)" },
];

const pricingTeaser = [
  { name: "Starter", price: "เริ่มต้นที่", amount: "฿990", period: "/เดือน", desc: "เหมาะกับทีมเล็ก โปรเจค & งานพื้นฐาน", highlight: false },
  { name: "Pro", price: "เริ่มต้นที่", amount: "฿2,990", period: "/เดือน", desc: "ครบทุกโมดูล โซเชียล แคมเปญ CRM", highlight: true },
  { name: "Enterprise", price: "กำหนดราคาตามการใช้งาน", amount: "", period: "", desc: "ทีมใหญ่ รองรับ API และความต้องการเฉพาะ", highlight: false },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] opacity-90"
      style={{ color: "var(--color-mkt-cta)" }}
    >
      {children}
    </p>
  );
}

export default function LandingPage() {
  return (
    <>
      <HeroSection />

      {/* Trusted by — แถวเดียว วิ่งขวาไปซ้าย */}
      <section className="border-b py-8" style={{ backgroundColor: "var(--color-mkt-light)", borderColor: "var(--color-mkt-border)" }}>
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--color-mkt-caption)" }}>
          เชื่อใจโดยเอเจนซี่และทีมครีเอทีฟชั้นนำ
        </p>
        <TrustedByMarquee items={trustedBy} speed={50} />
      </section>

      {/* ทำไมต้องเลือกเรา — MagicBento */}
      <section
        className="relative overflow-hidden py-16 sm:py-24"
        style={{
          background: "radial-gradient(ellipse at 30% 0%, rgba(129,140,248,0.08), transparent 50%), radial-gradient(ellipse at 80% 100%, rgba(56,189,248,0.06), transparent 50%), var(--color-mkt-light)",
        }}
      >
        {/* Background decorations */}
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: "linear-gradient(rgba(99,102,241,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.3) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionLabel>ทำไมต้องเลือกเรา</SectionLabel>
            <h2 className="font-heading text-mkt-h2 font-mkt-heading" style={{ color: "var(--color-mkt-heading)" }}>
              ทุกเหตุผลที่เอเจนซี่เลือก NexAgency
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-mkt-body font-mkt-body" style={{ color: "var(--color-mkt-body)" }}>
              ออกแบบมาเพื่อเอเจนซี่และทีมครีเอทีฟโดยเฉพาะ ใช้ได้จริงทุกวัน
            </p>
          </div>

          <div className="mt-14">
            <MagicBento
              textAutoHide={true}
              enableStars
              enableSpotlight
              enableBorderGlow={true}
              enableTilt={false}
              enableMagnetism={false}
              clickEffect
              spotlightRadius={400}
              particleCount={12}
              glowColor="99, 102, 241"
              disableAnimations={false}
            />
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/features"
              className="inline-flex items-center gap-2 text-sm font-semibold transition-all hover:gap-3"
              style={{ color: "var(--color-mkt-cta)" }}
            >
              ดูฟีเจอร์ทั้งหมด <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Product preview / ดูระบบจริง */}
      <section
        className="relative overflow-hidden py-16 sm:py-24"
        style={{
          background:
            "radial-gradient(ellipse at 70% 0%, rgba(129,140,248,0.18), transparent 50%), radial-gradient(ellipse at 30% 100%, rgba(56,189,248,0.10), transparent 50%), var(--color-mkt-dark)",
        }}
      >

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionLabel>ดูระบบจริง</SectionLabel>
            <h2 className="font-heading text-mkt-h2 font-mkt-heading" style={{ color: "var(--color-mkt-on-dark)" }}>
              จัดการทุกอย่างในที่เดียว
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-mkt-body" style={{ color: "var(--color-mkt-on-dark-muted)" }}>
              Dashboard รวมโปรเจค โซเชียล แคมเปญ CRM และการเงิน — มองเห็นภาพรวมทั้งเอเจนซี่
            </p>
          </div>

          {/* Browser frame with glow */}
          <div className="group relative mt-14">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-sky-500/20 opacity-75 blur-lg transition-all duration-500 group-hover:opacity-100 group-hover:blur-xl" />
            <div className="relative overflow-hidden rounded-2xl border shadow-2xl" style={{ borderColor: "rgba(165,180,252,0.2)" }}>
              {/* Browser chrome */}
              <div className="flex items-center gap-3 border-b px-4 py-3" style={{ backgroundColor: "rgba(15,23,42,0.95)", borderColor: "rgba(165,180,252,0.1)" }}>
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-red-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <span className="h-3 w-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-1.5 text-sm" style={{ backgroundColor: "rgba(165,180,252,0.06)", color: "rgba(165,180,252,0.5)" }}>
                  <Lock className="h-3 w-3" />
                  <span>app.nexagency.com/dashboard</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4" style={{ color: "rgba(165,180,252,0.35)" }} />
                </div>
              </div>

              {/* Mock dashboard */}
              <div className="grid grid-cols-12" style={{ backgroundColor: "#0c0f1a", minHeight: "440px" }}>
                {/* Sidebar */}
                <aside className="col-span-3 border-r p-3 lg:p-4" style={{ backgroundColor: "rgba(15,23,42,0.8)", borderColor: "rgba(165,180,252,0.08)" }}>
                  <div className="mb-4 flex items-center gap-2 px-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold text-white" style={{ backgroundColor: "var(--color-mkt-cta)" }}>N</div>
                    <span className="hidden text-sm font-semibold lg:block" style={{ color: "var(--color-mkt-on-dark)" }}>NexAgency</span>
                  </div>
                  <div className="space-y-1">
                    {[
                      { icon: LayoutGrid, label: "Dashboard", active: true },
                      { icon: FolderKanban, label: "โปรเจค", active: false },
                      { icon: Users, label: "CRM", active: false },
                      { icon: Share2, label: "โซเชียล", active: false },
                      { icon: Megaphone, label: "แคมเปญ", active: false },
                      { icon: DollarSign, label: "การเงิน", active: false },
                      { icon: Calendar, label: "ปฏิทิน", active: false },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className="flex items-center gap-2 rounded-lg px-2.5 py-2 transition-colors"
                          style={{
                            color: item.active ? "var(--color-mkt-on-dark)" : "rgba(165,180,252,0.45)",
                            backgroundColor: item.active ? "rgba(99,102,241,0.15)" : "transparent",
                          }}
                        >
                          <Icon className="h-4 w-4 shrink-0" />
                          <span className="hidden text-sm lg:block">{item.label}</span>
                          {item.active && <div className="ml-auto hidden h-1.5 w-1.5 rounded-full lg:block" style={{ backgroundColor: "var(--color-mkt-cta-bright)" }} />}
                        </div>
                      );
                    })}
                  </div>
                </aside>

                {/* Main content */}
                <main className="col-span-9 space-y-4 p-4 lg:p-5">
                  {/* Top bar */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold lg:text-base" style={{ color: "var(--color-mkt-on-dark)" }}>สวัสดี, คุณสมชาย</p>
                      <p className="text-xs" style={{ color: "rgba(165,180,252,0.4)" }}>วันพุธที่ 25 ก.พ. 2026</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Bell className="h-4 w-4" style={{ color: "rgba(165,180,252,0.5)" }} />
                        <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">3</span>
                      </div>
                      <div className="ml-2 flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white" style={{ backgroundColor: "var(--color-mkt-cta)" }}>ส</div>
                    </div>
                  </div>

                  {/* KPI cards */}
                  <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {[
                      { label: "โปรเจคเปิด", value: "12", change: "+2", up: true, color: "#818cf8" },
                      { label: "งานรอดำเนินการ", value: "34", change: "-5", up: false, color: "#38bdf8" },
                      { label: "ลูกค้าใหม่", value: "8", change: "+3", up: true, color: "#34d399" },
                      { label: "งบแคมเปญ", value: "฿284K", change: "+12%", up: true, color: "#f59e0b" },
                    ].map((kpi) => (
                      <div
                        key={kpi.label}
                        className="rounded-xl p-3 transition-colors"
                        style={{ backgroundColor: "rgba(165,180,252,0.06)", border: "1px solid rgba(165,180,252,0.08)" }}
                      >
                        <p className="text-[10px] lg:text-xs" style={{ color: "rgba(165,180,252,0.45)" }}>{kpi.label}</p>
                        <p className="mt-1 text-lg font-bold lg:text-xl" style={{ color: "var(--color-mkt-on-dark)" }}>{kpi.value}</p>
                        <div className="mt-1 flex items-center gap-1">
                          {kpi.up ? (
                            <ArrowUpRight className="h-3 w-3 text-emerald-400" />
                          ) : (
                            <ArrowDownRight className="h-3 w-3 text-sky-400" />
                          )}
                          <span className="text-[10px] font-medium" style={{ color: kpi.up ? "#34d399" : "#38bdf8" }}>{kpi.change}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Charts + Activity row */}
                  <div className="grid gap-4 lg:grid-cols-5">
                    {/* Mini bar chart */}
                    <div className="rounded-xl p-4 lg:col-span-3" style={{ backgroundColor: "rgba(165,180,252,0.06)", border: "1px solid rgba(165,180,252,0.08)" }}>
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-medium" style={{ color: "var(--color-mkt-on-dark)" }}>รายได้รายสัปดาห์</p>
                        <span className="rounded-full px-2 py-0.5 text-[10px]" style={{ backgroundColor: "rgba(99,102,241,0.15)", color: "#818cf8" }}>สัปดาห์นี้</span>
                      </div>
                      <div className="mt-4 flex items-end gap-1.5" style={{ height: "80px" }}>
                        {[40, 65, 50, 80, 70, 90, 55].map((h, i) => (
                          <div key={i} className="flex-1 rounded-t-md transition-all" style={{
                            height: `${h}%`,
                            background: i === 5 ? "linear-gradient(to top, #6366f1, #818cf8)" : "rgba(165,180,252,0.15)",
                          }} />
                        ))}
                      </div>
                      <div className="mt-2 flex justify-between text-[9px]" style={{ color: "rgba(165,180,252,0.3)" }}>
                        {["จ", "อ", "พ", "พฤ", "ศ", "ส", "อา"].map((d) => <span key={d}>{d}</span>)}
                      </div>
                    </div>

                    {/* Activity feed */}
                    <div className="rounded-xl p-4 lg:col-span-2" style={{ backgroundColor: "rgba(165,180,252,0.06)", border: "1px solid rgba(165,180,252,0.08)" }}>
                      <p className="text-xs font-medium" style={{ color: "var(--color-mkt-on-dark)" }}>กิจกรรมล่าสุด</p>
                      <div className="mt-3 space-y-3">
                        {[
                          { text: "อัปเดตงาน \"ยิง Ads Q1\"", time: "2 นาที", color: "#818cf8" },
                          { text: "เพิ่มลูกค้าใหม่ Brand X", time: "15 นาที", color: "#34d399" },
                          { text: "ส่งใบเสนอราคา ฿85K", time: "1 ชม.", color: "#f59e0b" },
                        ].map((a) => (
                          <div key={a.text} className="flex items-start gap-2">
                            <Circle className="mt-1 h-2 w-2 shrink-0" style={{ color: a.color, fill: a.color }} />
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[11px]" style={{ color: "rgba(165,180,252,0.65)" }}>{a.text}</p>
                              <p className="text-[9px]" style={{ color: "rgba(165,180,252,0.3)" }}>{a.time}ที่แล้ว</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom row: Kanban + Campaign */}
                  <div className="grid gap-4 lg:grid-cols-2">
                    {/* Mini Kanban */}
                    <div className="rounded-xl p-4" style={{ backgroundColor: "rgba(165,180,252,0.06)", border: "1px solid rgba(165,180,252,0.08)" }}>
                      <div className="flex items-center gap-2">
                        <FolderKanban className="h-3.5 w-3.5" style={{ color: "#818cf8" }} />
                        <p className="text-xs font-medium" style={{ color: "var(--color-mkt-on-dark)" }}>โปรเจคล่าสุด</p>
                      </div>
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        {[
                          { col: "To Do", count: 3, color: "#64748b" },
                          { col: "In Progress", count: 5, color: "#3b82f6" },
                          { col: "Done", count: 8, color: "#10b981" },
                        ].map((c) => (
                          <div key={c.col} className="rounded-lg p-2" style={{ backgroundColor: "rgba(165,180,252,0.04)" }}>
                            <div className="flex items-center gap-1.5">
                              <div className="h-2 w-2 rounded-full" style={{ backgroundColor: c.color }} />
                              <span className="text-[10px]" style={{ color: "rgba(165,180,252,0.5)" }}>{c.col}</span>
                            </div>
                            <p className="mt-1 text-center text-lg font-bold" style={{ color: "var(--color-mkt-on-dark)" }}>{c.count}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Campaign performance */}
                    <div className="rounded-xl p-4" style={{ backgroundColor: "rgba(165,180,252,0.06)", border: "1px solid rgba(165,180,252,0.08)" }}>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-3.5 w-3.5" style={{ color: "#34d399" }} />
                        <p className="text-xs font-medium" style={{ color: "var(--color-mkt-on-dark)" }}>แคมเปญ Top 3</p>
                      </div>
                      <div className="mt-3 space-y-2.5">
                        {[
                          { name: "Meta — Brand Awareness", roas: "4.2x", pct: 85 },
                          { name: "Google — Lead Gen", roas: "3.8x", pct: 72 },
                          { name: "TikTok — Conversion", roas: "5.1x", pct: 95 },
                        ].map((cp) => (
                          <div key={cp.name}>
                            <div className="flex items-center justify-between">
                              <span className="truncate text-[10px]" style={{ color: "rgba(165,180,252,0.55)" }}>{cp.name}</span>
                              <span className="ml-2 text-[10px] font-semibold" style={{ color: "#34d399" }}>{cp.roas}</span>
                            </div>
                            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: "rgba(165,180,252,0.08)" }}>
                              <div className="h-full rounded-full transition-all" style={{ width: `${cp.pct}%`, background: "linear-gradient(to right, #6366f1, #818cf8)" }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </main>
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-sm" style={{ color: "var(--color-mkt-on-dark-muted)" }}>
            ภาพจำลอง — หลังสมัครจะได้ Dashboard จริงแบบนี้
          </p>

          {/* CTA buttons under the preview */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/register"
              className="btn-shine inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-xl"
              style={{ backgroundColor: "var(--color-mkt-cta)" }}
            >
              ทดลองใช้ฟรี
              <ChevronRight className="h-4 w-4" />
            </Link>
            <Link
              href="/features"
              className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-all hover:bg-white/5"
              style={{ borderColor: "rgba(165,180,252,0.25)", color: "var(--color-mkt-on-dark-muted)" }}
            >
              ดูฟีเจอร์ทั้งหมด
            </Link>
          </div>
        </div>
      </section>

      {/* เริ่มใช้ได้ใน 3 ขั้นตอน */}
      <section
        className="relative overflow-hidden py-16 sm:py-24"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, rgba(129,140,248,0.08), transparent 50%), var(--color-mkt-light)",
          borderTop: "1px solid var(--color-mkt-border)",
        }}
      >
        {/* Background */}
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: "linear-gradient(rgba(99,102,241,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.25) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionLabel>เริ่มต้นใช้งาน</SectionLabel>
            <h2 className="font-heading text-mkt-h2 font-mkt-heading" style={{ color: "var(--color-mkt-heading)" }}>
              เริ่มใช้ได้ใน 3 ขั้นตอน
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-mkt-body font-mkt-body" style={{ color: "var(--color-mkt-body)" }}>
              ไม่ต้องอบรมยาว แค่สมัครแล้วเชื่อมแพลตฟอร์ม — พร้อมใช้งานภายในวันเดียว
            </p>
          </div>

          {/* Timeline cards */}
          <div className="relative mt-16">
            {/* Connecting line (desktop) + running glow */}
            <div className="pointer-events-none absolute left-[8%] right-[8%] top-[72px] hidden h-[2px] lg:block" style={{ background: "linear-gradient(to right, transparent, rgba(99,102,241,0.12) 10%, rgba(99,102,241,0.12) 90%, transparent)" }}>
              <div className="timeline-glow-dot" />
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {steps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div key={i} className="group relative flex flex-col items-center text-center">
                    {/* Step number + icon — bounce animation */}
                    <div className={`relative mb-6 timeline-step-bounce timeline-step-bounce-${i + 1}`}>
                      <div
                        className="relative z-10 flex h-[88px] w-[88px] items-center justify-center rounded-2xl bg-white shadow-md transition-shadow duration-300 group-hover:shadow-lg"
                        style={{ border: `1px solid ${step.accent}30` }}
                      >
                        <Icon className="h-8 w-8" style={{ color: step.accent }} />
                      </div>
                      {/* Glow behind */}
                      <div
                        className="absolute inset-0 -z-10 rounded-2xl opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-40"
                        style={{ backgroundColor: step.accent }}
                      />
                      {/* Step badge */}
                      <div
                        className="absolute -right-2 -top-2 z-20 flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white shadow-lg"
                        style={{ backgroundColor: step.accent }}
                      >
                        {i + 1}
                      </div>
                    </div>

                    {/* Arrow (desktop, between cards) */}
                    {i < 2 && (
                      <div className="pointer-events-none absolute -right-4 top-[72px] hidden -translate-y-1/2 lg:block">
                        <ChevronRight className="h-5 w-5" style={{ color: "rgba(99,102,241,0.25)" }} />
                      </div>
                    )}

                    <h3 className="text-lg font-semibold" style={{ color: "var(--color-mkt-heading)" }}>
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-xs text-sm leading-relaxed" style={{ color: "var(--color-mkt-body)" }}>
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* เชื่อมกับแพลตฟอร์ม */}
      <section
        className="py-16 sm:py-20"
        style={{
          background:
            "radial-gradient(circle at top, rgba(129,140,248,0.10), transparent 55%), var(--color-mkt-light)",
          borderTop: "1px solid var(--color-mkt-border)",
        }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionLabel>อินทิเกรชัน</SectionLabel>
            <h2 className="font-heading text-mkt-h2 font-mkt-heading" style={{ color: "var(--color-mkt-heading)" }}>
              เชื่อมกับแพลตฟอร์มที่คุณใช้อยู่
            </h2>
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-center text-mkt-body" style={{ color: "var(--color-mkt-body)" }}>
            โซเชียล แคมเปญโฆษณา E-Commerce และชำระเงิน — รองรับครบในที่เดียว
          </p>
          <div className="mt-14 grid grid-cols-2 place-items-center gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {integrations.map((item) => (
              <div
                key={item.slug}
                className="flex flex-col items-center justify-center rounded-2xl border p-6 w-full max-w-[160px] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{ borderColor: "var(--color-mkt-border)", backgroundColor: "white" }}
              >
                <IntegrationIcon slug={item.slug} name={item.name} size={32} />
                <p className="mt-3 text-xs font-medium text-center" style={{ color: "var(--color-mkt-caption)" }}>
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* รีวิวจากลูกค้า (ใช้ CardSwap + GSAP) */}
      <section className="relative overflow-hidden py-16 sm:py-20" style={{ backgroundColor: "var(--color-mkt-dark)" }}>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionLabel>รีวิวจากลูกค้า</SectionLabel>
            <h2 className="font-heading text-mkt-h2 font-mkt-heading" style={{ color: "var(--color-mkt-on-dark)" }}>
              เอเจนซี่ที่ใช้ NexAgency บอกอะไรบ้าง
            </h2>

            {/* Social proof: ดาว + สถิติ */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-5 w-5" style={{ color: "var(--color-mkt-cta-bright)", fill: "var(--color-mkt-cta-bright)" }} />
                ))}
                <span className="ml-1.5 text-sm font-bold" style={{ color: "var(--color-mkt-on-dark)" }}>4.9</span>
              </div>
              <span className="hidden h-4 w-px sm:block" style={{ backgroundColor: "var(--color-mkt-on-dark-muted)" }} />
              <span className="text-sm" style={{ color: "var(--color-mkt-on-dark-muted)" }}>
                500+ รีวิวจากเอเจนซี่ทั่วเอเชีย
              </span>
            </div>
          </div>

          {/* Glow spots ด้านหลังแต่ละ stack */}
          <div className="relative mt-12 grid gap-6 lg:grid-cols-2">
            <div className="landing-card-swap-wrapper-left relative flex justify-center lg:-ml-40 lg:justify-start">
              <div className="pointer-events-none absolute inset-0 -z-10 m-auto h-64 w-64 rounded-full opacity-20 blur-[80px]" style={{ backgroundColor: "var(--color-mkt-cta-bright)" }} />
              <div style={{ height: 360, width: "100%", maxWidth: 520, position: "relative" }}>
                <CardSwap
                  cardDistance={65}
                  verticalDistance={70}
                  delay={6000}
                  pauseOnHover={true}
                  skewAmount={5}
                >
                  {testimonialsSnippet.slice(0, 5).map((t) => (
                    <SwapCard key={t.author}>
                      <div className="flex h-full w-full flex-col justify-between p-6">
                        <div>
                          <div className="mb-3 flex items-center gap-2">
                            <div className="flex gap-0.5">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star key={s} className="h-3.5 w-3.5" style={{ color: "var(--color-mkt-cta-bright)", fill: "var(--color-mkt-cta-bright)" }} />
                              ))}
                            </div>
                            <Quote className="ml-auto h-6 w-6 opacity-40" style={{ color: "var(--color-mkt-cta-bright)" }} />
                          </div>
                          <p className="text-sm sm:text-base font-mkt-body" style={{ color: "var(--color-mkt-on-dark-muted)" }}>
                            &ldquo;{t.quote}&rdquo;
                          </p>
                        </div>
                        <div className="mt-4 flex items-center gap-3">
                          <div
                            className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
                            style={{ backgroundColor: "var(--color-mkt-cta)" }}
                          >
                            {t.avatar}
                          </div>
                          <div>
                            <p className="font-semibold" style={{ color: "var(--color-mkt-on-dark)" }}>{t.author}</p>
                            <p className="text-xs sm:text-sm" style={{ color: "var(--color-mkt-on-dark-muted)" }}>{t.role}</p>
                          </div>
                        </div>
                      </div>
                    </SwapCard>
                  ))}
                </CardSwap>
              </div>
            </div>
            <div className="relative mt-10 flex justify-center lg:-mr-40 lg:mt-0 lg:justify-end">
              <div className="pointer-events-none absolute inset-0 -z-10 m-auto h-64 w-64 rounded-full opacity-20 blur-[80px]" style={{ backgroundColor: "#38bdf8" }} />
              <div style={{ height: 360, width: "100%", maxWidth: 520, position: "relative" }}>
                <CardSwap
                  cardDistance={65}
                  verticalDistance={70}
                  delay={6500}
                  pauseOnHover={true}
                  skewAmount={5}
                >
                  {testimonialsSnippet.slice(5, 10).map((t) => (
                    <SwapCard key={t.author}>
                      <div className="flex h-full w-full flex-col justify-between p-6">
                        <div>
                          <div className="mb-3 flex items-center gap-2">
                            <div className="flex gap-0.5">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star key={s} className="h-3.5 w-3.5" style={{ color: "var(--color-mkt-cta-bright)", fill: "var(--color-mkt-cta-bright)" }} />
                              ))}
                            </div>
                            <Quote className="ml-auto h-6 w-6 opacity-40" style={{ color: "var(--color-mkt-cta-bright)" }} />
                          </div>
                          <p className="text-sm sm:text-base font-mkt-body" style={{ color: "var(--color-mkt-on-dark-muted)" }}>
                            &ldquo;{t.quote}&rdquo;
                          </p>
                        </div>
                        <div className="mt-4 flex items-center gap-3">
                          <div
                            className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
                            style={{ backgroundColor: "var(--color-mkt-cta)" }}
                          >
                            {t.avatar}
                          </div>
                          <div>
                            <p className="font-semibold" style={{ color: "var(--color-mkt-on-dark)" }}>{t.author}</p>
                            <p className="text-xs sm:text-sm" style={{ color: "var(--color-mkt-on-dark-muted)" }}>{t.role}</p>
                          </div>
                        </div>
                      </div>
                    </SwapCard>
                  ))}
                </CardSwap>
              </div>
            </div>
          </div>
          <p className="mt-10 text-center">
            <Link
              href="/testimonials"
              className="text-sm font-semibold hover:underline"
              style={{ color: "var(--color-mkt-cta-bright)" }}
            >
              ดูรีวิวทั้งหมด →
            </Link>
          </p>
        </div>
      </section>

      {/* ฟีเจอร์ยอดนิยม */}
      <section
        className="py-16 sm:py-20"
        style={{
          background:
            "radial-gradient(circle at top left, rgba(129,140,248,0.12), transparent 55%), var(--color-mkt-light)",
          borderTop: "1px solid var(--color-mkt-border)",
        }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionLabel>ฟีเจอร์</SectionLabel>
            <h2 className="font-heading text-mkt-h2 font-mkt-heading" style={{ color: "var(--color-mkt-heading)" }}>
              ฟีเจอร์ยอดนิยม
            </h2>
          </div>
          <p className="mx-auto mt-4 max-w-xl text-center text-mkt-body font-mkt-body" style={{ color: "var(--color-mkt-body)" }}>
            โมดูลหลักที่เอเจนซี่ใช้ทุกวัน
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popularFeatures.map((f) => (
              <Link
                key={f.title}
                href={f.href}
                className={cn(
                  "rounded-2xl border p-6 bg-white shadow-sm transition-all duration-300",
                  "hover:-translate-y-1 hover:shadow-lg hover:border-mkt-cta-bright/40"
                )}
                style={{ borderColor: "var(--color-mkt-border)" }}
              >
                <h3 className="font-heading text-mkt-h3 font-mkt-heading" style={{ color: "var(--color-mkt-heading)" }}>{f.title}</h3>
                <p className="mt-2 text-mkt-caption font-mkt-body" style={{ color: "var(--color-mkt-body)" }}>
                  {f.desc}
                </p>
                <span className="mt-3 inline-flex items-center text-mkt-caption font-mkt-sub" style={{ color: "var(--color-mkt-cta)" }}>
                  ดูรายละเอียด <ChevronRight className="ml-0.5 h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-center">
            <Link href="/features" className="text-sm font-semibold hover:underline" style={{ color: "var(--color-mkt-cta)" }}>
              ดูฟีเจอร์ทั้งหมด →
            </Link>
          </p>
        </div>
      </section>

      {/* Pricing teaser — แพ็ก Starter / Pro / Enterprise สั้นๆ */}
      <section
        className="py-16 sm:py-20"
        style={{
          background:
            "radial-gradient(circle at bottom right, rgba(129,140,248,0.12), transparent 55%), var(--color-mkt-light)",
          borderTop: "1px solid var(--color-mkt-border)",
        }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionLabel>ราคา</SectionLabel>
            <h2 className="font-heading text-mkt-h2 font-mkt-heading" style={{ color: "var(--color-mkt-heading)" }}>
              แพ็คเกจที่เหมาะกับทุกขนาดทีม
            </h2>
          </div>
          <p className="mx-auto mt-4 max-w-xl text-center text-mkt-body font-mkt-body" style={{ color: "var(--color-mkt-body)" }}>
            เลือกแผนที่ตรงกับความต้องการ เริ่มใช้ฟรีได้ก่อนตัดสินใจ
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {pricingTeaser.map((plan) => (
              <Link
                key={plan.name}
                href="/pricing"
                className={cn(
                  "relative rounded-2xl border p-6 text-left bg-white shadow-sm transition-all duration-300",
                  "hover:-translate-y-1 hover:shadow-lg"
                )}
                style={{
                  borderColor: plan.highlight ? "var(--color-mkt-cta-bright)" : "var(--color-mkt-border)",
                  boxShadow: plan.highlight ? "0 4px 20px rgba(129, 140, 248, 0.15)" : undefined,
                }}
              >
                {plan.highlight && (
                  <span
                    className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-0.5 text-xs font-semibold text-white"
                    style={{ backgroundColor: "var(--color-mkt-cta)" }}
                  >
                    แนะนำ
                  </span>
                )}
                <h3 className="font-heading text-xl font-bold" style={{ color: "var(--color-mkt-heading)" }}>
                  {plan.name}
                </h3>
                <div className="mt-3">
                  {plan.amount ? (
                    <>
                      <p className="text-sm" style={{ color: "var(--color-mkt-caption)" }}>{plan.price}</p>
                      <span className="text-2xl font-extrabold" style={{ color: "var(--color-mkt-heading)" }}>
                        {plan.amount}
                        <span className="text-base font-normal" style={{ color: "var(--color-mkt-caption)" }}>{plan.period}</span>
                      </span>
                    </>
                  ) : (
                    <span className="text-lg font-semibold" style={{ color: "var(--color-mkt-body)" }}>
                      {plan.price}
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm" style={{ color: "var(--color-mkt-body)" }}>
                  {plan.desc}
                </p>
                <span className="mt-4 inline-flex items-center text-sm font-semibold" style={{ color: "var(--color-mkt-cta)" }}>
                  ดูรายละเอียดราคา <ChevronRight className="ml-0.5 h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-center">
            <Link href="/pricing" className="text-sm font-semibold hover:underline" style={{ color: "var(--color-mkt-cta)" }}>
              เปรียบเทียบแพ็คเกจทั้งหมด →
            </Link>
          </p>
        </div>
      </section>

      {/* FAQ สั้น + ลิงก์ */}
      <section
        className="py-16 sm:py-20"
        style={{
          background:
            "radial-gradient(circle at top, rgba(129,140,248,0.10), transparent 55%), var(--color-mkt-light)",
          borderTop: "1px solid var(--color-mkt-border)",
        }}
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionLabel>คำถามที่พบบ่อย</SectionLabel>
            <h2 className="font-heading text-mkt-h2 font-mkt-heading" style={{ color: "var(--color-mkt-heading)" }}>
              มีคำถามไหม?
            </h2>
          </div>
          <ul className="mt-10 space-y-4">
            {faqSnippet.map((faq) => (
              <li
                key={faq.q}
                className="rounded-xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                style={{ borderColor: "var(--color-mkt-border)" }}
              >
                <div className="flex gap-3">
                  <HelpCircle className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "var(--color-mkt-cta)" }} />
                  <div>
                    <p className="font-semibold" style={{ color: "var(--color-mkt-heading)" }}>{faq.q}</p>
                    <p className="mt-1 text-sm" style={{ color: "var(--color-mkt-body)" }}>{faq.a}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center">
            <Link href="/faq" className="inline-flex items-center gap-1 text-sm font-semibold hover:underline" style={{ color: "var(--color-mkt-cta)" }}>
              ดูคำถามทั้งหมด <ChevronRight className="h-4 w-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* CTA สุดท้าย */}
      <section className="py-16 sm:py-20" style={{ backgroundColor: "var(--color-mkt-light)", borderTop: "1px solid var(--color-mkt-border)" }}>
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <SectionLabel>เริ่มต้นฟรี</SectionLabel>
          <h2 className="font-heading text-mkt-h1 font-mkt-heading sm:text-mkt-h2" style={{ color: "var(--color-mkt-heading)" }}>
            พร้อมเริ่มจัดการเอเจนซี่แบบมืออาชีพแล้วหรือยัง?
          </h2>
          <p className="mt-4 text-mkt-body font-mkt-body" style={{ color: "var(--color-mkt-body)" }}>
            ลองใช้ฟรี ไม่ต้องผูกบัตร เลือกแพ็คเกจเมื่อพร้อม
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/signup"
              className="btn-shine inline-flex rounded-xl px-6 py-3.5 text-base font-bold text-white transition-all active:scale-[0.98] hover:opacity-95 hover:shadow-lg"
              style={{ backgroundColor: "var(--color-mkt-cta)" }}
            >
              เริ่มใช้ฟรี
            </Link>
            <Link
              href="/pricing"
              className="inline-flex rounded-xl border-2 px-6 py-3.5 text-base font-bold hover:opacity-90"
              style={{ borderColor: "var(--color-mkt-border-strong)", color: "var(--color-mkt-heading)" }}
            >
              ดูราคา
            </Link>
            <Link
              href="/contact"
              className="inline-flex rounded-xl border-2 px-6 py-3.5 text-base font-bold hover:opacity-90"
              style={{ borderColor: "var(--color-mkt-border-strong)", color: "var(--color-mkt-heading)" }}
            >
              ติดต่อเรา
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
