const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const db = require('./db');

const PORT = 3000;
const UPLOADS_DIR = path.join(__dirname, 'uploads');

// Ensure uploads directory exists
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon'
};

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  });
  res.end(JSON.stringify(data));
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      // 20MB limit for attachments/images
      if (body.length > 20 * 1024 * 1024) {
        reject(new Error('Request body too large'));
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        reject(new Error('Invalid JSON format: ' + err.message));
      }
    });
    req.on('error', reject);
  });
}

function getAuthToken(req) {
  const authHeader = req.headers['authorization'];
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7).trim();
  }
  return null;
}

function requireAdmin(req, res) {
  const token = getAuthToken(req);
  if (!token) {
    sendJson(res, 401, { error: 'Authentication required. Please log in.' });
    return null;
  }
  const session = db.verifyToken(token);
  if (!session || (session.role !== 'admin' && session.role !== 'superadmin')) {
    sendJson(res, 403, { error: 'Access denied. Administrator privileges required.' });
    return null;
  }
  return session;
}

const server = http.createServer(async (req, res) => {
  // CORS Preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    res.end();
    return;
  }

  const [reqPath] = req.url.split('?');

  // ==================== REST API ROUTES ====================
  if (reqPath.startsWith('/api/')) {
    try {
      // 1. Auth: Login
      if (reqPath === '/api/auth/login' && req.method === 'POST') {
        const body = await parseJsonBody(req);
        const auth = db.authenticate(body.username, body.password);
        if (auth) {
          return sendJson(res, 200, {
            success: true,
            message: 'Login successful',
            token: auth.token,
            user: auth.user
          });
        } else {
          return sendJson(res, 401, {
            success: false,
            error: 'Invalid username or password'
          });
        }
      }

      // 2. Auth: Check Session / Me
      if (reqPath === '/api/auth/me' && req.method === 'GET') {
        const session = requireAdmin(req, res);
        if (!session) return;
        return sendJson(res, 200, {
          success: true,
          user: {
            username: session.username,
            role: session.role
          }
        });
      }

      // 3. Auth: Logout
      if (reqPath === '/api/auth/logout' && req.method === 'POST') {
        const token = getAuthToken(req);
        if (token) db.logout(token);
        return sendJson(res, 200, { success: true, message: 'Logged out successfully' });
      }

      // 4. Auth: Change Password
      if (reqPath === '/api/auth/change-password' && req.method === 'POST') {
        const session = requireAdmin(req, res);
        if (!session) return;
        const body = await parseJsonBody(req);
        const result = db.changePassword(session.username, body.currentPassword, body.newPassword);
        if (result.success) {
          return sendJson(res, 200, { success: true, message: 'Password updated successfully' });
        } else {
          return sendJson(res, 400, { success: false, error: result.error });
        }
      }

      // 5. System Stats
      if (reqPath === '/api/stats' && req.method === 'GET') {
        return sendJson(res, 200, {
          success: true,
          data: db.getStats()
        });
      }

      // 6. Projects CRUD
      if (reqPath === '/api/projects') {
        if (req.method === 'GET') {
          return sendJson(res, 200, { success: true, data: db.getProjects() });
        }
        if (req.method === 'POST') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const body = await parseJsonBody(req);
          const created = db.createProject(body);
          return sendJson(res, 201, { success: true, data: created });
        }
      }

      if (reqPath.startsWith('/api/projects/')) {
        const id = decodeURIComponent(reqPath.replace('/api/projects/', ''));
        if (req.method === 'GET') {
          const item = db.getProjectById(id);
          if (!item) return sendJson(res, 404, { error: 'Project not found' });
          return sendJson(res, 200, { success: true, data: item });
        }
        if (req.method === 'PUT') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const body = await parseJsonBody(req);
          const updated = db.updateProject(id, body);
          if (!updated) return sendJson(res, 404, { error: 'Project not found' });
          return sendJson(res, 200, { success: true, data: updated });
        }
        if (req.method === 'DELETE') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const ok = db.deleteProject(id);
          if (!ok) return sendJson(res, 404, { error: 'Project not found' });
          return sendJson(res, 200, { success: true, message: 'Project deleted' });
        }
      }

      // 7. Certificates CRUD
      if (reqPath === '/api/certificates') {
        if (req.method === 'GET') {
          return sendJson(res, 200, { success: true, data: db.getCertificates() });
        }
        if (req.method === 'POST') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const body = await parseJsonBody(req);
          const created = db.createCertificate(body);
          return sendJson(res, 201, { success: true, data: created });
        }
      }

      if (reqPath.startsWith('/api/certificates/')) {
        const id = decodeURIComponent(reqPath.replace('/api/certificates/', ''));
        if (req.method === 'GET') {
          const item = db.getCertificateById(id);
          if (!item) return sendJson(res, 404, { error: 'Certificate not found' });
          return sendJson(res, 200, { success: true, data: item });
        }
        if (req.method === 'PUT') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const body = await parseJsonBody(req);
          const updated = db.updateCertificate(id, body);
          if (!updated) return sendJson(res, 404, { error: 'Certificate not found' });
          return sendJson(res, 200, { success: true, data: updated });
        }
        if (req.method === 'DELETE') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const ok = db.deleteCertificate(id);
          if (!ok) return sendJson(res, 404, { error: 'Certificate not found' });
          return sendJson(res, 200, { success: true, message: 'Certificate deleted' });
        }
      }

      // 8. Contact Inquiries / Messages
      if (reqPath === '/api/messages') {
        // Public submission from contact form
        if (req.method === 'POST') {
          const body = await parseJsonBody(req);
          if (!body.name || !body.email || !body.message) {
            return sendJson(res, 400, { error: 'Name, email, and message are required.' });
          }
          const created = db.createMessage(body);
          return sendJson(res, 201, {
            success: true,
            message: 'Your message has been received! Suthida will get back to you soon.',
            id: created.id
          });
        }
        // Admin view
        if (req.method === 'GET') {
          const session = requireAdmin(req, res);
          if (!session) return;
          return sendJson(res, 200, { success: true, data: db.getMessages() });
        }
      }

      if (reqPath.startsWith('/api/messages/')) {
        const parts = reqPath.split('/');
        const id = decodeURIComponent(parts[3] || '');
        const action = parts[4];

        if (action === 'read' && req.method === 'PATCH') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const body = await parseJsonBody(req);
          const updated = db.markMessageRead(id, body.read !== false);
          return sendJson(res, 200, { success: true, data: updated });
        }

        if (req.method === 'DELETE') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const ok = db.deleteMessage(id);
          if (!ok) return sendJson(res, 404, { error: 'Message not found' });
          return sendJson(res, 200, { success: true, message: 'Message deleted' });
        }
      }

      // 9. Profile
      if (reqPath === '/api/profile') {
        if (req.method === 'GET') {
          return sendJson(res, 200, { success: true, data: db.getProfile() });
        }
        if (req.method === 'PUT') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const body = await parseJsonBody(req);
          const updated = db.updateProfile(body);
          return sendJson(res, 200, { success: true, data: updated });
        }
      }

      // 9.1 Unified Content (All Dynamic Sections for Portfolio & Admin)
      if (reqPath === '/api/all-content' && req.method === 'GET') {
        return sendJson(res, 200, {
          success: true,
          data: {
            profile: db.getProfile(),
            badges: db.getBadges(),
            skills: db.getSkills(),
            experience: db.getExperience(),
            education: db.getEducation(),
            projects: db.getProjects(),
            certificates: db.getCertificates()
          }
        });
      }

      // 9.2 Digital Badges CRUD
      if (reqPath === '/api/badges') {
        if (req.method === 'GET') {
          return sendJson(res, 200, { success: true, data: db.getBadges() });
        }
        if (req.method === 'POST') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const body = await parseJsonBody(req);
          const created = db.createBadge(body);
          return sendJson(res, 201, { success: true, data: created });
        }
      }

      if (reqPath.startsWith('/api/badges/')) {
        const id = decodeURIComponent(reqPath.replace('/api/badges/', ''));
        if (req.method === 'PUT') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const body = await parseJsonBody(req);
          const updated = db.updateBadge(id, body);
          if (!updated) return sendJson(res, 404, { error: 'Badge not found' });
          return sendJson(res, 200, { success: true, data: updated });
        }
        if (req.method === 'DELETE') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const ok = db.deleteBadge(id);
          if (!ok) return sendJson(res, 404, { error: 'Badge not found' });
          return sendJson(res, 200, { success: true, message: 'Badge deleted' });
        }
      }

      // 9.3 Skills Categories & Tags CRUD
      if (reqPath === '/api/skills') {
        if (req.method === 'GET') {
          return sendJson(res, 200, { success: true, data: db.getSkills() });
        }
        if (req.method === 'PUT') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const body = await parseJsonBody(req);
          const updated = db.updateSkills(body);
          return sendJson(res, 200, { success: true, data: updated });
        }
        if (req.method === 'POST') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const body = await parseJsonBody(req);
          const created = db.createSkillCategory(body);
          return sendJson(res, 201, { success: true, data: created });
        }
      }

      if (reqPath.startsWith('/api/skills/')) {
        const id = decodeURIComponent(reqPath.replace('/api/skills/', ''));
        if (req.method === 'PUT') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const body = await parseJsonBody(req);
          const updated = db.updateSkillCategory(id, body);
          if (!updated) return sendJson(res, 404, { error: 'Skill category not found' });
          return sendJson(res, 200, { success: true, data: updated });
        }
        if (req.method === 'DELETE') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const ok = db.deleteSkillCategory(id);
          if (!ok) return sendJson(res, 404, { error: 'Skill category not found' });
          return sendJson(res, 200, { success: true, message: 'Skill category deleted' });
        }
      }

      // 9.4 Work Experience CRUD
      if (reqPath === '/api/experience') {
        if (req.method === 'GET') {
          return sendJson(res, 200, { success: true, data: db.getExperience() });
        }
        if (req.method === 'POST') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const body = await parseJsonBody(req);
          const created = db.createExperience(body);
          return sendJson(res, 201, { success: true, data: created });
        }
      }

      if (reqPath.startsWith('/api/experience/')) {
        const id = decodeURIComponent(reqPath.replace('/api/experience/', ''));
        if (req.method === 'PUT') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const body = await parseJsonBody(req);
          const updated = db.updateExperience(id, body);
          if (!updated) return sendJson(res, 404, { error: 'Experience entry not found' });
          return sendJson(res, 200, { success: true, data: updated });
        }
        if (req.method === 'DELETE') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const ok = db.deleteExperience(id);
          if (!ok) return sendJson(res, 404, { error: 'Experience entry not found' });
          return sendJson(res, 200, { success: true, message: 'Experience entry deleted' });
        }
      }

      // 9.5 Education CRUD
      if (reqPath === '/api/education') {
        if (req.method === 'GET') {
          return sendJson(res, 200, { success: true, data: db.getEducation() });
        }
        if (req.method === 'POST') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const body = await parseJsonBody(req);
          const created = db.createEducation(body);
          return sendJson(res, 201, { success: true, data: created });
        }
      }

      if (reqPath.startsWith('/api/education/')) {
        const id = decodeURIComponent(reqPath.replace('/api/education/', ''));
        if (req.method === 'PUT') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const body = await parseJsonBody(req);
          const updated = db.updateEducation(id, body);
          if (!updated) return sendJson(res, 404, { error: 'Education entry not found' });
          return sendJson(res, 200, { success: true, data: updated });
        }
        if (req.method === 'DELETE') {
          const session = requireAdmin(req, res);
          if (!session) return;
          const ok = db.deleteEducation(id);
          if (!ok) return sendJson(res, 404, { error: 'Education entry not found' });
          return sendJson(res, 200, { success: true, message: 'Education entry deleted' });
        }
      }

      // 9.6 Super Admin System Backup, Import & Factory Reset
      if (reqPath === '/api/system/export' && req.method === 'GET') {
        const session = requireAdmin(req, res);
        if (!session) return;
        return sendJson(res, 200, { success: true, data: db.exportDatabase() });
      }

      if (reqPath === '/api/system/import' && req.method === 'POST') {
        const session = requireAdmin(req, res);
        if (!session) return;
        const body = await parseJsonBody(req);
        const result = db.importDatabase(body);
        if (result.success) {
          return sendJson(res, 200, { success: true, message: 'Database restored successfully' });
        } else {
          return sendJson(res, 400, { success: false, error: result.error || 'Failed to restore database' });
        }
      }

      if (reqPath === '/api/system/reset-defaults' && req.method === 'POST') {
        const session = requireAdmin(req, res);
        if (!session) return;
        db.resetDefaults();
        return sendJson(res, 200, { success: true, message: 'Database reset to defaults' });
      }

      // 10. File / Attachment Upload (Base64 JSON)
      if (reqPath === '/api/upload' && req.method === 'POST') {
        const session = requireAdmin(req, res);
        if (!session) return;
        const body = await parseJsonBody(req);
        if (!body.data || !body.fileName) {
          return sendJson(res, 400, { error: 'fileName and data (base64) are required' });
        }

        // Clean base64 data
        let base64Data = body.data;
        if (base64Data.includes('base64,')) {
          base64Data = base64Data.split('base64,')[1];
        }

        const buffer = Buffer.from(base64Data, 'base64');
        const ext = path.extname(body.fileName) || '.bin';
        const safeName = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`;
        const targetPath = path.join(UPLOADS_DIR, safeName);

        fs.writeFileSync(targetPath, buffer);

        const fileUrl = `/uploads/${safeName}`;
        return sendJson(res, 201, {
          success: true,
          url: fileUrl,
          fileName: body.fileName,
          size: buffer.length
        });
      }

      // API route not matched
      return sendJson(res, 404, { error: `Endpoint ${req.method} ${reqPath} not found` });

    } catch (apiErr) {
      console.error('API Error:', apiErr);
      return sendJson(res, 500, { error: apiErr.message || 'Internal Server Error' });
    }
  }

  // ==================== STATIC ASSETS & PAGES ====================
  let normalizedPath = reqPath;

  // Admin alias
  if (normalizedPath === '/admin' || normalizedPath === '/admin/') {
    normalizedPath = '/admin.html';
  } else if (normalizedPath === '/' || normalizedPath === '') {
    normalizedPath = '/index.html';
  }

  let filePath;
  if (normalizedPath.startsWith('/uploads/')) {
    filePath = path.join(UPLOADS_DIR, normalizedPath.replace('/uploads/', ''));
  } else {
    filePath = path.join(__dirname, normalizedPath);
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('404 Not Found: ' + reqPath);
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('500 Server Error: ' + err.code);
      }
    } else {
      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': 'no-cache',
        'Access-Control-Allow-Origin': '*'
      });
      res.end(content);
    }
  });
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is currently in use. Retrying in 1s...`);
    setTimeout(() => {
      server.close();
      server.listen(PORT);
    }, 1000);
  } else {
    console.error('Server encountered error:', err);
  }
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});

server.listen(PORT, () => {
  console.log(`Portfolio Server is successfully running at http://localhost:${PORT}/`);
  console.log(`Admin Portal: http://localhost:${PORT}/admin`);
  console.log(`Credentials: username=suthida, password=ict68084580`);
});
