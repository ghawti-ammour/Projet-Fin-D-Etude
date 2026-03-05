import express from 'express';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database('database.db');

// Initialize database schema
db.exec(`
  CREATE TABLE IF NOT EXISTS admin_profile (
    id TEXT PRIMARY KEY,
    name TEXT,
    email TEXT,
    password TEXT,
    profilePhoto TEXT
  );

  CREATE TABLE IF NOT EXISTS teachers (
    id TEXT PRIMARY KEY,
    name TEXT,
    email TEXT,
    password TEXT,
    grade TEXT,
    specialty TEXT,
    status TEXT,
    requiredHours INTEGER,
    profilePhoto TEXT
  );

  CREATE TABLE IF NOT EXISTS approved_overtime (
    teacherId TEXT,
    moduleId TEXT,
    PRIMARY KEY (teacherId, moduleId),
    FOREIGN KEY (teacherId) REFERENCES teachers(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS parcours (
    id TEXT PRIMARY KEY,
    name TEXT,
    type TEXT,
    level TEXT,
    year INTEGER,
    specialty TEXT,
    description TEXT
  );

  CREATE TABLE IF NOT EXISTS modules (
    id TEXT PRIMARY KEY,
    code TEXT,
    name TEXT,
    semester INTEGER,
    cmHours INTEGER,
    tdHours INTEGER,
    tpHours INTEGER,
    parcoursId TEXT,
    FOREIGN KEY (parcoursId) REFERENCES parcours(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS assignments (
    id TEXT PRIMARY KEY,
    teacherId TEXT,
    moduleId TEXT,
    type TEXT,
    hours INTEGER,
    FOREIGN KEY (teacherId) REFERENCES teachers(id) ON DELETE CASCADE,
    FOREIGN KEY (moduleId) REFERENCES modules(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY,
    senderId TEXT,
    receiverId TEXT,
    content TEXT,
    createdAt TEXT,
    status TEXT,
    moduleId TEXT,
    moduleType TEXT,
    hours INTEGER,
    isRead INTEGER DEFAULT 0
  );
`);

// Seed admin if not exists
const adminCount = db.prepare('SELECT count(*) as count FROM admin_profile').get() as { count: number };
if (adminCount.count === 0) {
  db.prepare('INSERT INTO admin_profile (id, name, email, password, profilePhoto) VALUES (?, ?, ?, ?, ?)')
    .run('admin-1', 'Admin User', 'admin@sach.com', 'admin', '');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  // API Routes
  
  // Admin Profile
  app.get('/api/admin/profile', (req, res) => {
    const profile = db.prepare('SELECT * FROM admin_profile WHERE id = ?').get('admin-1');
    res.json(profile);
  });

  app.put('/api/admin/profile', (req, res) => {
    const { name, email, password, profilePhoto } = req.body;
    db.prepare('UPDATE admin_profile SET name = ?, email = ?, password = ?, profilePhoto = ? WHERE id = ?')
      .run(name, email, password, profilePhoto, 'admin-1');
    res.json({ success: true });
  });

  // Teachers
  app.get('/api/teachers', (req, res) => {
    const teachers = db.prepare('SELECT * FROM teachers').all();
    const teachersWithOvertime = teachers.map((t: any) => {
      const approvedOvertimeModuleIds = db.prepare('SELECT moduleId FROM approved_overtime WHERE teacherId = ?')
        .all(t.id).map((row: any) => row.moduleId);
      return { ...t, approvedOvertimeModuleIds };
    });
    res.json(teachersWithOvertime);
  });

  app.post('/api/teachers', (req, res) => {
    const { id, name, email, password, grade, specialty, status, requiredHours, profilePhoto } = req.body;
    db.prepare('INSERT INTO teachers (id, name, email, password, grade, specialty, status, requiredHours, profilePhoto) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .run(id, name, email, password, grade, specialty, status, requiredHours, profilePhoto || '');
    res.json({ success: true });
  });

  app.put('/api/teachers/:id', (req, res) => {
    const { id } = req.params;
    const { name, email, password, profilePhoto } = req.body;
    db.prepare('UPDATE teachers SET name = ?, email = ?, password = ?, profilePhoto = ? WHERE id = ?')
      .run(name, email, password, profilePhoto, id);
    res.json({ success: true });
  });

  app.delete('/api/teachers/:id', (req, res) => {
    const { id } = req.params;
    db.prepare('DELETE FROM teachers WHERE id = ?').run(id);
    res.json({ success: true });
  });

  // Parcours
  app.get('/api/parcours', (req, res) => {
    const parcours = db.prepare('SELECT * FROM parcours').all();
    res.json(parcours);
  });

  app.post('/api/parcours', (req, res) => {
    const { id, name, type, level, year, specialty, description } = req.body;
    db.prepare('INSERT INTO parcours (id, name, type, level, year, specialty, description) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .run(id, name, type, level || null, year, specialty, description);
    res.json({ success: true });
  });

  // Modules
  app.get('/api/modules', (req, res) => {
    const modules = db.prepare('SELECT * FROM modules').all();
    res.json(modules);
  });

  app.post('/api/modules', (req, res) => {
    const { id, code, name, semester, cmHours, tdHours, tpHours, parcoursId } = req.body;
    db.prepare('INSERT INTO modules (id, code, name, semester, cmHours, tdHours, tpHours, parcoursId) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
      .run(id, code, name, semester, cmHours, tdHours, tpHours, parcoursId);
    res.json({ success: true });
  });

  // Assignments
  app.get('/api/assignments', (req, res) => {
    const assignments = db.prepare('SELECT * FROM assignments').all();
    res.json(assignments);
  });

  app.post('/api/assignments', (req, res) => {
    const { id, teacherId, moduleId, type, hours } = req.body;
    db.prepare('INSERT INTO assignments (id, teacherId, moduleId, type, hours) VALUES (?, ?, ?, ?, ?)')
      .run(id, teacherId, moduleId, type, hours);
    res.json({ success: true });
  });

  app.put('/api/assignments/:id', (req, res) => {
    const { id } = req.params;
    const { teacherId, moduleId, type, hours } = req.body;
    db.prepare('UPDATE assignments SET teacherId = ?, moduleId = ?, type = ?, hours = ? WHERE id = ?')
      .run(teacherId, moduleId, type, hours, id);
    res.json({ success: true });
  });

  app.delete('/api/assignments/:id', (req, res) => {
    const { id } = req.params;
    db.prepare('DELETE FROM assignments WHERE id = ?').run(id);
    res.json({ success: true });
  });

  // Messages
  app.get('/api/messages', (req, res) => {
    const messages = db.prepare('SELECT * FROM messages').all();
    res.json(messages);
  });

  app.post('/api/messages', (req, res) => {
    const { id, senderId, receiverId, content, createdAt, status, moduleId, moduleType, hours, isRead } = req.body;
    db.prepare('INSERT INTO messages (id, senderId, receiverId, content, createdAt, status, moduleId, moduleType, hours, isRead) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .run(id, senderId, receiverId, content, createdAt, status, moduleId || null, moduleType || null, hours || null, isRead ? 1 : 0);
    res.json({ success: true });
  });

  app.put('/api/messages/:id/read', (req, res) => {
    const { id } = req.params;
    db.prepare('UPDATE messages SET isRead = 1 WHERE id = ?').run(id);
    res.json({ success: true });
  });

  app.put('/api/messages/read-all/:receiverId', (req, res) => {
    const { receiverId } = req.params;
    db.prepare('UPDATE messages SET isRead = 1 WHERE receiverId = ?').run(receiverId);
    res.json({ success: true });
  });

  app.put('/api/messages/:id/status', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    db.prepare('UPDATE messages SET status = ? WHERE id = ?').run(status, id);
    
    // If accepted and has moduleId, add to approved_overtime
    if (status === 'ACCEPTED') {
      const msg = db.prepare('SELECT * FROM messages WHERE id = ?').get(id) as any;
      if (msg && msg.moduleId && msg.receiverId) {
        db.prepare('INSERT OR IGNORE INTO approved_overtime (teacherId, moduleId) VALUES (?, ?)')
          .run(msg.receiverId, msg.moduleId);
      }
    }
    
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
