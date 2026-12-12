/**
 * Suthida Sunthonrak - Portfolio Application Core Logic
 * Cisco Blue (#049fd9) & Cyber Cyan (#00bceb) Network Engineering Edition
 * Features:
 * - Subtle Twinkling Diamond Background (Non-cluttered, clean mouse parallax)
 * - Soft Ambient Light Follower
 * - Clean, Highly Legible Typography (Plus Jakarta Sans & Prompt)
 * - Bilingual Switcher (TH / EN)
 * - Dark / Light Theme Engine
 * - LocalStorage Persistence
 * - Projects CRUD & Category Filtering
 * - Certifications CRUD & PDF Attachment / Preview
 * - Profile Image Picker & Instant Update
 * - Toast Notification System
 */

(function () {
  'use strict';

  // ==================== 1. DEFAULT DATA & TRANSLATIONS ====================
  // ==================== 1. DEFAULT DATA & TRANSLATIONS ====================
  const TRANSLATIONS = {
    th: {
      nav_role: 'พอร์ตโฟลิโอ Network Engineer',
      nav_home: 'About',
      nav_about: 'About',
      nav_certifications: 'Certifications',
      nav_projects: 'Labs & Projects',
      nav_skills: 'ทักษะ',
      nav_experience: 'ประสบการณ์',
      nav_education: 'การศึกษา',
      nav_exp_edu: 'Experience & Education',
      nav_contact: 'Contact',
      hero_status: 'นักศึกษา ICT พร้อมสำหรับฝึกงาน / งานประจำด้าน Network Engineer',
      hero_about_tag: 'ABOUT',
      hero_headline: 'ออกแบบระบบเครือข่ายเพื่อ <em class="editorial-italic font-normal text-brand-600 dark:text-brand-400">เสถียรภาพ</em> และความปลอดภัยที่ยั่งยืน',
      hero_bio_default: 'ผู้หลงใหลในเทคโนโลยีเครือข่ายที่เรียนรู้ลึกซึ้งยิ่งกว่าในตำรา มุ่งเน้นการลงมือปฏิบัติจริงผ่าน <strong class="font-semibold text-slate-900 dark:text-white underline decoration-brand-500/50 underline-offset-4">Hands-on Labs</strong> เพื่อสร้างความเข้าใจที่ถ่องแท้ใน <strong class="font-semibold text-brand-700 dark:text-brand-400">โครงสร้างเครือข่ายระดับองค์กร (Enterprise Network Architectures)</strong> ตั้งแต่ระบบดั้งเดิม (<strong class="font-semibold text-brand-700 dark:text-brand-400">OSPF, BGP, VLANs</strong>) ไปจนถึงการเขียนสคริปต์อัตโนมัติ (<strong class="font-semibold text-brand-700 dark:text-brand-400">Python, Ansible</strong>) โดยมีเป้าหมายในการร่วมงานกับทีมที่มีความท้าทาย เพื่อนำองค์ความรู้มาสร้างสรรค์ระบบโครงสร้างพื้นฐานที่มีเสถียรภาพและปลอดภัยสูง พร้อมเรียนรู้และก้าวทันเทคโนโลยีใหม่ๆ ของ <strong class="font-semibold text-brand-700 dark:text-brand-400">Cisco</strong> อย่างต่อเนื่อง',
      hero_bio_p1: 'ผู้หลงใหลในเทคโนโลยีเครือข่ายที่เรียนรู้ลึกซึ้งยิ่งกว่าในตำรา มุ่งเน้นการลงมือปฏิบัติจริงผ่าน <strong class="font-semibold text-slate-900 dark:text-white underline decoration-brand-500/50 underline-offset-4">Hands-on Labs</strong> เพื่อสร้างความเข้าใจที่ถ่องแท้ใน <strong class="font-semibold text-brand-700 dark:text-brand-400">โครงสร้างเครือข่ายระดับองค์กร (Enterprise Network Architectures)</strong> ตั้งแต่ระบบดั้งเดิม (<strong class="font-semibold text-brand-700 dark:text-brand-400">OSPF, BGP, VLANs</strong>) ไปจนถึงการเขียนสคริปต์อัตโนมัติ (<strong class="font-semibold text-brand-700 dark:text-brand-400">Python, Ansible</strong>)',
      hero_bio_p2: 'สั่งสมทักษะผ่านการจำลองระบบเครือข่ายบน <strong class="font-semibold text-slate-900 dark:text-white">GNS3, EVE-NG, และ Cisco Packet Tracer</strong> ควบคู่กับการทดลองบนระบบเสมือนจริง <strong class="font-semibold text-slate-900 dark:text-white">Proxmox VE</strong> ติดตั้ง <strong class="font-semibold text-brand-700 dark:text-brand-400">pfSense Firewall</strong>, <strong class="font-semibold text-brand-700 dark:text-brand-400">WireGuard VPN</strong> และระบบมอนิเตอร์ <strong class="font-semibold text-slate-900 dark:text-white">Zabbix</strong> มีความเชื่อมั่นว่าโครงสร้างเครือข่ายที่ดีต้องทำงานได้อย่างราบรื่น เงียบสงบ และพร้อมรองรับการเติบโตอย่างมั่นคง',
      hero_bio_p3: 'มีเป้าหมายหลักในการร่วมงานกับทีมวิศวกรรมที่มีความท้าทาย เพื่อนำองค์ความรู้มาออกแบบและดูแลระบบโครงสร้างพื้นฐานที่มีเสถียรภาพและปลอดภัยสูง ขับเคลื่อนงานโอเปอเรชันด้วย <strong class="font-semibold text-brand-700 dark:text-brand-400">NetDevOps</strong> พร้อมทั้งเรียนรู้และก้าวทันเทคโนโลยีใหม่ๆ ของ <strong class="font-semibold text-brand-700 dark:text-brand-400">Cisco</strong> อย่างไม่หยุดยั้ง',
      label_gpax: 'เกรดเฉลี่ยสะสม (GPAX)',
      badge_honors: 'เกียรตินิยมอันดับ 1',
      label_core_cert: 'ใบรับรองหลัก (Core Cert)',
      badge_ccna_desc: 'Routing, Switching & IP Services',
      label_topologies: 'โครงสร้างระบบแล็บ',
      badge_lab_desc: 'GNS3, EVE-NG & Packet Tracer',
      hero_certs_label: 'ใบรับรองดิจิทัล:',
      label_phone: 'เบอร์โทรศัพท์',
      badge_direct_call: 'ติดต่อได้ตลอดเวลา',
      label_email: 'อีเมล',
      label_location: 'ที่อยู่',
      location_val: 'กรุงเทพมหานคร, ประเทศไทย',
      btn_view_projects: 'ดูผลงานทั้งหมด',
      btn_view_labs: 'ดูโครงสร้างแล็บ & ผลงาน',
      btn_contact_me: 'ติดต่อฉัน',
      btn_resume: 'ดาวน์โหลด Resume (PDF)',
      upload_photo_prompt: 'คลิกเพื่อเปลี่ยนรูปโปรไฟล์',
      upload_photo_note: 'รองรับ JPG, PNG, WebP',
      btn_change_avatar: 'เปลี่ยนรูปโปรไฟล์',
      sec_edu_tag: 'Academic Background',
      sec_edu_title: 'ประวัติการศึกษา',
      sec_edu_sub: 'รากฐานความรู้ด้านเทคโนโลยีสารสนเทศและการสื่อสาร (ICT) วิศวกรรมซอฟต์แวร์ และโครงสร้างพื้นฐานเครือข่าย',
      edu_degree_type: 'ปริญญาตรี (วท.บ.)',
      edu_degree_title: 'สาขาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT)',
      edu_university: 'คณะเทคโนโลยีสารสนเทศและการสื่อสาร',
      edu_period: '2023 - ปัจจุบัน (ปี 4)',
      edu_key_courses_title: 'วิชาเรียนสำคัญ (Key Coursework)',
      edu_honors_title: 'ผลงานและกิจกรรมเด่น',
      edu_honor_1: 'ได้รับทุนการศึกษาผู้มีผลการเรียนดีเด่น 3 ปีซ้อน',
      edu_honor_2: 'กรรมการฝ่ายเทคโนโลยี ชุมนุมคอมพิวเตอร์และนวัตกรรม',
      edu_honor_3: 'รางวัลรองชนะเลิศอันดับ 1 การแข่งขัน ICT Hackathon ระดับมหาวิทยาลัย',
      edu_motto: '"มุ่งมั่นใช้องค์ความรู้ด้าน ICT และโครงสร้างเครือข่าย สร้างสรรค์โซลูชันที่เสถียรและปลอดภัยให้กับองค์กร"',
      sec_skills_tag: 'Technical Expertise',
      sec_skills_title: 'ทักษะและความสามารถเฉพาะทาง',
      sec_skills_sub: 'ครอบคลุมทั้งโปรโตคอลเครือข่ายระดับองค์กร, อุปกรณ์ฮาร์ดแวร์ชั้นนำ, การทำ Network Automation และระบบมอนิเตอร์ระดับมืออาชีพ',
      skills_cat_1: 'Networking Protocols',
      skills_cat_1_sub: 'โปรโตคอลเครือข่ายและการจัดเส้นทาง',
      skills_cat_2: 'Hardware & Vendors',
      skills_cat_2_sub: 'อุปกรณ์ฮาร์ดแวร์และแบรนด์ชั้นนำ',
      skills_cat_3: 'Automation & Scripting',
      skills_cat_3_sub: 'การจัดการเครือข่ายอัตโนมัติด้วยโค้ด',
      skills_cat_4: 'Tools & Monitoring',
      skills_cat_4_sub: 'การวิเคราะห์แพ็กเก็ตและระบบตรวจวัด',
      sec_exp_edu_tag: 'Career & Education',
      sec_exp_edu_title: 'Experience & Education',
      sec_exp_edu_sub: 'เส้นทางประสบการณ์จากการฝึกงานจริงและประวัติการศึกษาด้าน ICT',
      sec_exp_tag: 'Career Journey',
      sec_exp_title: 'ประสบการณ์ทำงาน',
      sec_exp_sub: 'เส้นทางประสบการณ์จากการฝึกงานจริงและงานปฏิบัติการด้านโครงสร้างพื้นฐานระบบเครือข่าย',
      exp_type_intern: 'งานฝึกงาน (Internship)',
      exp_date_1: 'พฤษภาคม 2024 - กรกฎาคม 2024 (3 เดือน)',
      exp_role_1: 'Network Engineering Intern',
      exp_company_1: 'บริษัท อินโนเวทเทค เอ็นเตอร์ไพรส์ เน็ตเวิร์กส์ จำกัด',
      exp_desc_1_1: 'ร่วมติดตั้งและกำหนดค่าสวิตช์และเราเตอร์ Cisco Catalyst สำหรับเครือข่ายระดับองค์กรด้วย VLAN 802.1Q และ Multi-Area OSPF',
      exp_desc_1_2: 'กำหนดค่า Access Control Lists (ACLs) และนโยบายความปลอดภัยเพื่อแบ่งส่วนเครือข่ายระหว่างแผนกและรักษาความปลอดภัยข้อมูล',
      exp_desc_1_3: 'พัฒนา Python Script โดยใช้ไลบรารี Netmiko สำรองข้อมูลคอนฟิกสวิตช์และเราเตอร์กว่า 30 เครื่องแบบอัตโนมัติทุกวัน',
      exp_desc_1_4: 'ใช้งาน Wireshark ในการวิเคราะห์ Packet เพื่อระบุและแก้ไขปัญหา Network Latency และ Packet Loss ร่วมกับทีม Network Operations',
      exp_type_parttime: 'งาน Part-time & Freelance',
      exp_date_2: 'สิงหาคม 2023 - ปัจจุบัน',
      exp_role_2: 'Campus Network & Infrastructure Assistant',
      exp_company_2: 'ศูนย์ปฏิบัติการเครือข่าย คณะ ICT (NOC)',
      exp_desc_2_1: 'ดูแลระบบสวิตช์แล็บคอมพิวเตอร์และแอคเซสพอยต์ (Wi-Fi 6) ของคณะ พร้อมแก้ไขปัญหาการเชื่อมต่อของผู้ใช้งาน',
      exp_desc_2_2: 'ติดตั้งและกำหนดค่าเราเตอร์ pfSense และ WireGuard / IPSec VPN เพื่อการเข้าถึงเซิร์ฟเวอร์แล็บจากภายนอกอย่างปลอดภัย',
      exp_desc_2_3: 'ติดตั้งระบบ Zabbix Server และ Telegraf ร่วมกับ SNMP v2c/v3 เพื่อมอนิเตอร์แบนด์วิดท์และการทำงานของอุปกรณ์เครือข่าย',
      sec_projects_tag: 'Network Engineering Showcase',
      sec_projects_title: 'Labs & Projects',
      sec_projects_sub: 'ผลงานออกแบบโครงสร้างเครือข่ายจริง, ระบบอัตโนมัติด้วยสคริปต์, โฮมแล็บเสมือนจริง และระบบมอนิเตอร์ รองรับการกรองตามหมวดหมู่',
      btn_add_project: 'เพิ่มผลงานใหม่',
      filter_all: 'ทั้งหมด',
      filter_infra: 'Campus & Routing',
      filter_automation: 'Network Automation',
      filter_homelab: 'Homelab & Security',
      filter_monitoring: 'Monitoring & Telemetry',
      projects_empty_title: 'ยังไม่มีรายการผลงานในขณะนี้',
      projects_empty_sub: 'อยู่ระหว่างการจัดทำและอัปเดตข้อมูลแล็บโครงสร้างเครือข่าย',
      sec_certs_tag: 'Certifications & Training',
      sec_certs_title: 'Certifications',
      sec_certs_sub: 'ใบรับรองมาตรฐานวิชาชีพด้าน Network & Security ระดับสากล พร้อมเปิดดูเอกสาร PDF Preview และตรวจสอบสิทธิ์',
      certs_empty_title: 'ยังไม่มีรายการใบรับรองในขณะนี้',
      certs_empty_sub: 'อยู่ระหว่างการอัปเดตข้อมูลและเอกสารใบรับรองมาตรฐานวิชาชีพ',
      skills_empty: 'อยู่ระหว่างการอัปเดตข้อมูลทักษะเฉพาะทาง',
      exp_empty: 'อยู่ระหว่างการอัปเดตประวัติการทำงานและการฝึกงาน',
      edu_empty: 'อยู่ระหว่างการอัปเดตข้อมูลประวัติการศึกษา',
      btn_add_cert: 'เพิ่มใบรับรองใหม่',
      contact_tag: 'CONTACT',
      contact_title: 'มาร่วมสร้างโครงสร้างพื้นฐานที่เสถียรและปลอดภัยไปด้วยกัน',
      contact_sub: 'เทคโนโลยีเครือข่ายมีการพัฒนาอย่างไม่หยุดยั้ง เช่นเดียวกับความมุ่งมั่นในการเรียนรู้ หากคุณกำลังมองหา Network Engineer ที่มีรากฐานความรู้ที่แข็งแกร่งและพร้อมยกระดับระบบด้วย Automation มาร่วมสร้างโครงสร้างพื้นฐานที่มีความเสถียรและปลอดภัยไปด้วยกัน ยินดีที่จะพูดคุยและแลกเปลี่ยนข้อมูลเพิ่มเติมค่ะ',
      contact_email_label: 'EMAIL',
      contact_phone_label: 'PHONE',
      contact_location_label: 'LOCATION',
      form_heading: 'ส่งข้อความติดต่อ',
      form_name: 'Name',
      form_name_placeholder: 'ชื่อ-นามสกุลของคุณ',
      form_email: 'Email',
      form_email_placeholder: 'you@example.com',
      form_inquiry_type: 'Project type',
      opt_select_inquiry: 'เลือกประเภทการติดต่อ...',
      opt_job: 'โอกาสร่วมงานประจำ / ฝึกงาน (Network Engineer)',
      opt_consulting: 'ปรึกษาด้านระบบเครือข่ายและโครงสร้างพื้นฐาน',
      opt_automation: 'ความร่วมมือด้าน Network Automation & Scripting',
      opt_general: 'พูดคุยแลกเปลี่ยนมุมมองทั่วไป',
      form_message: 'About the project',
      form_message_placeholder: 'รายละเอียดงาน ขอบเขต หรือสิ่งที่ต้องการพูดคุย...',
      form_submit: 'Send Inquiry →',
      form_proj_category: 'ประเภทผลงาน',
      form_proj_tags: 'เทคโนโลยีและโปรโตคอล (คั่นด้วยจุลภาค ,)',
      form_proj_image: 'รูปภาพผลงาน',
      form_cert_pdf: 'แนบไฟล์เอกสาร PDF จากเครื่อง',
      btn_cancel: 'ยกเลิก',
      btn_save: 'บันทึก',
      btn_open_tab: 'เปิดในแท็บใหม่',
      modal_del_title: 'ยืนยันการลบรายการ?',
      btn_confirm_delete: 'ลบรายการ',
      toast_profile_updated: 'อัปเดตรูปภาพโปรไฟล์เรียบร้อยแล้ว!',
      toast_project_added: 'เพิ่มผลงานใหม่เรียบร้อยแล้ว',
      toast_project_updated: 'อัปเดตข้อมูลผลงานสำเร็จ',
      toast_project_deleted: 'ลบผลงานเรียบร้อยแล้ว',
      toast_project_img_updated: 'เปลี่ยนรูปภาพผลงานสำเร็จ!',
      toast_cert_added: 'เพิ่มใบรับรองใหม่เรียบร้อยแล้ว',
      toast_cert_updated: 'อัปเดตใบรับรองสำเร็จ',
      toast_cert_deleted: 'ลบใบรับรองเรียบร้อยแล้ว',
      toast_cert_pdf_attached: 'แนบไฟล์เอกสาร PDF เรียบร้อยแล้ว!',
      toast_message_sent: 'ส่งข้อความเรียบร้อยแล้ว ขอบคุณที่ติดต่อเข้ามาค่ะ',
      btn_edit: 'แก้ไข',
      btn_delete: 'ลบ',
      btn_change_img: 'เปลี่ยนรูป',
      btn_view_pdf: 'เปิดดู PDF',
      btn_attach_pdf: 'แนบไฟล์ PDF',
      badge_has_pdf: 'มีไฟล์ PDF แนบแล้ว',
      badge_no_pdf: 'ยังไม่มีไฟล์ PDF',
      footer_terms: 'General Terms',
      footer_privacy: 'Privacy Policy',
      footer_full_privacy: 'Full Privacy Policy',
      footer_dpa: 'DPA',
    },
    en: {
      nav_role: 'Network Portfolio',
      nav_home: 'About',
      nav_about: 'About',
      nav_certifications: 'Certifications',
      nav_projects: 'Labs & Projects',
      nav_skills: 'Skills',
      nav_experience: 'Experience',
      nav_education: 'Education',
      nav_exp_edu: 'Experience & Education',
      nav_contact: 'Contact',
      hero_status: 'ICT Student | Available for Network Engineering Internship / Full-time',
      hero_about_tag: 'ABOUT',
      hero_headline: 'Network infrastructure in service of <em class="editorial-italic font-normal text-brand-600 dark:text-brand-400">stability</em>, not complexity.',
      hero_bio_default: 'I am a <strong class="font-semibold text-slate-900 dark:text-white underline decoration-brand-500/50 underline-offset-4">network enthusiast</strong> who goes beyond textbooks, focusing on <strong class="font-semibold text-brand-700 dark:text-brand-400">hands-on labs</strong> to gain a deep understanding of <strong class="font-semibold text-brand-700 dark:text-brand-400">enterprise network architectures</strong>—ranging from traditional network setups (<strong class="font-semibold text-brand-700 dark:text-brand-400">OSPF, BGP, VLANs</strong>) to automation scripting (<strong class="font-semibold text-brand-700 dark:text-brand-400">Python, Ansible</strong>). My goal is to join a challenging team where I can transform my knowledge into stable, secure infrastructure while continuously learning and mastering new <strong class="font-semibold text-brand-700 dark:text-brand-400">Cisco technologies</strong>.',
      hero_bio_p1: 'I am a <strong class="font-semibold text-slate-900 dark:text-white underline decoration-brand-500/50 underline-offset-4">network enthusiast</strong> who goes beyond textbooks, focusing on <strong class="font-semibold text-brand-700 dark:text-brand-400">hands-on labs</strong> to gain a deep understanding of <strong class="font-semibold text-brand-700 dark:text-brand-400">enterprise network architectures</strong>—ranging from traditional network setups (<strong class="font-semibold text-brand-700 dark:text-brand-400">OSPF, BGP, VLANs</strong>) to automation scripting (<strong class="font-semibold text-brand-700 dark:text-brand-400">Python, Ansible</strong>).',
      hero_bio_p2: 'Technical foundation forged through extensive virtualized topologies in <strong class="font-semibold text-slate-900 dark:text-white">GNS3, EVE-NG, and Cisco Packet Tracer</strong>, complemented by an active <strong class="font-semibold text-slate-900 dark:text-white">Proxmox VE</strong> homelab running <strong class="font-semibold text-brand-700 dark:text-brand-400">pfSense Firewall</strong>, <strong class="font-semibold text-brand-700 dark:text-brand-400">WireGuard VPN</strong>, and real-time <strong class="font-semibold text-slate-900 dark:text-white">Zabbix</strong> telemetry. Built upon the belief that mission-critical infrastructure should be silent, resilient, and engineered to withstand failures gracefully.',
      hero_bio_p3: 'The primary goal is to join a challenging engineering team to architect and maintain high-reliability, secure infrastructure, streamline operations through <strong class="font-semibold text-brand-700 dark:text-brand-400">NetDevOps</strong> automation, and continuously master next-generation <strong class="font-semibold text-brand-700 dark:text-brand-400">Cisco technologies</strong>.',
      label_gpax: 'Cumulative GPA (GPAX)',
      badge_honors: 'First Class Honors',
      label_core_cert: 'Core Certification',
      badge_ccna_desc: 'Routing, Switching & IP Services',
      label_topologies: 'Simulated Topologies',
      badge_lab_desc: 'GNS3, EVE-NG & Packet Tracer',
      hero_certs_label: 'Digital Accreditations:',
      label_phone: 'Phone',
      badge_direct_call: 'Available for call',
      label_email: 'Email',
      label_location: 'Location',
      location_val: 'Bangkok, Thailand',
      btn_view_projects: 'View All Projects',
      btn_view_labs: 'View Labs & Topologies',
      btn_contact_me: 'Contact Me',
      btn_resume: 'Download Resume (PDF)',
      upload_photo_prompt: 'Click to change profile picture',
      upload_photo_note: 'Supports JPG, PNG, WebP',
      btn_change_avatar: 'Change Photo',
      sec_edu_tag: 'Academic Background',
      sec_edu_title: 'Education',
      sec_edu_sub: 'Academic foundation in Information and Communication Technology (ICT), software engineering, and network infrastructure.',
      edu_degree_type: 'Bachelor of Science (B.Sc.)',
      edu_degree_title: 'Information and Communication Technology (ICT)',
      edu_university: 'Faculty of Information and Communication Technology',
      edu_period: '2023 - Present (Senior Year)',
      edu_key_courses_title: 'Key Coursework',
      edu_honors_title: 'Honors & Activities',
      edu_honor_1: 'Academic Excellence Scholarship (3 consecutive years)',
      edu_honor_2: 'Tech Committee Member, Computer & Innovation Club',
      edu_honor_3: '1st Runner-up, University ICT Hackathon 2024',
      edu_motto: '"Passionate about designing resilient, high-performance network infrastructures that keep enterprises securely connected."',
      sec_skills_tag: 'Technical Expertise',
      sec_skills_title: 'Technical Skills & Competencies',
      sec_skills_sub: 'Encompassing enterprise network protocols, multi-vendor hardware, Python & Ansible network automation, and telemetry monitoring stacks.',
      skills_cat_1: 'Networking Protocols',
      skills_cat_1_sub: 'L2/L3 Routing, Switching & Tunneling',
      skills_cat_2: 'Hardware & Vendors',
      skills_cat_2_sub: 'Enterprise Routers, Switches & Firewalls',
      skills_cat_3: 'Automation & Scripting',
      skills_cat_3_sub: 'NetDevOps, Python & Ansible',
      skills_cat_4: 'Tools & Monitoring',
      skills_cat_4_sub: 'Packet Analysis & Telemetry Stack',
      sec_exp_edu_tag: 'Career & Education',
      sec_exp_edu_title: 'Experience & Education',
      sec_exp_edu_sub: 'Hands-on enterprise network engineering experience and academic foundation in ICT.',
      sec_exp_tag: 'Career Journey',
      sec_exp_title: 'Work Experience',
      sec_exp_sub: 'Hands-on experience spanning enterprise network engineering internships and campus infrastructure operations.',
      exp_type_intern: 'Internship',
      exp_date_1: 'May 2024 - July 2024 (3 Months)',
      exp_role_1: 'Network Engineering Intern',
      exp_company_1: 'InnovateTech Enterprise Networks Co., Ltd.',
      exp_desc_1_1: 'Configured and deployed enterprise Cisco Catalyst switches and routers utilizing 802.1Q VLAN trunking and Multi-Area OSPF routing',
      exp_desc_1_2: 'Engineered Access Control Lists (ACLs) and stateful firewall policies for department-level segmentation and threat surface reduction',
      exp_desc_1_3: 'Developed Python automation scripts with Netmiko to automate daily configuration backups and diff audits across 30+ network nodes',
      exp_desc_1_4: 'Leveraged Wireshark for in-depth packet inspection to resolve network latency and intermittent packet drop issues with the NetOps team',
      exp_type_parttime: 'Part-time & Freelance',
      exp_date_2: 'August 2023 - Present',
      exp_role_2: 'Campus Network & Infrastructure Assistant',
      exp_company_2: 'ICT Faculty Network Operations Center (NOC)',
      exp_desc_2_1: 'Maintained computer laboratory network switches, patch panels, and Wi-Fi 6 enterprise access points, resolving student connectivity issues',
      exp_desc_2_2: 'Deployed pfSense firewall/router with site-to-site WireGuard and IPSec VPN tunnels for secure remote lab access',
      exp_desc_2_3: 'Implemented Zabbix Server and Telegraf with SNMP v2c/v3 to monitor bandwidth throughput and trigger automated link failure alerts',
      sec_projects_tag: 'Network Engineering Showcase',
      sec_projects_title: 'Labs & Projects',
      sec_projects_sub: 'Real-world network design architectures, multi-vendor automation scripts, virtualized homelabs, and telemetry dashboards.',
      btn_add_project: 'Add New Project',
      filter_all: 'All',
      filter_infra: 'Campus & Routing',
      filter_automation: 'Network Automation',
      filter_homelab: 'Homelab & Security',
      filter_monitoring: 'Monitoring & Telemetry',
      projects_empty_title: 'No Projects Available',
      projects_empty_sub: 'Network engineering and lab projects are currently being updated.',
      sec_certs_tag: 'Certifications & Training',
      sec_certs_title: 'Certifications',
      sec_certs_sub: 'Industry-standard networking and security certifications with interactive verification and PDF previews.',
      certs_empty_title: 'No Certificates Available',
      certs_empty_sub: 'Professional certification credentials are currently being updated.',
      skills_empty: 'Technical skills information is currently being updated.',
      exp_empty: 'Career and internship experience is currently being updated.',
      edu_empty: 'Academic education information is currently being updated.',
      btn_add_cert: 'Add New Certificate',
      contact_tag: 'CONTACT',
      contact_title: 'Let’s Build a Stable & Secure Infrastructure Together.',
      contact_sub: 'Network technology is constantly evolving, and so am I. If you are looking for a Network Engineer with a solid foundation who is ready to enhance systems through automation, let’s build a stable and secure infrastructure together. Feel free to get in touch to discuss further.',
      contact_email_label: 'EMAIL',
      contact_phone_label: 'PHONE',
      contact_location_label: 'LOCATION',
      form_heading: 'Send a Message',
      form_name: 'Name',
      form_name_placeholder: 'Your full name',
      form_email: 'Email',
      form_email_placeholder: 'you@example.com',
      form_inquiry_type: 'Project type',
      opt_select_inquiry: 'Select a project type...',
      opt_job: 'Full-Time Network Engineer / Internship Role',
      opt_consulting: 'Network Infrastructure & Homelab Consulting',
      opt_automation: 'Automation & Scripting Collaboration',
      opt_general: 'General Discussion & Knowledge Sharing',
      form_message: 'About the project',
      form_message_placeholder: 'The site, the brief, the timeline — anything you already know.',
      form_submit: 'Send Inquiry →',
      form_proj_category: 'Project Category',
      form_proj_tags: 'Technologies & Protocols (Comma separated)',
      form_proj_image: 'Project Image',
      form_cert_pdf: 'Attach PDF Document from Device',
      btn_cancel: 'Cancel',
      btn_save: 'Save',
      btn_open_tab: 'Open in New Tab',
      modal_del_title: 'Confirm Deletion?',
      btn_confirm_delete: 'Delete Item',
      toast_profile_updated: 'Profile photo updated successfully!',
      toast_project_added: 'New project added successfully',
      toast_project_updated: 'Project updated successfully',
      toast_project_deleted: 'Project deleted successfully',
      toast_project_img_updated: 'Project image updated successfully!',
      toast_cert_added: 'New certificate added successfully',
      toast_cert_updated: 'Certificate updated successfully',
      toast_cert_deleted: 'Certificate deleted successfully',
      toast_cert_pdf_attached: 'PDF document attached successfully!',
      toast_message_sent: 'Message sent successfully! Thank you for reaching out.',
      btn_edit: 'Edit',
      btn_delete: 'Delete',
      btn_change_img: 'Change Image',
      btn_view_pdf: 'View PDF',
      btn_attach_pdf: 'Attach PDF',
      badge_has_pdf: 'PDF Attached',
      badge_no_pdf: 'No PDF Attached',
      footer_terms: 'General Terms',
      footer_privacy: 'Privacy Policy',
      footer_full_privacy: 'Full Privacy Policy',
      footer_dpa: 'DPA',
    },
    ko: {
      nav_role: '네트워크 엔지니어 포트폴리오',
      nav_home: 'About',
      nav_about: 'About',
      nav_certifications: 'Certifications',
      nav_projects: 'Labs & Projects',
      nav_skills: 'Skills',
      nav_experience: 'Experience',
      nav_education: 'Education',
      nav_exp_edu: 'Experience & Education',
      nav_contact: 'Contact',
      hero_status: 'ICT 전공생 | 네트워크 엔지니어 인턴 및 정규직 채용 가능',
      hero_about_tag: 'ABOUT',
      hero_headline: '복잡성보다 <em class="editorial-italic font-normal text-brand-600 dark:text-brand-400">안정성</em>과 보안을 위한 네트워크 인프라 설계',
      hero_bio_default: '이론을 넘어 실무 중심의 <strong class="font-semibold text-slate-900 dark:text-white underline decoration-brand-500/50 underline-offset-4">핸즈온 랩(Hands-on Labs)</strong>을 통해 엔터프라이즈 네트워크 아키텍처를 깊이 연구하는 네트워크 엔지니어입니다. 전통적인 네트워크 프로토콜(<strong class="font-semibold text-brand-700 dark:text-brand-400">OSPF, BGP, VLAN</strong>)부터 자동화 스크립팅(<strong class="font-semibold text-brand-700 dark:text-brand-400">Python, Ansible</strong>)까지 폭넓게 탐구하고 있습니다.',
      hero_bio_p1: '이론을 넘어 실무 중심의 <strong class="font-semibold text-slate-900 dark:text-white underline decoration-brand-500/50 underline-offset-4">핸즈온 랩(Hands-on Labs)</strong>을 통해 엔터프라이즈 네트워크 아키텍처를 깊이 연구하는 네트워크 엔지니어입니다. 전통적인 네트워크 프로토콜(<strong class="font-semibold text-brand-700 dark:text-brand-400">OSPF, BGP, VLAN</strong>)부터 자동화 스크립팅(<strong class="font-semibold text-brand-700 dark:text-brand-400">Python, Ansible</strong>)까지 폭넓게 탐구하고 있습니다.',
      hero_bio_p2: '<strong class="font-semibold text-slate-900 dark:text-white">GNS3, EVE-NG, Cisco Packet Tracer</strong> 환경에서 가상 토폴로지를 구축하고, <strong class="font-semibold text-slate-900 dark:text-white">Proxmox VE</strong> 홈랩에서 <strong class="font-semibold text-brand-700 dark:text-brand-400">pfSense 방화벽</strong>, <strong class="font-semibold text-brand-700 dark:text-brand-400">WireGuard VPN</strong>, 그리고 실시간 모니터링 시스템 <strong class="font-semibold text-slate-900 dark:text-white">Zabbix</strong>를 직접 운용하며 실무 역량을 길렀습니다. 핵심 인프라는 항상 조용하고 유연하며 장애를 우아하게 견뎌내야 한다고 믿습니다.',
      hero_bio_p3: '도전적인 엔지니어링 팀에 합류하여 안정적이고 안전한 인프라를 구축하고, <strong class="font-semibold text-brand-700 dark:text-brand-400">NetDevOps</strong> 자동화를 통해 운영 효율성을 극대화하며, 최신 <strong class="font-semibold text-brand-700 dark:text-brand-400">Cisco 기술</strong>을 끊임없이 학습하고 마스터하는 것이 핵심 목표입니다.',
      label_gpax: '누적 학점 (GPAX)',
      badge_honors: '수석/최우등 (First Class Honors)',
      label_core_cert: '핵심 자격증',
      badge_ccna_desc: 'Routing, Switching & IP Services',
      label_topologies: '구축 토폴로지',
      badge_lab_desc: 'GNS3, EVE-NG & Packet Tracer',
      hero_certs_label: '공인 자격 배지:',
      label_phone: '전화번호',
      badge_direct_call: '상시 연락 가능',
      label_email: '이메일',
      label_location: '거주지',
      location_val: '방콕, 태국',
      btn_view_projects: '전체 프로젝트 보기',
      btn_view_labs: '랩 토폴로지 및 성과 보기',
      btn_contact_me: '연락하기',
      btn_resume: '이력서 다운로드 (PDF)',
      upload_photo_prompt: '클릭하여 프로필 사진 변경',
      upload_photo_note: 'JPG, PNG, WebP 지원',
      btn_change_avatar: '사진 변경',
      sec_edu_tag: 'Academic Background',
      sec_edu_title: '학력 사항',
      sec_edu_sub: '정보통신기술(ICT), 소프트웨어 공학 및 네트워크 인프라에 대한 탄탄한 이론과 실무 기초',
      edu_degree_type: '학사 (B.Sc.)',
      edu_degree_title: '정보통신기술학 (ICT)',
      edu_university: 'Faculty of Information and Communication Technology',
      edu_period: '2023 - 현재 (4학년 재학)',
      edu_key_courses_title: '주요 이수 교과목 (Key Coursework)',
      edu_honors_title: '주요 성과 및 대외 활동',
      edu_honor_1: '3년 연속 학업 성적 우수 장학금 수혜',
      edu_honor_2: '컴퓨터 혁신 동아리 기술 운영 위원',
      edu_honor_3: '교내 ICT 해커톤 2024 준우승 (1st Runner-up)',
      edu_motto: '"기업과 사용자를 안전하게 연결하는 고성능·고신뢰 네트워크 인프라 솔루션을 구축합니다."',
      sec_skills_tag: 'Technical Expertise',
      sec_skills_title: '전문 기술 및 역량',
      sec_skills_sub: '엔터프라이즈 네트워크 프로토콜, 멀티 벤더 하드웨어 장비, Python & Ansible 네트워크 자동화 및 원격 측정 모니터링 스택',
      skills_cat_1: 'Networking Protocols',
      skills_cat_1_sub: 'L2/L3 라우팅, 스위칭 & 터널링',
      skills_cat_2: 'Hardware & Vendors',
      skills_cat_2_sub: '엔터프라이즈 라우터, 스위치 & 방화벽',
      skills_cat_3: 'Automation & Scripting',
      skills_cat_3_sub: 'NetDevOps, Python & Ansible',
      skills_cat_4: 'Tools & Monitoring',
      skills_cat_4_sub: '패킷 분석 & 텔레메트리 모니터링',
      sec_exp_edu_tag: 'Career & Education',
      sec_exp_edu_title: 'Experience & Education',
      sec_exp_edu_sub: '엔터프라이즈 네트워크 인턴십 실무 경험 및 ICT 학문적 배경',
      sec_exp_tag: 'Career Journey',
      sec_exp_title: '경력 사항',
      sec_exp_sub: '엔터프라이즈 네트워크 엔지니어링 인턴십 및 캠퍼스 네트워크 운영 실무',
      exp_type_intern: '인턴십 (Internship)',
      exp_date_1: '2024년 5월 - 2024년 7월 (3개월)',
      exp_role_1: 'Network Engineering Intern',
      exp_company_1: 'InnovateTech Enterprise Networks Co., Ltd.',
      exp_desc_1_1: '802.1Q VLAN 트렁킹 및 Multi-Area OSPF 라우팅을 활용한 엔터프라이즈 Cisco Catalyst 스위치 및 라우터 구축 및 구성',
      exp_desc_1_2: '부서별 네트워크 세그멘테이션과 위협 완화를 위한 ACL(Access Control Lists) 및 상태 기반 방화벽 보안 정책 설정',
      exp_desc_1_3: 'Netmiko 라이브러리를 활용한 Python 자동화 스크립트를 개발하여 30대 이상의 네트워크 장비 일일 설정 백업 자동화',
      exp_desc_1_4: 'Wireshark 패킷 분석을 통해 네트워크 지연(Latency) 및 간헐적 패킷 손실 문제를 NetOps 팀과 함께 신속히 진단 및 해결',
      exp_type_parttime: '파트타임 & 프리랜서',
      exp_date_2: '2023년 8월 - 현재',
      exp_role_2: 'Campus Network & Infrastructure Assistant',
      exp_company_2: 'ICT Faculty Network Operations Center (NOC)',
      exp_desc_2_1: '컴퓨터 실습실 네트워크 스위치, 패치 패널 및 Wi-Fi 6 엔터프라이즈 AP 유지 관리 및 사용자 연결 트러블슈팅 지원',
      exp_desc_2_2: '외부에서 실습 서버에 안전하게 접속할 수 있도록 pfSense 라우터 및 Site-to-Site WireGuard / IPSec VPN 구축 및 운영',
      exp_desc_2_3: 'SNMP v2c/v3 연동 Zabbix Server 및 Telegraf를 구축하여 대역폭 사용량 모니터링 및 링크 장애 시 자동 알림 체계 구현',
      sec_projects_tag: 'Network Engineering Showcase',
      sec_projects_title: 'Labs & Projects',
      sec_projects_sub: '실제 기업 네트워크 설계, 벤더 독립적 자동화 스크립트, 가상화 홈랩 및 실시간 모니터링 시스템 구축 성과',
      btn_add_project: '새 프로젝트 추가',
      filter_all: '전체',
      filter_infra: 'Campus & Routing',
      filter_automation: 'Network Automation',
      filter_homelab: 'Homelab & Security',
      filter_monitoring: 'Monitoring & Telemetry',
      projects_empty_title: '등록된 프로젝트가 없습니다',
      projects_empty_sub: '네트워크 엔지니어링 및 랩 프로젝트 정보가 업데이트 중입니다.',
      sec_certs_tag: 'Certifications & Training',
      sec_certs_title: 'Certifications',
      sec_certs_sub: '국제 공인 네트워크 및 보안 자격증, 인터랙티브 검증 및 즉시 열람 가능한 PDF 문서 미리보기 지원',
      certs_empty_title: '등록된 자격증이 없습니다',
      certs_empty_sub: '전문 자격증 정보 및 인증 내역이 업데이트 중입니다.',
      skills_empty: '전문 기술 역량 정보가 업데이트 중입니다.',
      exp_empty: '경력 및 인턴십 정보가 업데이트 중입니다.',
      edu_empty: '학력 및 교육 정보가 업데이트 중입니다.',
      btn_add_cert: '새 자격증 추가',
      contact_tag: 'CONTACT',
      contact_title: '안정적이고 안전한 인프라를 함께 구축해 나갑니다.',
      contact_sub: '네트워크 기술은 끊임없이 진화하고 있으며, 저 역시 지속적으로 성장하고 있습니다. 탄탄한 기본기와 자동화 역량을 겸비한 네트워크 엔지니어를 찾고 계신다면 편하게 연락해 주세요. 함께 안정적이고 견고한 인프라를 만들어가겠습니다.',
      contact_email_label: 'EMAIL',
      contact_phone_label: 'PHONE',
      contact_location_label: 'LOCATION',
      form_heading: '문의 메시지 보내기',
      form_name: 'Name',
      form_name_placeholder: '성함을 입력하세요',
      form_email: 'Email',
      form_email_placeholder: 'you@example.com',
      form_inquiry_type: 'Project type',
      opt_select_inquiry: '문의 유형을 선택하세요...',
      opt_job: '정규직 채용 / 인턴십 기회 (Network Engineer)',
      opt_consulting: '네트워크 인프라 및 홈랩 컨설팅',
      opt_automation: '네트워크 자동화 & 스크립팅 협업',
      opt_general: '일반 문의 및 기술 교류',
      form_message: 'About the project',
      form_message_placeholder: '프로젝트 개요, 일정 또는 나누고 싶은 이야기를 적어주세요...',
      form_submit: 'Send Inquiry →',
      form_proj_category: '프로젝트 카테고리',
      form_proj_tags: '기술 및 프로토콜 (쉼표 , 로 구분)',
      form_proj_image: '프로젝트 이미지',
      form_cert_pdf: '기기에서 PDF 문서 첨부',
      btn_cancel: '취소',
      btn_save: '저장',
      btn_open_tab: '새 탭에서 열기',
      modal_del_title: '정말 삭제하시겠습니까?',
      btn_confirm_delete: '삭제',
      toast_profile_updated: '프로필 사진이 성공적으로 업데이트되었습니다!',
      toast_project_added: '새 프로젝트가 추가되었습니다.',
      toast_project_updated: '프로젝트가 수정되었습니다.',
      toast_project_deleted: '프로젝트가 삭제되었습니다.',
      toast_project_img_updated: '프로젝트 이미지가 변경되었습니다!',
      toast_cert_added: '새 자격증이 추가되었습니다.',
      toast_cert_updated: '자격증 정보가 수정되었습니다.',
      toast_cert_deleted: '자격증이 삭제되었습니다.',
      toast_cert_pdf_attached: 'PDF 문서가 성공적으로 첨부되었습니다!',
      toast_message_sent: '문의 메시지가 성공적으로 전송되었습니다! 곧 회신 드리겠습니다.',
      btn_edit: '수정',
      btn_delete: '삭제',
      btn_change_img: '이미지 변경',
      btn_view_pdf: 'PDF 보기',
      btn_attach_pdf: 'PDF 첨부',
      badge_has_pdf: 'PDF 첨부됨',
      badge_no_pdf: 'PDF 미첨부',
      footer_terms: 'General Terms',
      footer_privacy: 'Privacy Policy',
      footer_full_privacy: 'Full Privacy Policy',
      footer_dpa: 'DPA',
    }
  };

  // Default Application Templates (Empty by default - user creates and manages real content)
  const DEFAULT_PROJECTS = [];
  const DEFAULT_CERTIFICATES = [];

  const DEFAULT_PROFILE = {
    "name_th": "สุธิดา สุนทรรักษ์",
    "name_en": "Suthida Sunthonrak",
    "name_ko": "수티다 순톤락 (Suthida Sunthonrak)",
    "role_th": "วิศวกรโครงสร้างพื้นฐานเครือข่ายและคลาวด์",
    "role_en": "Network & Cloud Infrastructure Engineer",
    "role_ko": "네트워크 및 클라우드 인프라 엔지니어",
    "status_th": "นักศึกษา ICT พร้อมสำหรับฝึกงาน / ทำงานด้าน Network Engineer",
    "status_en": "ICT Student Ready for Network Engineering Internships & Roles",
    "status_ko": "네트워크 엔지니어링 인턴 및 채용 지원 준비 완료",
    "headline_th": "ออกแบบระบบเครือข่ายเพื่อ เสถียรภาพ และความปลอดภัยที่ยั่งยืน",
    "headline_en": "Architecting resilient enterprise networks with stability & security",
    "headline_ko": "안정성과 지속 가능한 보안을 위한 엔터프라이즈 네트워크 설계",
    "bio_th": "ผู้หลงใหลในเทคโนโลยีเครือข่ายที่เรียนรู้ลึกซึ้งยิ่งกว่าในตำรา มุ่งเน้นการลงมือปฏิบัติจริงผ่าน Hands-on Labs เพื่อสร้างความเข้าใจที่ถ่องแท้ในโครงสร้างเครือข่ายระดับองค์กร",
    "bio_en": "I am a network enthusiast who goes beyond textbooks, focusing on hands-on labs to gain a deep understanding of enterprise network architectures.",
    "bio_p1_th": "ผู้หลงใหลในเทคโนโลยีเครือข่ายที่เรียนรู้ลึกซึ้งยิ่งกว่าในตำรา มุ่งเน้นการลงมือปฏิบัติจริงผ่าน Hands-on Labs เพื่อสร้างความเข้าใจที่ถ่องแท้ใน โครงสร้างเครือข่ายระดับองค์กร (Enterprise Network Architectures) ตั้งแต่ระบบดั้งเดิม (OSPF, BGP, VLANs) ไปจนถึงการเขียนสคริปต์อัตโนมัติ (Python, Ansible)",
    "bio_p1_en": "I am a network enthusiast who goes beyond textbooks, focusing on hands-on labs to gain a deep understanding of enterprise network architectures from core protocols (OSPF, BGP, VLANs) to modern automation (Python, Ansible).",
    "bio_p1_ko": "교과서를 넘어 실습 중심의 Hands-on Labs를 통해 엔터프라이즈 네트워크 아키텍처(OSPF, BGP, VLANs)부터 최신 자동화(Python, Ansible)까지 깊이 있게 이해하는 네트워크 엔지니어입니다.",
    "bio_p2_th": "สั่งสมทักษะผ่านการจำลองระบบเครือข่ายบน GNS3, EVE-NG, และ Cisco Packet Tracer ควบคู่กับการทดลองบนระบบเสมือนจริง Proxmox VE ติดตั้ง pfSense Firewall, WireGuard VPN และระบบมอนิเตอร์ Zabbix มีความเชื่อมั่นว่าโครงสร้างเครือข่ายที่ดีต้องทำงานได้อย่างราบรื่น เงียบสงบ และพร้อมรองรับการเติบโตอย่างมั่นคง",
    "bio_p2_en": "Honed hands-on skills through GNS3, EVE-NG, and Cisco Packet Tracer network simulations combined with virtualized Proxmox VE homelabs running pfSense firewalls, WireGuard VPN tunnels, and Zabbix telemetry.",
    "bio_p2_ko": "GNS3, EVE-NG 및 Packet Tracer 시뮬레이션과 Proxmox VE 기반 가상화 홈랩(pfSense 방화벽, WireGuard VPN, Zabbix 모니터링) 구축을 통해 실무 역량을 길렀습니다.",
    "bio_p3_th": "มีเป้าหมายหลักในการร่วมงานกับทีมวิศวกรรมที่มีความท้าทาย เพื่อนำองค์ความรู้มาออกแบบและดูแลระบบโครงสร้างพื้นฐานที่มีเสถียรภาพและปลอดภัยสูง ขับเคลื่อนงานโอเปอเรชันด้วย NetDevOps พร้อมทั้งเรียนรู้และก้าวทันเทคโนโลยีใหม่ๆ ของ Cisco อย่างไม่หยุดยั้ง",
    "bio_p3_en": "Eager to contribute to high-impact engineering teams, designing and maintaining robust infrastructure with NetDevOps methodologies while continuously mastering Cisco enterprise innovations.",
    "bio_p3_ko": "도전적인 엔지니어링 팀에 합류하여 NetDevOps 방식으로 안정적이고 견고한 인프라를 설계 및 운영하며, Cisco 최신 기술을 지속적으로 습득하고자 합니다.",
    "gpax": "3.58",
    "gpax_honors": "",
    "core_cert": "Cisco CCNA",
    "core_cert_desc": "Routing, Switching & IP Services",
    "topologies_count": "",
    "topologies_label": "Topologies",
    "phone": "+66 96 834 8058",
    "email": "suthida.sun@example.com",
    "location": "Bangkok, Thailand",
    "avatarUrl": "profile.png",
    "github": "",
    "linkedin": "",
    "show_badges": false,
    "show_metrics": false,
    "updatedAt": "2026-09-28T17:14:32.155Z"
  };

  const DEFAULT_BADGES = [];
  const DEFAULT_SKILLS = [];
  const DEFAULT_EXPERIENCE = [];

  const DEFAULT_EDUCATION = [
    {
      id: "edu-1",
      date: {
        th: "ปัจจุบัน (ปี 2)",
        en: "ปัจจุบัน (ปี 2)",
        ko: "ปัจจุบัน (ปี 2)"
      },
      degree: {
        th: "วิทยาศาสตรบัณฑิต (วท.บ.) เทคโนโลยีสารสนเทศและการสื่อสาร (ICT)",
        en: "วิทยาศาสตรบัณฑิต (วท.บ.) เทคโนโลยีสารสนเทศและการสื่อสาร (ICT)",
        ko: "วิทยาศาสตรบัณฑิต (วท.บ.) เทคโนโลยีสารสนเทศและการสื่อสาร (ICT)"
      },
      institution: {
        th: "คณะเทคโนโลยีสารสนเทศ สาขาเทคโนโลยีสารสนเทศและการสื่อสาร มหาวิทยาลัยศรีปทุม",
        en: "คณะเทคโนโลยีสารสนเทศ สาขาเทคโนโลยีสารสนเทศและการสื่อสาร มหาวิทยาลัยศรีปทุม",
        ko: "คณะเทคโนโลยีสารสนเทศ สาขาเทคโนโลยีสารสนเทศและการสื่อสาร มหาวิทยาลัยศรีปทุม"
      },
      gpax: "3.58 / 4.00",
      bullets: {
        th: [],
        en: [],
        ko: []
      },
      tags: [],
      updatedAt: "2026-09-28T17:16:52.890Z"
    }
  ];

  // ==================== 2. APPLICATION STATE & SYNC ENGINE ====================
  const DATA_VERSION = 'v5_cleared_data_2026';
  const storedVersion = localStorage.getItem('portfolio_data_version');

  // Automatic data version migration: purge stale empty caches from previous dev sessions
  if (storedVersion !== DATA_VERSION) {
    localStorage.removeItem('portfolio_projects');
    localStorage.removeItem('portfolio_certificates');
    localStorage.removeItem('portfolio_profile');
    localStorage.removeItem('portfolio_badges');
    localStorage.removeItem('portfolio_skills');
    localStorage.removeItem('portfolio_experience');
    localStorage.removeItem('portfolio_education');
    localStorage.setItem('portfolio_data_version', DATA_VERSION);
  }

  const storedProfileImg = localStorage.getItem('portfolio_profile_img');
  const initialProfileImg = (!storedProfileImg || storedProfileImg.includes('unsplash.com')) ? 'profile.png' : storedProfileImg;

  let initialProjects = null;
  let initialCertificates = null;
  let initialProfile = null;
  let initialBadges = null;
  let initialSkills = null;
  let initialExperience = null;
  let initialEducation = null;

  try {
    const raw = localStorage.getItem('portfolio_projects');
    if (raw) initialProjects = JSON.parse(raw);
  } catch (_) {}
  if (!Array.isArray(initialProjects)) {
    initialProjects = DEFAULT_PROJECTS;
  }

  try {
    const raw = localStorage.getItem('portfolio_certificates');
    if (raw) initialCertificates = JSON.parse(raw);
  } catch (_) {}
  if (!Array.isArray(initialCertificates)) {
    initialCertificates = DEFAULT_CERTIFICATES;
  }

  try {
    const raw = localStorage.getItem('portfolio_profile');
    if (raw) initialProfile = JSON.parse(raw);
  } catch (_) {}
  if (!initialProfile || typeof initialProfile !== 'object') {
    initialProfile = DEFAULT_PROFILE;
  }

  try {
    const raw = localStorage.getItem('portfolio_badges');
    if (raw) initialBadges = JSON.parse(raw);
  } catch (_) {}
  if (!Array.isArray(initialBadges)) {
    initialBadges = DEFAULT_BADGES;
  }

  try {
    const raw = localStorage.getItem('portfolio_skills');
    if (raw) initialSkills = JSON.parse(raw);
  } catch (_) {}
  if (!Array.isArray(initialSkills)) {
    initialSkills = DEFAULT_SKILLS;
  }

  try {
    const raw = localStorage.getItem('portfolio_experience');
    if (raw) initialExperience = JSON.parse(raw);
  } catch (_) {}
  if (!Array.isArray(initialExperience)) {
    initialExperience = DEFAULT_EXPERIENCE;
  }

  try {
    const raw = localStorage.getItem('portfolio_education');
    if (raw) initialEducation = JSON.parse(raw);
  } catch (_) {}
  if (!Array.isArray(initialEducation)) {
    initialEducation = DEFAULT_EDUCATION;
  }

  const urlParams = new URLSearchParams(window.location.search);
  const initialViewMode = urlParams.get('mode') === 'admin'
    ? 'admin'
    : (urlParams.get('mode') === 'visitor' ? 'visitor' : (localStorage.getItem('portfolio_view_mode') || 'visitor'));

  const state = {
    lang: localStorage.getItem('portfolio_lang') || 'th',
    theme: localStorage.getItem('portfolio_theme') || 'light',
    viewMode: initialViewMode,
    projects: initialProjects,
    certificates: initialCertificates,
    profile: initialProfile,
    badges: initialBadges,
    skills: initialSkills,
    experience: initialExperience,
    education: initialEducation,
    profileImage: initialProfileImg,
    selectedCategory: 'all',
    activeDeleteTarget: null,
    activeUploadProjectCardId: null,
    activeAttachCertCardId: null
  };

  function saveState() {
    localStorage.setItem('portfolio_lang', state.lang);
    localStorage.setItem('portfolio_theme', state.theme);
    localStorage.setItem('portfolio_projects', JSON.stringify(state.projects));
    localStorage.setItem('portfolio_certificates', JSON.stringify(state.certificates));
    localStorage.setItem('portfolio_profile_img', state.profileImage);
    if (state.profile) localStorage.setItem('portfolio_profile', JSON.stringify(state.profile));
    if (state.badges) localStorage.setItem('portfolio_badges', JSON.stringify(state.badges));
    if (state.skills) localStorage.setItem('portfolio_skills', JSON.stringify(state.skills));
    if (state.experience) localStorage.setItem('portfolio_experience', JSON.stringify(state.experience));
    if (state.education) localStorage.setItem('portfolio_education', JSON.stringify(state.education));
    localStorage.setItem('portfolio_data_version', DATA_VERSION);
  }

  // ==================== 3. INTERACTIVE NETWORK TOPOLOGY MESH BACKGROUND ENGINE ====================
  function initNetworkTopologyBackground() {
    const canvas = document.getElementById('glam-canvas');
    const cursorGlow = document.getElementById('cursor-glow');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dpr = 1;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    // Mouse & Probe coordinates
    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetX = mouseX;
    let targetY = mouseY;
    let glowX = mouseX;
    let glowY = mouseY;
    let isMouseActive = false;

    window.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      isMouseActive = true;
    });

    window.addEventListener('mouseleave', () => {
      isMouseActive = false;
    });

    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        targetX = e.touches[0].clientX;
        targetY = e.touches[0].clientY;
        isMouseActive = true;
      }
    }, { passive: true });

    // Topology Nodes Configuration
    const NODE_COUNT = Math.min(75, Math.max(38, Math.floor((window.innerWidth * window.innerHeight) / 18000)));
    const nodes = [];

    // Types of Network Entities
    const NODE_TYPES = [
      { type: 'core', radius: 4.2, pulseRate: 0.02, label: 'CORE' },
      { type: 'distribution', radius: 2.8, pulseRate: 0.025, label: 'DIST' },
      { type: 'edge', radius: 1.8, pulseRate: 0.03, label: 'EDGE' }
    ];

    for (let i = 0; i < NODE_COUNT; i++) {
      const typeChoice = i % 10 === 0 ? NODE_TYPES[0] : (i % 3 === 0 ? NODE_TYPES[1] : NODE_TYPES[2]);
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        baseX: Math.random() * width,
        baseY: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        type: typeChoice.type,
        radius: typeChoice.radius,
        pulseRate: typeChoice.pulseRate,
        pulsePhase: Math.random() * Math.PI * 2,
        ringPhase: Math.random() * Math.PI * 2,
        rx: 0,
        ry: 0
      });
    }

    // Packet Flow (Traveling ICMP / OSPF LSA Pulses)
    const PACKET_COUNT = 28;
    const packets = [];

    for (let p = 0; p < PACKET_COUNT; p++) {
      packets.push({
        sourceIdx: Math.floor(Math.random() * NODE_COUNT),
        targetIdx: Math.floor(Math.random() * NODE_COUNT),
        progress: Math.random(),
        speed: 0.007 + Math.random() * 0.012,
        size: 1.5 + Math.random() * 1.5,
        colorType: Math.random() > 0.3 ? 'cyan' : 'white'
      });
    }

    // Pick a valid connected target for packet routing
    function pickNextHop(srcIdx) {
      const srcNode = nodes[srcIdx];
      let bestCandidate = Math.floor(Math.random() * NODE_COUNT);
      let closestDist = Infinity;

      // Find an adjacent node within network range
      for (let k = 0; k < nodes.length; k++) {
        if (k === srcIdx) continue;
        const d = Math.hypot(srcNode.rx - nodes[k].rx, srcNode.ry - nodes[k].ry);
        if (d > 25 && d < 145 && d < closestDist) {
          closestDist = d;
          bestCandidate = k;
        }
      }
      return bestCandidate;
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      // Smooth Probe Interpolation
      mouseX += (targetX - mouseX) * 0.045;
      mouseY += (targetY - mouseY) * 0.045;

      glowX += (targetX - glowX) * 0.065;
      glowY += (targetY - glowY) * 0.065;
      if (cursorGlow) {
        cursorGlow.style.left = `${glowX}px`;
        cursorGlow.style.top = `${glowY}px`;
      }

      const isDark = document.documentElement.classList.contains('dark');
      const connectDist = 135;
      const probeRadius = 180;
      const pad = 35;

      // 1. UPDATE NODE POSITIONS & GENTLE TOPOLOGY DRIFT
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        n.pulsePhase += n.pulseRate;
        n.ringPhase += 0.015;

        // Screen wrap
        if (n.x < -pad) n.x = width + pad;
        if (n.x > width + pad) n.x = -pad;
        if (n.y < -pad) n.y = height + pad;
        if (n.y > height + pad) n.y = -pad;

        let renderX = n.x;
        let renderY = n.y;

        // Interactive Probe: Soft gravitational pull & high-intensity ping
        if (isMouseActive) {
          const mdx = mouseX - renderX;
          const mdy = mouseY - renderY;
          const distToProbe = Math.hypot(mdx, mdy);
          if (distToProbe < probeRadius && distToProbe > 2) {
            const pull = (1 - distToProbe / probeRadius) * 1.8;
            renderX += (mdx / distToProbe) * pull * 12;
            renderY += (mdy / distToProbe) * pull * 12;
          }
        }

        n.rx = renderX;
        n.ry = renderY;
      }

      // 2. RENDER TOPOLOGY LINKS (NETWORK CABLES / FIBER TRUNKS)
      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dist = Math.hypot(n1.rx - n2.rx, n1.ry - n2.ry);

          if (dist < connectDist) {
            // Distance factor
            let linkStrength = 1 - dist / connectDist;

            // Probe proximity factor (lines glow brighter near mouse probe)
            const midX = (n1.rx + n2.rx) / 2;
            const midY = (n1.ry + n2.ry) / 2;
            const distToProbe = Math.hypot(midX - mouseX, midY - mouseY);
            let probeBonus = 0;
            if (isMouseActive && distToProbe < probeRadius) {
              probeBonus = (1 - distToProbe / probeRadius) * 0.45;
            }

            const alpha = Math.min(0.85, (linkStrength * 0.22 + probeBonus));

            ctx.save();
            ctx.beginPath();
            ctx.moveTo(n1.rx, n1.ry);
            ctx.lineTo(n2.rx, n2.ry);
            ctx.lineWidth = (n1.type === 'core' || n2.type === 'core') ? 1.2 : 0.75;

            if (isDark) {
              ctx.strokeStyle = probeBonus > 0.2
                ? `rgba(56, 189, 248, ${alpha})`
                : `rgba(0, 188, 235, ${alpha})`;
            } else {
              ctx.strokeStyle = `rgba(4, 159, 217, ${alpha * 0.7})`;
            }
            ctx.stroke();
            ctx.restore();
          }
        }

        // Active Probe Line from cursor to nearby nodes (Network Analyzer)
        if (isMouseActive) {
          const distToCursor = Math.hypot(n1.rx - mouseX, n1.ry - mouseY);
          if (distToCursor < probeRadius * 0.8) {
            const probeAlpha = (1 - distToCursor / (probeRadius * 0.8)) * 0.35;
            ctx.save();
            ctx.beginPath();
            ctx.setLineDash([2, 4]);
            ctx.moveTo(mouseX, mouseY);
            ctx.lineTo(n1.rx, n1.ry);
            ctx.lineWidth = 0.9;
            ctx.strokeStyle = isDark
              ? `rgba(56, 189, 248, ${probeAlpha})`
              : `rgba(4, 159, 217, ${probeAlpha * 0.7})`;
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // 3. RENDER TRAVELING DATA PACKETS (ICMP Ping / Telemetry / OSPF)
      for (let p = 0; p < packets.length; p++) {
        const pkt = packets[p];
        const s = nodes[pkt.sourceIdx];
        const t = nodes[pkt.targetIdx];

        if (!s || !t) continue;

        pkt.progress += pkt.speed;
        if (pkt.progress >= 1) {
          // Packet reached destination, hop to next node
          pkt.progress = 0;
          pkt.sourceIdx = pkt.targetIdx;
          pkt.targetIdx = pickNextHop(pkt.sourceIdx);
          pkt.speed = 0.007 + Math.random() * 0.012;
        }

        const px = s.rx + (t.rx - s.rx) * pkt.progress;
        const py = s.ry + (t.ry - s.ry) * pkt.progress;

        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py, pkt.size, 0, Math.PI * 2);

        if (isDark) {
          if (pkt.colorType === 'white') {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
            ctx.shadowBlur = 6;
            ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
          } else {
            ctx.fillStyle = 'rgba(0, 188, 235, 0.95)';
            ctx.shadowBlur = 6;
            ctx.shadowColor = 'rgba(4, 159, 217, 0.8)';
          }
        } else {
          ctx.fillStyle = 'rgba(4, 159, 217, 0.85)';
        }
        ctx.fill();
        ctx.restore();
      }

      // 4. RENDER TOPOLOGY NODES (ROUTERS, SWITCHES, CORE GATEWAYS)
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const pulse = 0.75 + Math.sin(n.pulsePhase) * 0.25;
        const currentRadius = n.radius * pulse;

        // Proximity to probe
        const distToProbe = isMouseActive ? Math.hypot(n.rx - mouseX, n.ry - mouseY) : Infinity;
        const isProbed = distToProbe < probeRadius;

        ctx.save();

        // Core Node Radar / Ping Ring
        if (n.type === 'core') {
          const ringRadius = n.radius * 2.5 + ((Math.sin(n.ringPhase) + 1) * 6);
          const ringAlpha = Math.max(0, 0.35 - (ringRadius / 25));
          ctx.beginPath();
          ctx.arc(n.rx, n.ry, ringRadius, 0, Math.PI * 2);
          ctx.strokeStyle = isDark
            ? `rgba(56, 189, 248, ${ringAlpha})`
            : `rgba(4, 159, 217, ${ringAlpha * 0.7})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Node Glow
        if (isDark) {
          ctx.shadowBlur = (n.type === 'core' || isProbed) ? 12 : 5;
          ctx.shadowColor = isProbed
            ? 'rgba(56, 189, 248, 0.9)'
            : 'rgba(0, 188, 235, 0.75)';
        }

        // Node Body
        ctx.beginPath();
        ctx.arc(n.rx, n.ry, currentRadius, 0, Math.PI * 2);

        if (isDark) {
          if (n.type === 'core' || isProbed) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.98)';
          } else if (n.type === 'distribution') {
            ctx.fillStyle = 'rgba(56, 189, 248, 0.9)';
          } else {
            ctx.fillStyle = 'rgba(0, 188, 235, 0.75)';
          }
        } else {
          ctx.fillStyle = n.type === 'core'
            ? 'rgba(0, 80, 115, 0.95)'
            : 'rgba(4, 159, 217, 0.75)';
        }
        ctx.fill();

        ctx.restore();
      }

      requestAnimationFrame(animate);
    }

    animate();
  }

  // ==================== 4. TOAST NOTIFICATION SYSTEM ====================
  function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border text-sm font-medium transition-all duration-300 transform translate-x-full ${
      type === 'danger'
        ? 'bg-red-50 dark:bg-red-950/95 text-red-700 dark:text-red-200 border-red-200 dark:border-red-900'
        : 'bg-white/95 dark:bg-[#0b162c]/95 text-slate-900 dark:text-white border-brand-200 dark:border-brand-900/80 shadow-brand-700/10 backdrop-blur-md'
    }`;

    const iconHtml = type === 'danger'
      ? `<span class="w-6 h-6 rounded-full bg-red-100 dark:bg-red-900/80 text-red-600 flex items-center justify-center shrink-0 text-xs">✕</span>`
      : `<span class="w-6 h-6 rounded-full bg-brand-700 text-white flex items-center justify-center shrink-0 text-xs">✓</span>`;

    toast.innerHTML = `
      ${iconHtml}
      <span class="flex-1">${message}</span>
      <button class="text-slate-400 hover:text-slate-600 dark:hover:text-white ml-2 text-xs" onclick="this.parentElement.remove()">✕</button>
    `;

    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.remove('translate-x-full');
    });

    setTimeout(() => {
      toast.classList.add('translate-x-full', 'opacity-0');
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  // ==================== DEVELOPER TERMINAL / TYPEWRITER EFFECT ====================
  let typewriterTimer = null;
  function typewriteJobTitle(text, speed = 35) {
    const roleEl = document.getElementById('hero-role');
    if (!roleEl) return;

    if (typewriterTimer) {
      clearTimeout(typewriterTimer);
      typewriterTimer = null;
    }

    roleEl.textContent = '';
    let i = 0;

    function typeNextChar() {
      if (i < text.length) {
        roleEl.textContent = text.slice(0, i + 1);
        i++;
        typewriterTimer = setTimeout(typeNextChar, speed);
      }
    }

    setTimeout(typeNextChar, 100);
  }

  // ==================== 5. BILINGUAL LANGUAGE ENGINE ====================
  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem('portfolio_lang', lang);

    document.documentElement.lang = lang;

    const badge = document.getElementById('lang-badge');
    if (badge) {
      if (lang === 'th') {
        badge.innerHTML = '<span class="text-brand-700 dark:text-brand-400 font-bold">TH</span><span class="text-slate-400 dark:text-slate-500 mx-1 font-normal">/</span><span class="text-slate-400 dark:text-slate-500 font-medium">EN</span><span class="text-slate-400 dark:text-slate-500 mx-1 font-normal">/</span><span class="text-slate-400 dark:text-slate-500 font-medium">KO</span>';
      } else if (lang === 'en') {
        badge.innerHTML = '<span class="text-slate-400 dark:text-slate-500 font-medium">TH</span><span class="text-slate-400 dark:text-slate-500 mx-1 font-normal">/</span><span class="text-brand-700 dark:text-brand-400 font-bold">EN</span><span class="text-slate-400 dark:text-slate-500 mx-1 font-normal">/</span><span class="text-slate-400 dark:text-slate-500 font-medium">KO</span>';
      } else if (lang === 'ko') {
        badge.innerHTML = '<span class="text-slate-400 dark:text-slate-500 font-medium">TH</span><span class="text-slate-400 dark:text-slate-500 mx-1 font-normal">/</span><span class="text-slate-400 dark:text-slate-500 font-medium">EN</span><span class="text-slate-400 dark:text-slate-500 mx-1 font-normal">/</span><span class="text-brand-700 dark:text-brand-400 font-bold">KO</span>';
      }
    }

    const heroName = document.getElementById('hero-name');
    if (heroName) {
      if (lang === 'th') {
        heroName.textContent = 'สุธิดา สุนทรรักษ์';
      } else if (lang === 'ko') {
        heroName.textContent = '수티다 순톤락 (Suthida Sunthonrak)';
      } else {
        heroName.textContent = 'Suthida Sunthonrak';
      }
    }
    const targetRole = 'Network & Cloud Infrastructure Engineer';
    typewriteJobTitle(targetRole, 32);

    const trans = TRANSLATIONS[lang] || TRANSLATIONS.th;
    document.querySelectorAll('[data-i18n]').forEach((elem) => {
      const key = elem.getAttribute('data-i18n');
      if (trans[key]) {
        if (typeof trans[key] === 'string' && trans[key].includes('<')) {
          elem.innerHTML = trans[key];
        } else {
          elem.textContent = trans[key];
        }
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((elem) => {
      const key = elem.getAttribute('data-i18n-placeholder');
      if (trans[key]) {
        elem.placeholder = trans[key];
      }
    });

    renderDynamicProfile();
    renderDynamicBadges();
    renderDynamicSkills();
    renderDynamicExperience();
    renderDynamicEducation();
    renderProjects();
    renderCertificates();
    refreshIcons();
  }

  function toggleLanguage() {
    let nextLang = 'th';
    if (state.lang === 'th') nextLang = 'en';
    else if (state.lang === 'en') nextLang = 'ko';
    else nextLang = 'th';

    applyLanguage(nextLang);
    const heroName = document.getElementById('hero-name');
    if (heroName) {
      heroName.style.animation = 'none';
      void heroName.offsetWidth;
      heroName.style.animation = 'heroShimmerSweep 5s cubic-bezier(0.2, 0.7, 0.3, 1) forwards';
    }

    let toastMsg = 'เปลี่ยนภาษาเป็น: ภาษาไทย';
    if (nextLang === 'en') toastMsg = 'Language switched to: English';
    else if (nextLang === 'ko') toastMsg = '언어가 한국어로 변경되었습니다 (Language: Korean)';
    showToast(toastMsg);
  }

  // ==================== 6. DARK / LIGHT THEME ENGINE ====================
  function applyTheme(theme) {
    state.theme = theme;
    localStorage.setItem('portfolio_theme', theme);
    const root = document.documentElement;

    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    refreshIcons();
  }

  function toggleTheme() {
    const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  }

  // ==================== 7. PROFILE IMAGE UPLOAD ====================
  function initProfileImageHandler() {
    const fileInput = document.getElementById('profile-file-input');
    const profileImg = document.getElementById('profile-img');

    if (profileImg && state.profileImage) {
      profileImg.src = state.profileImage;
    }

    if (fileInput) {
      fileInput.addEventListener('change', function (e) {
        const file = e.target.files[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
          showToast('กรุณาเลือกไฟล์รูปภาพที่ถูกต้อง (JPG, PNG, WebP)', 'danger');
          return;
        }

        const reader = new FileReader();
        reader.onload = function (event) {
          const dataUrl = event.target.result;
          state.profileImage = dataUrl;
          if (profileImg) profileImg.src = dataUrl;
          saveState();
          showToast(TRANSLATIONS[state.lang].toast_profile_updated);
        };
        reader.readAsDataURL(file);
        fileInput.value = '';
      });
    }
  }

  // ==================== 8. PROJECTS CRUD & FILTERING ====================
  function renderProjects() {
    const container = document.getElementById('projects-container');
    const emptyState = document.getElementById('projects-empty-state');
    if (!container) return;

    container.innerHTML = '';
    const lang = state.lang;
    const t = TRANSLATIONS[lang];

    const filtered = state.selectedCategory === 'all'
      ? state.projects
      : state.projects.filter(p => p.category === state.selectedCategory);

    if (filtered.length === 0) {
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    } else {
      if (emptyState) emptyState.classList.add('hidden');
    }

    filtered.forEach((proj) => {
      const title = typeof proj.title === 'object' ? (proj.title[lang] || proj.title.en || proj.title.th) : proj.title;
      const desc = typeof proj.description === 'object' ? (proj.description[lang] || proj.description.en || proj.description.th) : proj.description;
      const categoryBadge = proj.category.toUpperCase();

      const card = document.createElement('div');
      card.className = 'glass-panel rounded-3xl overflow-hidden flex flex-col justify-between group hover:border-brand-300 dark:hover:border-brand-700 hover:-translate-y-1 transition-all duration-300 shadow-xs hover:shadow-lg';

      card.innerHTML = `
        <!-- Image & Category Overlay -->
        <div class="relative h-40 sm:h-44 w-full overflow-hidden bg-slate-100 dark:bg-[#0c162c]">
          <img src="${proj.imageUrl || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'}" alt="${title}" class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500">
          
          <div class="absolute top-2.5 left-2.5">
            <span class="px-2.5 py-1 rounded-xl text-[10px] font-bold tracking-wider uppercase bg-white/95 dark:bg-[#0b162c]/95 text-brand-700 dark:text-brand-400 backdrop-blur-md shadow-xs border border-brand-200/80 dark:border-brand-900/80">
              ${categoryBadge}
            </span>
          </div>
        </div>

        <!-- Content -->
        <div class="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3.5">
          <div class="space-y-1.5">
            <h3 class="text-base font-bold text-slate-900 dark:text-white leading-snug line-clamp-2 min-h-[2.6rem]" title="${title}">
              ${title}
            </h3>
            <p class="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed font-normal min-h-[3.25rem]">
              ${desc}
            </p>
          </div>

          <!-- Tags -->
          <div class="flex flex-wrap gap-1 pt-0.5">
            ${(proj.tags || []).slice(0, 4).map(tag => `
              <span class="px-2 py-0.5 rounded-lg bg-brand-50/70 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300 text-[10px] sm:text-[11px] font-medium border border-brand-100 dark:border-brand-900/40">
                ${tag}
              </span>
            `).join('')}
            ${(proj.tags || []).length > 4 ? `
              <span class="px-1.5 py-0.5 rounded-lg bg-slate-100 dark:bg-[#0c162c] text-slate-500 dark:text-slate-400 text-[10px] font-medium" title="${(proj.tags || []).slice(4).join(', ')}">
                +${(proj.tags || []).length - 4}
              </span>
            ` : ''}
          </div>

          <!-- URLs & Visitor Actions Toolbar (Read-Only) -->
          ${(proj.demoUrl && proj.demoUrl !== '#') || (proj.githubUrl && proj.githubUrl !== '#') ? `
          <div class="pt-3 border-t border-slate-100 dark:border-brand-900/60 flex items-center justify-end gap-2">
            ${proj.demoUrl && proj.demoUrl !== '#' ? `
              <a href="${proj.demoUrl}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl bg-brand-700 hover:bg-brand-600 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs" title="Live Demo">
                <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                <span>Live Demo</span>
              </a>
            ` : ''}
            ${proj.githubUrl && proj.githubUrl !== '#' ? `
              <a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-brand-900/60 bg-white dark:bg-[#0c162c] hover:bg-brand-50 dark:hover:bg-brand-950/60 hover:text-brand-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs" title="GitHub Repository">
                <i data-lucide="github" class="w-3.5 h-3.5"></i>
                <span>GitHub</span>
              </a>
            ` : ''}
          </div>
          ` : ''}
        </div>
      `;

      container.appendChild(card);
    });

    refreshIcons();
  }

  function initFilterButtons() {
    const filterButtons = document.querySelectorAll('.project-filter-btn');
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-category');
        state.selectedCategory = category;

        filterButtons.forEach((b) => {
          b.classList.remove('bg-brand-700', 'text-white', 'shadow-xs');
          b.classList.add('bg-white', 'dark:bg-[#0b162c]', 'text-slate-600', 'dark:text-slate-300');
        });
        btn.classList.add('bg-brand-700', 'text-white', 'shadow-xs');
        btn.classList.remove('bg-white', 'dark:bg-[#0b162c]', 'text-slate-600', 'dark:text-slate-300');

        renderProjects();
      });
    });
  }

  // ==================== 9. PROJECT MODAL HANDLERS ====================
  function openAddProjectModal() {
    const modal = document.getElementById('project-modal');
    const form = document.getElementById('project-form');
    const titleElem = document.getElementById('project-modal-title');
    const editIdInput = document.getElementById('project-edit-id');
    const previewContainer = document.getElementById('proj-img-preview-container');

    if (!modal || !form) return;

    form.reset();
    editIdInput.value = '';
    titleElem.textContent = state.lang === 'th' ? '➕ เพิ่มผลงานใหม่' : (state.lang === 'ko' ? '➕ 새 프로젝트 추가' : '➕ Add New Project');
    if (previewContainer) previewContainer.classList.add('hidden');

    modal.classList.add('active');
  }

  function openEditProjectModal(id) {
    const proj = state.projects.find(p => p.id === id);
    if (!proj) return;

    const modal = document.getElementById('project-modal');
    const form = document.getElementById('project-form');
    const titleElem = document.getElementById('project-modal-title');
    const editIdInput = document.getElementById('project-edit-id');
    const previewContainer = document.getElementById('proj-img-preview-container');
    const previewImg = document.getElementById('proj-img-preview');

    if (!modal || !form) return;

    editIdInput.value = proj.id;
    titleElem.textContent = state.lang === 'th' ? '✏️ แก้ไขข้อมูลผลงาน' : (state.lang === 'ko' ? '✏️ 프로젝트 정보 수정' : '✏️ Edit Project Details');

    document.getElementById('proj-category').value = proj.category;
    document.getElementById('proj-title-th').value = typeof proj.title === 'object' ? proj.title.th : proj.title;
    document.getElementById('proj-title-en').value = typeof proj.title === 'object' ? proj.title.en : proj.title;
    document.getElementById('proj-desc-th').value = typeof proj.description === 'object' ? proj.description.th : proj.description;
    document.getElementById('proj-desc-en').value = typeof proj.description === 'object' ? proj.description.en : proj.description;
    document.getElementById('proj-tags').value = (proj.tags || []).join(', ');
    document.getElementById('proj-demo-url').value = proj.demoUrl || '';
    document.getElementById('proj-github-url').value = proj.githubUrl || '';
    document.getElementById('proj-image-url').value = proj.imageUrl || '';

    if (proj.imageUrl && previewContainer && previewImg) {
      previewImg.src = proj.imageUrl;
      previewContainer.classList.remove('hidden');
    }

    modal.classList.add('active');
  }

  function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (modal) modal.classList.remove('active');
  }

  function handleSaveProject(event) {
    event.preventDefault();
    const editId = document.getElementById('project-edit-id').value;
    const category = document.getElementById('proj-category').value;
    const titleTh = document.getElementById('proj-title-th').value.trim();
    const titleEn = document.getElementById('proj-title-en').value.trim();
    const descTh = document.getElementById('proj-desc-th').value.trim();
    const descEn = document.getElementById('proj-desc-en').value.trim();
    const tagsRaw = document.getElementById('proj-tags').value;
    const demoUrl = document.getElementById('proj-demo-url').value.trim();
    const githubUrl = document.getElementById('proj-github-url').value.trim();
    const imageUrl = document.getElementById('proj-image-url').value.trim();
    const fileInput = document.getElementById('proj-file-input');

    const tags = tagsRaw.split(',').map(t => t.trim()).filter(Boolean);

    const saveProjectData = (finalImageUrl) => {
      if (editId) {
        const index = state.projects.findIndex(p => p.id === editId);
        if (index !== -1) {
          state.projects[index] = {
            ...state.projects[index],
            category,
            title: { th: titleTh, en: titleEn },
            description: { th: descTh, en: descEn },
            tags,
            demoUrl,
            githubUrl,
            imageUrl: finalImageUrl || state.projects[index].imageUrl
          };
          showToast(TRANSLATIONS[state.lang].toast_project_updated);
        }
      } else {
        const newProj = {
          id: 'proj-' + Date.now(),
          category,
          title: { th: titleTh, en: titleEn },
          description: { th: descTh, en: descEn },
          tags,
          demoUrl,
          githubUrl,
          imageUrl: finalImageUrl || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80'
        };
        state.projects.unshift(newProj);
        showToast(TRANSLATIONS[state.lang].toast_project_added);
      }

      saveState();
      renderProjects();
      closeProjectModal();
    };

    if (fileInput && fileInput.files && fileInput.files[0]) {
      const reader = new FileReader();
      reader.onload = function (e) {
        saveProjectData(e.target.result);
      };
      reader.readAsDataURL(fileInput.files[0]);
    } else {
      saveProjectData(imageUrl);
    }
  }

  function triggerProjectCardImageUpload(projId) {
    state.activeUploadProjectCardId = projId;
    const cardInput = document.getElementById('card-img-input');
    if (cardInput) {
      cardInput.click();
    }
  }

  function initCardImageUploader() {
    const cardInput = document.getElementById('card-img-input');
    if (!cardInput) return;

    cardInput.addEventListener('change', function (e) {
      const file = e.target.files[0];
      if (!file || !state.activeUploadProjectCardId) return;

      const reader = new FileReader();
      reader.onload = function (event) {
        const dataUrl = event.target.result;
        const proj = state.projects.find(p => p.id === state.activeUploadProjectCardId);
        if (proj) {
          proj.imageUrl = dataUrl;
          saveState();
          renderProjects();
          showToast(TRANSLATIONS[state.lang].toast_project_img_updated);
        }
        state.activeUploadProjectCardId = null;
      };
      reader.readAsDataURL(file);
      cardInput.value = '';
    });
  }

  // ==================== 10. CERTIFICATIONS CRUD & PDF ATTACHMENT ====================
  function renderCertificates() {
    const container = document.getElementById('certificates-container');
    const emptyState = document.getElementById('certificates-empty-state');
    if (!container) return;

    container.innerHTML = '';
    const lang = state.lang;
    const t = TRANSLATIONS[lang];

    if (!state.certificates || state.certificates.length === 0) {
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    } else {
      if (emptyState) emptyState.classList.add('hidden');
    }

    state.certificates.forEach((cert) => {
      const title = typeof cert.title === 'object' ? (cert.title[lang] || cert.title.en || cert.title.th) : cert.title;
      const issuer = typeof cert.issuer === 'object' ? (cert.issuer[lang] || cert.issuer.en || cert.issuer.th) : cert.issuer;
      const hasPdf = Boolean(cert.pdfData);
      const certDate = typeof cert.date === 'object' ? (cert.date[lang] || cert.date.en || cert.date.th) : cert.date;
      const dateLabel = lang === 'th' ? 'วันที่:' : (lang === 'ko' ? '취득일:' : 'Date:');
      const idLabel = lang === 'th' ? 'รหัส:' : (lang === 'ko' ? '자격증 ID:' : 'ID:');

      const card = document.createElement('div');
      card.className = 'glass-panel rounded-3xl p-5 sm:p-5.5 flex flex-col justify-between space-y-5 group hover:border-brand-300 dark:hover:border-brand-700 hover:-translate-y-1 transition-all duration-300 shadow-xs hover:shadow-lg';

      card.innerHTML = `
        <div class="space-y-3.5">
          <div class="flex items-center justify-between">
            <div class="w-10 h-10 rounded-2xl bg-brand-50 dark:bg-brand-950/80 text-brand-700 dark:text-brand-300 flex items-center justify-center shrink-0">
              <i data-lucide="award" class="w-5 h-5"></i>
            </div>

            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold ${
              hasPdf 
                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                : 'bg-slate-100 dark:bg-[#0c162c] text-slate-500 dark:text-slate-400 border border-slate-200/80 dark:border-brand-900/60'
            }">
              <i data-lucide="${hasPdf ? 'file-check-2' : 'file-minus'}" class="w-3 h-3"></i>
              <span class="whitespace-nowrap">${hasPdf ? t.badge_has_pdf : t.badge_no_pdf}</span>
            </span>
          </div>

          <div class="space-y-1">
            <h3 class="text-base font-bold text-slate-900 dark:text-white leading-snug line-clamp-2" title="${title}">
              ${title}
            </h3>
            <p class="text-xs font-semibold text-brand-700 dark:text-brand-400 truncate">
              ${issuer}
            </p>
          </div>

          <div class="space-y-1 text-xs text-slate-500 dark:text-slate-400 pt-0.5">
            <div class="text-[11px]"><span class="font-medium">${dateLabel}</span> ${certDate}</div>
            ${cert.credentialId ? `<div class="text-[11px] truncate"><span class="font-medium">${idLabel}</span> <code class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#081226] text-[10px] sm:text-[11px] text-slate-700 dark:text-slate-300 font-mono">${cert.credentialId}</code></div>` : ''}
          </div>
        </div>

        <div class="pt-3.5 border-t border-slate-100 dark:border-brand-900/60 flex items-center gap-2">
          <button onclick="window.portfolioApp.openPdfViewer('${cert.id}')" class="flex-1 py-2 px-3 rounded-xl bg-brand-700 hover:bg-brand-600 text-white text-xs font-semibold shadow-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer" title="${t.btn_view_pdf}">
            <i data-lucide="file-text" class="w-3.5 h-3.5 shrink-0"></i>
            <span class="truncate">${t.btn_view_pdf}</span>
          </button>
          ${cert.credentialUrl && cert.credentialUrl !== '#' ? `
            <a href="${cert.credentialUrl}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-2 rounded-xl border border-slate-200 dark:border-brand-900/60 bg-white dark:bg-[#0c162c] hover:bg-brand-50 dark:hover:bg-brand-950/60 hover:text-brand-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center justify-center gap-1 transition-all shadow-xs" title="Verify Credential">
              <i data-lucide="external-link" class="w-3.5 h-3.5 shrink-0"></i>
              <span class="hidden sm:inline">Verify</span>
            </a>
          ` : ''}
        </div>
      `;

      container.appendChild(card);
    });

    refreshIcons();
  }

  function openAddCertModal() {
    const modal = document.getElementById('certificate-modal');
    const form = document.getElementById('cert-form');
    const titleElem = document.getElementById('cert-modal-title');
    const editIdInput = document.getElementById('cert-edit-id');
    const pdfName = document.getElementById('cert-pdf-name');

    if (!modal || !form) return;

    form.reset();
    editIdInput.value = '';
    titleElem.textContent = state.lang === 'th' ? '➕ เพิ่มใบรับรองใหม่' : (state.lang === 'ko' ? '➕ 새 자격증 추가' : '➕ Add New Certificate');
    if (pdfName) pdfName.textContent = state.lang === 'th' ? 'ยังไม่มีไฟล์ PDF แนบ (สามารถเพิ่มได้ภายหลัง)' : (state.lang === 'ko' ? '첨부된 PDF 문서 없음 (나중에 추가 가능)' : 'No PDF document attached yet (can attach later)');

    modal.classList.add('active');
  }

  function openEditCertModal(id) {
    const cert = state.certificates.find(c => c.id === id);
    if (!cert) return;

    const modal = document.getElementById('certificate-modal');
    const form = document.getElementById('cert-form');
    const titleElem = document.getElementById('cert-modal-title');
    const editIdInput = document.getElementById('cert-edit-id');
    const pdfName = document.getElementById('cert-pdf-name');

    if (!modal || !form) return;

    editIdInput.value = cert.id;
    titleElem.textContent = state.lang === 'th' ? '✏️ แก้ไขข้อมูลใบรับรอง' : (state.lang === 'ko' ? '✏️ 자격증 정보 수정' : '✏️ Edit Certificate Details');

    document.getElementById('cert-title-th').value = typeof cert.title === 'object' ? cert.title.th : cert.title;
    document.getElementById('cert-title-en').value = typeof cert.title === 'object' ? cert.title.en : cert.title;
    document.getElementById('cert-issuer-th').value = typeof cert.issuer === 'object' ? cert.issuer.th : cert.issuer;
    document.getElementById('cert-issuer-en').value = typeof cert.issuer === 'object' ? cert.issuer.en : cert.issuer;
    document.getElementById('cert-date').value = cert.date || '';
    document.getElementById('cert-credential-id').value = cert.credentialId || '';

    if (pdfName) {
      pdfName.textContent = cert.pdfName || (cert.pdfData ? 'มีไฟล์ PDF แนบอยู่แล้ว' : 'ยังไม่มีไฟล์ PDF');
    }

    modal.classList.add('active');
  }

  function closeCertModal() {
    const modal = document.getElementById('certificate-modal');
    if (modal) modal.classList.remove('active');
  }

  function handleSaveCertificate(event) {
    event.preventDefault();
    const editId = document.getElementById('cert-edit-id').value;
    const titleTh = document.getElementById('cert-title-th').value.trim();
    const titleEn = document.getElementById('cert-title-en').value.trim();
    const issuerTh = document.getElementById('cert-issuer-th').value.trim();
    const issuerEn = document.getElementById('cert-issuer-en').value.trim();
    const date = document.getElementById('cert-date').value.trim();
    const credentialId = document.getElementById('cert-credential-id').value.trim();
    const fileInput = document.getElementById('cert-file-input');

    const saveCertData = (pdfData, pdfName) => {
      if (editId) {
        const index = state.certificates.findIndex(c => c.id === editId);
        if (index !== -1) {
          state.certificates[index] = {
            ...state.certificates[index],
            title: { th: titleTh, en: titleEn },
            issuer: { th: issuerTh, en: issuerEn },
            date,
            credentialId,
            pdfData: pdfData !== undefined ? pdfData : state.certificates[index].pdfData,
            pdfName: pdfName !== undefined ? pdfName : state.certificates[index].pdfName
          };
          showToast(TRANSLATIONS[state.lang].toast_cert_updated);
        }
      } else {
        const newCert = {
          id: 'cert-' + Date.now(),
          title: { th: titleTh, en: titleEn },
          issuer: { th: issuerTh, en: issuerEn },
          date,
          credentialId,
          pdfData: pdfData || null,
          pdfName: pdfName || 'certificate.pdf'
        };
        state.certificates.unshift(newCert);
        showToast(TRANSLATIONS[state.lang].toast_cert_added);
      }

      saveState();
      renderCertificates();
      closeCertModal();
    };

    if (fileInput && fileInput.files && fileInput.files[0]) {
      const file = fileInput.files[0];
      const reader = new FileReader();
      reader.onload = function (e) {
        saveCertData(e.target.result, file.name);
      };
      reader.readAsDataURL(file);
    } else {
      saveCertData(undefined, undefined);
    }
  }

  function triggerCertPdfUpload(certId) {
    state.activeAttachCertCardId = certId;
    const cardInput = document.getElementById('card-pdf-input');
    if (cardInput) {
      cardInput.click();
    }
  }

  function initCardPdfUploader() {
    const cardInput = document.getElementById('card-pdf-input');
    if (!cardInput) return;

    cardInput.addEventListener('change', function (e) {
      const file = e.target.files[0];
      if (!file || !state.activeAttachCertCardId) return;

      if (file.type !== 'application/pdf') {
        showToast('กรุณาเลือกไฟล์เอกสาร PDF เท่านั้น', 'danger');
        return;
      }

      const reader = new FileReader();
      reader.onload = function (event) {
        const cert = state.certificates.find(c => c.id === state.activeAttachCertCardId);
        if (cert) {
          cert.pdfData = event.target.result;
          cert.pdfName = file.name;
          saveState();
          renderCertificates();
          showToast(TRANSLATIONS[state.lang].toast_cert_pdf_attached);
        }
        state.activeAttachCertCardId = null;
      };
      reader.readAsDataURL(file);
      cardInput.value = '';
    });
  }

  // ==================== 11. PDF VIEWER MODAL ====================
  function openPdfViewer(certId) {
    const cert = state.certificates.find(c => c.id === certId);
    if (!cert) return;

    const modal = document.getElementById('pdf-viewer-modal');
    const modalTitle = document.getElementById('pdf-modal-title');
    const modalSubtitle = document.getElementById('pdf-modal-subtitle');
    const frame = document.getElementById('pdf-modal-frame');
    const simView = document.getElementById('pdf-simulated-view');
    const openNewTabBtn = document.getElementById('pdf-open-newtab-btn');

    const title = typeof cert.title === 'object' ? (cert.title[state.lang] || cert.title.th) : cert.title;
    const issuer = typeof cert.issuer === 'object' ? (cert.issuer[state.lang] || cert.issuer.th) : cert.issuer;

    if (modalTitle) modalTitle.textContent = title;
    if (modalSubtitle) modalSubtitle.textContent = issuer + ' • ' + cert.date;

    if (cert.pdfData) {
      if (frame) {
        frame.src = cert.pdfData;
        frame.classList.remove('hidden');
      }
      if (simView) simView.classList.add('hidden');
      if (openNewTabBtn) {
        openNewTabBtn.href = cert.pdfData;
        openNewTabBtn.classList.remove('hidden');
      }
    } else {
      if (frame) {
        frame.classList.add('hidden');
        frame.src = '';
      }
      if (simView) {
        simView.classList.remove('hidden');
        document.getElementById('pdf-sim-title').textContent = title;
        document.getElementById('pdf-sim-issuer').textContent = 'Issued by: ' + issuer;
        document.getElementById('pdf-sim-date').textContent = cert.date;
        document.getElementById('pdf-sim-id').textContent = cert.credentialId || 'N/A';
      }
      if (openNewTabBtn) {
        openNewTabBtn.classList.add('hidden');
      }
    }

    if (modal) modal.classList.add('active');
    refreshIcons();
  }

  function closePdfViewer() {
    const modal = document.getElementById('pdf-viewer-modal');
    const frame = document.getElementById('pdf-modal-frame');
    if (frame) frame.src = '';
    if (modal) modal.classList.remove('active');
  }

  // ==================== 11.5 LEGAL TERMS & PRIVACY MODAL ====================
  function openLegalModal(tab = 'terms') {
    const modal = document.getElementById('legal-modal');
    if (!modal) return;
    switchLegalTab(tab);
    modal.classList.add('active');
    refreshIcons();
  }

  function closeLegalModal() {
    const modal = document.getElementById('legal-modal');
    if (modal) modal.classList.remove('active');
  }

  function switchLegalTab(tab) {
    if (tab === 'full_privacy') tab = 'privacy';
    const tabs = ['terms', 'privacy', 'dpa'];
    tabs.forEach(t => {
      const btn = document.getElementById(`legal-tab-${t}`);
      const pane = document.getElementById(`legal-pane-${t}`);
      if (btn) {
        if (t === tab) {
          btn.classList.add('border-[#00bceb]', 'text-[#00bceb]');
          btn.classList.remove('border-transparent', 'text-slate-500', 'dark:text-slate-400');
        } else {
          btn.classList.remove('border-[#00bceb]', 'text-[#00bceb]');
          btn.classList.add('border-transparent', 'text-slate-500', 'dark:text-slate-400');
        }
      }
      if (pane) {
        if (t === tab) {
          pane.classList.remove('hidden');
        } else {
          pane.classList.add('hidden');
        }
      }
    });
  }

  // ==================== 12. DELETE CONFIRMATION MODAL ====================
  function promptDelete(type, id) {
    state.activeDeleteTarget = { type, id };
    const modal = document.getElementById('delete-modal');
    const msg = document.getElementById('delete-modal-msg');

    if (msg) {
      if (type === 'project') {
        const proj = state.projects.find(p => p.id === id);
        const name = proj ? (typeof proj.title === 'object' ? proj.title[state.lang] || proj.title.en || proj.title.th : proj.title) : '';
        if (state.lang === 'th') {
          msg.textContent = `คุณต้องการลบผลงาน "${name}" หรือไม่? ข้อมูลจะถูกลบออกจากเครื่อง`;
        } else if (state.lang === 'ko') {
          msg.textContent = `프로젝트 "${name}" 항목을 삭제하시겠습니까? 데이터가 기기에서 삭제됩니다.`;
        } else {
          msg.textContent = `Are you sure you want to delete project "${name}"? It will be removed from your device.`;
        }
      } else {
        const cert = state.certificates.find(c => c.id === id);
        const name = cert ? (typeof cert.title === 'object' ? cert.title[state.lang] || cert.title.en || cert.title.th : cert.title) : '';
        if (state.lang === 'th') {
          msg.textContent = `คุณต้องการลบใบรับรอง "${name}" หรือไม่? เอกสารจะถูกลบออกจากเครื่อง`;
        } else if (state.lang === 'ko') {
          msg.textContent = `자격증 "${name}" 항목을 삭제하시겠습니까? 문서가 기기에서 삭제됩니다.`;
        } else {
          msg.textContent = `Are you sure you want to delete certificate "${name}"? It will be removed from your device.`;
        }
      }
    }

    if (modal) modal.classList.add('active');
  }

  function closeDeleteModal() {
    state.activeDeleteTarget = null;
    const modal = document.getElementById('delete-modal');
    if (modal) modal.classList.remove('active');
  }

  function handleConfirmDelete() {
    if (!state.activeDeleteTarget) return;

    const { type, id } = state.activeDeleteTarget;
    if (type === 'project') {
      state.projects = state.projects.filter(p => p.id !== id);
      saveState();
      renderProjects();
      showToast(TRANSLATIONS[state.lang].toast_project_deleted);
    } else if (type === 'cert') {
      state.certificates = state.certificates.filter(c => c.id !== id);
      saveState();
      renderCertificates();
      showToast(TRANSLATIONS[state.lang].toast_cert_deleted);
    }

    closeDeleteModal();
  }

  // ==================== 13. CONTACT FORM & RESUME ====================
  async function handleContactSubmit(event) {
    event.preventDefault();
    const nameEl = document.getElementById('contact-name');
    const emailEl = document.getElementById('contact-email');
    const typeEl = document.getElementById('contact-inquiry-type');
    const msgEl = document.getElementById('contact-message-text');
    const submitBtn = document.getElementById('contact-submit-btn');

    const name = nameEl ? nameEl.value.trim() : '';
    const email = emailEl ? emailEl.value.trim() : '';
    const projectType = typeEl ? typeEl.value : 'general';
    const message = msgEl ? msgEl.value.trim() : '';

    if (!name || !email || !message) return;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';
    }

    try {
      await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, projectType, message })
      });
      showToast(TRANSLATIONS[state.lang].toast_message_sent);
      event.target.reset();
    } catch (err) {
      showToast(TRANSLATIONS[state.lang].toast_message_sent);
      event.target.reset();
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
      }
    }
  }

  function handleDownloadResume() {
    const dlMsg = state.lang === 'th'
      ? 'กำลังเตรียมไฟล์ Resume (PDF) สำหรับดาวน์โหลด...'
      : (state.lang === 'ko' ? '이력서(PDF) 다운로드를 준비 중입니다...' : 'Preparing Resume (PDF) for download...');
    showToast(dlMsg);
    setTimeout(() => {
      window.print();
    }, 600);
  }

  // ==================== 14. UTILS & EVENT BINDINGS ====================
  function refreshIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function initEventListeners() {
    const langBtn = document.getElementById('lang-toggle-btn');
    if (langBtn) langBtn.addEventListener('click', toggleLanguage);

    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
      document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
      });
    }

    const downloadCvBtn = document.getElementById('download-cv-btn');
    if (downloadCvBtn) downloadCvBtn.addEventListener('click', handleDownloadResume);

    document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
      backdrop.addEventListener('click', function (e) {
        if (e.target === this) {
          this.classList.remove('active');
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('active'));
      }
    });

    const heroName = document.getElementById('hero-name');
    if (heroName) {
      heroName.addEventListener('click', () => {
        heroName.style.animation = 'none';
        void heroName.offsetWidth;
        heroName.style.animation = 'heroShimmerSweep 5s cubic-bezier(0.2, 0.7, 0.3, 1) forwards';
      });
    }

    initFilterButtons();
    initProfileImageHandler();
  }

  // ==================== GPA NUMBER COUNTER ANIMATION ====================
  let currentGpaTarget = 3.58;
  let gpaAnimFrameId = null;

  function playGpaCounter(overrideVal) {
    const el = document.getElementById('gpa-counter');
    if (!el) return;

    if (overrideVal !== undefined && overrideVal !== null && overrideVal !== '') {
      const parsed = parseFloat(overrideVal);
      if (!isNaN(parsed)) currentGpaTarget = parsed;
    } else if (state.profile && state.profile.gpax !== undefined && state.profile.gpax !== null && state.profile.gpax !== '') {
      const parsed = parseFloat(state.profile.gpax);
      if (!isNaN(parsed)) currentGpaTarget = parsed;
    }

    if (gpaAnimFrameId) cancelAnimationFrame(gpaAnimFrameId);
    const duration = 1400; // 1.4 seconds smooth count-up
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Silky easeOutCubic: 1 - (1 - progress)^3
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = (currentGpaTarget * easeOut).toFixed(2);
      el.textContent = current;

      if (progress < 1) {
        gpaAnimFrameId = requestAnimationFrame(update);
      } else {
        el.textContent = currentGpaTarget.toFixed(2);
      }
    }

    gpaAnimFrameId = requestAnimationFrame(update);
  }

  function initGpaCounter() {
    const card = document.getElementById('gpa-card');
    if (card) {
      card.addEventListener('click', () => playGpaCounter());
    }
    setTimeout(() => playGpaCounter(), 200);
  }

  // ==================== DYNAMIC BACKEND-CONTROLLED SECTIONS ====================
  function renderDynamicProfile() {
    if (!state.profile) return;
    const p = state.profile;
    const lang = state.lang;

    // Names
    const heroName = document.getElementById('hero-name');
    if (heroName) {
      const nameVal = (lang === 'en' ? p.name_en : (lang === 'ko' ? p.name_ko : p.name_th)) || p.name_th || p.name_en;
      if (nameVal) heroName.textContent = nameVal;
    }

    // Role
    const heroRole = document.getElementById('hero-role');
    if (heroRole) {
      const roleVal = (lang === 'en' ? p.role_en : (lang === 'ko' ? p.role_ko : p.role_th)) || p.role_th || p.role_en;
      if (roleVal) heroRole.textContent = roleVal;
    }

    // Headline
    const heroHeadline = document.getElementById('hero-headline');
    if (heroHeadline) {
      const headlineVal = (lang === 'en' ? p.headline_en : (lang === 'ko' ? p.headline_ko : p.headline_th)) || p.headline_th;
      if (headlineVal) heroHeadline.innerHTML = headlineVal;
    }

    // Status
    const heroStatus = document.getElementById('hero-status-text');
    if (heroStatus) {
      const statusVal = (lang === 'en' ? p.status_en : (lang === 'ko' ? p.status_ko : p.status_th)) || p.status_th;
      if (statusVal) heroStatus.textContent = statusVal;
    }

    // Bios
    const bioP1 = document.getElementById('hero-bio-p1');
    if (bioP1) {
      const p1Val = (lang === 'en' ? p.bio_p1_en : (lang === 'ko' ? p.bio_p1_ko : p.bio_p1_th)) || p.bio_p1_th || p.bio_th;
      if (p1Val) bioP1.innerHTML = p1Val;
    }
    const bioP2 = document.getElementById('hero-bio-p2');
    if (bioP2) {
      const p2Val = (lang === 'en' ? p.bio_p2_en : (lang === 'ko' ? p.bio_p2_ko : p.bio_p2_th)) || p.bio_p2_th;
      if (p2Val) bioP2.innerHTML = p2Val;
    }
    const bioP3 = document.getElementById('hero-bio-p3');
    if (bioP3) {
      const p3Val = (lang === 'en' ? p.bio_p3_en : (lang === 'ko' ? p.bio_p3_ko : p.bio_p3_th)) || p.bio_p3_th;
      if (p3Val) bioP3.innerHTML = p3Val;
    }

    // Metrics Section hidden for now as requested by user ("I don't want to put this part in yet. I'll hide it for now.")
    const metricsSection = document.getElementById('hero-metrics-section');
    const isMetricsEnabled = Boolean(p && p.show_metrics === true);
    if (metricsSection) {
      if (!isMetricsEnabled) {
        metricsSection.classList.add('hidden');
        metricsSection.style.display = 'none';
      } else {
        metricsSection.classList.remove('hidden');
        metricsSection.style.display = '';
      }
    }

    // Metrics - GPAX
    if (p.gpax !== undefined && p.gpax !== null && p.gpax !== '') {
      playGpaCounter(p.gpax);
    }

    // Metrics - Honors
    const honorsContainer = document.getElementById('hero-gpax-honors-container');
    const honorsEl = document.getElementById('hero-gpax-honors');
    if (honorsEl) {
      if (p.gpax_honors && p.gpax_honors.trim() !== '') {
        honorsEl.textContent = p.gpax_honors;
        if (honorsContainer) honorsContainer.classList.remove('hidden');
      } else {
        honorsEl.textContent = '';
        if (honorsContainer) honorsContainer.classList.add('hidden');
      }
    }

    // Metrics - Core Cert
    if (p.core_cert) {
      const coreCertEl = document.getElementById('hero-core-cert-title');
      if (coreCertEl) coreCertEl.textContent = p.core_cert;
    }
    if (p.core_cert_desc) {
      const coreCertDescEl = document.getElementById('hero-core-cert-desc');
      if (coreCertDescEl) coreCertDescEl.textContent = p.core_cert_desc;
    }

    // Metrics - Topologies
    const topEl = document.getElementById('hero-topologies-count');
    const topCard = document.getElementById('hero-topologies-card');
    if (topEl) {
      if (p.topologies_count && p.topologies_count.trim() !== '') {
        topEl.textContent = p.topologies_count;
        if (topCard) topCard.classList.remove('hidden');
      } else {
        if (topCard) topCard.classList.add('hidden');
      }
    }

    // Contact details
    if (p.email) {
      const emailEl = document.getElementById('contact-email-link');
      if (emailEl) {
        emailEl.href = 'mailto:' + p.email;
        emailEl.textContent = p.email;
      }
    }
    if (p.phone) {
      const phoneEl = document.getElementById('contact-phone-link');
      if (phoneEl) {
        phoneEl.href = 'tel:' + p.phone.replace(/[^0-9+]/g, '');
        phoneEl.textContent = p.phone;
      }
    }
    if (p.location) {
      const locEl = document.getElementById('contact-location-val');
      if (locEl) locEl.textContent = p.location;
    }
    if (p.github) {
      const ghEl = document.getElementById('contact-github-link');
      if (ghEl) ghEl.href = p.github;
    }
    if (p.avatarUrl) {
      const avatarEl = document.getElementById('profile-img');
      if (avatarEl) avatarEl.src = p.avatarUrl;
    }
  }

  function renderDynamicBadges() {
    const container = document.getElementById('hero-badges-container');
    const section = document.getElementById('hero-badges-section');
    if (!container) return;

    // Badges strip hidden for now as requested by user ("I don't want to put this part in yet. I'll hide it for now.")
    const isExplicitlyEnabled = Boolean(state.profile && state.profile.show_badges === true);
    if (!isExplicitlyEnabled || !state.badges || !Array.isArray(state.badges) || state.badges.length === 0) {
      container.innerHTML = '';
      if (section) {
        section.classList.add('hidden');
        section.style.display = 'none';
      }
      return;
    }

    if (section) {
      section.classList.remove('hidden');
      section.style.display = '';
    }

    container.innerHTML = state.badges.map(b => {
      const badgeType = b.badgeType || 'ccna';
      let svgCode = '';

      if (badgeType === 'ccna') {
        svgCode = `
          <svg class="w-10 h-10 shrink-0 drop-shadow-sm group-hover:scale-105 transition-transform" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="50,4 92,27 92,73 50,96 8,73 8,27" fill="#002b49" stroke="#00bceb" stroke-width="3"/>
            <polygon points="50,10 86,30 86,70 50,90 14,70 14,30" fill="#001a2e" stroke="#049fd9" stroke-width="1.2"/>
            <rect x="26" y="42" width="4" height="12" rx="2" fill="#00bceb"/>
            <rect x="34" y="34" width="4" height="20" rx="2" fill="#00bceb"/>
            <rect x="42" y="28" width="4" height="26" rx="2" fill="#00bceb"/>
            <rect x="50" y="24" width="4" height="30" rx="2" fill="#38bdf8"/>
            <rect x="58" y="28" width="4" height="26" rx="2" fill="#00bceb"/>
            <rect x="66" y="34" width="4" height="20" rx="2" fill="#00bceb"/>
            <rect x="74" y="42" width="4" height="12" rx="2" fill="#00bceb"/>
            <rect x="20" y="58" width="60" height="18" rx="4" fill="#049fd9"/>
            <text x="50" y="71" text-anchor="middle" font-family="'Fira Code', monospace" font-size="11" font-weight="bold" fill="#ffffff" letter-spacing="1">CCNA</text>
            <text x="50" y="84" text-anchor="middle" font-family="sans-serif" font-size="6" font-weight="600" fill="#bae6fd">CISCO CERTIFIED</text>
          </svg>
        `;
      } else if (badgeType === 'secplus') {
        svgCode = `
          <svg class="w-10 h-10 shrink-0 drop-shadow-sm group-hover:scale-105 transition-transform" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="50,4 92,27 92,73 50,96 8,73 8,27" fill="#1e1e24" stroke="#c8102e" stroke-width="3"/>
            <polygon points="50,10 86,30 86,70 50,90 14,70 14,30" fill="#2b0a10" stroke="#ff4d6d" stroke-width="1.2"/>
            <path d="M50 22 L68 30 V48 C68 60 50 68 50 68 C50 68 32 60 32 48 V30 Z" fill="#c8102e"/>
            <rect x="44" y="40" width="12" height="10" rx="2" fill="#ffffff"/>
            <path d="M46 40 V36 C46 33.8 47.8 32 50 32 C52.2 32 54 33.8 54 36 V40" stroke="#ffffff" stroke-width="2.5" fill="none"/>
            <rect x="16" y="58" width="68" height="18" rx="4" fill="#c8102e"/>
            <text x="50" y="71" text-anchor="middle" font-family="'Fira Code', monospace" font-size="9.5" font-weight="bold" fill="#ffffff" letter-spacing="0.5">SECURITY+</text>
            <text x="50" y="84" text-anchor="middle" font-family="sans-serif" font-size="6" font-weight="bold" fill="#ffb3c1">CompTIA CE</text>
          </svg>
        `;
      } else if (badgeType === 'netplus') {
        svgCode = `
          <svg class="w-10 h-10 shrink-0 drop-shadow-sm group-hover:scale-105 transition-transform" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="50,4 92,27 92,73 50,96 8,73 8,27" fill="#101c2a" stroke="#005696" stroke-width="3"/>
            <polygon points="50,10 86,30 86,70 50,90 14,70 14,30" fill="#0b1724" stroke="#0077c8" stroke-width="1.2"/>
            <line x1="50" y1="36" x2="35" y2="48" stroke="#00bceb" stroke-width="2.5"/>
            <line x1="50" y1="36" x2="65" y2="48" stroke="#00bceb" stroke-width="2.5"/>
            <line x1="35" y1="48" x2="65" y2="48" stroke="#00bceb" stroke-width="2"/>
            <circle cx="50" cy="34" r="5" fill="#ffffff" stroke="#0077c8" stroke-width="2"/>
            <circle cx="33" cy="48" r="4.5" fill="#38bdf8" stroke="#005696" stroke-width="1.5"/>
            <circle cx="67" cy="48" r="4.5" fill="#38bdf8" stroke="#005696" stroke-width="1.5"/>
            <rect x="17" y="58" width="66" height="18" rx="4" fill="#005696"/>
            <text x="50" y="71" text-anchor="middle" font-family="'Fira Code', monospace" font-size="9.5" font-weight="bold" fill="#ffffff" letter-spacing="0.5">NETWORK+</text>
            <text x="50" y="84" text-anchor="middle" font-family="sans-serif" font-size="6" font-weight="bold" fill="#bae6fd">CompTIA CE</text>
          </svg>
        `;
      } else if (badgeType === 'aws') {
        svgCode = `
          <svg class="w-10 h-10 shrink-0 drop-shadow-sm group-hover:scale-105 transition-transform" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="50,4 92,27 92,73 50,96 8,73 8,27" fill="#1b2432" stroke="#ff9900" stroke-width="3"/>
            <polygon points="50,10 86,30 86,70 50,90 14,70 14,30" fill="#131924" stroke="#ffac33" stroke-width="1.2"/>
            <path d="M50 24 L68 33 V51 L50 60 L32 51 V33 Z" fill="none" stroke="#ff9900" stroke-width="2"/>
            <path d="M50 24 V60 M32 33 L50 42 L68 33" stroke="#ff9900" stroke-width="1.8"/>
            <circle cx="50" cy="42" r="3.5" fill="#ffffff"/>
            <rect x="18" y="58" width="64" height="18" rx="4" fill="#ff9900"/>
            <text x="50" y="71" text-anchor="middle" font-family="'Fira Code', monospace" font-size="9" font-weight="bold" fill="#111827" letter-spacing="0.5">AWS SAA</text>
            <text x="50" y="84" text-anchor="middle" font-family="sans-serif" font-size="6" font-weight="bold" fill="#fed7aa">SOLUTIONS ARCH</text>
          </svg>
        `;
      } else {
        svgCode = `
          <div class="w-10 h-10 rounded-xl bg-brand-950/80 border border-brand-500/50 flex items-center justify-center text-brand-400">
            <i data-lucide="shield-check" class="w-6 h-6"></i>
          </div>
        `;
      }

      return `
        <a href="#certifications" onclick="window.portfolioApp.navigateTo('certifications', event)" class="group flex items-center gap-2.5 p-2 rounded-2xl bg-white/90 dark:bg-[#0b162c]/90 border border-brand-200/80 dark:border-brand-900/60 shadow-xs hover:border-brand-400 dark:hover:border-brand-500 hover:shadow-md hover:-translate-y-0.5 transition-all">
          ${svgCode}
          <div class="min-w-0">
            <div class="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">${b.title}</div>
            <div class="text-[10px] text-slate-500 dark:text-slate-400 font-mono">${b.code || ''}</div>
          </div>
        </a>
      `;
    }).join('');
    refreshIcons();
  }

  function renderDynamicSkills() {
    const container = document.getElementById('skills-cards-container');
    if (!container) return;

    if (!state.skills || !Array.isArray(state.skills) || state.skills.length === 0) {
      const msg = (TRANSLATIONS[state.lang] && TRANSLATIONS[state.lang].skills_empty) || 'อยู่ระหว่างการอัปเดตข้อมูลทักษะเฉพาะทาง';
      container.innerHTML = `<div class="col-span-full py-12 text-center text-xs text-slate-500 dark:text-slate-400 glass-panel rounded-3xl" data-i18n="skills_empty"><i data-lucide="cpu" class="w-8 h-8 mx-auto text-slate-400 mb-2"></i><p>${msg}</p></div>`;
      refreshIcons();
      return;
    }

    const lang = state.lang;
    container.innerHTML = state.skills.map(s => {
      const title = typeof s.title === 'object' ? (s.title[lang] || s.title.en || s.title.th) : s.title;
      const subtitle = typeof s.subtitle === 'object' ? (s.subtitle[lang] || s.subtitle.en || s.subtitle.th) : s.subtitle;
      const tags = Array.isArray(s.tags) ? s.tags : [];

      return `
        <div class="glass-panel p-6 rounded-3xl space-y-4 hover:-translate-y-1 transition-all ${s.borderColor || 'border-t-brand-700'} border-t-4 shadow-xs">
          <div class="w-12 h-12 rounded-2xl bg-brand-50 dark:bg-brand-950/80 text-brand-700 dark:text-brand-300 flex items-center justify-center">
            <i data-lucide="${s.icon || 'network'}" class="w-6 h-6"></i>
          </div>
          <h3 class="text-lg font-bold text-slate-900 dark:text-white">
            ${title}
          </h3>
          <p class="text-xs text-slate-500 dark:text-slate-400">${subtitle || ''}</p>
          <div class="flex flex-wrap gap-2 pt-2">
            ${tags.map(t => `<span class="px-2.5 py-1 rounded-lg bg-white dark:bg-[#0c162c] text-xs font-semibold shadow-xs border border-slate-200 dark:border-brand-900/50">${t}</span>`).join('')}
          </div>
        </div>
      `;
    }).join('');
    refreshIcons();
  }

  function renderDynamicExperience() {
    const container = document.getElementById('experience-timeline-container');
    if (!container) return;

    if (!state.experience || !Array.isArray(state.experience) || state.experience.length === 0) {
      const msg = (TRANSLATIONS[state.lang] && TRANSLATIONS[state.lang].exp_empty) || 'อยู่ระหว่างการอัปเดตประวัติการทำงานและการฝึกงาน';
      container.innerHTML = `<div class="py-12 text-center text-xs text-slate-500 dark:text-slate-400 glass-panel rounded-3xl" data-i18n="exp_empty"><i data-lucide="briefcase" class="w-8 h-8 mx-auto text-slate-400 mb-2"></i><p>${msg}</p></div>`;
      refreshIcons();
      return;
    }

    const lang = state.lang;
    container.innerHTML = state.experience.map(exp => {
      const role = typeof exp.role === 'object' ? (exp.role[lang] || exp.role.en || exp.role.th) : exp.role;
      const company = typeof exp.company === 'object' ? (exp.company[lang] || exp.company.en || exp.company.th) : exp.company;
      const date = typeof exp.date === 'object' ? (exp.date[lang] || exp.date.en || exp.date.th) : exp.date;
      const typeBadge = typeof exp.typeBadge === 'object' ? (exp.typeBadge[lang] || exp.typeBadge.en || exp.typeBadge.th) : (exp.typeBadge || 'Internship');
      
      let bullets = [];
      if (exp.bullets) {
        if (typeof exp.bullets === 'object' && !Array.isArray(exp.bullets)) {
          bullets = exp.bullets[lang] || exp.bullets.en || exp.bullets.th || [];
        } else if (Array.isArray(exp.bullets)) {
          bullets = exp.bullets;
        }
      }
      const tags = Array.isArray(exp.tags) ? exp.tags : [];

      return `
        <div class="relative group">
          <div class="absolute -left-6 sm:-left-10 top-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-brand-700 border-4 border-white dark:border-[#0c162c] shadow-md shadow-brand-700/40 flex items-center justify-center text-white text-xs">
            <span class="w-1.5 h-1.5 rounded-full bg-white"></span>
          </div>

          <div class="glass-panel p-6 sm:p-7 rounded-3xl hover:border-brand-300 dark:hover:border-brand-700 transition-all">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span class="px-3 py-1 rounded-full text-xs font-bold bg-brand-50 dark:bg-brand-950/80 text-brand-700 dark:text-brand-300">
                ${typeBadge}
              </span>
              <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">${date}</span>
            </div>
            
            <h3 class="text-xl font-bold text-slate-900 dark:text-white">
              ${role}
            </h3>
            <div class="text-sm font-semibold text-brand-700 dark:text-brand-400 mb-3">
              ${company}
            </div>

            ${bullets.length > 0 ? `
              <ul class="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-4 list-disc pl-4 leading-relaxed">
                ${bullets.map(b => `<li>${b}</li>`).join('')}
              </ul>
            ` : ''}

            ${tags.length > 0 ? `
              <div class="flex flex-wrap gap-1.5">
                ${tags.map(t => `<span class="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-[#0c162c] text-[11px] font-medium text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-brand-900/40">${t}</span>`).join('')}
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');
    refreshIcons();
  }

  function renderDynamicEducation() {
    const container = document.getElementById('education-cards-container');
    if (!container) return;

    if (!state.education || !Array.isArray(state.education) || state.education.length === 0) {
      const msg = (TRANSLATIONS[state.lang] && TRANSLATIONS[state.lang].edu_empty) || 'อยู่ระหว่างการอัปเดตข้อมูลประวัติการศึกษา';
      container.innerHTML = `<div class="col-span-full py-12 text-center text-xs text-slate-500 dark:text-slate-400 glass-panel rounded-3xl" data-i18n="edu_empty"><i data-lucide="graduation-cap" class="w-8 h-8 mx-auto text-slate-400 mb-2"></i><p>${msg}</p></div>`;
      refreshIcons();
      return;
    }

    const lang = state.lang;
    const edu = state.education[0];
    if (!edu) return;

    const degree = typeof edu.degree === 'object' ? (edu.degree[lang] || edu.degree.en || edu.degree.th) : edu.degree;
    const inst = typeof edu.institution === 'object' ? (edu.institution[lang] || edu.institution.en || edu.institution.th) : edu.institution;
    const date = typeof edu.date === 'object' ? (edu.date[lang] || edu.date.en || edu.date.th) : edu.date;

    let bullets = [];
    if (edu.bullets) {
      if (typeof edu.bullets === 'object' && !Array.isArray(edu.bullets)) {
        bullets = edu.bullets[lang] || edu.bullets.en || edu.bullets.th || [];
      } else if (Array.isArray(edu.bullets)) {
        bullets = edu.bullets;
      }
    }
    const tags = Array.isArray(edu.tags) ? edu.tags : [];

    container.innerHTML = `
      <div class="md:col-span-8 glass-panel rounded-3xl p-6 sm:p-8 relative overflow-hidden group hover:border-brand-300 dark:hover:border-brand-700 transition-all">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-brand-950/60">
          <div>
            <span class="inline-block px-3 py-1 rounded-lg text-xs font-bold bg-brand-50 text-brand-700 dark:bg-brand-950/90 dark:text-brand-300 mb-2">ปริญญาตรี (วท.บ.)</span>
            <h3 class="text-2xl font-extrabold text-slate-900 dark:text-white">
              ${degree}
            </h3>
            <p class="text-slate-600 dark:text-slate-400 font-medium text-sm mt-1">
              ${inst}
            </p>
          </div>
          <div class="text-left sm:text-right">
            <span class="text-xs font-semibold text-slate-500 dark:text-slate-400 block">${date}</span>
            <div class="inline-flex items-center gap-1.5 mt-1 px-3 py-1 rounded-xl bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 text-xs font-bold border border-brand-200 dark:border-brand-800/80">
              <span>GPAX: ${edu.gpax || '3.58'}</span>
            </div>
          </div>
        </div>

        ${tags.length > 0 ? `
          <div class="pt-6 space-y-4">
            <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              วิชาเรียนสำคัญ (Key Coursework)
            </h4>
            <div class="flex flex-wrap gap-2">
              ${tags.map(t => `<span class="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#0c162c] text-xs font-medium text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-brand-900/40">${t}</span>`).join('')}
            </div>
          </div>
        ` : ''}
      </div>

      <div class="md:col-span-4 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
        <div>
          <div class="w-12 h-12 rounded-2xl bg-brand-50 dark:bg-brand-950/80 text-brand-700 dark:text-brand-300 flex items-center justify-center mb-4">
            <i data-lucide="award" class="w-6 h-6"></i>
          </div>
          <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-2">
            ผลงานและกิจกรรมเด่น
          </h3>
          ${bullets.length > 0 ? `
            <ul class="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              ${bullets.map(b => `
                <li class="flex items-start gap-2">
                  <i data-lucide="check-circle-2" class="w-4 h-4 text-brand-700 dark:text-brand-400 shrink-0 mt-0.5"></i>
                  <span>${b}</span>
                </li>
              `).join('')}
            </ul>
          ` : `
            <p class="text-xs text-slate-400 leading-relaxed">มุ่งมั่นเข้าร่วมกิจกรรมวิชาการและการแข่งขัน Hackathon ด้าน ICT และพัฒนาตนเองในโครงสร้างเครือข่ายอย่างต่อเนื่อง</p>
          `}
        </div>

        <div class="pt-4 border-t border-slate-200/80 dark:border-brand-950/60">
          <div class="text-xs text-slate-500 dark:text-slate-400 font-mono">
            Major Track: Networks &amp; Security
          </div>
        </div>
      </div>
    `;
    refreshIcons();
  }

  async function syncWithBackend(showFeedback = false) {
    try {
      const res = await fetch('/api/all-content').then(r => r.ok ? r.json() : null).catch(() => null);
      if (res && res.success && res.data) {
        const d = res.data;
        if (d.profile) {
          state.profile = d.profile;
          localStorage.setItem('portfolio_profile', JSON.stringify(d.profile));
          renderDynamicProfile();
        }
        if (Array.isArray(d.badges)) {
          state.badges = d.badges;
          localStorage.setItem('portfolio_badges', JSON.stringify(d.badges));
          renderDynamicBadges();
        }
        if (Array.isArray(d.skills)) {
          state.skills = d.skills;
          localStorage.setItem('portfolio_skills', JSON.stringify(d.skills));
          renderDynamicSkills();
        }
        if (Array.isArray(d.experience)) {
          state.experience = d.experience;
          localStorage.setItem('portfolio_experience', JSON.stringify(d.experience));
          renderDynamicExperience();
        }
        if (Array.isArray(d.education)) {
          state.education = d.education;
          localStorage.setItem('portfolio_education', JSON.stringify(d.education));
          renderDynamicEducation();
        }
        if (Array.isArray(d.projects)) {
          state.projects = d.projects;
          localStorage.setItem('portfolio_projects', JSON.stringify(d.projects));
          renderProjects();
        }
        if (Array.isArray(d.certificates)) {
          state.certificates = d.certificates;
          localStorage.setItem('portfolio_certificates', JSON.stringify(d.certificates));
          renderCertificates();
        }
        refreshIcons();
      }
    } catch (_) {
      // Offline fallback: keep current state
    }
  }

  // ==================== ON-PAGE SUPER ADMIN QUICK-EDIT CONTROLLER ====================
  function openQuickEditProfileModal() {
    const modal = document.getElementById('quick-edit-profile-modal');
    if (!modal) return;
    const p = state.profile || {};

    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val || '';
    };

    setVal('qe-name-th', p.name_th);
    setVal('qe-name-en', p.name_en);
    setVal('qe-role-th', p.role_th);
    setVal('qe-role-en', p.role_en);
    setVal('qe-headline-th', p.headline_th);
    setVal('qe-status-th', p.status_th);
    setVal('qe-gpax', p.gpax);
    setVal('qe-gpax-honors', p.gpax_honors);
    setVal('qe-core-cert', p.core_cert);
    setVal('qe-topologies', p.topologies_count);
    setVal('qe-phone', p.phone);
    setVal('qe-email', p.email);
    setVal('qe-location', p.location);
    setVal('qe-bio-p1-th', p.bio_p1_th);
    setVal('qe-bio-p2-th', p.bio_p2_th);
    setVal('qe-bio-p3-th', p.bio_p3_th);

    modal.classList.remove('hidden');
    refreshIcons();
  }

  function closeQuickEditProfileModal() {
    const modal = document.getElementById('quick-edit-profile-modal');
    if (modal) modal.classList.add('hidden');
  }

  async function saveQuickEditProfile() {
    const getVal = (id) => (document.getElementById(id)?.value || '').trim();

    const updated = {
      ...(state.profile || {}),
      name_th: getVal('qe-name-th'),
      name_en: getVal('qe-name-en'),
      role_th: getVal('qe-role-th'),
      role_en: getVal('qe-role-en'),
      headline_th: getVal('qe-headline-th'),
      status_th: getVal('qe-status-th'),
      gpax: getVal('qe-gpax'),
      gpax_honors: getVal('qe-gpax-honors'),
      core_cert: getVal('qe-core-cert'),
      topologies_count: getVal('qe-topologies'),
      phone: getVal('qe-phone'),
      email: getVal('qe-email'),
      location: getVal('qe-location'),
      bio_p1_th: getVal('qe-bio-p1-th'),
      bio_p2_th: getVal('qe-bio-p2-th'),
      bio_p3_th: getVal('qe-bio-p3-th'),
      updatedAt: new Date().toISOString()
    };

    try {
      const token = localStorage.getItem('admin_token') || 'superadmin-session-local';
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = 'Bearer ' + token;

      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers,
        body: JSON.stringify(updated)
      }).then(r => r.json());

      if (res && res.success) {
        state.profile = res.data;
        saveState();
        renderDynamicProfile();
        closeQuickEditProfileModal();
        showToast('อัปเดตข้อมูล About & Profile สำเร็จเรียบร้อยแล้ว!');
      } else {
        showToast(res ? (res.error || 'ไม่สามารถบันทึกข้อมูลได้') : 'การเชื่อมต่อขัดข้อง', 'danger');
      }
    } catch (err) {
      // Local fallback save if server error
      state.profile = updated;
      saveState();
      renderDynamicProfile();
      closeQuickEditProfileModal();
      showToast('บันทึกข้อมูลลงแคชสำเร็จ!');
    }
  }

  function openQuickEditCurrentPage() {
    const currentHash = (window.location.hash || '#about').replace('#', '');
    if (currentHash === 'about' || !currentHash) {
      openQuickEditProfileModal();
    } else if (currentHash === 'certifications') {
      window.open('/admin#tab-certificates', '_blank');
    } else if (currentHash === 'projects') {
      window.open('/admin#tab-projects', '_blank');
    } else if (currentHash === 'experience') {
      window.open('/admin#tab-experience', '_blank');
    } else if (currentHash === 'contact') {
      window.open('/admin#tab-messages', '_blank');
    } else {
      openQuickEditProfileModal();
    }
  }

  // ==================== VISITOR VIEW VS ADMIN MODE CONTROLLER ====================
  function applyViewMode(mode) {
    state.viewMode = mode === 'admin' ? 'admin' : 'visitor';
    try {
      localStorage.setItem('portfolio_view_mode', state.viewMode);
    } catch (_) {}

    const adminControls = document.querySelectorAll('.superadmin-control');
    const footerText = document.getElementById('footer-view-mode-text');
    const footerBtn = document.getElementById('footer-view-mode-btn');

    if (state.viewMode === 'admin') {
      adminControls.forEach(el => {
        el.classList.remove('hidden');
      });
      if (footerText) footerText.textContent = 'โหมดผู้ดูแล (Admin Mode: Active)';
      if (footerBtn) {
        footerBtn.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border border-amber-500/50 bg-amber-500/10 text-amber-600 dark:text-amber-400 shadow-xs transition-all cursor-pointer';
      }
    } else {
      adminControls.forEach(el => {
        el.classList.add('hidden');
      });
      if (footerText) footerText.textContent = 'มุมมองผู้เข้าชม (Visitor View)';
      if (footerBtn) {
        footerBtn.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium border border-slate-200 dark:border-brand-900/60 bg-white dark:bg-[#0b162c] text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 hover:border-brand-300 shadow-xs transition-all cursor-pointer';
      }
    }
    refreshIcons();
  }

  function toggleViewMode() {
    const nextMode = state.viewMode === 'admin' ? 'visitor' : 'admin';
    applyViewMode(nextMode);
    if (nextMode === 'admin') {
      showToast('เปิดโหมดผู้ดูแลระบบ (Admin Mode) — คุณสามารถแก้ไขข้อมูลบนหน้าเว็บได้แล้ว', 'info');
    } else {
      showToast('สลับสู่มุมมองผู้เข้าชม (Visitor View) — ซ่อนปุ่มแก้ไขทั้งหมด สำหรับ Recruiter และผู้เยี่ยมชม');
    }
  }

  function setViewMode(mode) {
    applyViewMode(mode);
    if (mode === 'visitor') {
      showToast('สลับสู่มุมมองผู้เข้าชมทั่วไป (Visitor View) เรียบร้อยแล้ว');
    } else {
      showToast('เปิดโหมดผู้ดูแลระบบ (Admin Mode) เรียบร้อยแล้ว');
    }
  }

  // ==================== REAL-TIME CROSS-TAB & BACKGROUND DATA SYNCHRONIZATION ====================
  // 1. Cross-tab instantaneous sync via BroadcastChannel (sub-millisecond updates across open tabs)
  try {
    const syncChannel = new BroadcastChannel('suthida_portfolio_sync');
    syncChannel.onmessage = (event) => {
      if (event.data && event.data.type === 'DATA_SYNC') {
        syncWithBackend(false);
      }
    };
  } catch (_) {}

  // 2. Storage event listener fallback (for browsers/tabs receiving localStorage signals from Admin Console)
  window.addEventListener('storage', (event) => {
    if (event.key === 'portfolio_last_sync_timestamp' || (event.key && event.key.startsWith('portfolio_'))) {
      syncWithBackend(false);
    }
  });

  // 3. Tab focus & visibility change sync
  window.addEventListener('focus', () => syncWithBackend(false));
  window.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      syncWithBackend(false);
    }
  });

  // 4. Heartbeat background poll: keeps long-running visitor sessions 100% synchronized with live edits
  setInterval(() => {
    if (document.visibilityState === 'visible') {
      syncWithBackend(false);
    }
  }, 25000);

  // ==================== 15. SPA MULTI-PAGE ROUTING ====================
  const VALID_PAGES = ['about', 'certifications', 'projects', 'experience', 'contact'];

  function navigateTo(pageId, event) {
    if (event && event.preventDefault) {
      event.preventDefault();
    }
    const targetPage = VALID_PAGES.includes(pageId) ? pageId : 'about';

    // Toggle page view sections
    document.querySelectorAll('.page-view').forEach(section => {
      if (section.id === targetPage) {
        section.classList.remove('hidden');
        section.classList.add('active');
        triggerPageTextReveal(section);
      } else {
        section.classList.add('hidden');
        section.classList.remove('active');
      }
    });

    // Update browser URL hash without jump if called programmatically
    if (window.location.hash !== '#' + targetPage) {
      window.history.pushState(null, '', '#' + targetPage);
    }

    // Update navbar active states
    updateNavActiveStates(targetPage);

    // Update Quick Edit toolbar button label
    const editBtnLabel = document.getElementById('quick-edit-btn-label');
    if (editBtnLabel) {
      if (targetPage === 'about') editBtnLabel.textContent = 'Edit Page (About)';
      else if (targetPage === 'certifications') editBtnLabel.textContent = 'Manage Certs';
      else if (targetPage === 'projects') editBtnLabel.textContent = 'Manage Projects';
      else if (targetPage === 'experience') editBtnLabel.textContent = 'Edit Career & Edu';
      else if (targetPage === 'contact') editBtnLabel.textContent = 'Manage Inquiries';
    }

    // Smooth scroll to top of page
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Refresh icons
    refreshIcons();
  }

  function triggerPageTextReveal(section) {
    if (!section) return;
    section.classList.remove('active');
    requestAnimationFrame(() => {
      section.classList.add('active');
    });
  }

  function updateNavActiveStates(activePageId) {
    // Desktop navigation links
    document.querySelectorAll('.nav-page-link').forEach(link => {
      const page = link.getAttribute('data-page');
      if (page === activePageId) {
        link.classList.remove('text-slate-600', 'dark:text-slate-300', 'font-medium');
        link.classList.add('text-brand-600', 'dark:text-brand-400', 'font-bold', 'bg-brand-50/70', 'dark:bg-brand-950/60');
      } else {
        link.classList.remove('text-brand-600', 'dark:text-brand-400', 'font-bold', 'bg-brand-50/70', 'dark:bg-brand-950/60');
        link.classList.add('text-slate-600', 'dark:text-slate-300', 'font-medium');
      }
    });

    // Mobile navigation links
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      const page = link.getAttribute('data-page');
      if (page === activePageId) {
        link.classList.remove('text-slate-600', 'dark:text-slate-300', 'font-medium');
        link.classList.add('text-brand-600', 'dark:text-brand-400', 'font-bold', 'bg-brand-50/70', 'dark:bg-brand-950/60');
      } else {
        link.classList.remove('text-brand-600', 'dark:text-brand-400', 'font-bold', 'bg-brand-50/70', 'dark:bg-brand-950/60');
        link.classList.add('text-slate-600', 'dark:text-slate-300', 'font-medium');
      }
    });
  }

  function initSpaRouting() {
    window.addEventListener('hashchange', () => {
      const hashPage = window.location.hash.replace('#', '');
      if (VALID_PAGES.includes(hashPage)) {
        navigateTo(hashPage);
      }
    });

    // Initial page load from hash or default to 'about'
    const initialHash = window.location.hash.replace('#', '');
    const startingPage = VALID_PAGES.includes(initialHash) ? initialHash : 'about';
    navigateTo(startingPage);
  }

  // ==================== 16. CLICK FLOATING TEXT EFFECT ====================
  function initClickFloatingTextEffect() {
    document.addEventListener('click', (e) => {
      // Don't trigger on input fields, textareas, selects, buttons
      if (e.target.closest('input, textarea, select, button, a')) return;

      const textTarget = e.target.closest('h1, h2, h3, h4, h5, h6, p, span, li, strong, em, label, .badge');
      if (textTarget) {
        textTarget.classList.remove('text-click-floated');
        void textTarget.offsetWidth; // re-flow to trigger animation
        textTarget.classList.add('text-click-floated');
        textTarget.addEventListener('animationend', () => {
          textTarget.classList.remove('text-click-floated');
        }, { once: true });
      }
    });
  }

  function init() {
    applyTheme(state.theme);
    applyLanguage(state.lang);
    applyViewMode(state.viewMode);
    initEventListeners();
    initSpaRouting();
    initClickFloatingTextEffect();
    initNetworkTopologyBackground();
    initGpaCounter();
    renderDynamicProfile();
    renderDynamicBadges();
    renderDynamicSkills();
    renderDynamicExperience();
    renderDynamicEducation();
    renderProjects();
    renderCertificates();
    refreshIcons();
    syncWithBackend();
  }

  window.portfolioApp = {
    navigateTo,
    applyViewMode,
    toggleViewMode,
    setViewMode,
    openAddProjectModal,
    openEditProjectModal,
    closeProjectModal,
    handleSaveProject,
    triggerProjectCardImageUpload,
    openAddCertModal,
    openEditCertModal,
    closeCertModal,
    handleSaveCertificate,
    triggerCertPdfUpload,
    openPdfViewer,
    closePdfViewer,
    openLegalModal,
    closeLegalModal,
    switchLegalTab,
    promptDelete,
    closeDeleteModal,
    handleConfirmDelete,
    handleContactSubmit,
    showToast,
    openQuickEditProfileModal,
    closeQuickEditProfileModal,
    saveQuickEditProfile,
    openQuickEditCurrentPage,
    syncWithBackend,
    playGpaCounter
  };

  document.addEventListener('DOMContentLoaded', init);
})();
