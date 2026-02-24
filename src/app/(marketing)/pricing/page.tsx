import Link from "next/link";
import { CheckCircle2, Minus, HelpCircle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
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

const plans = [
  {
    name: "Starter",
    price: "฿990",
    period: "/ทีม /เดือน",
    tagline: "ทีมเล็ก 3–10 คน เริ่มจัดการงานให้เป็นระบบ",
    highlight: false,
    cta: "เริ่มด้วย Starter",
    features: [
      "โปรเจค & งานพื้นฐาน",
      "ปฏิทินงานและเดดไลน์",
      "Client portal พื้นฐาน",
      "รายงานสรุปแบบมาตรฐาน",
    ],
  },
  {
    name: "Pro",
    price: "฿2,990",
    period: "/ทีม /เดือน",
    tagline: "เอเจนซี่ส่วนใหญ่เลือกแผนนี้ ครบทุกโมดูลหลัก",
    highlight: true,
    cta: "แผนแนะนำสำหรับเอเจนซี่",
    features: [
      "ทุกอย่างใน Starter",
      "โมดูลโซเชียล & แคมเปญโฆษณา",
      "CRM & ใบเสนอราคา / Invoice",
      "Time tracking & ต้นทุน Man-hour",
      "รายงาน One-Click ส่งลูกค้า",
    ],
  },
  {
    name: "Enterprise",
    price: "ปรึกษาทีมขาย",
    period: "",
    tagline: "ทีมใหญ่หรือมี workflow เฉพาะต่อเชื่อมระบบเดิม",
    highlight: false,
    cta: "พูดคุยกับทีมขาย",
    features: [
      "ทุกอย่างใน Pro",
      "Single Sign-On (SSO)",
      "สิทธิ์การเข้าถึงแบบละเอียด",
      "Custom fields & workflow",
      "SLA และ onboarding ทีมงาน",
    ],
  },
] as const;

const comparisonRows = [
  {
    label: "จำนวนผู้ใช้ที่แนะนำ",
    starter: "ถึง ~10 คน",
    pro: "ถึง ~40 คน",
    enterprise: "ไม่จำกัด*",
  },
  {
    label: "โมดูลโปรเจค & งาน",
    starter: true,
    pro: true,
    enterprise: true,
  },
  {
    label: "โซเชียล & แคมเปญโฆษณา",
    starter: false,
    pro: true,
    enterprise: true,
  },
  {
    label: "CRM & การเงิน (ใบเสนอราคา / Invoice)",
    starter: false,
    pro: true,
    enterprise: true,
  },
  {
    label: "Time tracking & ต้นทุน Man-hour",
    starter: false,
    pro: true,
    enterprise: true,
  },
  {
    label: "API & Integrations ขั้นสูง",
    starter: false,
    pro: "จำกัด",
    enterprise: "เต็มรูปแบบ",
  },
] as const;

export default function PricingPage() {
  return (
    <main
      className="py-16 sm:py-20"
      style={{
        background:
          "radial-gradient(circle at top, rgba(129,140,248,0.12), transparent 55%), var(--color-mkt-light)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <SectionLabel>ราคา</SectionLabel>
          <h1 className="font-heading text-mkt-h1 font-mkt-heading sm:text-mkt-h2" style={{ color: "var(--color-mkt-heading)" }}>
            เลือกแพ็คเกจที่เหมาะกับทีมของคุณ
          </h1>
          <p
            className="mx-auto mt-4 max-w-2xl text-mkt-body font-mkt-body"
            style={{ color: "var(--color-mkt-body)" }}
          >
            เริ่มจากแผนที่ตรงกับทีมตอนนี้ แล้วปรับขยายเมื่อเอเจนซี่โตขึ้น ทุกแพ็คเกจเริ่มต้นด้วยการทดลองใช้ฟรี
          </p>
        </div>

        {/* Plan cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {plans.map((plan) => (
            <section
              key={plan.name}
              aria-label={plan.name}
              className={cn(
                "relative flex h-full flex-col rounded-2xl border bg-white p-6 text-left shadow-sm transition-all duration-300",
                "hover:-translate-y-1 hover:shadow-lg",
                plan.highlight && "border-mkt-cta-bright"
              )}
            >
              {plan.highlight && (
                <span
                  className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-0.5 text-xs font-semibold text-white shadow-md"
                  style={{ backgroundColor: "var(--color-mkt-cta)" }}
                >
                  แนะนำ
                </span>
              )}
              <h2 className="font-heading text-xl font-bold" style={{ color: "var(--color-mkt-heading)" }}>
                {plan.name}
              </h2>
              <p className="mt-1 text-sm" style={{ color: "var(--color-mkt-caption)" }}>
                {plan.tagline}
              </p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold" style={{ color: "var(--color-mkt-heading)" }}>
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-sm font-medium" style={{ color: "var(--color-mkt-caption)" }}>
                    {plan.period}
                  </span>
                )}
              </div>

              <ul className="mt-4 space-y-2 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-500" />
                    <span style={{ color: "var(--color-mkt-body)" }}>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex-1" />
              <Link
                href="/signup"
                className={cn(
                  "mt-4 inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition-all",
                  plan.highlight
                    ? "btn-shine text-white shadow"
                    : "border text-mkt-caption hover:bg-mkt-cta/5"
                )}
                style={
                  plan.highlight
                    ? { backgroundColor: "var(--color-mkt-cta)" }
                    : { borderColor: "var(--color-mkt-border)", color: "var(--color-mkt-heading)" }
                }
              >
                {plan.cta}
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </section>
          ))}
        </div>

        {/* Comparison table */}
        <section className="mt-16 rounded-2xl border bg-white/60 p-6 shadow-sm backdrop-blur">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold" style={{ color: "var(--color-mkt-heading)" }}>
                เปรียบเทียบแผนคร่าวๆ
              </p>
              <p className="text-xs" style={{ color: "var(--color-mkt-caption)" }}>
                รายละเอียดเต็มดูได้ในหน้าเปรียบเทียบราคา
              </p>
            </div>
            <Link
              href="/pricing/details"
              className="hidden items-center gap-1 text-xs font-semibold sm:inline-flex"
              style={{ color: "var(--color-mkt-cta)" }}
            >
              ดูรายละเอียดทั้งหมด
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-left text-xs">
              <thead>
                <tr>
                  <th className="py-2 pr-4" />
                  {plans.map((p) => (
                    <th key={p.name} className="py-2 px-4 text-sm font-semibold" style={{ color: "var(--color-mkt-heading)" }}>
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="border-t" style={{ borderColor: "var(--color-mkt-border)" }}>
                    <td className="py-3 pr-4 align-top" style={{ color: "var(--color-mkt-body)" }}>
                      {row.label}
                    </td>
                    {plans.map((p) => {
                      const key = p.name.toLowerCase() as "starter" | "pro" | "enterprise";
                      const value = (row as any)[key];
                      const isBool = typeof value === "boolean";
                      return (
                        <td key={p.name} className="py-3 px-4 align-top">
                          {isBool ? (
                            value ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                            ) : (
                              <Minus className="h-4 w-4 text-slate-300" />
                            )
                          ) : (
                            <span style={{ color: "var(--color-mkt-caption)" }}>{value}</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 flex items-center gap-1 text-[11px]" style={{ color: "var(--color-mkt-caption)" }}>
            <HelpCircle className="h-3.5 w-3.5" />
            สามารถปรับจำนวนผู้ใช้ / module เพิ่มเติมได้ในดีล Enterprise
          </p>
        </section>
      </div>
    </main>
  );
}

