# โลโก้เอเจนซี่ — เชื่อใจโดยเอเจนซี่และทีมครีเอทีฟชั้นนำ

วางไฟล์โลโก้ในโฟลเดอร์นี้ แล้วไปเพิ่ม path ใน `src/app/(marketing)/page.tsx` ที่ตัวแปร `trustedBy`

## รายชื่อที่ใช้ในหน้า Landing (เรียงตามนี้)

| ลำดับ | ชื่อ | ชื่อไฟล์ |
|-------|------|----------|
| 1 | Ogilvy | `ogilvy.png` |
| 2 | Dentsu | `dentsu.png` |
| 3 | WPP | `wpp.png` |
| 4 | Publicis | `publicis.png` |
| 5 | Leo Burnett | `leo-burnett.png` |
| 6 | BBDO | `bbdo.png` |
| 7 | TBWA | `tbwa.png` |
| 8 | McCann | `mccann.png` |

## วิธีใส่โลโก้

1. วางไฟล์ในโฟลเดอร์ `public/logos/` ตามชื่อด้านบน (เช่น `ogilvy.png`)
2. หน้า Landing จะโชว์โลโก้ให้อัตโนมัติ (path ใส่ครบใน `page.tsx` แล้ว)

ถ้าไม่ใส่ `logo` ระบบจะแสดงตัวอักษรย่อ (OG, DE, …) จนกว่าจะมีไฟล์
