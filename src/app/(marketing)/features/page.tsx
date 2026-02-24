import Link from "next/link";
import { LayoutGrid, Users, Share2, DollarSign, Sparkles, Workflow } from "lucide-react";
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

const sections = [
  {
    id: "projects",
    icon: LayoutGrid,
    label: "Projects",
    title: "โปรเจค & งานที่ชัดเจนสำหรับทั้งทีม",
    description:
      "รวมทุกงานของเอเจนซี่ไว้ในที่เดียว มองเห็นภาพรวมทั้งโปรเจค แคมเปญ และงานย่อย พร้อมเดดไลน์ที่ชัดเจน",
    bullets: [
      "มุมมอง Kanban / List / Calendar",
      "Template โปรเจคสำหรับประเภทงานยอดนิยม",
      "Assign งานให้ทีม / ฟรีแลนซ์ / ลูกค้า",
      "แจ้งเตือนเดดไลน์อัตโนมัติ",
    ],
  },
  {
    id: "crm",
    icon: Users,
    label: "CRM",
    title: "CRM สำหรับเอเจนซี่โดยเฉพาะ",
    description:
      "ติดตามลีด ลูกค้า และดีลทั้งหมด ตั้งแต่ brief แรก ไปจนถึงใบเสนอราคาและปิดดีลในที่เดียว",
    bullets: [
      "Pipeline visual สำหรับลีดและดีล",
      "เก็บประวัติการคุยและไฟล์ทุกอย่างในที่เดียว",
      "สร้างใบเสนอราคาและส่งให้ลูกค้าอนุมัติ",
      "ดูมูลค่าดีลที่คาดว่าจะปิดได้ในแต่ละเดือน",
    ],
  },
  {
    id: "social",
    icon: Share2,
    label: "Social & Campaigns",
    title: "วางแผนคอนเทนต์และ Ads จากหน้าจอเดียว",
    description:
      "วางคิวโพสต์คอนเทนต์ และเชื่อมแคมเปญโฆษณาจากหลายแพลตฟอร์มมาอยู่ในมุมมองเดียว เหมาะกับทีม Social & Performance",
    bullets: [
      "Content calendar สำหรับ Facebook, IG, TikTok, LINE ฯลฯ",
      "เก็บ brief / mock / comment ของแต่ละโพสต์",
      "ดูงบและผลลัพธ์ Ads รวมทุกแพลตฟอร์ม",
      "แจ้งเตือนโพสต์/แคมเปญที่ใกล้จบงบ",
    ],
  },
  {
    id: "finance",
    icon: DollarSign,
    label: "Finance",
    title: "เห็นกำไรจริงต่อโปรเจคแบบ Real-time",
    description:
      "รู้ว่าทุกโปรเจคกำไรหรือขาดทุนแค่ไหน ด้วยต้นทุน Man-hour, งบ Ads และค่าใช้จ่ายอื่นๆ ที่ผูกกับโปรเจคโดยตรง",
    bullets: [
      "บันทึกต้นทุน Man-hour ต่อคนต่อโปรเจค",
      "ออก Invoice และใบเสร็จจากระบบเดียว",
      "Dashboard กำไร/ขาดทุนต่อโปรเจคและลูกค้า",
      "รองรับหลายสกุลเงินและภาษี",
    ],
  },
  {
    id: "automation",
    icon: Workflow,
    label: "Automation",
    title: "ลดงานซ้ำๆ ด้วย Automation ง่ายๆ",
    description:
      "กำหนดกฎง่ายๆ เช่น เมื่อ status เปลี่ยน, งบใกล้เต็ม หรือเดดไลน์ใกล้ถึง ให้ระบบส่งแจ้งเตือนหรือสร้างงานใหม่อัตโนมัติ",
    bullets: [
      "Trigger จากสถานะงาน / วันเวลา / งบประมาณ",
      "ส่ง notification ให้คนที่เกี่ยวข้องเท่านั้น",
      "สร้าง task/ checklist อัตโนมัติจาก Template",
      "Log กิจกรรมชัดเจนว่า Automation ทำอะไรบ้าง",
    ],
  },
] as const;

export default function FeaturesPage() {
  return (
    <main
      className="py-16 sm:py-20"
      style={{
        background:
          "radial-gradient(circle at top left, rgba(129,140,248,0.12), transparent 55%), var(--color-mkt-light)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center">
          <SectionLabel>ฟีเจอร์</SectionLabel>
          <h1 className="font-heading text-mkt-h1 font-mkt-heading sm:text-mkt-h2" style={{ color: "var(--color-mkt-heading)" }}>
            ฟีเจอร์หลักของ NexAgency
          </h1>
          <p
            className="mx-auto mt-4 max-w-2xl text-mkt-body font-mkt-body"
            style={{ color: "var(--color-mkt-body)" }}
          >
            รวมทุกอย่างที่เอเจนซี่ต้องใช้ในระบบเดียว ตั้งแต่โปรเจค CRM โซเชียล แคมเปญโฆษณา ไปจนถึงการเงินและ Automation
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border px-3 py-1 text-xs font-semibold transition-colors hover:bg-mkt-cta/5"
                style={{ borderColor: "var(--color-mkt-border)", color: "var(--color-mkt-caption)" }}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Sections */}
        <div className="mt-12 space-y-14">
          {sections.map((s, idx) => {
            const Icon = s.icon;
            const reversed = idx % 2 === 1;
            return (
              <section
                key={s.id}
                id={s.id}
                className="grid gap-8 lg:grid-cols-2 lg:items-center"
                aria-labelledby={`${s.id}-title`}
              >
                <div className={reversed ? "lg:order-2" : ""}>
                  <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-medium shadow-sm">
                    <Icon className="h-4 w-4" style={{ color: "var(--color-mkt-cta)" }} />
                    <span style={{ color: "var(--color-mkt-caption)" }}>{s.label}</span>
                  </div>
                  <h2
                    id={`${s.id}-title`}
                    className="mt-3 font-heading text-mkt-h2 font-mkt-heading text-lg sm:text-xl"
                    style={{ color: "var(--color-mkt-heading)" }}
                  >
                    {s.title}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base" style={{ color: "var(--color-mkt-body)" }}>
                    {s.description}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--color-mkt-cta)" }} />
                        <span style={{ color: "var(--color-mkt-body)" }}>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Mock card / preview */}
                <div className={reversed ? "lg:order-1" : ""}>
                  <div
                    className="relative overflow-hidden rounded-2xl border bg-white/80 p-5 shadow-sm backdrop-blur"
                    style={{ borderColor: "var(--color-mkt-border)" }}
                  >
                    <div className="mb-3 flex items-center justify-between text-xs">
                      <span className="font-semibold" style={{ color: "var(--color-mkt-heading)" }}>
                        ตัวอย่างหน้าจอ
                      </span>
                      <span style={{ color: "var(--color-mkt-caption)" }}>NexAgency · {s.label}</span>
                    </div>
                    <div className="h-40 rounded-xl bg-gradient-to-br from-indigo-50 via-slate-50 to-sky-50 border border-dashed" style={{ borderColor: "var(--color-mkt-border)" }} />
                    <p className="mt-3 text-[11px]" style={{ color: "var(--color-mkt-caption)" }}>
                      ภาพประกอบ UI ตัวอย่างของโมดูล {s.label} — สามารถปรับให้เข้ากับ workflow ของแต่ละเอเจนซี่ได้
                    </p>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold transition-colors hover:bg-mkt-cta/5"
            style={{ borderColor: "var(--color-mkt-border)", color: "var(--color-mkt-heading)" }}
          >
            ดูแพ็คเกจและราคา
          </Link>
        </div>
      </div>
    </main>
  );
}
