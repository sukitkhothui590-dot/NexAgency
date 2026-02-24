# NexAgency

The Ultimate Agency ERP & SaaS Platform — Frontend first with Mock Data.

## วิธีรัน

```bash
# ติดตั้ง dependencies (ครั้งแรก)
npm install

# รันโหมดพัฒนา
npm run dev
```

เปิดเบราว์เซอร์ที่ [http://localhost:3000](http://localhost:3000)

## โครงสร้าง

- `docs/` — แผน UI, UX/สี, Tech Stack
- `src/app/` — หน้าและ layout (Next.js App Router)
- `src/components/` — UI components และ Layout (AppShell, Sidebar, Header)
- `src/stores/` — state (Zustand, เช่น theme)
- `src/lib/` — utils
- `src/types/` — TypeScript types
- `src/mocks/` — ข้อมูล mock

## Theme

รองรับ **Light** และ **Dark** — สลับได้จากปุ่มมุมขวาบน (ไอคอนพระจันทร์/ดวงอาทิตย์) ค่าจะถูกเก็บใน localStorage

## สคริปต์

- `npm run dev` — development server
- `npm run build` — build สำหรับ production
- `npm run start` — รันหลัง build
- `npm run lint` — ตรวจ ESLint
