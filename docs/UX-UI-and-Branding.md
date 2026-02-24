# NexAgency — UX/UI & โทนสี (เหมาะกับ Web Agency)

เอกสารนี้ใช้วางแผนว่า **สไตล์ UX/UI** และ **โทนสี** แบบไหนถึงจะเหมาะกับ product ประเภท **Web Agency / SaaS สำหรับเอเจนซี่** — ทั้งลูกค้า (เอเจนซี่) และผู้ใช้ปลายทาง (ทีมครีเอทีฟ, Media Buyer, AE) ต้องรู้สึกว่าใช้แล้ว **น่าเชื่อถือ ใช้งานง่าย และดูทันสมัย**

---

## หลักการออกแบบหลัก (Design Principles)

- **Light & Dark โหมดครบ** — ระบบรองรับทั้งโหมดสว่างและโหมดมืดตั้งแต่แรก **ทั้งสองโหมดต้องดูเป็นมืออาชีพ** และรู้สึกว่าเป็น product เดียวกัน (สีลงตัวทั้งคู่)
- **มิตรต่อผู้ใช้ (User-Friendly)** — ใช้งานง่าย มีคำแนะนำ/empty state ชัด มี feedback ทุก action ลูกเล่นครบแต่ไม่รก
- **Animation ที่ดี** — มี motion ที่ช่วยให้เข้าใจ flow และรู้สึกมีชีวิต (ไม่แข็งกระด้าง) แต่ไม่ยาวหรือรบกวนการทำงาน
- **สีลงตัว** — โทนสีสอดคล้องกันทั้ง Light/Dark ใช้ Accent และ Semantic (success/warning/error) ให้รู้สึกเป็นชุดเดียวกัน

---

## 1. บุคลิกที่เหมาะกับ “Web Agency”

เป้าหมายคือให้รู้สึกว่า:

| คุณค่า | ความหมายใน UI |
|--------|----------------|
| **Professional** | เรียบ มีระบบ ไม่รกตา เหมาะใช้ทำงานจริงทุกวัน — **ทั้ง Light และ Dark ดู pro** |
| **Modern & Clean** | พื้นที่ว่างพอ มี hierarchy ชัด ไม่ใช้เอฟเฟกต์เก่าๆ |
| **Trustworthy** | สีและข้อความไม่หวือหวา ดูมั่นคง เหมาะกับเรื่องเงิน/สัญญา/ลูกค้า |
| **Creative but Organized** | มีจุดเด่นได้ (สี accent, ภาพ) แต่ข้อมูลและเมนูยังจัดเรียงเป็นระเบียบ |
| **Productive** | ข้อมูลเยอะแต่สแกนง่าย มี shortcut, filter, view หลายแบบ (Kanban/Table/Calendar) |
| **Friendly & Polished** | มีลูกเล่นครบ (hover, focus, transition, loading) รู้สึกมีชีวิต ไม่แข็ง |

**ไม่ควร:** ดูเหมือนเว็บเด็กเล่น, สีฉูดฉาดเกินไป, หน้ารกจนหาปุ่มไม่เจอ, ฟอนต์/สไตล์ไม่สม่ำเสมอ, animation ยาวหรือกระตุก

---

## 2. แนวทาง UX/UI ที่เหมาะ

### 2.1 โครงสร้างหน้าจอ (Layout)

- **Sidebar ซ้าย** — เมนูหลักคงที่ (Dashboard, Projects, CRM, Ads, Social, Finance ฯลฯ) แยกกลุ่มชัด มี icon + label
- **Header บน** — Search global, การแจ้งเตือน, โปรไฟล์/ตั้งค่า
- **Content area** — มี Breadcrumb เมื่อเข้าไปลึก (เช่น Projects > [ชื่อโปรเจค] > Tasks)
- **รองรับทั้ง Desktop หลัก และ Tablet** — เอเจนซี่ส่วนใหญ่ทำงานบนจอใหญ่ แต่บางคนเช็คจาก tablet

แนวทางนี้เหมาะกับ **dashboard / ERP** ที่มีหลายโมดูล และลดการสับสนเมื่อสลับระหว่าง Projects, CRM, Ads

### 2.2 ข้อมูลหนาแน่นแต่สแกนง่าย

- ใช้ **Table** ที่มี sort, filter, pagination ชัด
- ใช้ **Card** สำหรับ dashboard และรายการที่ต้องการ highlight (เช่น Project card, Client card)
- **สีสถานะ** (Badge) สม่ำเสมอทั้งระบบ เช่น To Do = เทา, Doing = น้ำเงิน, Done = เขียว, Overdue = แดง
- **Hierarchy ข้อความ:** Heading ชัด, body อ่านง่าย, caption/secondary เบาลง

### 2.3 การโต้ตอบ (Interaction)

- **ปุ่มหลัก (Primary)** ใช้ไม่มาก — หนึ่งพื้นที่หนึ่งจุดเน้น (เช่น “สร้างโปรเจค”, “บันทึก”)
- **ลากวาง** ที่ Kanban, Calendar, Pipeline — ให้ feedback ทันที (เงา, เส้นแบ่ง)
- **Modal/Drawer** สำหรับฟอร์มสั้น; ฟอร์มยาว (เช่น สร้างโปรเจคเต็ม) อาจเป็นหน้าเต็มหรือ Drawer กว้าง
- **Toast/Snackbar** แจ้งผลหลัง action (สำเร็จ/ error) ไม่บังเนื้อหาหลัก

### 2.4 โทนการสื่อสาร (Tone of Voice)

- **ข้อความในระบบ:** สั้น ตรงไปตรงมา เป็นทางการพอสมควร (คุณ/ครับ ได้)
- **ป้ายข้อความ error / validation:** อธิบายให้แก้ได้ทันที (ไม่ใช่แค่ “Error”)
- **Empty state:** บอกว่าต้องทำอะไรต่อ (เช่น “ยังไม่มีโปรเจค — สร้างโปรเจคแรก”)

### 2.5 มิตรต่อผู้ใช้ (User-Friendly) — ลูกเล่นครบ

- **Feedback ทุก action:** กดปุ่ม → มี loading หรือ state เปลี่ยน; บันทึกสำเร็จ → Toast; ลากการ์ด → ดูตำแหน่งปลายทางชัด
- **สถานะชัดเจน:** ปุ่ม disabled มีเหตุผล (tooltip อธิบายได้); ฟอร์มผิด → highlight ช่องที่ผิด + ข้อความช่วยแก้
- **ทางเลือกหลายแบบ:** ดูข้อมูลเป็น Table / Kanban / Calendar ตามถนัด; Filter & Search ใช้ง่าย
- **ช่วยเหลือไม่กดดัน:** Tooltip สำหรับ icon; Empty state มี CTA; Onboarding สั้นหรือข้ามได้
- **Accessibility พื้นฐาน:** Focus ring ชัด, สีไม่พึ่งแค่สีเดียว (มี icon/ข้อความร่วม), คอนทราสต์อ่านง่ายทั้ง Light/Dark

---

## 3. Animation & Motion (ลูกเล่นที่ลงตัว)

Animation ต้อง **ช่วยให้เข้าใจ flow และรู้สึกมีชีวิต** ไม่ยาวจนรอไม่ไหว ไม่กระตุก ใช้ duration และ easing สม่ำเสมอทั้งระบบ

### 3.1 ค่าเวลาและ Easing (ใช้ร่วมกัน)

| Token | ค่า | ใช้กับ |
|-------|-----|--------|
| `duration-fast` | 150ms | Hover, focus, toggle เล็กๆ |
| `duration-normal` | 250ms | ปุ่ม, การ์ด, Modal เปิด/ปิด |
| `duration-slow` | 350–400ms | Drawer, หน้าเปลี่ยน, องค์ประกอบใหญ่ |
| `easing-default` | `cubic-bezier(0.4, 0, 0.2, 1)` | ส่วนใหญ่ |
| `easing-out` | `cubic-bezier(0, 0, 0.2, 1)` | Element เข้ามา (ease out) |
| `easing-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | เปิด/ปิด, scale |

### 3.2 จุดที่ควรมี Animation

| จุด | แนะนำ | หมายเหตุ |
|-----|--------|----------|
| **ปุ่ม** | Hover: เล็กน้อย scale หรือ background ลื่น; Focus: ring ชัด; Click: scale down เล็กน้อย (optional) | ไม่เกิน 150ms |
| **การ์ด / List item** | Hover: ยกเงา + สีพื้นหลังเปลี่ยนนิดหน่อย | 150–200ms |
| **Modal / Drawer** | เปิด: fade in + slide up (หรือ slide from side); ปิด: fade out + slide กลับ | 250–300ms |
| **Dropdown / Popover** | เปิด: fade + scale เล็กน้อย (0.98 → 1); ปิด: fade out | ~200ms |
| **Toast / Snackbar** | เข้ามา: slide จากขอบ + fade; ออก: fade out | 300ms |
| **Tab / Toggle** | Indicator เลื่อนลื่น (หรือ background slide) | 200–250ms |
| **Kanban / Pipeline** | ลากการ์ด: เงา + scale เล็กน้อย; ปล่อย: วางลงนุ่ม (spring หรือ ease-out) | รู้สึก responsive |
| **หน้าเปลี่ยน (Route)** | Fade เล็กน้อย หรือ slide เบาๆ (optional) | 200–300ms ไม่บังการทำงาน |
| **Loading** | Skeleton pulse หรือ spinner ที่ไม่กระพริบแรง | ไม่ใช้แค่ตัวหมุนอย่างเดียวถ้ามีพื้นที่ |
| **รายการยาว (List)** | Stagger เบาๆ ตอนโหลด (item ขึ้นทีละน้อย) — optional | ใช้เฉพาะหน้าหลัก เช่น Dashboard |

### 3.3 สิ่งที่ไม่ควรทำ

- Animation ยาวเกิน 400ms สำหรับ interaction ปกติ (ยกเว้น onboarding)
- การกระตุก (ไม่มี easing หรือใช้ linear ทั้งหมด)
- Motion ที่รบกวนการอ่าน (ข้อความหรือตัวเลขกระโดด)
- ลูกเล่นมากเกินจนหน้ารก

---

## 4. โทนสี — Light & Dark โหมดลงตัว (มืออาชีพทั้งคู่)

ระบบออกแบบให้ **Light และ Dark ใช้ชุดสีที่ลงตัวกัน** — Accent และ Semantic (success/warning/error) เป็นชุดเดียวกันทั้งสองโหมด เพื่อให้สลับแล้วรู้สึกว่าเป็น product เดียวกัน และทั้งคู่ดูมืออาชีพ

### 4.1 สีร่วม (ใช้ทั้ง Light และ Dark)

| Token | Hex | ใช้กับ |
|-------|-----|--------|
| **Accent (primary)** | `#0D9488` | ปุ่มหลัก, link, สถานะ active, focus ring — โทน teal อ่านง่ายทั้งสองโหมด |
| **Accent hover** | `#0F766E` | Hover บนปุ่มหลัก / link |
| **Success** | `#10B981` | Done, สำเร็จ, บวก |
| **Warning** | `#F59E0B` | เตือน, ใกล้ deadline, รอ |
| **Error** | `#EF4444` | Error, Overdue, ลบ |
| **Info** | `#3B82F6` | ข้อมูลเพิ่มเติม, tip (ใช้พอประมาณ) |

### 4.2 Light Mode (โหมดสว่าง) — สะอาดตา มืออาชีพ

| Token | Hex | ใช้กับ |
|-------|-----|--------|
| `bg-main` | `#F8FAFC` | พื้นหลังหลัก (cool grey มาก) |
| `bg-elevated` | `#FFFFFF` | การ์ด, panel, sidebar พื้นขาว |
| `bg-subtle` | `#F1F5F9` | พื้นที่กดได้ hover, แถวสลับ |
| `text-primary` | `#0F172A` | ข้อความหลัก |
| `text-secondary` | `#64748B` | คำอธิบาย, caption |
| `text-tertiary` | `#94A3B8` | placeholder, ข้อความอ่อนมาก |
| `border` | `#E2E8F0` | เส้นแบ่ง, ขอบ input |
| `border-subtle` | `#F1F5F9` | ขอบอ่อนใน card |
| **Shadow** | `0 1px 3px rgba(15,23,42,0.08)` | การ์ด; ใช้ elevation น้อยเพื่อไม่หนัก |

### 4.3 Dark Mode (โหมดมืด) — โฟกัส มืออาชีพ

| Token | Hex | ใช้กับ |
|-------|-----|--------|
| `bg-main` | `#0F172A` | พื้นหลังหลัก (slate เข้ม ไม่ดำสนิท) |
| `bg-elevated` | `#1E293B` | การ์ด, panel, sidebar |
| `bg-subtle` | `#334155` | Hover, แถวสลับ, input background |
| `text-primary` | `#F8FAFC` | ข้อความหลัก |
| `text-secondary` | `#94A3B8` | คำอธิบาย, caption |
| `text-tertiary` | `#64748B` | placeholder, ข้อความอ่อน |
| `border` | `#334155` | เส้นแบ่ง, ขอบ |
| `border-subtle` | `#1E293B` | ขอบระหว่าง block |
| **Shadow** | ใช้ “glow” หรือ elevation ด้วยสีเข้มแทน shadow ดำ (เช่น `0 0 0 1px rgba(255,255,255,0.06)`) | การ์ดใน dark ไม่ใช้ shadow หนัก |

### 4.4 สีสถานะงาน (ใช้ทั้งสองโหมด)

| สถานะ | สี (Hex) | ใช้กับ |
|--------|----------|--------|
| To Do / Draft | `#64748B` (grey) | งานรอทำ |
| In Progress / Doing | `#3B82F6` (blue) | กำลังทำ |
| Review | `#F59E0B` (amber) | รอตรวจ |
| Done | `#10B981` (green) | เสร็จ |
| Overdue | `#EF4444` (red) | เลยกำหนด |

### 4.5 สรุปโทนสี

- **Light:** พื้นขาว/เทาอ่อนมาก ข้อความเข้ม อ่านง่าย เงาอ่อน — ดูสะอาด น่าเชื่อถือ
- **Dark:** พื้น slate เข้ม ข้อความอ่อน คอนทราสต์พอดี — ดูโฟกัส มืออาชีพ
- **Accent Teal `#0D9488`** ใช้เป็นสีหลักทั้งสองโหมด ให้ความรู้สึกทันสมัยและลงตัว

---

## 5. Typography & Spacing (แนวทางร่วม)

- **Font หลัก (UI):** Sans-serif อ่านง่าย เช่น **Inter**, **DM Sans**, **Plus Jakarta Sans** (รองรับไทยได้ดีถ้าใช้ร่วมกับ font ไทย)
- **Font ตัวเลข/ข้อมูล:** ใช้ font หลักเดียวกัน หรือตัวเลข proportional ที่อ่านง่าย
- **ขนาด:** มี scale ชัด เช่น 12 / 14 / 16 / 18 / 24 / 32 (px หรือ rem) ไม่ใช้ขนาดแปลกปลาด
- **Spacing:** ใช้ตัวคูณคงที่ (เช่น 4, 8, 16, 24, 32) ให้ทั้ง padding, margin, gap สม่ำเสมอ

---

## 6. การสลับโหมด (Theme Switch)

- **สลับ Light / Dark ได้จาก Header หรือ Settings** — เก็บค่าที่ผู้ใช้เลือก (localStorage หรือ account preference) เพื่อโหลด theme ตอนเข้าใช้งานครั้งถัดไป
- **ใช้ CSS variables (Design Tokens)** กำหนดสีทุกตัวจาก theme — เมื่อสลับโหมด แค่เปลี่ยนค่าของ variables (เช่น `--bg-main`, `--text-primary`) ไม่ต้องเขียน class ซ้ำทุก component
- **ทั้งโหมดสว่างและโหมดมืดต้องทดสอบจริง** — ตรวจ contrast, อ่านข้อความง่าย, ปุ่ม/ลิงก์เห็นชัด

---

## 7. Design Tokens สรุป (สำหรับ implement)

- **สี:** ใช้ชื่อ semantic ใน code (เช่น `var(--color-bg-main)`, `var(--color-accent)`) แล้วใน theme Light/Dark ค่อย assign ค่า Hex จริง
- **Animation:** ใช้ `var(--duration-normal)`, `var(--easing-default)` ใน CSS หรือใน component library
- **Spacing:** ใช้ scale เดียว เช่น `var(--space-2)` = 8px, `var(--space-4)` = 16px

ตัวอย่างชื่อ token ที่แนะนำ:
- `--color-bg-main`, `--color-bg-elevated`, `--color-text-primary`, `--color-accent`, `--color-success`, `--color-warning`, `--color-error`
- `--duration-fast`, `--duration-normal`, `--easing-default`
- `--radius-sm`, `--radius-md`, `--shadow-card` (แยกค่า Light/Dark ได้)

---

## 8. ขั้นตอนต่อไป (เมื่อพร้อม)

1. **ตั้งค่า Design Tokens:** เก็บสี (ทั้ง Light/Dark), ระยะ, ฟอนต์, duration/easing เป็น CSS variables หรือ theme object
2. **ทำ Component ตามโทน + Animation:** ปุ่ม, Input, Card, Table ใช้ tokens และมี hover/focus/transition ตามข้อ 3
3. **ใส่ Mock Data ลงหน้า:** ให้หนาดูสมจริง แล้วทดสอบทั้งสองโหมดว่าสีและ contrast ลงตัว
4. **เพิ่มปุ่ม/เมนูสลับ Theme:** ใน Header หรือ Settings แล้ว bind กับ tokens

ถ้าต้องการให้ช่วย **เขียนตัวอย่าง theme object (JSON/JS)** หรือ **ตัวอย่าง CSS variables สำหรับ Light/Dark** บอกได้เลยครับ
