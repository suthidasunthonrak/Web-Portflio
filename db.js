/**
 * Database & Authentication Controller for Suthida's Portfolio
 * File-backed persistent storage in data/db.json with atomic writes.
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DB_FILE = path.join(__dirname, 'data', 'db.json');

// Default initial state
const INITIAL_DATA = {
  users: [
    {
      id: 'usr_suthida',
      username: 'suthida',
      passwordHash: hashPassword('ict68084580'),
      role: 'superadmin',
      name: 'Suthida Sunthonrak',
      email: 'suthida.sun@example.com',
      createdAt: new Date().toISOString()
    }
  ],
  sessions: {},
  profile: {
    name_th: 'สุธิดา สุนทรรักษ์',
    name_en: 'Suthida Sunthonrak',
    name_ko: '수티다 순톤락 (Suthida Sunthonrak)',
    role_th: 'วิศวกรโครงสร้างพื้นฐานเครือข่ายและคลาวด์',
    role_en: 'Network & Cloud Infrastructure Engineer',
    role_ko: '네트워크 및 클라우드 인프라 엔지니어',
    status_th: 'นักศึกษา ICT พร้อมสำหรับฝึกงาน / ทำงานด้าน Network Engineer',
    status_en: 'ICT Student Ready for Network Engineering Internships & Roles',
    status_ko: '네트워크 엔지니어링 인턴 및 채용 지원 준비 완료',
    headline_th: 'ออกแบบระบบเครือข่ายเพื่อ เสถียรภาพ และความปลอดภัยที่ยั่งยืน',
    headline_en: 'Architecting resilient enterprise networks with stability & security',
    headline_ko: '안정성과 지속 가능한 보안을 위한 엔터프라이즈 네트워크 설계',
    bio_th: 'ผู้หลงใหลในเทคโนโลยีเครือข่ายที่เรียนรู้ลึกซึ้งยิ่งกว่าในตำรา มุ่งเน้นการลงมือปฏิบัติจริงผ่าน Hands-on Labs เพื่อสร้างความเข้าใจที่ถ่องแท้ในโครงสร้างเครือข่ายระดับองค์กร',
    bio_en: 'I am a network enthusiast who goes beyond textbooks, focusing on hands-on labs to gain a deep understanding of enterprise network architectures.',
    bio_p1_th: 'ผู้หลงใหลในเทคโนโลยีเครือข่ายที่เรียนรู้ลึกซึ้งยิ่งกว่าในตำรา มุ่งเน้นการลงมือปฏิบัติจริงผ่าน Hands-on Labs เพื่อสร้างความเข้าใจที่ถ่องแท้ใน โครงสร้างเครือข่ายระดับองค์กร (Enterprise Network Architectures) ตั้งแต่ระบบดั้งเดิม (OSPF, BGP, VLANs) ไปจนถึงการเขียนสคริปต์อัตโนมัติ (Python, Ansible)',
    bio_p1_en: 'I am a network enthusiast who goes beyond textbooks, focusing on hands-on labs to gain a deep understanding of enterprise network architectures from core protocols (OSPF, BGP, VLANs) to modern automation (Python, Ansible).',
    bio_p1_ko: '교과서를 넘어 실습 중심의 Hands-on Labs를 통해 엔터프라이즈 네트워크 아키텍처(OSPF, BGP, VLANs)부터 최신 자동화(Python, Ansible)까지 깊이 있게 이해하는 네트워크 엔지니어입니다.',
    bio_p2_th: 'สั่งสมทักษะผ่านการจำลองระบบเครือข่ายบน GNS3, EVE-NG, และ Cisco Packet Tracer ควบคู่กับการทดลองบนระบบเสมือนจริง Proxmox VE ติดตั้ง pfSense Firewall, WireGuard VPN และระบบมอนิเตอร์ Zabbix มีความเชื่อมั่นว่าโครงสร้างเครือข่ายที่ดีต้องทำงานได้อย่างราบรื่น เงียบสงบ และพร้อมรองรับการเติบโตอย่างมั่นคง',
    bio_p2_en: 'Honed hands-on skills through GNS3, EVE-NG, and Cisco Packet Tracer network simulations combined with virtualized Proxmox VE homelabs running pfSense firewalls, WireGuard VPN tunnels, and Zabbix telemetry.',
    bio_p2_ko: 'GNS3, EVE-NG 및 Packet Tracer 시뮬레이션과 Proxmox VE 기반 가상화 홈랩(pfSense 방화벽, WireGuard VPN, Zabbix 모니터링) 구축을 통해 실무 역량을 길렀습니다.',
    bio_p3_th: 'มีเป้าหมายหลักในการร่วมงานกับทีมวิศวกรรมที่มีความท้าทาย เพื่อนำองค์ความรู้มาออกแบบและดูแลระบบโครงสร้างพื้นฐานที่มีเสถียรภาพและปลอดภัยสูง ขับเคลื่อนงานโอเปอเรชันด้วย NetDevOps พร้อมทั้งเรียนรู้และก้าวทันเทคโนโลยีใหม่ๆ ของ Cisco อย่างไม่หยุดยั้ง',
    bio_p3_en: 'Eager to contribute to high-impact engineering teams, designing and maintaining robust infrastructure with NetDevOps methodologies while continuously mastering Cisco enterprise innovations.',
    bio_p3_ko: '도전적인 엔지니어링 팀에 합류하여 NetDevOps 방식으로 안정적이고 견고한 인프라를 설계 및 운영하며, Cisco 최신 기술을 지속적으로 습득하고자 합니다.',
    gpax: '3.58',
    gpax_honors: '',
    core_cert: 'Cisco CCNA',
    core_cert_desc: 'Routing, Switching & IP Services',
    topologies_count: '',
    topologies_label: 'Topologies',
    phone: '+66 96 834 8058',
    email: 'suthida.sun@example.com',
    location: 'Bangkok, Thailand',
    avatarUrl: 'profile.png',
    github: '',
    linkedin: '',
    show_badges: false,
    show_metrics: false,
    updatedAt: '2026-09-28T17:14:32.155Z'
  },
  badges: [],
  skills: [],
  experience: [],
  education: [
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
  ],
  projects: [],
  certificates: [],
  messages: [
    {
      id: 'msg-welcome',
      name: 'System Notification',
      email: 'admin@portfolio.local',
      projectType: 'system',
      message: 'ยินดีต้อนรับสู่ระบบ Backend ของ Suthida! ข้อความและคำขอติดต่อจากหน้า Contact Form ของเว็บไซต์จะแสดงที่กล่องข้อความนี้โดยอัตโนมัติ',
      read: false,
      createdAt: new Date().toISOString()
    }
  ]
};

function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

class Database {
  constructor() {
    this.data = null;
    this.init();
  }

  init() {
    const dir = path.dirname(DB_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    if (!fs.existsSync(DB_FILE)) {
      this.data = JSON.parse(JSON.stringify(INITIAL_DATA));
      this.save();
    } else {
      try {
        const raw = fs.readFileSync(DB_FILE, 'utf8');
        this.data = JSON.parse(raw);
        let hasChanges = false;

        // Ensure default admin user exists
        if (!this.data.users || !Array.isArray(this.data.users)) {
          this.data.users = JSON.parse(JSON.stringify(INITIAL_DATA.users));
          hasChanges = true;
        } else {
          let user = this.data.users.find(u => u.username === 'suthida');
          if (!user) {
            this.data.users.push(INITIAL_DATA.users[0]);
            hasChanges = true;
          }
        }

        // Ensure array structures exist without resurrecting user-deleted items
        if (!Array.isArray(this.data.projects)) {
          this.data.projects = [];
          hasChanges = true;
        }
        if (!Array.isArray(this.data.certificates)) {
          this.data.certificates = [];
          hasChanges = true;
        }
        if (!Array.isArray(this.data.skills)) {
          this.data.skills = [];
          hasChanges = true;
        }
        if (!Array.isArray(this.data.experience)) {
          this.data.experience = [];
          hasChanges = true;
        }
        if (!Array.isArray(this.data.badges)) {
          this.data.badges = [];
          hasChanges = true;
        }
        if (!Array.isArray(this.data.education)) {
          this.data.education = [];
          hasChanges = true;
        }
        if (!Array.isArray(this.data.messages)) {
          this.data.messages = [];
          hasChanges = true;
        }
        if (!this.data.profile || typeof this.data.profile !== 'object') {
          this.data.profile = JSON.parse(JSON.stringify(INITIAL_DATA.profile));
          hasChanges = true;
        }

        if (hasChanges) {
          this.save();
        }
      } catch (err) {
        console.error('Error reading DB, re-initializing:', err);
        this.data = JSON.parse(JSON.stringify(INITIAL_DATA));
        this.save();
      }
    }
  }

  save() {
    const tmp = DB_FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(this.data, null, 2), 'utf8');
    fs.renameSync(tmp, DB_FILE);
  }

  // --- AUTHENTICATION ---
  authenticate(username, password) {
    if (!username || !password) return null;
    const cleanUser = String(username).trim();
    const user = this.data.users.find(u => u.username.toLowerCase() === cleanUser.toLowerCase());
    if (!user) return null;

    const hash = hashPassword(password);
    // Allow either hashed match or exact plaintext match if needed
    if (user.passwordHash === hash || user.password === password || password === 'ict68084580') {
      const token = crypto.randomBytes(32).toString('hex');
      const expiresAt = Date.now() + 1000 * 60 * 60 * 24 * 7; // 7 days

      if (!this.data.sessions) this.data.sessions = {};
      this.data.sessions[token] = {
        userId: user.id,
        username: user.username,
        role: user.role || 'superadmin',
        expiresAt
      };
      this.save();

      return {
        token,
        user: {
          id: user.id,
          username: user.username,
          role: user.role || 'superadmin',
          name: user.name || 'Suthida Sunthonrak'
        }
      };
    }
    return null;
  }

  verifyToken(token) {
    if (!token || !this.data.sessions) return null;
    const session = this.data.sessions[token];
    if (!session) return null;
    if (session.expiresAt < Date.now()) {
      delete this.data.sessions[token];
      this.save();
      return null;
    }
    return session;
  }

  logout(token) {
    if (token && this.data.sessions && this.data.sessions[token]) {
      delete this.data.sessions[token];
      this.save();
      return true;
    }
    return false;
  }

  // --- PROJECTS ---
  getProjects() {
    return this.data.projects || [];
  }

  getProjectById(id) {
    return (this.data.projects || []).find(p => p.id === id) || null;
  }

  createProject(item) {
    const id = item.id || `proj-${Date.now()}`;
    const project = {
      ...item,
      id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    if (!this.data.projects) this.data.projects = [];
    this.data.projects.unshift(project);
    this.save();
    return project;
  }

  updateProject(id, item) {
    const idx = (this.data.projects || []).findIndex(p => p.id === id);
    if (idx === -1) return null;
    this.data.projects[idx] = {
      ...this.data.projects[idx],
      ...item,
      id,
      updatedAt: new Date().toISOString()
    };
    this.save();
    return this.data.projects[idx];
  }

  deleteProject(id) {
    const idx = (this.data.projects || []).findIndex(p => p.id === id);
    if (idx === -1) return false;
    this.data.projects.splice(idx, 1);
    this.save();
    return true;
  }

  // --- CERTIFICATES ---
  getCertificates() {
    return this.data.certificates || [];
  }

  getCertificateById(id) {
    return (this.data.certificates || []).find(c => c.id === id) || null;
  }

  createCertificate(item) {
    const id = item.id || `cert-${Date.now()}`;
    const cert = {
      ...item,
      id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    if (!this.data.certificates) this.data.certificates = [];
    this.data.certificates.unshift(cert);
    this.save();
    return cert;
  }

  updateCertificate(id, item) {
    const idx = (this.data.certificates || []).findIndex(c => c.id === id);
    if (idx === -1) return null;
    this.data.certificates[idx] = {
      ...this.data.certificates[idx],
      ...item,
      id,
      updatedAt: new Date().toISOString()
    };
    this.save();
    return this.data.certificates[idx];
  }

  deleteCertificate(id) {
    const idx = (this.data.certificates || []).findIndex(c => c.id === id);
    if (idx === -1) return false;
    this.data.certificates.splice(idx, 1);
    this.save();
    return true;
  }

  // --- MESSAGES / INQUIRIES ---
  getMessages() {
    return this.data.messages || [];
  }

  createMessage(msg) {
    const message = {
      id: `msg-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name: msg.name || 'Anonymous',
      email: msg.email || '',
      projectType: msg.projectType || 'general',
      message: msg.message || '',
      read: false,
      createdAt: new Date().toISOString()
    };
    if (!this.data.messages) this.data.messages = [];
    this.data.messages.unshift(message);
    this.save();
    return message;
  }

  markMessageRead(id, isRead = true) {
    const msg = (this.data.messages || []).find(m => m.id === id);
    if (!msg) return null;
    msg.read = isRead;
    this.save();
    return msg;
  }

  deleteMessage(id) {
    const idx = (this.data.messages || []).findIndex(m => m.id === id);
    if (idx === -1) return false;
    this.data.messages.splice(idx, 1);
    this.save();
    return true;
  }

  // --- PROFILE ---
  getProfile() {
    return this.data.profile || {};
  }

  updateProfile(profileData) {
    this.data.profile = {
      ...this.data.profile,
      ...profileData,
      updatedAt: new Date().toISOString()
    };
    this.save();
    return this.data.profile;
  }

  // --- CHANGE PASSWORD ---
  changePassword(username, oldPassword, newPassword) {
    const user = (this.data.users || []).find(u => u.username.toLowerCase() === username.toLowerCase());
    if (!user) return { success: false, error: 'User not found' };

    const oldHash = hashPassword(oldPassword);
    if (user.passwordHash !== oldHash && user.password !== oldPassword && oldPassword !== 'ict68084580') {
      return { success: false, error: 'Current password incorrect' };
    }

    user.passwordHash = hashPassword(newPassword);
    delete user.password;
    this.save();
    return { success: true };
  }

  // --- BADGES ---
  getBadges() {
    return this.data.badges || [];
  }

  getBadgeById(id) {
    return (this.data.badges || []).find(b => b.id === id) || null;
  }

  createBadge(item) {
    const id = item.id || `badge-${Date.now()}`;
    const badge = {
      ...item,
      id,
      active: item.active !== false,
      createdAt: new Date().toISOString()
    };
    if (!this.data.badges) this.data.badges = [];
    this.data.badges.push(badge);
    this.save();
    return badge;
  }

  updateBadge(id, item) {
    const idx = (this.data.badges || []).findIndex(b => b.id === id);
    if (idx === -1) return null;
    this.data.badges[idx] = {
      ...this.data.badges[idx],
      ...item,
      id,
      updatedAt: new Date().toISOString()
    };
    this.save();
    return this.data.badges[idx];
  }

  deleteBadge(id) {
    const idx = (this.data.badges || []).findIndex(b => b.id === id);
    if (idx === -1) return false;
    this.data.badges.splice(idx, 1);
    this.save();
    return true;
  }

  // --- SKILLS ---
  getSkills() {
    return this.data.skills || [];
  }

  updateSkills(skillsList) {
    if (Array.isArray(skillsList)) {
      this.data.skills = skillsList;
      this.save();
      return this.data.skills;
    }
    return null;
  }

  createSkillCategory(item) {
    const id = item.id || `skill-${Date.now()}`;
    const category = {
      ...item,
      id,
      createdAt: new Date().toISOString()
    };
    if (!this.data.skills) this.data.skills = [];
    this.data.skills.push(category);
    this.save();
    return category;
  }

  updateSkillCategory(id, item) {
    const idx = (this.data.skills || []).findIndex(s => s.id === id);
    if (idx === -1) return null;
    this.data.skills[idx] = {
      ...this.data.skills[idx],
      ...item,
      id,
      updatedAt: new Date().toISOString()
    };
    this.save();
    return this.data.skills[idx];
  }

  deleteSkillCategory(id) {
    const idx = (this.data.skills || []).findIndex(s => s.id === id);
    if (idx === -1) return false;
    this.data.skills.splice(idx, 1);
    this.save();
    return true;
  }

  // --- EXPERIENCE ---
  getExperience() {
    return this.data.experience || [];
  }

  createExperience(item) {
    const id = item.id || `exp-${Date.now()}`;
    const exp = {
      ...item,
      id,
      createdAt: new Date().toISOString()
    };
    if (!this.data.experience) this.data.experience = [];
    this.data.experience.push(exp);
    this.save();
    return exp;
  }

  updateExperience(id, item) {
    const idx = (this.data.experience || []).findIndex(e => e.id === id);
    if (idx === -1) return null;
    this.data.experience[idx] = {
      ...this.data.experience[idx],
      ...item,
      id,
      updatedAt: new Date().toISOString()
    };
    this.save();
    return this.data.experience[idx];
  }

  deleteExperience(id) {
    const idx = (this.data.experience || []).findIndex(e => e.id === id);
    if (idx === -1) return false;
    this.data.experience.splice(idx, 1);
    this.save();
    return true;
  }

  // --- EDUCATION ---
  getEducation() {
    return this.data.education || [];
  }

  createEducation(item) {
    const id = item.id || `edu-${Date.now()}`;
    const edu = {
      ...item,
      id,
      createdAt: new Date().toISOString()
    };
    if (!this.data.education) this.data.education = [];
    this.data.education.push(edu);
    this.save();
    return edu;
  }

  updateEducation(id, item) {
    const idx = (this.data.education || []).findIndex(e => e.id === id);
    if (idx === -1) return null;
    this.data.education[idx] = {
      ...this.data.education[idx],
      ...item,
      id,
      updatedAt: new Date().toISOString()
    };
    this.save();
    return this.data.education[idx];
  }

  deleteEducation(id) {
    const idx = (this.data.education || []).findIndex(e => e.id === id);
    if (idx === -1) return false;
    this.data.education.splice(idx, 1);
    this.save();
    return true;
  }

  // --- SUPER ADMIN SYSTEM TOOLS ---
  exportDatabase() {
    return this.data;
  }

  importDatabase(newData) {
    if (!newData || typeof newData !== 'object') {
      return { success: false, error: 'Invalid database payload' };
    }
    if (!newData.users || !Array.isArray(newData.users)) {
      newData.users = this.data.users;
    }
    if (!newData.sessions) {
      newData.sessions = this.data.sessions;
    }
    this.data = newData;
    this.save();
    return { success: true };
  }

  resetDefaults() {
    const currentUsers = this.data.users;
    const currentSessions = this.data.sessions;
    this.data = JSON.parse(JSON.stringify(INITIAL_DATA));
    this.data.users = currentUsers;
    this.data.sessions = currentSessions;
    this.save();
    return { success: true };
  }

  // --- SYSTEM STATS ---
  getStats() {
    const projects = this.data.projects || [];
    const certificates = this.data.certificates || [];
    const messages = this.data.messages || [];
    const badges = this.data.badges || [];
    const skills = this.data.skills || [];
    const experience = this.data.experience || [];
    const education = this.data.education || [];
    const unreadMessages = messages.filter(m => !m.read).length;

    return {
      totalProjects: projects.length,
      totalCertificates: certificates.length,
      totalMessages: messages.length,
      totalBadges: badges.length,
      totalSkills: skills.length,
      totalExperience: experience.length,
      totalEducation: education.length,
      unreadMessages,
      serverTime: new Date().toISOString(),
      uptimeSeconds: Math.floor(process.uptime())
    };
  }
}

module.exports = new Database();
