import Link from "next/link";
import { Mail, Phone, MessageCircle, MapPin, ArrowRight } from "lucide-react";
import React from "react";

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

export default function ContactPage() {
  return (
    <main
      className="py-16 sm:py-20"
      style={{
        background:
          "radial-gradient(circle at top left, rgba(129,140,248,0.12), transparent 55%), var(--color-mkt-light)",
      }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <SectionLabel>Contact</SectionLabel>
          <h1 className="font-heading text-mkt-h1 font-mkt-heading sm:text-mkt-h2" style={{ color: "var(--color-mkt-heading)" }}>
            คุยกับทีม NexAgency
          </h1>
          <p
            className="mx-auto mt-4 max-w-2xl text-mkt-body font-mkt-body"
            style={{ color: "var(--color-mkt-body)" }}
          >
            ไม่ว่าจะอยากดูเดโม ถามเรื่องราคา หรือปรึกษา workflow ของเอเจนซี่ สามารถส่งข้อความถึงเราได้เลย
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {/* Contact info */}
          <section aria-label="ช่องทางติดต่อ" className="space-y-4">
            <div
              className="rounded-2xl border bg-white p-5 shadow-sm"
              style={{ borderColor: "var(--color-mkt-border)" }}
            >
              <h2 className="text-sm font-semibold" style={{ color: "var(--color-mkt-heading)" }}>
                ช่องทางด่วน
              </h2>
              <div className="mt-3 space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4" style={{ color: "var(--color-mkt-cta)" }} />
                  <span style={{ color: "var(--color-mkt-body)" }}>support@nexagency.app</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4" style={{ color: "var(--color-mkt-cta)" }} />
                  <span style={{ color: "var(--color-mkt-body)" }}>+66-000-0000</span>
                </div>
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-4 w-4" style={{ color: "var(--color-mkt-cta)" }} />
                  <span style={{ color: "var(--color-mkt-body)" }}>LINE Official: @nexagency</span>
                </div>
              </div>
            </div>

            <div
              className="rounded-2xl border bg-white p-5 shadow-sm"
              style={{ borderColor: "var(--color-mkt-border)" }}
            >
              <h2 className="text-sm font-semibold" style={{ color: "var(--color-mkt-heading)" }}>
                ที่ตั้งสำนักงาน
              </h2>
              <div className="mt-3 flex items-start gap-3 text-sm">
                <MapPin className="mt-0.5 h-4 w-4" style={{ color: "var(--color-mkt-cta)" }} />
                <p style={{ color: "var(--color-mkt-body)" }}>
                  ที่อยู่สำนักงานของ NexAgency หรือ Partner ในประเทศไทย
                  <br />
                  (ระบุสำหรับใช้เป็นตัวอย่าง สามารถปรับตามจริงได้ภายหลัง)
                </p>
              </div>
            </div>
          </section>

          {/* Contact form (static) */}
          <section
            aria-label="ฟอร์มติดต่อ"
            className="rounded-2xl border bg-white p-6 shadow-sm"
            style={{ borderColor: "var(--color-mkt-border)" }}
          >
            <form className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-mkt-caption)" }}>
                    ชื่อของคุณ
                  </label>
                  <input
                    type="text"
                    className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2"
                    style={{
                      borderColor: "var(--color-mkt-border)",
                      backgroundColor: "var(--color-mkt-light)",
                    }}
                    placeholder="เช่น สมชาย ใจดี"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-mkt-caption)" }}>
                    อีเมลทำงาน
                  </label>
                  <input
                    type="email"
                    className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2"
                    style={{
                      borderColor: "var(--color-mkt-border)",
                      backgroundColor: "var(--color-mkt-light)",
                    }}
                    placeholder="you@agency.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-mkt-caption)" }}>
                  ชื่อเอเจนซี่ / บริษัท
                </label>
                <input
                  type="text"
                  className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2"
                  style={{
                    borderColor: "var(--color-mkt-border)",
                    backgroundColor: "var(--color-mkt-light)",
                  }}
                  placeholder="ชื่อเอเจนซี่ของคุณ"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-mkt-caption)" }}>
                  ขนาดทีมโดยประมาณ
                </label>
                <select
                  className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2"
                  style={{
                    borderColor: "var(--color-mkt-border)",
                    backgroundColor: "var(--color-mkt-light)",
                  }}
                >
                  <option>1–5 คน</option>
                  <option>6–15 คน</option>
                  <option>16–40 คน</option>
                  <option>40+ คน</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-mkt-caption)" }}>
                  สนใจเรื่องใดเป็นพิเศษ
                </label>
                <select
                  className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2"
                  style={{
                    borderColor: "var(--color-mkt-border)",
                    backgroundColor: "var(--color-mkt-light)",
                  }}
                >
                  <option>อยากดูเดโมระบบ</option>
                  <option>สอบถามราคา / แพ็คเกจ</option>
                  <option>ปรึกษา workflow และการย้ายข้อมูล</option>
                  <option>อื่นๆ</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-mkt-caption)" }}>
                  ข้อความเพิ่มเติม
                </label>
                <textarea
                  rows={4}
                  className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2"
                  style={{
                    borderColor: "var(--color-mkt-border)",
                    backgroundColor: "var(--color-mkt-light)",
                  }}
                  placeholder="เล่าให้เราฟังคร่าวๆ ว่าตอนนี้ทีมคุณจัดการงานกันอย่างไร และอยากให้ NexAgency ช่วยด้านไหน"
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-xl active:scale-[0.98]"
                style={{ backgroundColor: "var(--color-mkt-cta)" }}
              >
                ส่งข้อความหาเรา
                <ArrowRight className="h-4 w-4" />
              </button>

              <p className="mt-2 text-xs" style={{ color: "var(--color-mkt-caption)" }}>
                เรายังไม่เก็บข้อมูลบัตรเครดิตในขั้นตอนนี้ และจะติดต่อกลับภายใน 1–2 วันทำการ
              </p>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}

