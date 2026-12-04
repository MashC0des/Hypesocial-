/**
 * Local development server for The Hype Social (mirrors Vercel static + /api/config).
 * Hardened against path traversal and sends production security headers.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT_DIR = __dirname;
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');
const ENV_PATH = path.resolve(ROOT_DIR, '.env');

function readEnvConfig() {
  const fileVars = {};
  if (fs.existsSync(ENV_PATH)) {
    const lines = fs.readFileSync(ENV_PATH, 'utf8').split(/\r?\n/);
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;
      const eqIndex = line.indexOf('=');
      if (eqIndex === -1) continue;
      const key = line.slice(0, eqIndex).trim();
      let val = line.slice(eqIndex + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (key) fileVars[key] = val;
    }
  }
  return {
    PORT: process.env.PORT || fileVars.PORT || '3000',
    SUPABASE_URL: (process.env.SUPABASE_URL || fileVars.SUPABASE_URL || '').trim(),
    SUPABASE_ANON_KEY: (process.env.SUPABASE_ANON_KEY || fileVars.SUPABASE_ANON_KEY || '').trim()
  };
}

const startupEnv = readEnvConfig();
const PORT = parseInt(startupEnv.PORT, 10);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8'
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Permitted-Cross-Domain-Policies': 'none',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://unpkg.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://*.supabase.co wss://*.supabase.co; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'"
};

function sendSecurityHeaders(res) {
  for (const [key, val] of Object.entries(SECURITY_HEADERS)) {
    res.setHeader(key, val);
  }
}

const RATE_LIMIT_STORE = new Map();

function getClientIp(req) {
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return fwd || req.socket?.remoteAddress || 'unknown';
}

function checkServerRateLimit(key, maxRequests, windowMs) {
  const now = Date.now();
  if (RATE_LIMIT_STORE.size > 5000) {
    for (const [k, entry] of RATE_LIMIT_STORE.entries()) {
      if (now - entry.windowStart >= windowMs) RATE_LIMIT_STORE.delete(k);
    }
  }
  const existing = RATE_LIMIT_STORE.get(key);
  if (!existing || now - existing.windowStart >= windowMs) {
    RATE_LIMIT_STORE.set(key, { count: 1, windowStart: now });
    return { allowed: true, retryAfter: 0, remaining: maxRequests - 1 };
  }
  if (existing.count >= maxRequests) {
    const retryAfter = Math.max(1, Math.ceil((windowMs - (now - existing.windowStart)) / 1000));
    return { allowed: false, retryAfter, remaining: 0 };
  }
  existing.count += 1;
  return { allowed: true, retryAfter: 0, remaining: Math.max(0, maxRequests - existing.count) };
}

const server = http.createServer((req, res) => {
  sendSecurityHeaders(res);

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  let decodedPath = '/';
  try {
    decodedPath = decodeURIComponent((req.url || '/').split('?')[0]);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  if (decodedPath.includes('\0')) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  const clientIp = getClientIp(req);
  const isConfigPath = decodedPath === '/api/config';
  const rl = checkServerRateLimit(
    `${clientIp}:${isConfigPath ? 'config' : 'static'}`,
    isConfigPath ? 30 : 120,
    60000
  );
  res.setHeader('X-RateLimit-Limit', String(isConfigPath ? 30 : 120));
  res.setHeader('X-RateLimit-Remaining', String(rl.remaining));
  if (!rl.allowed) {
    res.writeHead(429, {
      'Content-Type': 'text/plain; charset=utf-8',
      'Retry-After': String(rl.retryAfter)
    });
    res.end('Too Many Requests');
    return;
  }

  if (isConfigPath) {
    const reqOrigin = String(req.headers.origin || '').trim();
    const reqHost = String(req.headers.host || '').trim().toLowerCase();
    if (reqOrigin) {
      let originAllowed = false;
      try {
        originAllowed = Boolean(reqHost && new URL(reqOrigin).host.toLowerCase() === reqHost);
      } catch {
        originAllowed = false;
      }
      if (!originAllowed) {
        res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Cross-origin access denied.' }));
        return;
      }
      res.setHeader('Access-Control-Allow-Origin', reqOrigin);
      res.setHeader('Vary', 'Origin');
    }
    const liveEnv = readEnvConfig();
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    });
    res.end(JSON.stringify({
      supabaseUrl: liveEnv.SUPABASE_URL,
      supabaseAnonKey: liveEnv.SUPABASE_ANON_KEY
    }));
    return;
  }

  const cleanSegments = decodedPath.split('/').filter(Boolean);
  if (cleanSegments.some(seg => seg.startsWith('.') || seg === '..')) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  let filePath = cleanSegments.length === 0
    ? path.join(PUBLIC_DIR, 'index.html')
    : path.resolve(PUBLIC_DIR, ...cleanSegments);

  if (filePath !== path.join(PUBLIC_DIR, 'index.html') && !filePath.startsWith(PUBLIC_DIR + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  let statusCode = 200;
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    const notFoundPage = path.join(PUBLIC_DIR, '404.html');
    if (fs.existsSync(notFoundPage)) {
      filePath = notFoundPage;
      statusCode = 404;
    } else {
      filePath = path.join(PUBLIC_DIR, 'index.html');
    }
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(statusCode, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  const liveEnv = readEnvConfig();
  console.log(`The Hype Social local server running at http://localhost:${PORT}`);
  const configured = Boolean(liveEnv.SUPABASE_URL && liveEnv.SUPABASE_ANON_KEY);
  console.log(`Supabase config status: ${configured ? 'Configured via .env' : 'Not configured yet (add SUPABASE_URL & SUPABASE_ANON_KEY to .env)'}`);
});
