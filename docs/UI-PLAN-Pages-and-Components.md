# NexAgency — แผน UI: Pages & Components

เริ่มจาก UI ก่อนตามที่หัวหน้าสั่ง เอกสารนี้ระบุ **จำนวนหน้า (Pages)** และ **Component ที่ใช้ร่วมกัน** เพื่อให้ทีมออกแบบ/พัฒนาไปในทิศทางเดียวกัน

---

## 🎯 แนวทางพัฒนา (Phase ปัจจุบัน)

| ขั้นตอน | สิ่งที่ทำ | หมายเหตุ |
|---------|-----------|----------|
| **Phase 1 (ตอนนี้)** | **Frontend only + Mock Data** | ใส่ข้อมูล mock ไปก่อน ไม่ต่อ API จริง เพื่อให้เห็น flow ครบและทดสอบ UI ได้เร็ว |
| **Phase 2** | **กำหนด UX/UI & โทนสี** | เลือกสไตล์และสีให้เหมาะกับ web agency (ดูรายละเอียดใน `UX-UI-and-Branding.md`) |
| **Phase 3** | **Backend + API** | ต่อเมื่อ UI/UX โอเคแล้ว ค่อยเชื่อม API จริง |

---

## สรุปจำนวนหน้า (โดยรวม)

| กลุ่ม | จำนวนหน้า (โดยประมาณ) | หมายเหตุ |
|------|------------------------|----------|
| **Public / Marketing** | 6 | Landing, Pricing, FAQ, Login, Signup, ฯลฯ |
| **Auth & Onboarding** | 5 | OTP, 2FA, Forgot Password, Choose Plan, Payment |
| **Agency App (Main)** | 45+ | Dashboard, Projects, CRM, Ads, Social, Finance, Settings ฯลฯ |
| **Client Portal** | 8 | Login, Dashboard, Assets, Invoices, Contracts ฯลฯ |
| **Super Admin** | 12 | Tenant, Billing, CMS, System Health ฯลฯ |
| **รวม** | **~76 หน้า** | ไม่นับ Modal/Drawer ที่เป็น overlay |

ด้านล่างแยกเป็นรายการหน้าและ component ตามกลุ่ม

---

# ส่วนที่ 1: รายการหน้า (Pages)

## A. Public & Marketing (ไม่ต้อง Login)

| # | Page | คำอธิบายสั้น |
|---|------|----------------|
| 1 | **Landing** | หน้าแรก: Hero, Features, CTA |
| 2 | **Pricing** | แสดงแพ็คเกจ (Starter, Pro, Enterprise) |
| 3 | **Features** | รายละเอียดฟีเจอร์แต่ละโมดูล (หรือรวมใน Landing) |
| 4 | **Testimonials** | รีวิวลูกค้า |
| 5 | **FAQ** | คำถามที่พบบ่อย |
| 6 | **Contact / Support** | ติดต่อหรือส่ง ticket (ถ้ามี) |

---

## B. Authentication & Onboarding

| # | Page | คำอธิบายสั้น |
|---|------|----------------|
| 7 | **Login** | Email/Password + Social (Google, Microsoft) |
| 8 | **Sign Up** | กรอก Email, ชื่อบริษัท, เบอร์โทร |
| 9 | **OTP Verification** | ยืนยันอีเมล (หลัง Sign Up) |
| 10 | **Forgot Password** | ขอรีเซ็ตรหัสผ่าน |
| 11 | **Reset Password** | ตั้งรหัสใหม่ (จากลิงก์ในอีเมล) |
| 12 | **2FA Setup** | ตั้งค่า Google Authenticator / SMS |
| 13 | **2FA Verify** | กรอก OTP ตอน Login |
| 14 | **Choose Plan** | เลือกแพ็คเกจหลังสมัคร (ก่อนเข้าหน้า Payment) |
| 15 | **Payment / Checkout** | ผูกบัตร, QR, หรือแนบสลิป |

---

## C. Agency App (หลัง Login — Company Admin / Staff)

### C.1 Layout & Home
| # | Page | คำอธิบายสั้น |
|---|------|----------------|
| 16 | **App Shell / Dashboard** | Sidebar + Header + area สำหรับ Dashboard |
| 17 | **Dashboard (Home)** | สรุปภาพรวม: งานล่าสุด, เดดไลน์, สถิติสั้นๆ |

### C.2 Organization (Module 2.1)
| # | Page | คำอธิบายสั้น |
|---|------|----------------|
| 18 | **User Management** | รายชื่อพนักงาน, เชิญ, แก้ Role/Permission |
| 19 | **User Invite** | เชิญด้วยอีเมล + กำหนด Role |
| 20 | **Teams / Departments** | สร้าง/แก้ทีม, ลากคนเข้าแผนก |
| 21 | **Team Detail** | ดูสมาชิก + งานของทีม |

### C.3 Projects & Tasks (Module 2.2, 2.3)
| # | Page | คำอธิบายสั้น |
|---|------|----------------|
| 22 | **Project List** | รายการโปรเจค/Job (filter, search) |
| 23 | **Project Create / Edit** | สร้าง/แก้ Job (ลูกค้า, Deadline, Budget) |
| 24 | **Project Detail** | ข้อมูลโปรเจค + ลิงก์ไป Task views |
| 25 | **Kanban Board** | ลากวาง Task ตามสถานะ (To Do → Doing → Review → Done) |
| 26 | **Gantt View** | Timeline + Dependency |
| 27 | **Calendar View** | ดูงานเป็นปฏิทิน |
| 28 | **Task Detail** | Checklist, แนบไฟล์, Tag, Priority, Time log |
| 29 | **Workload Heatmap** | กราฟภาระงานพนักงาน (Overload / Available) |
| 30 | **Time Tracking** | หน้ารวม Timer / สรุปชั่วโมง (หรืออยู่ใต้ Task Detail) |

### C.4 Creative Proofing (Module 2.4)
| # | Page | คำอธิบายสั้น |
|---|------|----------------|
| 31 | **Proofing List** | รายการงานที่รอตรวจ (หรือรวมใน Project) |
| 32 | **Proofing Viewer** | ดูไฟล์ + Annotation บนภาพ/วิดีโอ + Version side-by-side |
| 33 | **Approval Workflow Config** | กำหนดสเต็ปอนุมัติ (AE → Art Director → ลูกค้า) |

### C.5 Social Media (Module 3)
| # | Page | คำอธิบายสั้น |
|---|------|----------------|
| 34 | **Content Calendar** | ปฏิทินโพสต์ (สีตาม Platform) + Drag & Drop + Event overlay |
| 35 | **Composer** | อัปโหลด + เลือกช่องทาง + Caption/Hashtag แยก platform + Crop/Resize + Schedule |
| 36 | **Content Draft List** | รายการดราฟต์ รอ Approve |
| 37 | **Approval Queue (Content)** | AE/ลูกค้าอนุมัติโพสต์ |

### C.6 Ads & Campaigns (Module 4)
| # | Page | คำอธิบายสั้น |
|---|------|----------------|
| 38 | **Campaign List** | รายการแคมเปญ (Parent/Child) |
| 39 | **Campaign Create / Edit** | สร้างแคมเปญ, งบประมาณ, แจ้งเตือนเกินงบ |
| 40 | **Campaign Dashboard** | Spending, Reach, CPM, CPC, ROAS, Conversions (real-time) |
| 41 | **Ad Operations** | เปิด/ปิดแคมเปญ, ปรับงบ |
| 42 | **Automated Rules** | ตั้งกฎ (เช่น CPC > 50 → ปิด Ad) |
| 43 | **KOL / Influencer List** | Database KOL, เรทการ์ด, ผู้ติดตาม |
| 44 | **KOL Detail & Job Tracking** | สถานะงาน + Performance โพสต์ |

### C.7 E-Commerce (Module 5)
| # | Page | คำอธิบายสั้น |
|---|------|----------------|
| 45 | **Product List (PIM)** | รายการสินค้า (สร้างที่เดียว Sync หลาย Marketplace) |
| 46 | **Product Create / Edit** | รูป, รายละเอียด, ราคา + Price Scheduler |
| 47 | **Inventory Overview** | สต็อกกลาง real-time ต่อ SKU/ช่องทาง |
| 48 | **Order Hub (OMS)** | รวมออเดอร์ทุกช่องทาง |
| 49 | **Order Detail** | สถานะ, พิมพ์ Shipping Label, อัปเดต Shipped |
| 50 | **Reconciliation** | Fee, ค่าขนส่ง, Net profit ต่อออเดอร์ |

### C.8 CRM (Module 6)
| # | Page | คำอธิบายสั้น |
|---|------|----------------|
| 51 | **Client List** | รายชื่อลูกค้า (Company 360) |
| 52 | **Client Detail** | ข้อมูลบริษัท, ผู้ติดต่อ, ประวัติซื้อ, สัญญา, ยอดค้าง, Activity Log |
| 53 | **Credential Vault** | เก็บ Username/Password ลูกค้า (Copy ได้, ดูตัวเลขต้อง OTP/Admin) |
| 54 | **Pipeline** | Lead: New → Proposal → Negotiation → Won |
| 55 | **Quotation Create / Edit** | สร้างใบเสนอราคา |
| 56 | **Quotation Send** | ส่งลิงก์ให้ลูกค้า → Digital Signature |

### C.9 Finance (Module 7)
| # | Page | คำอธิบายสั้น |
|---|------|----------------|
| 57 | **Invoice List** | ใบแจ้งหนี้ (จาก Quotation, Milestone, Recurring) |
| 58 | **Invoice Create / Edit** | แปลงจาก Quotation, Milestone Billing |
| 59 | **Invoice Detail** | ดู/พิมพ์/ส่ง |
| 60 | **Expense List** | บันทึกต้นทุนต่อโปรเจค |
| 61 | **Expense Create / Edit** | ค่าจ้าง Freelance, ค่าซื้อรูป ฯลฯ |
| 62 | **Project Profit Report** | กำไรต่อโปรเจค (รายรับ − ต้นทุน − ค่าแรง) |
| 63 | **Receipt & WHT** | ใบเสร็จรับเงิน, หัก ณ ที่จ่าย 3% |

### C.10 Messaging & SEO (Module 9)
| # | Page | คำอธิบายสั้น |
|---|------|----------------|
| 64 | **Messaging Hub** | รวมแชท FB, Line OA, IG DM |
| 65 | **Broadcast** | ยิง Line/SMS/Email (เลือก Segment จาก CRM) |
| 66 | **Rank Tracker** | อันดับ Keyword บน Google |
| 67 | **Content Publish (SEO)** | เขียนบทความ → Publish ลง WordPress ลูกค้า |

### C.11 AI & Automation (Module 10)
| # | Page | คำอธิบายสั้น |
|---|------|----------------|
| 68 | **AI Tools** | AI Caption, Headline, Summarizer (อาจเป็น Panel ใน Composer/Job) |
| 69 | **Report Generator** | One-Click PDF/PPT รายเดือน |
| 70 | **Workflow Automation** | ตั้งกฎ If-This-Then-That |

### C.12 Settings (Agency)
| # | Page | คำอธิบายสั้น |
|---|------|----------------|
| 71 | **Company Settings** | ข้อมูลบริษัท, Logo, โดเมน |
| 72 | **Billing (Tenant)** | แพ็คเกจปัจจุบัน, Upgrade/Downgrade, ใบแจ้งหนี้ของ Tenant |
| 73 | **Notification Preferences** | เปิด/ปิดการแจ้งเตือน |
| 74 | **Profile / Security** | เปลี่ยนรหัสผ่าน, 2FA, Session |

---

## D. Client Portal (Module 8)

| # | Page | คำอธิบายสั้น |
|---|------|----------------|
| 75 | **Portal Login** | Login เฉพาะลูกค้า (subdomain แยก) |
| 76 | **Portal Dashboard** | ยอด E-Commerce, Ads performance (real-time) |
| 77 | **Portal Assets** | ดาวน์โหลดไฟล์งาน Final |
| 78 | **Portal Contracts** | ดูสัญญา |
| 79 | **Portal Invoices** | ดูใบแจ้งหนี้ |
| 80 | **Portal Quotation** | ดู/เซ็นใบเสนอราคา (Digital Signature) |
| 81 | **Portal Profile** | ข้อมูลการติดต่อ / รหัสผ่าน |

---

## E. Super Admin (Module 11)

| # | Page | คำอธิบายสั้น |
|---|------|----------------|
| 82 | **Super Dashboard** | MRR/ARR, จำนวนผู้ใช้, Churn Rate |
| 83 | **Tenant List** | รายชื่อ Agency ทั้งหมด |
| 84 | **Tenant Detail** | ดูข้อมูล Tenant, Impersonate |
| 85 | **Package Management** | สร้าง/แก้แพ็คเกจ (ราคา, Quota) |
| 86 | **Billing Overview** | รายได้, Invoice ที่ออกให้ Tenant |
| 87 | **CMS (Landing)** | แก้ข้อความ, รูป, แบนเนอร์, ประกาศบน Landing |
| 88 | **System Health** | สถานะ Server, API (Marketplace, Ad platforms) |
| 89 | **Audit Log** | บันทึกการกระทำสำคัญ (เลือกได้ถ้ามี) |

---

# ส่วนที่ 2: Components (ใช้ร่วมกัน)

ออกแบบเป็น **Design System** ใช้ซ้ำทุกที่ ลดงานพัฒนาและให้ UI สม่ำเสมอ

## 2.1 Layout & Navigation

| Component | ใช้ที่ | หมายเหตุ |
|-----------|--------|----------|
| **AppShell** | Agency App, Super Admin | Sidebar + Header + Main content area |
| **Sidebar** | Agency App | เมนูตาม Role, แยกกลุ่ม (Projects, CRM, Ads, ฯลฯ) |
| **Header** | ทุก app | Search, Notification, User menu, Tenant switcher (Super Admin) |
| **Breadcrumb** | หน้าซ้อนหลายระดับ | เช่น Projects > [ชื่อโปรเจค] > Task |
| **Tabs** | หน้าที่มีหลายมุมมอง | เช่น Project: Overview | Tasks | Files |
| **Drawer** | เปิดจากขอบ (ซ้าย/ขวา) | ฟอร์มเพิ่มงาน, Filter ขั้นสูง |

---

## 2.2 Forms & Input

| Component | ใช้ที่ | หมายเหตุ |
|-----------|--------|----------|
| **Input** | ทุกฟอร์ม | Text, Email, Number, พร้อม validation message |
| **PasswordInput** | Login, Signup, Reset, Vault | แสดง/ซ่อนรหัส, ตัวชี้ความแข็งแรง |
| **Select** | เลือก Role, Platform, สถานะ ฯลฯ | Single / Multi |
| **DatePicker / DateTimePicker** | Deadline, Schedule โพสต์, Price Scheduler | รองรับ timezone |
| **RichTextEditor** | Caption, บทความ SEO, ใบเสนอราคา | Toolbar พื้นฐาน |
| **FileUpload** | อัปโหลดรูป/วิดีโอ/เอกสาร | Drag & drop, multiple, รองรับขนาดใหญ่ |
| **Checkbox / Radio** | เลือกช่องทางโพสต์, เงื่อนไข ฯลฯ | |
| **Switch** | เปิด/ปิด 2FA, Notification, แคมเปญ | |
| **FormField** | ห่อ Label + Input + Error | ใช้ซ้ำทุกฟอร์ม |

---

## 2.3 Buttons & Actions

| Component | ใช้ที่ | หมายเหตุ |
|-----------|--------|----------|
| **Button** | ทุกที่ | Primary, Secondary, Ghost, Danger; ขนาด S/M/L |
| **IconButton** | ตาราง, Card (แก้/ลบ/ดู) | |
| **DropdownMenu** | Action หลายตัว (•••) | แยกกลุ่มได้ |
| **SplitButton** | ปุ่มหลัก + ลูกศรเลือกตัวเลือก | เช่น "Publish" + Schedule |
| **FAB** | สร้าง Job/โพสต์/ลูกค้า เร็ว | ลอยมุมขวาล่าง (เลือกใช้) |

---

## 2.4 Data Display & Tables

| Component | ใช้ที่ | หมายเหตุ |
|-----------|--------|----------|
| **Table** | User list, Project list, Order Hub, Invoice ฯลฯ | Sort, filter, pagination, เลือกแถว |
| **Card** | Dashboard, รายการแบบ grid | รองรับ header, footer, action |
| **Badge** | สถานะ (To Do, Done, Overdue), Tag, แพลตฟอร์ม | สีตามสถานะ |
| **Avatar** | User, Client, KOL | รูปหรืออักษรย่อ |
| **Chip / Tag** | Tag งาน, Platform, Keyword | ลบได้หรือไม่ |
| **StatCard** | Dashboard | ตัวเลขใหญ่ + label + เทียบกับช่วงก่อน |
| **EmptyState** | ยังไม่มีข้อมูล | ข้อความ + CTA |
| **Skeleton** | โหลดข้อมูล | ใช้แทน spinner บางจุด |

---

## 2.5 Feedback & Overlay

| Component | ใช้ที่ | หมายเหตุ |
|-----------|--------|----------|
| **Modal** | ยืนยันลบ, ฟอร์มสั้น, แสดงรายละเอียด | ขนาด S/M/L/Full |
| **Toast / Snackbar** | แจ้งสำเร็จ/ error หลัง action | หายอัตโนมัติ |
| **Alert** | แจ้งเตือนสำคัญ (ค้างชำระ, เกินงบ) | Inline ในหน้า |
| **Spinner / Loader** | โหลดหน้า/ส่งฟอร์ม | |
| **Progress** | อัปโหลด, Sync, กระบวนการยาว | Linear / Circular |

---

## 2.6 Feature-Specific (ใช้ในหลายหน้า)

| Component | ใช้ที่ | หมายเหตุ |
|-----------|--------|----------|
| **KanbanBoard** | Project Tasks | คอลัมน์ลากวาง, การ์ด Task |
| **GanttChart** | Project Timeline | แถวงาน + bar + dependency line |
| **Calendar** | Project Calendar, Content Calendar | เดือน/สัปดาห์, event block, drag |
| **ProofingCanvas** | Creative Proofing | แสดงรูป/วิดีโอ + จุด comment + รายการ comment |
| **VideoTimestampComment** | Proofing วิดีโอ | เลือกวินาที + comment |
| **VersionCompare** | Proofing | Side-by-side V.1 vs V.2 |
| **ComposerPreview** | Social Composer | แสดงตัวอย่างโพสต์ต่อ platform (ratio ต่างกัน) |
| **CropResizeTool** | Composer | เลือก ratio 1:1, 4:5, 9:16 |
| **PipelineBoard** | CRM Lead | คอลัมน์ New / Proposal / Negotiation / Won, ลากการ์ด |
| **QuotationPreview** | Quotation | ดูแบบก่อนส่ง + ปุ่มเซ็น |
| **SignaturePad** | ลูกค้าเซ็นใบเสนอราคา | วาดหรือ type |
| **Chart** | Dashboard, Report, Ads | Line, Bar, Pie, Area (ใช้ library เช่น Recharts) |
| **HeatmapGrid** | Workload | แถว = คน, คอลัมน์ = วัน, สี = ภาระ |
| **RuleBuilder** | Ads automation, Workflow | If [เงื่อนไข] Then [การกระทำ] |

---

## 2.7 List Summary

- **Layout:** AppShell, Sidebar, Header, Breadcrumb, Tabs, Drawer  
- **Forms:** Input, PasswordInput, Select, DatePicker, RichTextEditor, FileUpload, Checkbox, Radio, Switch, FormField  
- **Actions:** Button, IconButton, DropdownMenu, SplitButton, FAB  
- **Data:** Table, Card, Badge, Avatar, Chip, StatCard, EmptyState, Skeleton  
- **Feedback:** Modal, Toast, Alert, Spinner, Progress  
- **Feature:** KanbanBoard, GanttChart, Calendar, ProofingCanvas, VideoTimestampComment, VersionCompare, ComposerPreview, CropResizeTool, PipelineBoard, QuotationPreview, SignaturePad, Chart, HeatmapGrid, RuleBuilder  

**จำนวน component โดยรวมประมาณ 45+ ตัว** (ไม่นับ variant ย่อย)

---

# สรุปสำหรับทีม

1. **เริ่มจาก Design System ก่อน** — กำหนด Layout (AppShell, Sidebar, Header), ปุ่ม, Input, Table, Card, Modal, Toast ให้ครบ แล้วค่อยทำหน้าไปทีละกลุ่ม  
2. **กลุ่มที่แนะนำให้ทำหน้าแรก (หลัง Public + Auth):** Dashboard → Project List → Kanban → Task Detail → User Management เพื่อให้เห็น flow หลักของ Agency  
3. **Client Portal และ Super Admin** ทำหลังเมื่อ Agency core พอใช้ได้  
4. **Component ที่ซับซ้อน (Gantt, Proofing, Composer, Pipeline)** อาจทำเป็น Phase 2 หลังหน้า list/detail พื้นฐานครบ  

ถ้าต้องการให้แตกเป็น **Route structure** (เช่น React Router) หรือ **Wireframe checklist** แยกไฟล์เพิ่ม บอกได้เลยครับ
