import Link from "next/link";
import dynamic from "next/dynamic";
import { Quote, Star } from "lucide-react";
import React from "react";

const CardSwap = dynamic(() => import("@/components/landing/card-swap"), { ssr: false });
const SwapCard = dynamic(() => import("@/components/landing/card-swap").then(m => ({ default: m.Card })), { ssr: false });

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

const testimonials = [
  {
    quote: "ใช้ NexAgency แล้วทีมทำงานเป็นระบบ เดดไลน์ไม่หลุด ลูกค้าเห็นความโปร่งใสของงานมากขึ้น",
    author: "คุณสมชาย ใจดี",
    role: "ผู้ก่อตั้ง Creative Agency",
    avatar: "ส",
  },
  {
    quote: "โซเชียลกับแคมเปญอยู่ในที่เดียว ไม่ต้องสลับหลายเครื่องมือ ประหยัดเวลารีพอร์ตไปหลายชั่วโมงต่อสัปดาห์",
    author: "คุณสมหญิง รักงาน",
    role: "Head of Social",
    avatar: "ส",
  },
  {
    quote: "ก่อนใช้ระบบนี้เราพึ่งสเปรดชีตหลายไฟล์ ตอนนี้ทุกคนเปิด Dashboard เดียวแล้วเข้าใจสถานะงานทันที",
    author: "คุณพิมพ์แข จัดจ้าน",
    role: "Managing Director",
    avatar: "พ",
  },
  {
    quote: "Media Buyer เห็นงบและ ROAS รวมทุกแพลตฟอร์ม ทำให้วางแผน budget allocation ได้ง่ายขึ้นมาก",
    author: "คุณมานพ ยิงแอด",
    role: "Head of Performance",
    avatar: "ม",
  },
  {
    quote: "Client Portal ทำให้ลูกค้าเข้ามาเช็คงานเองได้ ลดงานตอบไลน์และส่งไฟล์ย้ำๆ ไปได้เยอะ",
    author: "คุณจอย เออี",
    role: "Account Director",
    avatar: "จ",
  },
  {
    quote: "Time Tracking ช่วยให้เราเห็นต้นทุนจริงต่อโปรเจค ทำให้ตั้งราคางานใหม่ๆ ได้มั่นใจขึ้น",
    author: "คุณตั้ม โปรเจค",
    role: "Project Manager",
    avatar: "ต",
  },
  {
    quote: "รายงานปลายเดือนแบบ One-Click สวยพอส่งลูกค้าได้เลย ทีมไม่ต้องเสียเวลาจัด Deck เองทุกครั้ง",
    author: "คุณฝน พรีเซนต์",
    role: "Strategy Lead",
    avatar: "ฝ",
  },
  {
    quote: "Creative Proofing ทำให้ feedback ชัดเจน ทุกคนเห็นเวอร์ชันเดียวกัน ลดความผิดพลาดเรื่องไฟล์ผิดเวอร์ชัน",
    author: "คุณคิว ครีเอทีฟ",
    role: "Creative Director",
    avatar: "ค",
  },
] as const;

export default function TestimonialsPage() {
  return (
    <main
      className="py-16 sm:py-20"
      style={{
        background:
          "radial-gradient(circle at top, rgba(15,23,42,0.12), transparent 55%), var(--color-mkt-light)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <SectionLabel>Testimonials</SectionLabel>
          <h1 className="font-heading text-mkt-h1 font-mkt-heading sm:text-mkt-h2" style={{ color: "var(--color-mkt-heading)" }}>
            เสียงจากเอเจนซี่ที่ใช้ NexAgency
          </h1>
          <p
            className="mx-auto mt-4 max-w-2xl text-mkt-body font-mkt-body"
            style={{ color: "var(--color-mkt-body)" }}
          >
            เราออกแบบ NexAgency ร่วมกับเอเจนซี่จริงหลายประเภท ทั้ง Creative, Digital, Media และ Production House
          </p>
          <div className="mt-5 flex items-center justify-center gap-2 text-sm">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className="h-4 w-4"
                  style={{ color: "var(--color-mkt-cta-bright)", fill: "var(--color-mkt-cta-bright)" }}
                />
              ))}
            </div>
            <span style={{ color: "var(--color-mkt-caption)" }}>รีวิวเฉลี่ย 4.9 จากเอเจนซี่กว่า 500 ทีม</span>
          </div>
        </div>

        {/* CardSwap highlight */}
        <section
          aria-label="รีวิวแบบหมุนเวียน"
          className="mt-12 rounded-2xl bg-[var(--color-mkt-dark)] px-4 py-10 sm:px-8"
        >
          <div className="mx-auto grid max-w-4xl gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2
                className="font-heading text-xl font-mkt-heading sm:text-2xl"
                style={{ color: "var(--color-mkt-on-dark)" }}
              >
                รีวิวเด่นหมุนเวียนแบบ CardSwap
              </h2>
              <p className="mt-3 text-sm" style={{ color: "var(--color-mkt-on-dark-muted)" }}>
                ดูรีวิวทีละใบพร้อมเอฟเฟกต์การ์ดหมุนเวียนแบบ 3 มิติ เพื่อเล่าเรื่องราวของแต่ละเอเจนซี่ให้ชัดเจน
              </p>
            </div>
            <div style={{ height: 360, position: "relative" }}>
              <CardSwap cardDistance={65} verticalDistance={70} delay={6000} pauseOnHover skewAmount={5}>
                {testimonials.slice(0, 5).map((t) => (
                  <SwapCard key={t.author}>
                    <div className="landing-card-swap-card-content flex h-full w-full flex-col justify-between p-6">
                      <div>
                        <Quote
                          className="mb-3 h-7 w-7 opacity-60"
                          style={{ color: "var(--color-mkt-cta-bright)" }}
                        />
                        <p
                          className="text-sm sm:text-base font-mkt-body"
                          style={{ color: "var(--color-mkt-on-dark-muted)" }}
                        >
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
                          <p className="font-semibold" style={{ color: "var(--color-mkt-on-dark)" }}>
                            {t.author}
                          </p>
                          <p className="text-xs sm:text-sm" style={{ color: "var(--color-mkt-on-dark-muted)" }}>
                            {t.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </SwapCard>
                ))}
              </CardSwap>
            </div>
          </div>
        </section>

        {/* Static grid of testimonials */}
        <section className="mt-16">
          <h2 className="text-center text-lg font-semibold" style={{ color: "var(--color-mkt-heading)" }}>
            รีวิวจากลูกค้าเพิ่มเติม
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => (
              <figure
                key={t.author}
                className="flex h-full flex-col justify-between rounded-2xl border bg-white p-5 shadow-sm"
                style={{ borderColor: "var(--color-mkt-border)" }}
              >
                <div>
                  <Quote
                    className="mb-3 h-5 w-5 opacity-40"
                    style={{ color: "var(--color-mkt-cta-bright)" }}
                  />
                  <p className="text-sm" style={{ color: "var(--color-mkt-body)" }}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <figcaption className="mt-4 flex items-center gap-3">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: "var(--color-mkt-cta)" }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "var(--color-mkt-heading)" }}>
                      {t.author}
                    </p>
                    <p className="text-xs" style={{ color: "var(--color-mkt-caption)" }}>
                      {t.role}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold transition-colors hover:bg-mkt-cta/5"
            style={{ borderColor: "var(--color-mkt-border)", color: "var(--color-mkt-heading)" }}
          >
            อยากให้ทีมเราเล่าเคสให้ฟัง
          </Link>
        </div>
      </div>
    </main>
  );
}

