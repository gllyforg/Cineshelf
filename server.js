const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'db.json');

function loadDb() {
  try { return JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); }
  catch { return { users: [], sessions: [] }; }
}
function saveDb(db) { fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2)); }
function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash };
}
function verifyPassword(password, user) {
  const hash = crypto.scryptSync(password, user.salt, 64);
  return crypto.timingSafeEqual(hash, Buffer.from(user.passwordHash, 'hex'));
}
function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk; if (body.length > 1e6) reject(new Error('too large')); });
    req.on('end', () => { try { resolve(JSON.parse(body || '{}')); } catch { reject(new Error('bad json')); } });
  });
}
function publicUser(user) { return { name: user.name, email: user.email, role: user.role }; }
function makeSession(db, user) {
  const token = crypto.randomBytes(32).toString('hex');
  db.sessions = db.sessions.filter(s => s.email !== user.email);
  db.sessions.push({ token, email: user.email, role: user.role });
  saveDb(db);
  return token;
}
function authorizedAdmin(req, db) {
  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  return db.sessions.find(s => s.token === token && s.role === 'admin');
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const db = loadDb();
  try {
    if (req.method === 'GET' && url.pathname === '/api/health') return send(res, 200, { ok: true });

    if (req.method === 'GET' && url.pathname === '/api/admin/setup-status') {
      return send(res, 200, { available: !db.users.some(u => u.role === 'admin') });
    }

    if (req.method === 'POST' && url.pathname === '/api/admin/setup') {
      const body = await readBody(req);
      if (db.users.some(u => u.role === 'admin')) return send(res, 409, { error: 'Администратор уже создан. Повторная настройка закрыта.' });
      const name = String(body.name || 'Администратор').trim();
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 8) return send(res, 400, { error: 'Укажите корректную почту и пароль не короче 8 символов.' });
      if (db.users.some(u => u.email === email)) return send(res, 409, { error: 'Пользователь с такой почтой уже существует.' });
      const pass = hashPassword(password);
      const admin = { name, email, role: 'admin', salt: pass.salt, passwordHash: pass.hash, createdAt: new Date().toISOString() };
      db.users.push(admin);
      const token = makeSession(db, admin);
      return send(res, 201, { user: publicUser(admin), token });
    }

    if (req.method === 'POST' && url.pathname === '/api/register') {
      const body = await readBody(req);
      const name = String(body.name || '').trim();
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      if (!name || !/^\S+@\S+\.\S+$/.test(email) || password.length < 4) return send(res, 400, { error: 'Проверьте имя, email и пароль (не менее 4 символов).' });
      if (db.users.some(u => u.email === email)) return send(res, 409, { error: 'Пользователь уже существует.' });
      const pass = hashPassword(password);
      const user = { name, email, role: 'user', salt: pass.salt, passwordHash: pass.hash, createdAt: new Date().toISOString() };
      db.users.push(user);
      const token = crypto.randomBytes(32).toString('hex');
      db.sessions.push({ token, email, role: 'user' });
      saveDb(db);
      return send(res, 201, { user: publicUser(user), token });
    }

    if (req.method === 'POST' && url.pathname === '/api/login') {
      const body = await readBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const user = db.users.find(u => u.email === email);
      if (!user || !verifyPassword(String(body.password || ''), user)) return send(res, 401, { error: 'Неверный email или пароль.' });
      const token = makeSession(db, user);
      return send(res, 200, { user: publicUser(user), token });
    }

    if (req.method === 'POST' && url.pathname === '/api/admin/login') {
      const body = await readBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const admin = db.users.find(u => u.email === email && u.role === 'admin');
      if (!admin || !verifyPassword(String(body.password || ''), admin)) {
        return send(res, 401, { error: 'Неверный email или пароль администратора.' });
      }
      const token = makeSession(db, admin);
      return send(res, 200, { user: publicUser(admin), token });
    }

    if (req.method === 'GET' && url.pathname === '/api/admin/users') {
      if (!authorizedAdmin(req, db)) return send(res, 401, { error: 'Нет доступа.' });
      return send(res, 200, db.users.map(publicUser));
    }

    if (req.method === 'DELETE' && url.pathname.startsWith('/api/admin/users/')) {
      if (!authorizedAdmin(req, db)) return send(res, 401, { error: 'Нет доступа.' });
      const email = decodeURIComponent(url.pathname.slice('/api/admin/users/'.length)).toLowerCase();
      if (db.users.some(u => u.email === email && u.role === 'admin')) return send(res, 400, { error: 'Нельзя удалить администратора.' });
      db.users = db.users.filter(u => u.email !== email);
      db.sessions = db.sessions.filter(s => s.email !== email);
      saveDb(db);
      return send(res, 200, { ok: true });
    }

    if (url.pathname.startsWith('/api/')) return send(res, 404, { error: 'API route not found' });

    const dist = path.join(__dirname, 'dist', 'cineshelf', 'browser');
    const requested = path.normalize(path.join(dist, decodeURIComponent(url.pathname)));
    const file = requested.startsWith(dist) && fs.existsSync(requested) && fs.statSync(requested).isFile()
      ? requested : path.join(dist, 'index.html');
    if (!fs.existsSync(file)) return send(res, 503, { error: 'Сначала выполните npm run build.' });
    const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2' };
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  } catch (e) {
    send(res, 500, { error: 'Ошибка сервера.' });
  }
});
server.listen(PORT, '0.0.0.0', () => console.log(`CineShelf server listening on ${PORT}`));
