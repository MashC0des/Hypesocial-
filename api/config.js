/**
 * Vercel Serverless Function: Exposes public Supabase project configuration
 * from Vercel Environment Variables (SUPABASE_URL & SUPABASE_ANON_KEY).
 * Never expose SUPABASE_SERVICE_ROLE_KEY here.
 */
const RATE_LIMIT_WINDOW_MS = 60000;
const RATE_LIMIT_MAX = 120;
const rateStore = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  if (rateStore.size > 2000) {
    for (const [k, v] of rateStore.entries()) {
      if (now - v.start >= RATE_LIMIT_WINDOW_MS) rateStore.delete(k);
    }
  }
  const entry = rateStore.get(ip);
  if (!entry || now - entry.start >= RATE_LIMIT_WINDOW_MS) {
    rateStore.set(ip, { count: 1, start: now });
    return { allowed: true, remaining: RATE_LIMIT_MAX - 1, retryAfter: 0 };
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return {
      allowed: false,
      remaining: 0,
      retryAfter: Math.max(1, Math.ceil((RATE_LIMIT_WINDOW_MS - (now - entry.start)) / 1000))
    };
  }
  entry.count += 1;
  return { allowed: true, remaining: Math.max(0, RATE_LIMIT_MAX - entry.count), retryAfter: 0 };
}

module.exports = function handler(req, res) {
  const fwd = req?.headers?.['x-forwarded-for'];
  const clientIp = String(fwd || req?.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  const rl = checkRateLimit(clientIp);
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-RateLimit-Limit', String(RATE_LIMIT_MAX));
  res.setHeader('X-RateLimit-Remaining', String(rl.remaining));

  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfter));
    res.status(429).json({ error: 'Too many requests. Please wait a minute and retry.' });
    return;
  }

  res.status(200).json({
    supabaseUrl: (process.env.SUPABASE_URL || '').trim(),
    supabaseAnonKey: (process.env.SUPABASE_ANON_KEY || '').trim()
  });
};
