/**
 * Simple backend for cross-device auth + inventory sync.
 * Run: node server.js
 * Then open http://localhost:3000
 *
 * Users stored in users.json next to this file.
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const USERS_FILE = path.join(ROOT, 'users.json');

function loadUsers() {
  try {
    return JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
  } catch {
    return {};
  }
}
function saveUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}
function hashPass(pass, salt) {
  return crypto.createHash('sha256').update(pass + salt).digest('hex');
}
function makeToken() {
  return crypto.randomBytes(24).toString('hex');
}

const tokens = {}; // token -> login (in-memory sessions)

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', c => { data += c; if (data.length > 1e6) reject(new Error('too large')); });
    req.on('end', () => {
      try { resolve(data ? JSON.parse(data) : {}); }
      catch (e) { reject(e); }
    });
  });
}

function json(res, code, obj) {
  res.writeHead(code, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  });
  res.end(JSON.stringify(obj));
}

function authLogin(req) {
  const h = req.headers.authorization || '';
  const token = h.replace(/^Bearer\s+/i, '');
  return tokens[token] || null;
}

const MIME = {
  '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css',
  '.json': 'application/json', '.png': 'image/png', '.ico': 'image/x-icon',
};

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    return json(res, 204, {});
  }

  const url = new URL(req.url, `http://localhost:${PORT}`);

  // --- API ---
  if (url.pathname === '/api/register' && req.method === 'POST') {
    try {
      const { login, pass } = await parseBody(req);
      if (!login || !pass || login.length < 2 || pass.length < 3) {
        return json(res, 400, { error: 'Логин и пароль слишком короткие' });
      }
      const users = loadUsers();
      if (users[login]) return json(res, 400, { error: 'Логин уже занят' });
      const salt = crypto.randomBytes(8).toString('hex');
      users[login] = {
        login, salt, passHash: hashPass(pass, salt),
        balance: 1000, inventory: [], createdAt: Date.now(),
      };
      saveUsers(users);
      const token = makeToken();
      tokens[token] = login;
      return json(res, 200, {
        token, user: { login, balance: 1000, inventory: [] },
      });
    } catch (e) {
      return json(res, 500, { error: e.message });
    }
  }

  if (url.pathname === '/api/login' && req.method === 'POST') {
    try {
      const { login, pass } = await parseBody(req);
      const users = loadUsers();
      const u = users[login];
      if (!u || u.passHash !== hashPass(pass, u.salt)) {
        return json(res, 401, { error: 'Неверный логин или пароль' });
      }
      const token = makeToken();
      tokens[token] = login;
      return json(res, 200, {
        token,
        user: { login: u.login, balance: u.balance, inventory: u.inventory || [] },
      });
    } catch (e) {
      return json(res, 500, { error: e.message });
    }
  }

  if (url.pathname === '/api/me' && req.method === 'GET') {
    const login = authLogin(req);
    if (!login) return json(res, 401, { error: 'not authorized' });
    const u = loadUsers()[login];
    if (!u) return json(res, 401, { error: 'user gone' });
    return json(res, 200, {
      user: { login: u.login, balance: u.balance, inventory: u.inventory || [] },
    });
  }

  if (url.pathname === '/api/sync' && req.method === 'POST') {
    const login = authLogin(req);
    if (!login) return json(res, 401, { error: 'not authorized' });
    try {
      const body = await parseBody(req);
      const users = loadUsers();
      if (!users[login]) return json(res, 401, { error: 'user gone' });
      if (typeof body.balance === 'number') users[login].balance = body.balance;
      if (Array.isArray(body.inventory)) users[login].inventory = body.inventory;
      saveUsers(users);
      return json(res, 200, { ok: true });
    } catch (e) {
      return json(res, 500, { error: e.message });
    }
  }

  if (url.pathname === '/api/status') {
    return json(res, 200, { ok: true, server: true });
  }

  // --- Static files ---
  let filePath = path.join(ROOT, url.pathname === '/' ? 'index.html' : url.pathname);
  if (!filePath.startsWith(ROOT)) return json(res, 403, { error: 'forbidden' });
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      return res.end('Not found');
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`CaseDemo server: http://localhost:${PORT}`);
  console.log('Auth is shared across devices that open this URL.');
});
