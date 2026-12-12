# Single-Page Web Portfolio - Suthida Sunthonrak (สุธิดา สุนทรรักษ์)
### Bachelor of Science in Information and Communication Technology (ICT)
### Network & Cloud Infrastructure Engineer | Cisco CCNA & CompTIA Security+
---

2. **👤 ข้อมูลส่วนตัว & ป้ายรับรองหลัก (Hero Section & Certifications)**
   - ชื่อ-นามสกุล: **สุธิดา สุนทรรักษ์ (Suthida Sunthonrak)**
   - ตำแหน่งเป้าหมาย:
   - เกรดเฉลี่ยสะสม: 
   - แถบป้ายรับรองหลัก (Hero Badges):
   - โครงสร้างระบบแล็บ: 
---

## 📁 โครงสร้างโปรเจกต์ (Project Structure)

```text
Portfiolio project/
├── index.html                  # โครงสร้างหน้าเว็บหลักแบบ Single-Page (HTML5 + Tailwind)
├── style.css                   # Custom CSS, Glassmorphism & Animations
├── app.js                      # Logic ระบบภาษา, CRUD, LocalStorage, Theme & Toast
├── wrangler.toml               # การตั้งค่า Cloudflare Pages, D1 และ R2
├── schema.sql                  # D1 SQLite Database Schema พร้อม Seed Data
├── functions/                  # Cloudflare Pages Functions API
   └── api/
        ├── projects.js         # REST API จัดการผลงาน (D1)
        ├── certificates.js     # REST API จัดการใบรับรอง (D1)
        └── upload.js           # API อัปโหลดไฟล์ภาพและ PDF เข้า Cloudflare R2

