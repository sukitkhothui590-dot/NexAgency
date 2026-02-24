"use client";

import Link from "next/link";
import { LayoutGrid, Mail, MapPin, Phone } from "lucide-react";
import { IntegrationIcon } from "@/components/landing/integration-icons";

// ——— ข้อมูลฟุตเตอร์ (จัดเต็ม) ———
const productLinks = [
  { label: "ฟีเจอร์ทั้งหมด", href: "/features" },
  { label: "ราคา & แพ็กเกจ", href: "/pricing" },
  { label: "โปรเจค & งาน", href: "/features#projects" },
  { label: "CRM & ลูกค้า", href: "/features#crm" },
  { label: "โฆษณา & Ads", href: "/features#ads" },
  { label: "โซเชียล & คอนเทนต์", href: "/features#social" },
  { label: "การเงิน & Invoicing", href: "/features#finance" },
  { label: "อินทิเกรชัน", href: "/#integrations" },
];

const companyLinks = [
  { label: "เกี่ยวกับ NexAgency", href: "/about" },
  { label: "รีวิวจากลูกค้า", href: "/testimonials" },
  { label: "บล็อก & อัปเดต", href: "/blog" },
  { label: "ติดต่อเรา", href: "/contact" },
  { label: "ร่วมงานกับเรา", href: "/careers" },
  { label: "พาร์ทเนอร์", href: "/partners" },
];

const resourceLinks = [
  { label: "คำถามที่พบบ่อย (FAQ)", href: "/faq" },
  { label: "เอกสาร & คู่มือ", href: "/docs" },
  { label: "API สำหรับ Developer", href: "/docs/api" },
  { label: "สถานะระบบ", href: "/status" },
  { label: "ชุมชน", href: "/community" },
  { label: "ช่วยเหลือ", href: "/support" },
];

const legalLinks = [
  { label: "นโยบายความเป็นส่วนตัว", href: "/privacy" },
  { label: "ข้อกำหนดการให้บริการ", href: "/terms" },
  { label: "นโยบายคุกกี้", href: "/cookies" },
  { label: "นโยบายการคืนเงิน", href: "/refund-policy" },
];

const contactInfo = {
  tagline: "พร้อมช่วยเอเจนซี่จัดการงานครบในที่เดียว",
  email: "hello@nexagency.com",
  phone: "+66 2 123 4567",
  address: "123 Sukhumvit Rd., Khlong Toei, Bangkok 10110",
  support: "support@nexagency.com",
};

const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", slug: "facebook" },
  { label: "LINE Official", href: "https://line.me", slug: "line" },
  { label: "LinkedIn", href: "https://linkedin.com", slug: "linkedin" },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-mkt-on-dark">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-sm text-mkt-on-dark-muted transition-colors hover:text-mkt-on-dark hover:underline"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PublicFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-mkt-dark text-mkt-on-dark">
      {/* CTA strip (optional — ดึงดูดก่อนถึงฟุตเตอร์หลัก) */}
      <div className="border-b border-mkt-on-dark/10 bg-mkt-dark-soft/50">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <p className="text-center text-sm text-mkt-on-dark sm:text-left">
              พร้อมเริ่มจัดการเอเจนซี่แบบมืออาชีพ?
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/signup"
                className="rounded-lg bg-mkt-cta-bright px-4 py-2 text-sm font-medium text-mkt-on-dark transition-opacity hover:opacity-90"
              >
                สมัครใช้ฟรี
              </Link>
              <Link
                href="/contact"
                className="rounded-lg border border-mkt-on-dark/30 px-4 py-2 text-sm font-medium text-mkt-on-dark transition-colors hover:bg-mkt-on-dark/10"
              >
                ติดต่อฝ่ายขาย
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* เนื้อหาหลัก — คอลัมน์ + ติดต่อ */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* ซ้าย: Logo + คำอธิบาย + ติดต่อ */}
          <div className="space-y-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-lg font-semibold text-mkt-on-dark hover:opacity-90"
            >
              <LayoutGrid className="h-6 w-6 text-mkt-accent-on-dark" aria-hidden />
              NexAgency
            </Link>
            <p className="text-sm text-mkt-on-dark-muted max-w-md">
              {contactInfo.tagline}
            </p>
            <p className="text-xs text-mkt-on-dark-muted/80 max-w-md">
              The Ultimate Agency ERP & SaaS Platform — จัดการโปรเจค CRM โฆษณา โซเชียล และการเงินในที่เดียว
            </p>
            <div className="space-y-3 pt-2">
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-2 text-sm text-mkt-on-dark-muted transition-colors hover:text-mkt-on-dark"
              >
                <Mail className="h-4 w-4 shrink-0" />
                {contactInfo.email}
              </a>
              <a
                href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-sm text-mkt-on-dark-muted transition-colors hover:text-mkt-on-dark"
              >
                <Phone className="h-4 w-4 shrink-0" />
                {contactInfo.phone}
              </a>
              <p className="flex items-start gap-2 text-sm text-mkt-on-dark-muted">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{contactInfo.address}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-mkt-on-dark/10 text-mkt-on-dark-muted transition-colors hover:bg-mkt-on-dark/20 hover:text-mkt-on-dark"
                  title={s.label}
                  aria-label={s.label}
                >
                  <IntegrationIcon slug={s.slug} size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* ขวา: คอลัมน์ลิงก์ 4 กลุ่ม */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <FooterColumn title="ผลิตภัณฑ์" links={productLinks} />
            <FooterColumn title="บริษัท" links={companyLinks} />
            <FooterColumn title="ทรัพยากร" links={resourceLinks} />
            <FooterColumn title="กฎหมาย" links={legalLinks} />
          </div>
        </div>

        {/* ขอบล่าง: ลิขสิทธิ์ + ลิงก์กฎหมายแนวนอน */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-mkt-on-dark/10 pt-8 sm:flex-row">
          <p className="text-sm text-mkt-on-dark-muted">
            © {year} NexAgency. All rights reserved.
          </p>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-sm">
            {legalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-mkt-on-dark-muted transition-colors hover:text-mkt-on-dark hover:underline"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
