// The shop owner's API, under /api/admin. Sign in with ADMIN_KEY to get a token that lasts 12 hours.
const crypto = require('crypto');
const express = require('express');
const jwt = require('jsonwebtoken');
const adminProducts = require('./adminProducts');

const TOKEN_HOURS = 12;
const MAX_FAILURES = 5;
const BLOCK_MS = 15 * 60 * 1000;
const PAGE_SIZE = 20;

const sameText = (a, b) => {
  const hash = v => crypto.createHash('sha256').update(String(v)).digest();
  return crypto.timingSafeEqual(hash(a), hash(b));
};

const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const pageNumber = v => {
  const n = Math.trunc(Number(v));
  return n >= 1 ? Math.min(n, 100000) : 1;
};

module.exports = function createAdmin({ jwtSecret, adminKey, pool, orderOut, productOut, orderStatuses }) {
  const router = express.Router();
  const failures = new Map(); // address -> { count, until }

  const isAdmin = req => {
    if (!adminKey) return false;
    if (req.headers['x-admin-key']) return sameText(req.headers['x-admin-key'], adminKey);
    const [scheme, token] = (req.headers.authorization || '').split(' ');
    if (scheme !== 'Bearer' || !token) return false;
    try {
      return jwt.verify(token, jwtSecret, { audience: 'admin' }).role === 'admin';
    } catch {
      return false;
    }
  };
  const requireAdmin = (req, res, next) => (isAdmin(req) ? next() : res.status(401).json({ error: 'Please sign in as admin' }));

  router.post('/login', (req, res) => {
    if (!adminKey) return res.status(503).json({ error: 'ADMIN_KEY is not set on the server' });
    const now = Date.now();
    for (const [ip, f] of failures) if (f.until <= now) failures.delete(ip);
    const failed = failures.get(req.ip);
    if (failed && failed.count >= MAX_FAILURES) return res.status(429).json({ error: 'Too many wrong keys. Try again in 15 minutes.' });
    if (typeof req.body?.key !== 'string' || !sameText(req.body.key.trim(), adminKey)) {
      failures.set(req.ip, { count: (failed?.count || 0) + 1, until: now + BLOCK_MS });
      return res.status(401).json({ error: 'Wrong admin key' });
    }
    failures.delete(req.ip);
    const token = jwt.sign({ role: 'admin' }, jwtSecret, { audience: 'admin', expiresIn: `${TOKEN_HOURS}h` });
    res.json({ token, expiresAt: new Date(now + TOKEN_HOURS * 3600 * 1000).toISOString() });
  });

  router.use(requireAdmin);
  router.get('/me', (_req, res) => res.json({ role: 'admin' }));
  router.use('/products', adminProducts({ pool, productOut, wrap }));

  // Newest first. ?status=Shipped&page=2&q=name, phone, email or order number
  router.get('/orders', wrap(async (req, res) => {
    const { status } = req.query;
    if (status && !orderStatuses.includes(status)) {
      return res.status(400).json({ error: `Status must be one of ${orderStatuses.join(', ')}` });
    }
    const q = String(req.query.q || '').trim().replace(/^#/, '').toLowerCase();
    const page = pageNumber(req.query.page);
    // strpos looks for plain text, so % and _ in a search mean themselves
    const matches = `($1 = '' OR strpos(lower(code), $1) > 0 OR strpos(lower(customer->>'name'), $1) > 0
      OR strpos(lower(customer->>'email'), $1) > 0 OR strpos(customer->>'phone', $1) > 0)`;

    const counts = await pool.query(`SELECT status, count(*)::int AS n FROM orders WHERE ${matches} GROUP BY status`, [q]);
    const { rows } = await pool.query(
      `SELECT * FROM orders WHERE ${matches} AND ($2 = '' OR status = $2) ORDER BY created_at DESC, id DESC LIMIT $3 OFFSET $4`,
      [q, status || '', PAGE_SIZE, (page - 1) * PAGE_SIZE]
    );
    const byStatus = Object.fromEntries(orderStatuses.map(name => [name, counts.rows.find(r => r.status === name)?.n || 0]));
    const total = status ? byStatus[status] : Object.values(byStatus).reduce((a, b) => a + b, 0);
    res.json({ orders: rows.map(o => orderOut(o)), page, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)), total, byStatus });
  }));

  router.get('/orders/:code', wrap(async (req, res) => {
    const { rows } = await pool.query('SELECT * FROM orders WHERE code=$1', [req.params.code.toUpperCase()]);
    if (!rows[0]) return res.status(404).json({ error: 'Order not found' });
    res.json(orderOut(rows[0]));
  }));

  // Sales of the last ?days=30, by Dhaka calendar day. Cancelled orders are counted apart, never as sales.
  router.get('/summary', wrap(async (req, res) => {
    const days = [7, 30, 90].includes(Number(req.query.days)) ? Number(req.query.days) : 30;
    const since = `date_trunc('day', now() AT TIME ZONE 'Asia/Dhaka') - make_interval(days => $1 - 1)`;
    const inPeriod = `created_at AT TIME ZONE 'Asia/Dhaka' >= ${since}`;
    const [totals, daily, top, low] = await Promise.all([
      pool.query(
        `SELECT count(*) FILTER (WHERE status <> 'Cancelled')::int AS orders,
                coalesce(sum(total) FILTER (WHERE status <> 'Cancelled'), 0)::int AS revenue,
                count(*) FILTER (WHERE status = 'Cancelled')::int AS cancelled,
                count(*) FILTER (WHERE status = 'Processing')::int AS waiting
         FROM orders WHERE ${inPeriod}`, [days]),
      pool.query(
        `SELECT to_char(d, 'YYYY-MM-DD') AS day, coalesce(s.orders, 0)::int AS orders, coalesce(s.revenue, 0)::int AS revenue
         FROM generate_series(${since}, now() AT TIME ZONE 'Asia/Dhaka', interval '1 day') d
         LEFT JOIN (
           SELECT date_trunc('day', created_at AT TIME ZONE 'Asia/Dhaka') AS day, count(*) AS orders, sum(total) AS revenue
           FROM orders WHERE status <> 'Cancelled' GROUP BY 1
         ) s ON s.day = d
         ORDER BY d`, [days]),
      pool.query(
        `SELECT (i->>'id')::int AS id, max(i->>'name') AS name, sum((i->>'qty')::int)::int AS sold,
                sum((i->>'qty')::int * (i->>'price')::int)::int AS revenue
         FROM orders, jsonb_array_elements(items) i
         WHERE status <> 'Cancelled' AND ${inPeriod}
         GROUP BY 1 ORDER BY sold DESC, id LIMIT 5`, [days]),
      pool.query('SELECT id, name, stock FROM products WHERE stock <= 5 AND NOT hidden ORDER BY stock, id LIMIT 10'),
    ]);
    const { orders, revenue, cancelled, waiting } = totals.rows[0];
    res.json({
      days, orders, revenue, cancelled, waiting,
      average: orders ? Math.round(revenue / orders) : 0,
      daily: daily.rows, topProducts: top.rows, lowStock: low.rows,
    });
  }));

  // Contact messages, unanswered ones first
  router.get('/messages', wrap(async (_req, res) => {
    const { rows } = await pool.query(
      `SELECT id, name, email, subject, body, answered, created_at AS "createdAt" FROM messages
       WHERE kind = 'contact' ORDER BY answered, created_at DESC, id DESC LIMIT 200`
    );
    const waiting = await pool.query("SELECT count(*)::int AS n FROM messages WHERE kind = 'contact' AND NOT answered");
    res.json({ messages: rows, waiting: waiting.rows[0].n });
  }));

  router.patch('/messages/:id', wrap(async (req, res) => {
    if (typeof req.body?.answered !== 'boolean') return res.status(400).json({ error: 'Send answered: true or false' });
    const { rowCount } = await pool.query("UPDATE messages SET answered = $1 WHERE id = $2 AND kind = 'contact'", [
      req.body.answered,
      /^\d{1,9}$/.test(req.params.id) ? Number(req.params.id) : 0,
    ]);
    if (!rowCount) return res.status(404).json({ error: 'Message not found' });
    res.json({ ok: true });
  }));

  return { router, requireAdmin };
};
