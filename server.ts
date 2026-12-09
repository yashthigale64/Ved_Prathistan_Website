import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Ensure persistent data directory exists
const dataDir = path.resolve(__dirname, 'data');
fs.mkdirSync(dataDir, { recursive: true });
const dbPath = path.join(dataDir, 'pratishthan.db');

const db = new DatabaseSync(dbPath);
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  DROP TABLE IF EXISTS annadan_registrations;

  CREATE TABLE IF NOT EXISTS contact_inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_code TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    language TEXT NOT NULL DEFAULT 'en',
    ip_hash TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

// Ephemeral HMAC key fallback for anti-spam challenge tokens
const CHALLENGE_SECRET =
  process.env.CHALLENGE_SECRET && process.env.CHALLENGE_SECRET.length >= 16
    ? process.env.CHALLENGE_SECRET
    : crypto.randomBytes(32).toString('hex');

const IP_SALT = crypto.randomBytes(16).toString('hex');

// Sliding-window rate limiter per IP (max 5 submissions per 15 min)
const rateBuckets = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

function getClientIp(req: Request): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function hashIp(ip: string): string {
  return crypto.createHash('sha256').update(`${IP_SALT}:${ip}`).digest('hex').slice(0, 16);
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return false;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return true;
}

function createChallenge() {
  const a = crypto.randomInt(2, 10);
  const b = crypto.randomInt(1, 10);
  const issuedAt = Date.now();
  const nonce = crypto.randomBytes(8).toString('hex');
  const payload = `${a + b}.${issuedAt}.${nonce}`;
  const sig = crypto.createHmac('sha256', CHALLENGE_SECRET).update(payload).digest('hex');
  const token = Buffer.from(`${payload}.${sig}`).toString('base64url');
  return {
    question: `${a} + ${b}`,
    token,
    issuedAt,
  };
}

function verifyChallenge(token: unknown, answer: unknown): boolean {
  if (typeof token !== 'string' || (typeof answer !== 'string' && typeof answer !== 'number')) {
    return false;
  }
  const parsedAnswer = Number(String(answer).trim());
  if (!Number.isInteger(parsedAnswer)) {
    return false;
  }
  try {
    const decoded = Buffer.from(token, 'base64url').toString('utf8');
    const parts = decoded.split('.');
    if (parts.length !== 4) return false;
    const [expectedSumStr, issuedAtStr, nonce, sig] = parts;
    const payload = `${expectedSumStr}.${issuedAtStr}.${nonce}`;
    const expectedSig = crypto.createHmac('sha256', CHALLENGE_SECRET).update(payload).digest('hex');
    const sigBuf = Buffer.from(sig, 'hex');
    const expBuf = Buffer.from(expectedSig, 'hex');
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return false;
    }
    const issuedAt = Number(issuedAtStr);
    const now = Date.now();
    // Challenge valid for 30 minutes, and reject instant bot submissions (< 1.5s)
    if (!Number.isFinite(issuedAt) || now - issuedAt < 1500 || now - issuedAt > 30 * 60 * 1000) {
      return false;
    }
    return parsedAnswer === Number(expectedSumStr);
  } catch {
    return false;
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function normalizePhone(raw: string): string {
  return raw.replace(/[\s\-().]/g, '');
}

function isValidPhone(raw: string): boolean {
  const normalized = normalizePhone(raw);
  return /^\+?\d{10,15}$/.test(normalized);
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

function generateReferenceCode(prefix: string): string {
  const year = new Date().getFullYear();
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `SOP-${prefix}-${year}-${rand}`;
}

const insertContactStmt = db.prepare(`
  INSERT INTO contact_inquiries (reference_code, full_name, email, phone, subject, message, language, ip_hash)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '32kb' }));

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true });
});

app.get('/api/challenge', (_req: Request, res: Response) => {
  const challenge = createChallenge();
  res.json({
    question: challenge.question,
    token: challenge.token,
  });
});

app.post('/api/contact', (req: Request, res: Response) => {
  const ip = getClientIp(req);
  if (!checkRateLimit(ip)) {
    return res.status(429).json({
      code: 'RATE_LIMITED',
      message: 'Too many submissions. Please wait a few minutes before trying again.',
    });
  }

  const body = (req.body || {}) as Record<string, unknown>;

  if (typeof body.hp_field_check === 'string' && body.hp_field_check.trim().length > 0) {
    return res.status(400).json({
      code: 'SPAM_DETECTED',
      message: 'Submission could not be verified.',
    });
  }

  if (!verifyChallenge(body.challengeToken, body.challengeAnswer)) {
    return res.status(400).json({
      code: 'INVALID_CHALLENGE',
      message: 'Verification answer is incorrect or expired. Please try the refreshed question.',
    });
  }

  const fullName = sanitizeText(body.fullName, 120);
  const email = sanitizeText(body.email, 160).toLowerCase();
  const phoneRaw = sanitizeText(body.phone, 24);
  const subject = sanitizeText(body.subject, 140);
  const message = sanitizeText(body.message, 1500);
  const allowedLangs = new Set(['en', 'hi', 'mr', 'bn', 'ta', 'te', 'gu', 'kn', 'ml', 'pa', 'or', 'as', 'ur', 'sa']);
  const rawLang = sanitizeText(body.language, 10).toLowerCase();
  const language = allowedLangs.has(rawLang) ? rawLang : 'en';

  const fieldErrors: Record<string, string> = {};
  if (fullName.length < 2) {
    fieldErrors.fullName = 'INVALID_NAME';
  }
  if (!EMAIL_RE.test(email)) {
    fieldErrors.email = 'INVALID_EMAIL';
  }
  if (!isValidPhone(phoneRaw)) {
    fieldErrors.phone = 'INVALID_PHONE';
  }
  if (subject.length < 2) {
    fieldErrors.subject = 'INVALID_SUBJECT';
  }
  if (message.length < 10) {
    fieldErrors.message = 'INVALID_MESSAGE';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return res.status(400).json({
      code: 'VALIDATION_ERROR',
      fieldErrors,
      message: 'Please complete all required fields accurately.',
    });
  }

  const referenceCode = generateReferenceCode('CON');
  const ipHash = hashIp(ip);

  try {
    insertContactStmt.run(
      referenceCode,
      fullName,
      email,
      normalizePhone(phoneRaw),
      subject,
      message,
      language,
      ipHash
    );
    return res.status(201).json({
      ok: true,
      referenceCode,
      createdAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error('Database error in /api/contact:', err);
    return res.status(500).json({
      code: 'SERVER_ERROR',
      message: 'Unable to send inquiry right now. Please try again later.',
    });
  }
});

async function startServer() {
  if (!IS_PROD) {
    let viteMiddleware: express.RequestHandler | null = null;
    const viteReady = (async () => {
      const { createServer } = await import('vite');
      const vite = await createServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      viteMiddleware = vite.middlewares;
    })();

    app.use((req: Request, res: Response, next: express.NextFunction) => {
      if (viteMiddleware) {
        return viteMiddleware(req, res, next);
      }
      viteReady
        .then(() => {
          if (viteMiddleware) {
            return viteMiddleware(req, res, next);
          }
          next();
        })
        .catch(next);
    });

    viteReady.catch((err) => {
      console.error('Failed to initialize Vite middleware:', err);
      process.exit(1);
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Shri Omkareshwar Pratishthan server listening on http://0.0.0.0:${PORT}`);
  });

  server.on('error', (err) => {
    console.error('Server listen error:', err);
    process.exit(1);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
