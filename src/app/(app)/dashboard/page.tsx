import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
      <p className="text-muted-foreground">
        ยินดีต้อนรับสู่ NexAgency — เริ่มจาก UI + Mock Data ก่อน ตามด้วย UX/Theme และ Backend ภายหลัง
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { label: "โปรเจคทั้งหมด", value: "—", sub: "Mock" },
          { label: "งานรอดำเนินการ", value: "—", sub: "Mock" },
          { label: "ลูกค้า", value: "—", sub: "Mock" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-border bg-card p-4 shadow-card transition-shadow duration-normal hover:shadow-md"
          >
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="mt-1 text-2xl font-semibold text-foreground">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.sub}</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        <Link href="/" className="text-accent hover:underline">
          ← กลับหน้าแรก
        </Link>
      </p>
    </div>
  );
}
