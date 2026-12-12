-- ==============================================================================
-- Schema for Cloudflare D1 Database (SQLite Compatible)
-- Portfolio: Suthida Sunthonrak (สุธิดา สุนทรรักษ์) - ICT Portfolio
-- ==============================================================================

-- Drop existing tables if re-initializing
DROP TABLE IF EXISTS certificates;
DROP TABLE IF EXISTS projects;
DROP TABLE IF EXISTS experiences;
DROP TABLE IF EXISTS skills;
DROP TABLE IF EXISTS education;
DROP TABLE IF EXISTS profile;

-- 1. Profile / Hero Section Table
CREATE TABLE profile (
    id TEXT PRIMARY KEY DEFAULT 'profile_main',
    name_th TEXT NOT NULL,
    name_en TEXT NOT NULL,
    role_th TEXT NOT NULL,
    role_en TEXT NOT NULL,
    bio_th TEXT NOT NULL,
    bio_en TEXT NOT NULL,
    gpax REAL NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    location TEXT NOT NULL,
    avatar_url TEXT,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. Education Table
CREATE TABLE education (
    id TEXT PRIMARY KEY,
    degree_type_th TEXT NOT NULL,
    degree_type_en TEXT NOT NULL,
    major_th TEXT NOT NULL,
    major_en TEXT NOT NULL,
    faculty_th TEXT NOT NULL,
    faculty_en TEXT NOT NULL,
    period TEXT NOT NULL,
    gpax REAL NOT NULL,
    honors_th TEXT,
    honors_en TEXT
);

-- 3. Skills Table
CREATE TABLE skills (
    id TEXT PRIMARY KEY,
    category TEXT NOT NULL, -- 'protocols', 'vendors', 'automation', 'tools'
    name TEXT NOT NULL,
    proficiency_pct INTEGER DEFAULT 90
);

-- 4. Work Experience Table
CREATE TABLE experiences (
    id TEXT PRIMARY KEY,
    exp_type_th TEXT NOT NULL,
    exp_type_en TEXT NOT NULL,
    role_th TEXT NOT NULL,
    role_en TEXT NOT NULL,
    company_th TEXT NOT NULL,
    company_en TEXT NOT NULL,
    period_th TEXT NOT NULL,
    period_en TEXT NOT NULL,
    responsibilities_json TEXT NOT NULL,
    tech_tags_json TEXT NOT NULL
);

-- 5. Projects Table (CRUD Target)
CREATE TABLE projects (
    id TEXT PRIMARY KEY,
    category TEXT NOT NULL, -- 'infrastructure', 'automation', 'homelab', 'monitoring'
    title_th TEXT NOT NULL,
    title_en TEXT NOT NULL,
    desc_th TEXT NOT NULL,
    desc_en TEXT NOT NULL,
    tags_json TEXT NOT NULL,
    demo_url TEXT,
    github_url TEXT,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 6. Certifications & Training Table (CRUD Target & PDF Link)
CREATE TABLE certificates (
    id TEXT PRIMARY KEY,
    title_th TEXT NOT NULL,
    title_en TEXT NOT NULL,
    issuer_th TEXT NOT NULL,
    issuer_en TEXT NOT NULL,
    issue_date TEXT NOT NULL,
    credential_id TEXT,
    credential_url TEXT,
    pdf_r2_key TEXT,
    pdf_name TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ==============================================================================
-- Seed Data
-- ==============================================================================

-- -- Profile
INSERT INTO profile (id, name_th, name_en, role_th, role_en, bio_th, bio_en, gpax, phone, email, location, avatar_url)
VALUES (
    'profile_main',
    'สุธิดา สุนทรรักษ์',
    'Suthida Sunthonrak',
    'นักศึกษาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT) & Network & Cloud Infrastructure Engineer',
    'Network & Cloud Infrastructure Engineer',
    'ผู้หลงใหลในเทคโนโลยีเครือข่ายที่เรียนรู้ลึกซึ้งยิ่งกว่าในตำรา มุ่งเน้นการลงมือปฏิบัติจริงผ่าน Hands-on Labs เพื่อสร้างความเข้าใจที่ถ่องแท้ในโครงสร้างเครือข่ายระดับองค์กร (Enterprise Network Architectures) ตั้งแต่ระบบดั้งเดิม (OSPF, BGP, VLANs) ไปจนถึงการเขียนสคริปต์อัตโนมัติ (Python, Ansible) โดยมีเป้าหมายในการร่วมงานกับทีมที่มีความท้าทาย เพื่อนำองค์ความรู้มาสร้างสรรค์ระบบโครงสร้างพื้นฐานที่มีเสถียรภาพและปลอดภัยสูง พร้อมเรียนรู้และก้าวทันเทคโนโลยีใหม่ๆ ของ Cisco อย่างต่อเนื่อง',
    'A network enthusiast who goes beyond textbooks, focusing on hands-on labs to gain a deep understanding of enterprise network architectures—ranging from traditional network setups (OSPF, BGP, VLANs) to automation scripting (Python, Ansible). My goal is to join a challenging team where I can transform my knowledge into stable, secure infrastructure while continuously learning and mastering new Cisco technologies.',
    3.82,
    '096-834-8058',
    'suthida.sunthonrak@gmail.com',
    'Bangkok, Thailand',
    'profile.png'
);

-- Education
INSERT INTO education (id, degree_type_th, degree_type_en, major_th, major_en, faculty_th, faculty_en, period, gpax, honors_th, honors_en)
VALUES (
    'edu-1',
    'ปริญญาตรี (วท.บ.)',
    'Bachelor of Science (B.Sc.)',
    'สาขาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT)',
    'Information and Communication Technology (ICT)',
    'คณะเทคโนโลยีสารสนเทศและการสื่อสาร',
    'Faculty of Information and Communication Technology',
    '2023 - ปัจจุบัน (ปี 2)',
    3.82,
);

-- Experiences
INSERT INTO experiences (id, exp_type_th, exp_type_en, role_th, role_en, company_th, company_en, period_th, period_en, responsibilities_json, tech_tags_json)
VALUES 
(
    'exp-1',
    'งานฝึกงาน (Internship)',
    'Internship',
    'Network Engineering Intern',
    'Network Engineering Intern',
    'บริษัท อินโนเวทเทค เอ็นเตอร์ไพรส์ เน็ตเวิร์กส์ จำกัด',
    'InnovateTech Enterprise Networks Co., Ltd.',
    'พฤษภาคม 2024 - กรกฎาคม 2024 (3 เดือน)',
    'May 2024 - July 2024 (3 Months)',
    '["ร่วมกำหนดค่าและบริหารจัดการ Core & Access Switches (Cisco Catalyst, Aruba CX) และ Access Points ภายในอาคารสำนักงานรองรับผู้ใช้งานกว่า 800 เครื่อง","ปรับปรุง Routing OSPF และแบ่ง VLAN Segmentation แยกฝ่ายงาน พร้อมติดตั้ง ACLs ยกระดับความปลอดภัยระบบ","พัฒนา Python Script โดยใช้ Netmiko สำหรับสำรองข้อมูล Configuration อุปกรณ์ Switch/Router อัตโนมัติทุกสัปดาห์","ใช้งาน Wireshark วิเคราะห์และแก้ปัญหาความล่าช้าของระบบ VoIP และ Latency ภายในโครงข่ายองค์กร"]',
    '["Cisco IOS","OSPF","VLAN","Python","Netmiko","Wireshark"]'
),
(
    'exp-2',
    'งาน Part-time & ผู้ช่วยแล็บ',
    'Part-time & Lab Assistant',
    'Campus Network & Infrastructure Assistant',
    'Campus Network & Infrastructure Assistant',
    'ศูนย์ปฏิบัติการระบบเครือข่าย คณะ ICT (NOC)',
    'ICT Faculty Network Operations Center (NOC)',
    'สิงหาคม 2023 - ปัจจุบัน',
    'August 2023 - Present',
    '["ช่วยดูแลและตรวจสอบสถานะการทำงานของเครือข่ายภายในคณะ (Core Switch, FortiGate Firewall, Wi-Fi 6 Controller) ผ่าน PRTG & Zabbix","จัดเตรียมและทดสอบ Topology อุปกรณ์เครือข่ายจริงและบน GNS3/EVE-NG สำหรับการเรียนการสอนรายวิชา Computer Networks","วิเคราะห์และแก้ไขปัญหาการเชื่อมต่อเครือข่าย (Layer 1 - Layer 4 Troubleshooting) ให้กับอาจารย์ นักศึกษา และห้องสอบคอมพิวเตอร์"]',
    '["Fortinet","Zabbix","PRTG","GNS3","Linux","Troubleshooting"]'
);

-- Initial Projects
INSERT INTO projects (id, category, title_th, title_en, desc_th, desc_en, tags_json, demo_url, github_url, image_url)
VALUES 
(
    'proj-1',
    'infrastructure',
    'การออกแบบและจำลองระบบเครือข่ายแคมปัสระดับองค์กร (Enterprise Multi-Campus Network Design)',
    'Enterprise Multi-Campus Network Design & Implementation',
    'ออกแบบและจำลองสถาปัตยกรรมเครือข่าย 3-Tier Hierarchical Campus Network เชื่อมต่อระหว่างสำนักงานใหญ่และสาขาด้วย OSPF & BGP เสริมความพร้อมใช้งานสูงด้วย HSRP/VRRP, STP และ IPSec VPN',
    'Designed and simulated a 3-tier hierarchical enterprise network connecting HQ and remote branches using dual-homed OSPF and BGP peering. Enforced high availability with HSRP/VRRP, spanning tree hardening, and site-to-site IPSec VPN tunnels.',
    '["Cisco IOS","OSPF","BGP","VLAN & Trunking","HSRP","IPSec VPN","EVE-NG"]',
    '#',
    'https://github.com/suthida/enterprise-campus-network',
    'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80'
),
(
    'proj-2',
    'homelab',
    'ระบบเวอร์ชวลไลเซชันโฮมแล็บและไฟร์วอลล์เกตเวย์ (Virtualized Enterprise Homelab & Security Gateway)',
    'Virtualized Enterprise Homelab & Security Gateway',
    'สร้างระบบ Homelab เสมือนองค์กรบน Proxmox VE ติดตั้ง pfSense Firewall ทำงานเป็นเราเตอร์และไฟร์วอลล์หลัก แบ่ง 4 VLANs (Management, LAN, IoT, DMZ) พร้อมติดตั้ง Snort IDS/IPS และ Reverse Proxy',
    'Engineered an enterprise-grade virtualized homelab on Proxmox VE. Configured pfSense as the core gateway with 4 isolated VLAN segments, Snort IDS/IPS threat detection, Tailscale zero-trust access, and automated offsite backups.',
    '["Proxmox VE","pfSense","Snort IDS/IPS","VLAN Segmentation","Tailscale","Docker"]',
    '#',
    'https://github.com/suthida/homelab-pfsense-proxmox',
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80'
),
(
    'proj-3',
    'automation',
    'ชุดเครื่องมือระบบอัตโนมัติและตรวจสอบคอนฟิกเครือข่ายหลายแบรนด์ (Multi-Vendor Network Automation & Config Audit Suite)',
    'Multi-Vendor Network Automation & Config Audit Suite',
    'พัฒนาชุดสคริปต์ Python ร่วมกับ Ansible สำหรับสำรองข้อมูลคอนฟิกูเรชันอัตโนมัติ ตรวจสอบความถูกต้องตามมาตรฐานความปลอดภัย (CIS Compliance Check) และส่งแจ้งเตือนผ่าน Discord Webhook',
    'Developed a modular network automation pipeline leveraging Python, Netmiko, and Ansible playbooks to perform daily multi-vendor configuration backups, automated drift detection, and compliance auditing with webhook notifications.',
    '["Python","Netmiko","NAPALM","Ansible","Git","Discord Webhook"]',
    '#',
    'https://github.com/suthida/network-automation-suite',
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80'
),
(
    'proj-4',
    'monitoring',
    'ระบบมอนิเตอร์และแดชบอร์ดวัดประสิทธิภาพโครงข่ายแบบเรียลไทม์ (Real-Time Network Telemetry & Infrastructure Monitoring)',
    'Real-Time Network Telemetry & Infrastructure Monitoring',
    'ติดตั้งและกำหนดค่าระบบมอนิเตอร์เครือข่ายด้วย Zabbix และ Grafana ดึงค่า SNMP v3 จากเราเตอร์ สวิตช์ และเซิร์ฟเวอร์ แสดงผล Bandwidth Utilization, Packet Loss, Interface Error Rates พร้อมระบบแจ้งเตือน Line/Telegram',
    'Architected an end-to-end network observability stack combining Zabbix and Grafana via SNMPv3. Visualizes real-time bandwidth utilization, packet discard trends, and device health metrics with automated incident alerting.',
    '["Zabbix","Grafana","SNMPv3","Linux (Ubuntu)","Telegram Bot API","Time-Series DB"]',
    '#',
    'https://github.com/suthida/network-telemetry-monitoring',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'
);

-- Initial Certificates
INSERT INTO certificates (id, title_th, title_en, issuer_th, issuer_en, issue_date, credential_id, credential_url, pdf_r2_key, pdf_name)
VALUES 
(
    'cert-1',
    'Cisco Certified Network Associate (CCNA 200-301)',
    'Cisco Certified Network Associate (CCNA 200-301)',
    'Cisco Systems',
    'Cisco Systems',
    'มกราคม 2025 / January 2025',
    'CSCO-CCNA-2025-8841',
    'https://www.cisco.com/go/verifycertificates',
    NULL,
    'Cisco_CCNA_Certificate.pdf'
),
(
    'cert-2',
    'CompTIA Security+ (SY0-701)',
    'CompTIA Security+ (SY0-701)',
    'CompTIA',
    'CompTIA',
    'พฤศจิกายน 2024 / November 2024',
    'COMP-SEC-2024-9124',
    'https://www.certmetrics.com/comptia',
    NULL,
    'CompTIA_SecurityPlus_Certificate.pdf'
),
(
    'cert-3',
    'CompTIA Network+ (N10-008)',
    'CompTIA Network+ (N10-008)',
    'CompTIA',
    'CompTIA',
    'กันยายน 2024 / September 2024',
    'COMP-NET-2024-5510',
    'https://www.certmetrics.com/comptia',
    NULL,
    'CompTIA_NetworkPlus_Certificate.pdf'
),
(
    'cert-4',
    'AWS Certified Solutions Architect - Associate (SAA-C03)',
    'AWS Certified Solutions Architect - Associate (SAA-C03)',
    'Amazon Web Services (AWS)',
    'Amazon Web Services (AWS)',
    'สิงหาคม 2024 / August 2024',
    'AWS-SAA-2024-7719',
    'https://aws.amazon.com/verification',
    NULL,
    'AWS_Certified_Solutions_Architect.pdf'
);
