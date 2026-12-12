# Single-Page Web Portfolio - Suthida Sunthonrak (สุธิดา สุนทรรักษ์)
### Bachelor of Science in Information and Communication Technology (ICT)
### Network & Cloud Infrastructure Engineer | Cisco CCNA & CompTIA Security+

เว็บไซต์ Single-Page Web Portfolio คุณภาพระดับมืออาชีพ พัฒนาด้วยเทคโนโลยี **HTML5, Tailwind CSS, และ Vanilla JavaScript** ออกแบบสไตล์ **Minimalist Modern** โทนสีหลัก **Crimson Ruby Red (`#720A00`)** พร้อมแถบนำทาง **Sticky Top Navbar**, แบ็กกราวด์ **Interactive Network Topology Mesh**, ฟอนต์โค้ด CLI **Fira Code**, และระบบสองภาษา **[TH / EN]**

---

## 🌟 จุดเด่นและฟีเจอร์สำคัญ (Key Features)

1. **🌐 Interactive Network Topology Mesh & CLI Aesthetics**
   - **Canvas Background**: เครือข่ายแบบ Mesh Network พร้อม Core/Distribution/Edge Nodes, Dynamic Cables, และ Data Packet Pulses ที่วิ่งระหว่างโหนดแบบเรียลไทม์
   - **Interactive Mouse Probe**: เลื่อนเมาส์ผ่านเพื่อสแกนและดึงดูดโหนดเครือข่าย พร้อมเรดาร์ Ping ประจำโหนด
   - **CLI Monospace Font**: แสดงตำแหน่งงานด้วย `Fira Code` และ Typewriter Terminal Effect พร้อม Cursor บลิงก์

2. **👤 ข้อมูลส่วนตัว & ป้ายรับรองหลัก (Hero Section & Certifications)**
   - ชื่อ-นามสกุล: **สุธิดา สุนทรรักษ์ (Suthida Sunthonrak)**
   - ตำแหน่งเป้าหมาย: **Network & Cloud Infrastructure Engineer**
   - เกรดเฉลี่ยสะสม: **GPAX 3.82** (เกียรตินิยมอันดับ 1) พร้อมแอนิเมชันนับตัวเลข
   - แถบป้ายรับรองหลัก (Hero Badges): **Cisco CCNA (200-301)**, **CompTIA Security+**, **CompTIA Network+**, **AWS Cloud Networking**
   - โครงสร้างระบบแล็บ: **50+ Topologies** (GNS3, EVE-NG, Cisco Packet Tracer)

3. **🛠️ ทักษะด้านระบบเครือข่ายระดับองค์กร (Enterprise Network Skills)**
   - **Networking Protocols**: TCP/IP, OSPF, BGP, VLANs, 802.1Q Trunking, STP/RSTP, HSRP/VRRP, IPSec VPN, GRE, ACLs, NAT, DNS/DHCP
   - **Hardware & Vendors**: Cisco (Catalyst, Nexus, IOS/IOS-XE), Fortinet (FortiGate), Palo Alto Networks, MikroTik (RouterOS), Aruba CX, Juniper (JunOS)
   - **Network Automation & Scripting**: Python (Netmiko, NAPALM, Paramiko, Scapy), Ansible Playbooks, Jinja2 Templates, Bash Shell Scripting, Git / CI/CD
   - **Tools & Monitoring**: Wireshark, Zabbix, PRTG Network Monitor, Grafana, SolarWinds, Linux (Ubuntu/CentOS), GNS3, EVE-NG, Cisco Packet Tracer

4. **💼 ประสบการณ์ทำงานด้านเครือข่าย (Network Experience)**
   - **Network Engineering Intern** ที่ InnovateTech Enterprise Networks Co., Ltd. (บริหารจัดการ Switches/AP, วางระบบ OSPF & VLANs, เขียน Python Automation ด้วย Netmiko)
   - **Campus Network & Infrastructure Assistant** ที่ ศูนย์ปฏิบัติการระบบเครือข่าย คณะ ICT (NOC) (ดูแล Core Switch, FortiGate Firewall, มอนิเตอร์ผ่าน Zabbix/PRTG, แก้ปัญหา L1-L4)

5. **📁 โครงงานและผลงานด้านระบบเครือข่าย (Network Engineering Projects)**
   - **Enterprise Multi-Campus Network Design & Implementation** (3-Tier Hierarchical Campus, OSPF/BGP, HSRP, IPSec VPN)
   - **Virtualized Enterprise Homelab & Security Gateway** (Proxmox VE, pfSense Firewall, Snort IDS/IPS, Isolated VLANs, Tailscale)
   - **Multi-Vendor Network Automation & Config Audit Suite** (Python, Netmiko, Ansible, CIS Benchmark, Webhook alerts)
   - **Real-Time Network Telemetry & Infrastructure Monitoring** (Zabbix, Grafana, SNMPv3, Traffic Analysis)

6. **💻 ใบรับรองและการฝึกอบรม (Certifications & PDF Viewer)**
   - แสดงใบรับรองมาตรฐานสากล CCNA, Security+, Network+, AWS SAA
   - รองรับการเปิดพรีวิวไฟล์ PDF เอกสารจริงผ่าน Modal ในตัว
   - มีระบบ CRUD เพิ่ม แก้ไข ลบ และแนบไฟล์ใบรับรองใหม่ได้

7. **🌐 สลับภาษา [TH / EN] & Dark Mode**
   - สลับเนื้อหาภาษาไทยและอังกฤษได้อย่างราบรื่น
   - สลับ Dark / Light Theme ได้ทันทีพร้อมเก็บสถานะใน LocalStorage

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
│   └── api/
│       ├── projects.js         # REST API จัดการผลงาน (D1)
│       ├── certificates.js     # REST API จัดการใบรับรอง (D1)
│       └── upload.js           # API อัปโหลดไฟล์ภาพและ PDF เข้า Cloudflare R2
└── README.md                   # คู่มือการใช้งานและคำแนะนำการ Deploy
```

---

## 🚀 วิธีเปิดใช้งานในเครื่อง (Local Run)

### วิธีที่ 1: เปิดใช้งานทันที (Zero-Install)
สามารถดับเบิลคลิกที่ไฟล์ `index.html` เพื่อเปิดใช้งานบน Google Chrome, Microsoft Edge, Firefox หรือ Safari ได้ทันทีโดยไม่ต้องติดตั้งโปรแกรมเสริม

### วิธีที่ 2: รันผ่าน Local Web Server (แนะนำ)
เปิด PowerShell หรือ Terminal ในโฟลเดอร์นี้ แล้วรัน:
```bash
# โดยใช้ npx serve
npx serve .

# หรือใช้ Python Simple Server
python -m http.server 3000
```
จากนั้นเปิดเบราว์เซอร์ไปที่ `http://localhost:3000`

---

## ☁️ การเชื่อมต่อและ Deploy สู่ Cloudflare Pages (D1 & R2)

เว็บไซต์นี้จัดเตรียมโครงสร้างรองรับ Cloudflare พร้อมแล้ว:

### 1. เข้าสู่ระบบ Cloudflare ด้วย Wrangler
```bash
npx wrangler login
```

### 2. สร้างฐานข้อมูล Cloudflare D1
```bash
npx wrangler d1 create portfolio_db
```
นำ `database_id` ที่ได้ไปใส่ในไฟล์ `wrangler.toml`

### 3. รัน Schema สร้างตารางและใส่ข้อมูลเริ่มต้น
```bash
npx wrangler d1 execute portfolio_db --file=schema.sql
```

### 4. สร้าง Cloudflare R2 Bucket สำหรับเก็บรูปภาพและไฟล์ PDF
```bash
npx wrangler r2 bucket create portfolio-assets
```

### 5. Deploy สู่ Cloudflare Pages
```bash
npx wrangler pages deploy . --project-name=suthida-portfolio
```
"# Web-Portflio" 
