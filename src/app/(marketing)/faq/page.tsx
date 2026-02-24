import Link from "next/link";
import { HelpCircle } from "lucide-react";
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

const faqs = [
  {
    q: "ทดลองใช้ฟรีได้อย่างไร?",
    a: "สมัครใช้งานได้ทันทีจากหน้าเว็บ โดยไม่ต้องผูกบัตรเครดิต ระบบจะเปิดให้ทดลองใช้แผน Pro ครบทุกฟีเจอร์ในช่วงทดลองใช้",
  },
  {
    q: "NexAgency เหมาะกับเอเจนซี่ประเภทไหนบ้าง?",
    a: "เหมาะกับ Creative / Digital / Media / Production House และ In-house marketing team ที่ต้องการจัดการโปรเจค ลูกค้า และแคมเปญในระบบเดียว",
  },
  {
    q: "ถ้าไม่ได้เก่งด้านเทคโนโลยี ทีมจะใช้เป็นไหม?",
    a: "UI ถูกออกแบบมาสำหรับ AE, ครีเอทีฟ และ Media Buyer โดยเฉพาะ พร้อม onboarding และ video walkthrough ให้ทีมเริ่มใช้ได้ภายในหนึ่งวัน",
  },
  {
    q: "ข้อมูลลูกค้าและแคมเปญปลอดภัยแค่ไหน?",
    a: "เราเก็บข้อมูลบนโครงสร้างพื้นฐานที่ปลอดภัย มีการเข้ารหัสระหว่างส่งและจัดเก็บ พร้อมสิทธิ์การเข้าถึงที่กำหนดได้ตามบทบาทของทีม",
  },
  {
    q: "เชื่อมต่อกับ Facebook / Google / TikTok / LINE ได้ไหม?",
    a: "สามารถเชื่อมต่อบัญชีโฆษณาและโซเชียลหลักได้โดยตรง เพื่อดึงข้อมูลแคมเปญและโพสต์เข้ามาใช้ใน Dashboard ของ NexAgency",
  },
  {
    q: "ถ้าทีมโตขึ้นสามารถอัปเกรดแพ็คเกจได้ไหม?",
    a: "สามารถอัปเกรดจาก Starter ไป Pro หรือ Enterprise ได้ทุกเมื่อ โดยข้อมูลเดิมทั้งหมดจะถูกเก็บไว้เหมือนเดิม",
  },
] as const;

export default function FAQPage() {
  return (
    <main
      className="py-16 sm:py-20"
      style={{
        background:
          "radial-gradient(circle at top, rgba(129,140,248,0.12), transparent 55%), var(--color-mkt-light)",
      }}
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <SectionLabel>คำถามที่พบบ่อย</SectionLabel>
          <h1 className="font-heading text-mkt-h1 font-mkt-heading sm:text-mkt-h2" style={{ color: "var(--color-mkt-heading)" }}>
            FAQ เกี่ยวกับ NexAgency
          </h1>
          <p
            className="mx-auto mt-4 max-w-2xl text-mkt-body font-mkt-body"
            style={{ color: "var(--color-mkt-body)" }}
          >
            รวมคำถามที่ลูกค้าถามบ่อยเกี่ยวกับการเริ่มใช้งาน ฟีเจอร์ และความปลอดภัยของระบบ
          </p>
        </div>

        <ul className="mt-10 space-y-4">
          {faqs.map((faq) => (
            <li
              key={faq.q}
              className="rounded-xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              style={{ borderColor: "var(--color-mkt-border)" }}
            >
              <div className="flex gap-3">
                <HelpCircle
                  className="mt-0.5 h-5 w-5 shrink-0"
                  style={{ color: "var(--color-mkt-cta)" }}
                />
                <div>
                  <p className="font-semibold" style={{ color: "var(--color-mkt-heading)" }}>
                    {faq.q}
                  </p>
                  <p className="mt-1 text-sm" style={{ color: "var(--color-mkt-body)" }}>
                    {faq.a}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-center text-sm" style={{ color: "var(--color-mkt-caption)" }}>
          ยังมีคำถามอยู่ไหม?{" "}
          <Link
            href="/contact"
            className="font-semibold hover:underline"
            style={{ color: "var(--color-mkt-cta)" }}
          >
            พูดคุยกับทีมของเราได้เลย
          </Link>
        </p>
      </div>
    </main>
  );
}

