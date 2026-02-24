# NexAgency — เครื่องมือ ภาษา และไลบรารี่ที่จำเป็น

เอกสารนี้อธิบาย **Tech Stack** ที่แนะนำสำหรับพัฒนา NexAgency (Frontend ก่อน + Mock Data) และเตรียมไว้สำหรับต่อ Backend ในระยะหลัง

---

## สรุปภาพรวม

| หมวด | เลือกใช้ | หมายเหตุ |
|------|----------|----------|
| **ภาษา** | TypeScript, HTML, CSS | type-safe รองรับโครงใหญ่ |
| **Framework** | Next.js (App Router) | SEO, routing, API routes ภายหลัง |
| **Styling** | Tailwind CSS + CSS Variables | ตรงกับ Design Tokens (Light/Dark) |
| **UI Components** | shadcn/ui (Radix + Tailwind) | ปรับ theme ได้, มี Accessibility |
| **State** | Zustand + React Context | Mock data + theme; หลังต่อ API ใช้ TanStack Query |
| **Forms** | React Hook Form + Zod | validation ง่าย รองรับฟอร์มยาว |
| **Table** | TanStack Table | sort, filter, pagination ยืดหยุ่น |
| **Charts** | Recharts | Dashboard, Report |
| **Drag & Drop** | @dnd-kit | Kanban, Pipeline, Calendar ลากวาง |
| **Animation** | Framer Motion | ตรงกับแนวทาง duration/easing ที่กำหนด |
| **Icons** | Lucide React | สอดคล้องกับ shadcn |
| **Date/Time** | date-fns | เล็ก อ่านง่าย ไม่ต้อง moment |

---

# 1. ภาษา (Languages)

| ภาษา | ใช้กับ | เหตุผล |
|------|--------|--------|
| **TypeScript** | Frontend ทั้งหมด (components, hooks, utils, mock data types) | โปรเจกต์ใหญ่ type ช่วยลด bug และ refactor ปลอดภัย |
| **HTML** | JSX/TSX (ใน React) | ไม่เขียน HTML แยก |
| **CSS** | ผ่าน Tailwind + CSS Variables (theme) | ไม่เขียน CSS file แยกมาก ยกเว้น global/theme |
| **JSON** | Mock data, config | เก็บข้อมูลตัวอย่างใน `/data` หรือ `/mocks` |

**ไม่ใช้ใน Phase 1:** Backend (ถ้าทำภายหลังอาจใช้ Node.js/TypeScript หรือตามทีม)

---

# 2. Framework & Build

| เครื่องมือ | เวอร์ชันแนะนำ | ใช้ทำอะไร |
|------------|----------------|-----------|
| **Next.js** | 14.x (App Router) | React framework: routing ตาม folder, SEO หน้า Landing, ภายหลังเพิ่ม API routes ได้ |
| **React** | 18.x | UI components |
| **Node.js** | 18 LTS ขึ้นไป | รัน `next dev` / build |

**ทางเลือก:** ถ้าทีมไม่ใช้ Next อาจใช้ **Vite + React Router** — ได้แอป SPA เร็ว แต่ไม่มี SSR สำหรับ Landing (ถ้าต้องการ SEO มากต้องจัดหาเอง)

---

# 3. Styling & Theme (Light/Dark)

| เครื่องมือ | ใช้ทำอะไร |
|------------|-----------|
| **Tailwind CSS** | utility class สำหรับ layout, spacing, typography, responsive |
| **CSS Variables** | เก็บ Design Tokens (สี, duration, easing) — สลับ Light/Dark โดยเปลี่ยนค่าตัวแปร |
| **tailwindcss-animate** (หรือ plugin) | transition, animation duration ที่กำหนดใน UX doc |

การตั้งค่า:
- กำหนดสีใน `tailwind.config` ให้อ้างอิง `var(--color-*)` จาก theme
- ไฟล์ theme หนึ่งไฟล์ (เช่น `theme.css` หรือ `globals.css`) มี `[data-theme="light"]` / `[data-theme="dark"]` กำหนดค่าตัวแปร
- Component ใช้ class เช่น `bg-[var(--color-bg-main)]` หรือ extend Tailwind ด้วย token

---

# 4. UI Component Library

| เลือกใช้ | เหตุผล |
|----------|--------|
| **shadcn/ui** | ไม่ใช่ npm package แบบดำ — copy component เข้าโปรเจกต์แล้วแก้ได้ ใช้ Radix UI (accessibility) + Tailwind ตรงกับ Design Tokens และรองรับ dark mode อย่างเป็นทางการ |

Component ที่มีใน shadcn และตรงกับแผน UI:
- Button, Input, Select, Checkbox, Radio, Switch, Label
- Card, Table (พื้นฐาน), Badge, Avatar
- Dialog (Modal), Drawer, Dropdown Menu, Popover, Tabs
- Toast (Sonner), Alert, Skeleton
- Calendar, Date Picker (ร่วมกับ react-day-picker)

**ต้องทำเองหรือหาช่วยเพิ่ม:** Kanban, Gantt, Proofing canvas, Pipeline board, Signature pad, Rule builder, Heatmap — ใช้ Radix/shadcn เป็นฐานแล้วประกอบเอง

---

# 5. State Management

| กรณีใช้ | เครื่องมือ | ใช้ทำอะไร |
|---------|------------|-----------|
| **Theme (Light/Dark)** | React Context หรือ Zustand | เก็บ `theme` และตั้ง `data-theme` ที่ root |
| **Mock data / App state** | Zustand (หรือ Context ถ้าไม่ซับซ้อน) | เก็บ list โปรเจค, task, user ฯลฯ จำลองการเปลี่ยน state |
| **ฟอร์ม** | React Hook Form | state ภายในฟอร์ม ไม่ต้องเก็บใน global |
| **หลังต่อ API** | TanStack Query (React Query) | cache, loading, refetch สำหรับ server state |

แนะนำ: เริ่มด้วย **Zustand** หนึ่ง store (หรือแยกเป็น `useThemeStore`, `useMockDataStore`) สำหรับ Phase 1 แล้วค่อยแยก server state ด้วย TanStack Query ตอนมี API

---

# 6. Forms & Validation

| เครื่องมือ | ใช้ทำอะไร |
|------------|-----------|
| **React Hook Form** | ควบคุม input, ลด re-render, ใช้กับ component จาก shadcn ได้ |
| **Zod** | สร้าง schema validation ใช้กับ RHF ผ่าน `@hookform/resolvers/zod` — type inference ได้จาก schema |

ใช้กับ: Login, Sign up, สร้าง/แก้ Project, Task, Client, Quotation, Invoice ฯลฯ

---

# 7. ตารางข้อมูล (Table)

| เครื่องมือ | ใช้ทำอะไร |
|------------|-----------|
| **TanStack Table (React Table v8)** | headless table: sort, filter, pagination, column visibility, ใช้กับ design ของเราเอง (Tailwind/shadcn) |

ใช้กับ: User list, Project list, Order Hub, Invoice list, Client list, Product list ฯลฯ

---

# 8. กราฟ & Chart

| เครื่องมือ | ใช้ทำอะไร |
|------------|-----------|
| **Recharts** | Line, Bar, Area, Pie — ใช้ใน Dashboard, Report, Ads performance |

ถ้าต้องการ Heatmap (Workload): อาจใช้ Recharts หรือเขียน grid เองด้วย CSS/SVG ตามข้อมูล

---

# 9. Drag and Drop

| เครื่องมือ | ใช้ทำอะไร |
|------------|-----------|
| **@dnd-kit/core** (+ @dnd-kit/sortable, @dnd-kit/utilities) | Kanban (ลากการ์ดข้ามคอลัมน์), Pipeline (ลาก Lead), รายการ sort ได้ — รองรับ keyboard และ accessibility |

ใช้กับ: Kanban Board, Pipeline Board, ลำดับใน Content Calendar (ถ้าลากเปลี่ยนวัน)

---

# 10. Calendar & Gantt

| ความต้องการ | เครื่องมือทางเลือก |
|-------------|---------------------|
| **Calendar View** (เดือน/สัปดาห์, event block) | **react-big-calendar** หรือ **FullCalendar** (มี license สำหรับ commercial ตรวจดู) หรือทำ custom กับ date-fns |
| **Gantt Chart** (timeline, dependency) | **frappe-gantt** (ฟรี), **dhtmlx-gantt** (มีค่าใช้จ่าย), หรือทำ custom กับ SVG/HTML + date-fns |

แนะนำ: เริ่มด้วย react-big-calendar สำหรับ Calendar; Gantt ถ้าต้องการฟรีและควบคุมได้มากใช้ frappe-gantt หรือ custom

---

# 11. Animation

| เครื่องมือ | ใช้ทำอะไร |
|------------|-----------|
| **Framer Motion** | เปิด/ปิด Modal, Drawer, หน้าเปลี่ยน, list stagger, ปุ่ม hover/ tap — ใช้ duration/easing ตามที่กำหนดใน UX doc |

ใช้กับ: ตามรายการใน `UX-UI-and-Branding.md` (Modal, Toast, Tab, Kanban ลากวาง feedback ฯลฯ)

---

# 12. Icons & Date/Time

| เครื่องมือ | ใช้ทำอะไร |
|------------|-----------|
| **Lucide React** | ไอคอนทั้งแอป — สอดคล้องกับ shadcn |
| **date-fns** | format วันที่, คำนวณช่วง, เปรียบเทียบ — ใช้กับ Calendar, Gantt, DatePicker, Invoice due date ฯลฯ |

---

# 13. ฟีเจอร์เฉพาะ (ไลบรารี่เพิ่มตามความจำเป็น)

| ฟีเจอร์ | ทางเลือก |
|---------|----------|
| **Rich Text Editor** | **Tiptap** (ใช้ได้กับ React, แก้ style ตาม design ได้) |
| **File Upload** | **react-dropzone** หรือ input file + preview เอง |
| **Crop/Resize ภาพ** | **react-image-crop** หรือ **Cropper.js** (Composer ratio 1:1, 4:5, 9:16) |
| **Signature (Digital)** | **react-signature-canvas** หรือ library เซ็นแบบวาด |
| **PDF สร้าง/แสดง** | หลังต่อ API อาจใช้ **react-pdf** แสดง, สร้าง PDF ฝั่ง server (เช่น Puppeteer, jsPDF ฝั่ง client ถ้าต้องการ) |
| **Video player + timestamp** | **video.js** หรือ native `<video>` + ref สำหรับ Proofing comment ที่วินาที |

---

# 14. Dev Tools & Package Manager

| เครื่องมือ | ใช้ทำอะไร |
|------------|-----------|
| **pnpm** (หรือ npm/yarn) | ติดตั้ง package — pnpm เร็วและประหยัด disk |
| **ESLint** | ตรวจ code style และ best practice |
| **Prettier** | จัดรูปแบบ code ให้สม่ำเสมอ |
| **Git** | version control |

แนะนำให้มี:
- `eslint-config-next` (ถ้าใช้ Next.js) หรือ eslint-config สำหรับ React+TypeScript
- Prettier config ให้สอดคล้องกับ ESLint

---

# 15. รายการ Package สรุป (ติดตั้งเมื่อเริ่มโปรเจกต์)

```text
# Core
next
react
react-dom
typescript

# Styling & Theme
tailwindcss
tailwindcss-animate
# theme ใช้ CSS variables ใน globals.css

# UI (shadcn จะเพิ่มตาม component ที่ใช้)
# ตัวอย่างหลัง init shadcn: class-variance-authority, clsx, tailwind-merge, @radix-ui/*, lucide-react

# State & Data
zustand
@tanstack/react-query   # เตรียมไว้ตอนมี API

# Forms
react-hook-form
@hookform/resolvers
zod

# Table
@tanstack/react-table

# Charts
recharts

# Drag and Drop
@dnd-kit/core
@dnd-kit/sortable
@dnd-kit/utilities

# Calendar (เลือกหนึ่ง)
react-big-calendar
# หรือ fullcalendar + react

# Animation
framer-motion

# Utils
date-fns
```

เพิ่มตามความจำเป็นเมื่อทำฟีเจอร์นั้น:
- **Gantt:** frappe-gantt หรือ custom
- **Rich text:** @tiptap/react + extensions
- **File upload:** react-dropzone
- **Crop:** react-image-crop
- **Signature:** react-signature-canvas
- **Video:** ใช้ native หรือ video.js

---

# 16. โครงสร้างโฟลเดอร์แนะนำ (สั้นๆ)

```text
src/
  app/                 # Next.js App Router (routes, layout)
  components/
    ui/                # shadcn + component พื้นฐาน (Button, Input, Card...)
    layout/            # AppShell, Sidebar, Header
    features/          # กลุ่มตาม feature (projects, crm, ads...)
  hooks/
  stores/              # Zustand stores (theme, mock data)
  lib/                 # utils, api client (ภายหลัง), constants
  types/               # TypeScript types/interfaces
  mocks/ หรือ data/    # ข้อมูล mock (JSON หรือ .ts)
  styles/              # globals.css, theme variables
public/
```

---

# 17. ขั้นตอนต่อไป

1. **สร้างโปรเจกต์:** `pnpm create next-app` (เลือก TypeScript, Tailwind, App Router) แล้วตั้งค่า theme (CSS variables สำหรับ Light/Dark)
2. **ติดตั้ง shadcn/ui:** ตาม [docs](https://ui.shadcn.com/) แล้วเพิ่ม component ที่ใช้บ่อย (Button, Input, Card, Dialog, Toast...)
3. **เพิ่ม package ตามหมวด:** Zustand, React Hook Form, Zod, TanStack Table, Recharts, @dnd-kit, Framer Motion, date-fns, Lucide
4. **สร้าง Design Tokens:** ใส่ค่าสีและ duration/easing ลงใน CSS variables ตาม `UX-UI-and-Branding.md`
5. **ทำ Layout + หน้าแรก:** AppShell, Sidebar, Header, หน้า Dashboard พื้นฐาน + mock data

ถ้าต้องการให้ช่วย **เขียนคำสั่งสร้างโปรเจกต์และไฟล์ config เริ่มต้น** (รวม theme Light/Dark) บอกได้เลยครับ
