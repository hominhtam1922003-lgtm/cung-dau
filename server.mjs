import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, 'public');
const GAME_DIR = path.join(PUBLIC_DIR, 'game');
const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT || 3000);
const SESSION_COOKIE = 'ts_session';

const SECURITY_HEADERS = {
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; media-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer'
};

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav'
};

// --- Persistent JSON DB ---
function createEmptyDb() {
  return {
    accounts: {},
    sessions: {},
    progress: {},
    guests: {},
    rankings: {},
    completedLifetimes: {},
    guqinRuns: {},
    saveSlots: {}
  };
}

function loadDb() {
  try {
    if (fs.existsSync(DB_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
      return { ...createEmptyDb(), ...parsed };
    }
  } catch (err) {
    console.error('[db] Failed to load db.json, using empty state:', err.message);
  }
  return createEmptyDb();
}

const db = loadDb();
let saveTimer = null;

function flushDbNow() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = DB_PATH + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmp, DB_PATH);
}

function scheduleSave() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    try {
      flushDbNow();
    } catch (err) {
      console.error('[db] Failed to flush:', err.message);
    }
  }, 150);
  saveTimer.unref?.();
}

// --- Auth Helpers ---
function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash };
}

function verifyPassword(password, salt, expectedHash) {
  const actual = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHash, 'hex');
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
}

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const out = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx < 0) continue;
    out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
  }
  return out;
}

function getSessionUser(req) {
  const token = parseCookies(req)[SESSION_COOKIE];
  if (!token) return null;
  const sess = db.sessions[token];
  if (!sess) return null;
  const acc = db.accounts[sess.userId];
  if (!acc) return null;
  return { id: acc.id, username: acc.username, token };
}

function setSessionCookie(res, token) {
  const cookie = token
    ? `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60 * 60 * 24 * 365}`
    : `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
  res.setHeader('Set-Cookie', cookie);
}

// --- HTTP Helpers ---
function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    ...SECURITY_HEADERS,
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readJsonBody(req, maxBytes = 4 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(Object.assign(new Error('Dữ liệu quá lớn.'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!chunks.length) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(Object.assign(new Error('Dữ liệu JSON không hợp lệ.'), { status: 400 }));
      }
    });
    req.on('error', reject);
  });
}

// --- Ranking Period & Computation (matches game/ranking-period.mjs) ---
const SERVICE_TITLES = ['Cung nữ thường', 'Cung nữ trưởng', 'Nữ quan', 'Tổng quản ma ma'];
const CONSORT_TITLES = [
  'Thường tại', 'Đáp ứng', 'Quý nhân', 'Bảo lâm', 'Tài nhân',
  'Mỹ nhân', 'Tiệp dư', 'Cửu tần', 'Tứ phi', 'Hoàng hậu'
];
const DOWAGER_TITLES = ['Thái hậu', 'Thánh Mẫu Hoàng Thái Hậu', 'Thái Hoàng Thái Hậu'];

function currentPeriod(now = Date.now()) {
  return 'v78:' + new Date(Number(now) - 840 * 60 * 1000).toISOString().slice(0, 10);
}

function nextResetTimestamp(now = Date.now()) {
  // 21:00 Asia/Ho_Chi_Minh (UTC+7) == 14:00 UTC
  const d = new Date(now);
  const reset = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 14, 0, 0, 0);
  return reset > now ? reset : reset + 86400 * 1000;
}

function resolveRankTitle(p) {
  if (p.rankTitle) return p.rankTitle;
  if (p.role === 'consort') return CONSORT_TITLES[p.rank] || 'Phi tần';
  if (p.role === 'candidate') return 'Tú nữ';
  return SERVICE_TITLES[p.serviceRank] || 'Cung nữ thường';
}

function extractRankingEntry(state, ownerMeta) {
  if (!state || state.intro || !state.p || !state.legacy) return null;
  const p = state.p;
  const life = Number(state.legacy.lives || 1);
  const ageMonths = Number(p.ageMonths || 192);
  const completed = p.alive === false;
  const isDowager = p.role === 'consort' && DOWAGER_TITLES.includes(p.rankTitle);
  const power = isDowager
    ? 100
    : p.role === 'consort'
      ? 20 + Number(p.rank ?? 0)
      : p.role === 'candidate'
        ? 10
        : Number(p.serviceRank ?? 0) + 1;
  const fashionWins = Number(p.fashionHonors?.wins ?? 0);
  const fashionAgeMonths = Math.max(
    Number(p.fashionHonors?.ageMonths || ageMonths),
    Math.min(ageMonths, 217)
  );
  return {
    ownerId: ownerMeta.ownerId,
    username: ownerMeta.username,
    guest: ownerMeta.guest,
    life,
    name: String(p.name || 'Vô danh').slice(0, 60),
    rank: isDowager ? p.rankTitle : resolveRankTitle(p),
    power,
    ageMonths,
    appearance: p.appearance || null,
    completed,
    endedAgeMonths: completed ? ageMonths : 0,
    endedAppearance: completed ? (p.appearance || null) : null,
    fashionWins,
    fashionAgeMonths,
    fashionAppearance: p.fashionHonors?.appearance || p.appearance || null,
    recordedAt: Date.now()
  };
}

function isEligibleAge(ageMonths) {
  return Number.isSafeInteger(ageMonths) && ageMonths >= 217;
}

function isBetterStatus(next, prev) {
  if (!prev) return true;
  const eligDiff = Number(isEligibleAge(next.ageMonths)) - Number(isEligibleAge(prev.ageMonths));
  if (eligDiff !== 0) return eligDiff > 0;
  return next.power > prev.power || (next.power === prev.power && next.ageMonths < prev.ageMonths);
}

function upsertRanking(period, ownerKey, entry) {
  db.rankings[period] ||= {};
  db.rankings[period][ownerKey] ||= {};
  const existing = db.rankings[period][ownerKey][entry.life];
  if (!existing) {
    db.rankings[period][ownerKey][entry.life] = entry;
  } else {
    // Preserve best status, longevity, and fashion independently
    const merged = { ...existing };
    if (isBetterStatus(entry, existing)) {
      merged.power = entry.power;
      merged.rank = entry.rank;
      merged.ageMonths = entry.ageMonths;
      merged.appearance = entry.appearance;
      merged.name = entry.name;
    }
    if (entry.completed && (!existing.completed || entry.endedAgeMonths > existing.endedAgeMonths)) {
      merged.completed = true;
      merged.endedAgeMonths = entry.endedAgeMonths;
      merged.endedAppearance = entry.endedAppearance;
    }
    if (
      entry.fashionWins > (existing.fashionWins || 0) ||
      (entry.fashionWins === (existing.fashionWins || 0) && entry.fashionAgeMonths < (existing.fashionAgeMonths || 99999))
    ) {
      merged.fashionWins = entry.fashionWins;
      merged.fashionAgeMonths = entry.fashionAgeMonths;
      merged.fashionAppearance = entry.fashionAppearance;
    }
    merged.username = entry.username;
    merged.guest = entry.guest;
    db.rankings[period][ownerKey][entry.life] = merged;
  }
  if (entry.completed) {
    db.completedLifetimes[`${ownerKey}:${entry.life}`] = true;
  }
}

function migrateGuestToAccount(guestKey, user) {
  if (!guestKey) return;
  const guestOwnerKey = `guest:${guestKey}`;
  const userOwnerKey = `user:${user.id}`;
  if (db.guests[guestKey]) {
    db.guests[guestKey].claimedBy = user.id;
  }
  for (const period of Object.keys(db.rankings)) {
    const guestLives = db.rankings[period][guestOwnerKey];
    if (!guestLives) continue;
    for (const entry of Object.values(guestLives)) {
      upsertRanking(period, userOwnerKey, {
        ...entry,
        ownerId: user.id,
        username: user.username,
        guest: false
      });
    }
    delete db.rankings[period][guestOwnerKey];
  }
  for (const k of Object.keys(db.completedLifetimes)) {
    if (k.startsWith(guestOwnerKey + ':')) {
      const life = k.slice(guestOwnerKey.length + 1);
      db.completedLifetimes[`${userOwnerKey}:${life}`] = true;
      delete db.completedLifetimes[k];
    }
  }
}

// --- Guqin Deterministic Scoring Engine (ported from game/guqin.mjs) ---
const GUQIN_DURATION = 30000;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function buildGuqinChart(seed) {
  let s = seed >>> 0;
  const rand = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0), s / 4294967296);
  const randInt = (lo, hi) => lo + Math.floor(rand() * (hi - lo + 1));
  const titles = [
    'Nguyệt ảnh', 'Trúc phong', 'Hoa bên thềm', 'Mây qua điện',
    'Sen đầu hạ', 'Sương ngọc', 'Gió hồ thu', 'Đêm trường an'
  ];
  const title = titles[randInt(0, titles.length - 1)];
  const basePitch = [48, 50, 53, 55][randInt(0, 3)];
  const scale = [0, 2, 4, 7, 9];
  const notes = [];
  let t = 1700;
  let u = randInt(2, 5);
  while (t < 27800) {
    const hold = rand() < 0.3 ? randInt(700, 1150) : 0;
    const travel = randInt(800, 1450);
    const openCells = Array.from({ length: 9 }, (_, idx) => idx).filter(
      (cell) => !notes.some((n) => n.cell === cell && n.at + n.hold + 340 > t - travel - 150)
    );
    const cell = openCells[randInt(0, openCells.length - 1)];
    u = notes.length % 5 === 0 ? Math.floor(notes.length / 5) % 5 : clamp(u + randInt(-2, 2), 0, 9);
    notes.push({
      id: notes.length,
      at: t,
      travel,
      hold,
      cell,
      pitch: basePitch + 12 * Math.floor(u / 5) + scale[u % 5]
    });
    t += hold + randInt(760, 1150);
  }
  return { title, notes };
}

function replayGuqin(seed, events = []) {
  const chart = buildGuqinChart(seed);
  const state = {
    seed: seed >>> 0,
    status: 'ready',
    elapsed: 0,
    marks: chart.notes.map(() => null),
    holding: null
  };

  function advance(ms) {
    if (state.status !== 'playing' || !Number.isFinite(ms) || ms < state.elapsed) return false;
    state.elapsed = clamp(Math.round(ms), 0, GUQIN_DURATION);
    if (state.holding && state.elapsed - state.holding.at >= chart.notes[state.holding.id].hold) {
      state.marks[state.holding.id] = state.holding.accuracy;
      state.holding = null;
    }
    for (const note of chart.notes) {
      if (state.marks[note.id] === null && state.holding?.id !== note.id && state.elapsed > note.at + 340) {
        state.marks[note.id] = 0;
      }
    }
    if (state.elapsed === GUQIN_DURATION) {
      if (state.holding) release(state.holding.id, state.elapsed);
      state.marks = state.marks.map((v) => v ?? 0);
      state.status = 'ended';
    }
    return true;
  }

  function press(id, ms) {
    if (!Number.isInteger(id) || id < 0 || id >= state.marks.length) return;
    if (!advance(ms) || state.status !== 'playing') return;
    const note = chart.notes[id];
    if (!note || state.marks[id] !== null || state.holding?.id === id || (note.hold && state.holding)) return;
    if (state.elapsed < note.at - note.travel) return;
    const diff = Math.abs(state.elapsed - note.at);
    const acc = diff <= 110 ? 100 : diff <= 220 ? 85 : diff <= 340 ? 55 : 0;
    if (note.hold && acc) {
      state.holding = { id, at: state.elapsed, accuracy: acc };
    } else {
      state.marks[id] = acc;
    }
  }

  function release(id, ms) {
    if (state.status !== 'playing' || state.holding?.id !== id || !Number.isFinite(ms) || ms < state.elapsed) return;
    const h = state.holding;
    const note = chart.notes[id];
    const ratio = clamp((ms - h.at) / note.hold, 0, 1);
    state.elapsed = clamp(Math.round(ms), 0, GUQIN_DURATION);
    state.marks[id] = ratio < 0.2 ? 0 : Math.round(h.accuracy * ratio * (ratio < 0.85 ? 0.5 : 1));
    state.holding = null;
  }

  for (const ev of Array.isArray(events) ? events : []) {
    if (!Array.isArray(ev)) continue;
    const [kind, ms, id] = ev;
    if (kind === 'start') {
      if (state.status === 'ready' || state.status === 'paused') state.status = 'playing';
    } else if (kind === 'pause') {
      if (state.status === 'playing') {
        advance(ms);
        if (state.holding) release(state.holding.id, state.elapsed);
        if (state.status === 'playing') state.status = 'paused';
      }
    } else if (kind === 'press') {
      press(id, ms);
    } else if (kind === 'release') {
      release(id, ms);
    }
  }

  if (state.status === 'ready' || state.status === 'paused') state.status = 'playing';
  advance(GUQIN_DURATION);

  const score = Math.round(state.marks.reduce((acc, v) => acc + (v ?? 0), 0) / state.marks.length);
  const stars = score >= 90 ? 5 : score >= 70 ? 4 : score >= 50 ? 3 : score >= 25 ? 2 : 1;
  return { marks: state.marks, score, stars };
}

// Authentic chest reward pools (matching game/inventory.mjs unlock: "chest")
const CHEST_POOLS = {
  silk: {
    robe: Array.from({ length: 20 }, (_, i) => `robe-${20 + i}`),
    hair: Array.from({ length: 23 }, (_, i) => `hair-${17 + i}`),
    pet: Array.from({ length: 25 }, (_, i) => `pet-${i}`)
  },
  jade: {
    robe: Array.from({ length: 30 }, (_, i) => `robe-${20 + i}`),
    hair: Array.from({ length: 33 }, (_, i) => `hair-${17 + i}`),
    pet: Array.from({ length: 40 }, (_, i) => `pet-${i}`)
  }
};

function pickChestLoot(tier, inventory = []) {
  const owned = new Set(Array.isArray(inventory) ? inventory : []);
  const roll = Math.random();
  const petChance = tier === 'jade' ? 0.1 : 0.07;
  const elixirChance = tier === 'jade' ? 0.08 : 0.05;
  if (roll >= petChance && roll < petChance + elixirChance) return 'dich-dung-dan';
  const bucket = roll < petChance ? 'pet' : Math.random() < 0.5 ? 'robe' : 'hair';
  const pool = CHEST_POOLS[tier]?.[bucket] || CHEST_POOLS.silk.robe;
  const unowned = pool.filter((id) => !owned.has(id));
  const candidates = unowned.length ? unowned : pool;
  return candidates[crypto.randomInt(candidates.length)];
}

// --- API Router ---
async function handleApi(req, res, url) {
  const pathname = url.pathname;
  const method = req.method;

  // 1. Session
  if (pathname === '/api/account/session' && method === 'GET') {
    const user = getSessionUser(req);
    return sendJson(res, 200, { user: user ? { id: user.id, username: user.username } : null });
  }

  // 2. Register
  if (pathname === '/api/account/register' && method === 'POST') {
    const body = await readJsonBody(req);
    const username = String(body.username || '').trim();
    const password = String(body.password || '');
    if (!/^[A-Za-z0-9_]{3,24}$/.test(username)) {
      return sendJson(res, 400, { error: 'Tên đăng nhập gồm 3–24 ký tự chữ, số hoặc gạch dưới.' });
    }
    if (password.length < 6 || password.length > 64) {
      return sendJson(res, 400, { error: 'Mật khẩu phải dài 6–64 ký tự.' });
    }
    const lower = username.toLowerCase();
    if (Object.values(db.accounts).some((a) => a.usernameLower === lower)) {
      return sendJson(res, 409, { error: 'Tên đăng nhập này đã được sử dụng.' });
    }
    const id = crypto.randomUUID();
    const { salt, hash } = hashPassword(password);
    const account = { id, username, usernameLower: lower, salt, passwordHash: hash, createdAt: Date.now() };
    db.accounts[id] = account;

    const token = crypto.randomBytes(32).toString('hex');
    db.sessions[token] = { userId: id, createdAt: Date.now() };
    setSessionCookie(res, token);

    let progress = null;
    if (body.state && typeof body.state === 'object') {
      const updatedAt = Math.floor(Date.now() / 1000);
      progress = {
        state: body.state,
        revision: 1,
        operationId: crypto.randomUUID(),
        updatedAt
      };
      db.progress[id] = progress;
    }

    if (body.guestKey) {
      migrateGuestToAccount(String(body.guestKey), { id, username });
    }

    scheduleSave();
    return sendJson(res, 200, {
      user: { id, username },
      progress: progress || { state: null, revision: 0, operationId: null, updatedAt: 0 }
    });
  }

  // 3. Login
  if (pathname === '/api/account/login' && method === 'POST') {
    const body = await readJsonBody(req);
    const username = String(body.username || '').trim();
    const password = String(body.password || '');
    const lower = username.toLowerCase();
    const account = Object.values(db.accounts).find((a) => a.usernameLower === lower);
    if (!account || !verifyPassword(password, account.salt, account.passwordHash)) {
      return sendJson(res, 401, { error: 'Tên đăng nhập hoặc mật khẩu chưa đúng.' });
    }
    const token = crypto.randomBytes(32).toString('hex');
    db.sessions[token] = { userId: account.id, createdAt: Date.now() };
    setSessionCookie(res, token);
    scheduleSave();
    const progress = db.progress[account.id] || { state: null, revision: 0, operationId: null, updatedAt: 0 };
    return sendJson(res, 200, {
      user: { id: account.id, username: account.username },
      progress
    });
  }

  // 4. Logout
  if (pathname === '/api/account/logout' && method === 'POST') {
    const user = getSessionUser(req);
    if (user) {
      delete db.sessions[user.token];
      scheduleSave();
    }
    setSessionCookie(res, null);
    return sendJson(res, 200, { ok: true });
  }

  // 5. Progress GET / PUT
  if (pathname === '/api/progress') {
    const user = getSessionUser(req);
    if (!user) return sendJson(res, 401, { error: 'Phiên đăng nhập đã hết.' });
    const reqAccount = req.headers['x-game-account'];
    if (reqAccount && reqAccount !== user.id) {
      return sendJson(res, 409, { error: 'Tài khoản đã thay đổi.', code: 'account_changed' });
    }
    if (method === 'GET') {
      const progress = db.progress[user.id] || { state: null, revision: 0, operationId: null, updatedAt: 0 };
      return sendJson(res, 200, progress);
    }
    if (method === 'PUT') {
      const body = await readJsonBody(req);
      if (!body.state || typeof body.state !== 'object') {
        return sendJson(res, 400, { error: 'Thiếu dữ liệu tiến trình.' });
      }
      const existing = db.progress[user.id] || { state: null, revision: 0, operationId: null, updatedAt: 0 };
      if (body.operationId && existing.operationId === body.operationId) {
        return sendJson(res, 200, {
          revision: existing.revision,
          operationId: existing.operationId,
          updatedAt: existing.updatedAt
        });
      }
      if (Number.isInteger(body.revision) && body.revision !== existing.revision) {
        return sendJson(res, 409, { error: 'Bản lưu online vừa thay đổi.' });
      }
      const updatedAt = Math.floor(Date.now() / 1000);
      const next = {
        state: body.state,
        revision: existing.revision + 1,
        operationId: body.operationId || crypto.randomUUID(),
        updatedAt
      };
      db.progress[user.id] = next;
      scheduleSave();
      return sendJson(res, 200, {
        revision: next.revision,
        operationId: next.operationId,
        updatedAt: next.updatedAt
      });
    }
  }

  // 6. Ranking Snapshots
  if (pathname === '/api/ranking/snapshots' && method === 'POST') {
    const body = await readJsonBody(req);
    const user = getSessionUser(req);
    const reqAccount = req.headers['x-game-account'];
    if (reqAccount && (!user || user.id !== reqAccount)) {
      return sendJson(res, 401, { error: 'Phiên đăng nhập không khớp.' });
    }
    const guestKey = !user && typeof body.guestKey === 'string' ? body.guestKey : null;
    if (!user && !guestKey) {
      return sendJson(res, 400, { error: 'Thiếu định danh người chơi.' });
    }
    if (guestKey) {
      db.guests[guestKey] ||= { firstSeenAt: Date.now(), lastSeenAt: Date.now(), claimedBy: null };
      db.guests[guestKey].lastSeenAt = Date.now();
    }
    const period = typeof body.period === 'string' && body.period.startsWith('v78:') ? body.period : currentPeriod();
    const ownerKey = user ? `user:${user.id}` : `guest:${guestKey}`;
    const ownerMeta = user
      ? { ownerId: user.id, username: user.username, guest: false }
      : { ownerId: guestKey, username: 'Khách ' + guestKey.slice(0, 6), guest: true };

    const snapshots = Array.isArray(body.snapshots) ? body.snapshots : [];
    let accepted = 0;
    for (const snap of snapshots) {
      const entry = extractRankingEntry(snap, ownerMeta);
      if (entry) {
        upsertRanking(period, ownerKey, entry);
        accepted++;
      }
    }
    scheduleSave();
    return sendJson(res, 200, { ok: true, accepted, rejected: 0 });
  }

  // 7. Leaderboard
  if (pathname === '/api/leaderboard' && method === 'GET') {
    const board = url.searchParams.get('board') || 'status';
    const period = currentPeriod();
    const periodMap = db.rankings[period] || {};
    const all = [];
    for (const lives of Object.values(periodMap)) {
      for (const item of Object.values(lives)) all.push(item);
    }

    let entries = [];
    if (board === 'longevity') {
      entries = all
        .filter((e) => e.completed && isEligibleAge(e.endedAgeMonths))
        .sort((a, b) => b.endedAgeMonths - a.endedAgeMonths || a.recordedAt - b.recordedAt)
        .slice(0, 10)
        .map((e) => ({
          name: e.name,
          username: e.username,
          guest: e.guest,
          life: e.life,
          rank: e.rank,
          ageMonths: e.endedAgeMonths,
          appearance: e.endedAppearance || e.appearance,
          completed: true
        }));
    } else if (board === 'fashion') {
      entries = all
        .filter((e) => (e.fashionWins || 0) > 0 && isEligibleAge(e.fashionAgeMonths))
        .sort((a, b) => b.fashionWins - a.fashionWins || a.fashionAgeMonths - b.fashionAgeMonths)
        .slice(0, 10)
        .map((e) => ({
          name: e.name,
          username: e.username,
          guest: e.guest,
          life: e.life,
          rank: e.rank,
          ageMonths: e.fashionAgeMonths,
          fashionWins: e.fashionWins,
          appearance: e.fashionAppearance || e.appearance,
          completed: e.completed
        }));
    } else {
      entries = all
        .filter((e) => isEligibleAge(e.ageMonths))
        .sort((a, b) => b.power - a.power || a.ageMonths - b.ageMonths || a.recordedAt - b.recordedAt)
        .slice(0, 10)
        .map((e) => ({
          name: e.name,
          username: e.username,
          guest: e.guest,
          life: e.life,
          rank: e.rank,
          ageMonths: e.ageMonths,
          appearance: e.appearance,
          completed: e.completed
        }));
    }

    return sendJson(res, 200, {
      board,
      period,
      nextResetAt: nextResetTimestamp(),
      entries
    });
  }

  // 8. Global Stats
  if (pathname === '/api/stats' && method === 'GET') {
    const accounts = Object.keys(db.accounts).length;
    const guests = Object.values(db.guests).filter((g) => !g.claimedBy).length;
    const lifetimes = Object.keys(db.completedLifetimes).length;
    return sendJson(res, 200, { accounts, guests, lifetimes });
  }

  // 9. Guqin Mini-game (start / complete / open)
  if (pathname === '/api/guqin/start' && method === 'POST') {
    const body = await readJsonBody(req);
    const user = getSessionUser(req);
    const ownerKey = user ? `user:${user.id}` : `guest:${body.guestKey || 'anon'}`;
    const runId = crypto.randomUUID();
    const seed = crypto.randomInt(1, 0xffffffff);
    db.guqinRuns[runId] = {
      runId,
      seed,
      ownerKey,
      life: Number(body.life || 1),
      month: Number(body.month || 1),
      ageMonths: Number(body.ageMonths || 192),
      createdAt: Date.now(),
      completed: false,
      chest: null
    };
    scheduleSave();
    return sendJson(res, 200, { runId, seed });
  }

  if (pathname === '/api/guqin/complete' && method === 'POST') {
    const body = await readJsonBody(req);
    const run = db.guqinRuns[body.runId];
    if (!run) return sendJson(res, 404, { error: 'Không tìm thấy lượt đàn.' });
    const result = replayGuqin(run.seed, body.events);
    let chest = null;
    if (result.stars >= 4) {
      const tier = result.stars === 5 ? 'jade' : 'silk';
      const loot = pickChestLoot(tier, body.inventory);
      chest = {
        id: `chest-${run.life}-${run.month}-${crypto.randomInt(0, 1e9)}`,
        tier,
        loot,
        reason: `Đàn cổ cầm đạt ${result.stars} sao`,
        guqinRun: run.runId
      };
    }
    run.completed = true;
    run.chest = chest;
    scheduleSave();
    return sendJson(res, 200, {
      marks: result.marks,
      score: result.score,
      stars: result.stars,
      chest
    });
  }

  if (pathname === '/api/guqin/open' && method === 'POST') {
    const body = await readJsonBody(req);
    const run = db.guqinRuns[body.runId];
    if (!run || !run.chest) return sendJson(res, 404, { error: 'Rương không tồn tại hoặc đã mở.' });
    const chest = { ...run.chest };
    delete chest.guqinRun;
    run.chest = null;
    scheduleSave();
    return sendJson(res, 200, { chest });
  }

  // 10. Multi-Save Slots (3 independent local save slots)
  if (pathname === '/api/saves/slots' && method === 'GET') {
    const user = getSessionUser(req);
    const ownerKey = user ? `user:${user.id}` : 'local';
    const raw = db.saveSlots[ownerKey] || {};
    const summary = {};
    for (const [k, v] of Object.entries(raw)) {
      if (!v?.state?.p) continue;
      summary[k] = {
        name: v.state.p.name || 'Vô danh',
        life: v.state.legacy?.lives || 1,
        rank: resolveRankTitle(v.state.p),
        ageMonths: v.state.p.ageMonths || 192,
        savedAt: v.savedAt
      };
    }
    return sendJson(res, 200, { slots: summary });
  }

  const slotMatch = pathname.match(/^\/api\/saves\/slots\/([1-3])$/);
  if (slotMatch) {
    const slotId = slotMatch[1];
    const user = getSessionUser(req);
    const ownerKey = user ? `user:${user.id}` : 'local';
    db.saveSlots[ownerKey] ||= {};

    if (method === 'GET') {
      const entry = db.saveSlots[ownerKey][slotId];
      if (!entry) return sendJson(res, 404, { error: 'Ô lưu trống.' });
      return sendJson(res, 200, entry);
    }
    if (method === 'PUT') {
      const body = await readJsonBody(req);
      if (!body.state?.p || !body.state?.legacy) {
        return sendJson(res, 400, { error: 'Dữ liệu ô lưu không hợp lệ.' });
      }
      db.saveSlots[ownerKey][slotId] = { state: body.state, savedAt: Date.now() };
      scheduleSave();
      return sendJson(res, 200, { ok: true, slot: slotId });
    }
    if (method === 'DELETE') {
      delete db.saveSlots[ownerKey][slotId];
      scheduleSave();
      return sendJson(res, 200, { ok: true });
    }
  }

  return sendJson(res, 404, { error: 'API endpoint không tồn tại.' });
}

// --- Sealed Local-Only Static File Server (External Access Locked) ---
async function serveStatic(req, res, url) {
  let reqPath = decodeURIComponent(url.pathname);
  if (reqPath === '/' || reqPath === '/v7' || reqPath === '/v7/' || reqPath === '/game' || reqPath === '/game/') {
    reqPath = '/index.html';
  }

  const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(PUBLIC_DIR, safePath);
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, SECURITY_HEADERS);
    res.end('Forbidden');
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found (sealed offline mode)');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const stat = fs.statSync(filePath);

  // Support Range requests for background music (.mp3)
  const range = req.headers.range;
  if (range && ext === '.mp3') {
    const match = /bytes=(\d+)-(\d*)/.exec(range);
    if (match) {
      const start = Number(match[1]);
      const end = match[2] ? Math.min(Number(match[2]), stat.size - 1) : stat.size - 1;
      res.writeHead(206, {
        'Content-Type': contentType,
        'Content-Range': `bytes ${start}-${end}/${stat.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': end - start + 1
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }
  }

  const cacheControl =
    ext === '.html' || ext === '.mjs' || ext === '.css' || reqPath.endsWith('release.json')
      ? 'no-store, no-cache, must-revalidate, max-age=0'
      : 'public, max-age=86400';

  res.writeHead(200, {
    ...SECURITY_HEADERS,
    'Content-Type': contentType,
    'Content-Length': stat.size,
    'Accept-Ranges': 'bytes',
    'Cache-Control': cacheControl,
    'Pragma': 'no-cache',
    'Expires': '0'
  });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || `${HOST}:${PORT}`}`);
    if (url.pathname === '/' || url.pathname === '/v7' || url.pathname.endsWith('.mjs') || url.pathname.endsWith('.css')) {
      console.log(`[req] ${req.method} ${req.url}`);
    }
    if (url.pathname.startsWith('/api/')) {
      await handleApi(req, res, url);
    } else {
      await serveStatic(req, res, url);
    }
  } catch (err) {
    console.error('[server] Error:', err);
    if (!res.headersSent) {
      sendJson(res, err.status || 500, { error: err.message || 'Lỗi máy chủ cục bộ.' });
    }
  }
});

server.listen(PORT, HOST, () => {
  console.log(`[macngoc-cungky] SEALED OFFLINE SERVER at http://${HOST}:${PORT} (external access: LOCKED)`);
});

process.on('SIGINT', () => {
  try { flushDbNow(); } catch {}
  process.exit(0);
});
