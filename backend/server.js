const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { pool, migrate, seed, shipping } = require('./db');
const createAdmin = require('./admin');

const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV === 'production' && !process.env.JWT_SECRET) {
  console.error('JWT_SECRET is not set. Refusing to start in production with a public default.');
  process.exit(1);
}
const JWT_SECRET = process.env.JWT_SECRET || 'dev-only-secret-change-me';
const ADMIN_KEY = process.env.ADMIN_KEY;
const ORDER_STATUSES = ['Processing', 'Confirmed', 'Shipped', 'Out for delivery', 'Delivered', 'Cancelled'];

const app = express();
// Render puts one proxy in front; without this every visitor would share its address
if (process.env.NODE_ENV === 'production') app.set('trust proxy', 1);
app.use(cors({ origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : '*' }));
app.use(express.json({ limit: '100kb' }));

// ---------- helpers ----------
const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const productOut = r => ({
  id: r.id,
  name: r.name,
  brand: r.brand,
  category: r.category,
  price: r.price,
  oldPrice: r.old_price,
  rating: Number(r.rating),
  reviews: r.reviews,
  stock: r.stock,
  badge: r.badge,
  featured: r.featured,
  images: r.images,
  description: { en: r.description_en, bn: r.description_bn },
  specs: r.specs,
});

const userOut = u => ({ id: u.id, name: u.name, email: u.email, phone: u.phone, address: u.address, city: u.city, joined: u.created_at });

const orderOut = (o, { full = true } = {}) => ({
  id: o.code,
  date: o.created_at,
  items: o.items,
  subtotal: o.subtotal,
  shipping: o.shipping,
  total: o.total,
  payment: o.payment,
  status: o.status,
  ...(full ? { customer: o.customer } : {}),
});

const sign = u => jwt.sign({ sub: u.id }, JWT_SECRET, { expiresIn: '30d' });

const readUser = (req, _res, next) => {
  const h = req.headers.authorization || '';
  if (h.startsWith('Bearer ')) {
    try {
      req.userId = jwt.verify(h.slice(7), JWT_SECRET).sub; // admin tokens have no sub
    } catch {
      /* invalid token: treat as guest */
    }
  }
  next();
};
const requireUser = (req, res, next) => (req.userId ? next() : res.status(401).json({ error: 'Please sign in' }));

const shippingFor = (subtotal, area) => {
  if (subtotal === 0 || subtotal >= shipping.freeOver) return 0;
  return area === 'inside' ? shipping.insideDhaka : shipping.outsideDhaka;
};

// Text from a form, cut to the length the shop can show; undefined when it was not sent as text.
const trimmed = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : undefined);
const isPassword = s => typeof s === 'string' && s.length >= 6;
const isEmail = s => typeof s === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

app.use(readUser);

// ---------- routes ----------
const admin = createAdmin({ jwtSecret: JWT_SECRET, adminKey: ADMIN_KEY, pool, orderOut, productOut, orderStatuses: ORDER_STATUSES });
app.use('/api/admin', admin.router);

app.get('/api/health', wrap(async (_req, res) => {
  await pool.query('SELECT 1');
  res.json({ ok: true });
}));

app.get('/api/catalog', wrap(async (_req, res) => {
  const [cats, prods] = await Promise.all([
    pool.query('SELECT * FROM categories ORDER BY sort'),
    pool.query('SELECT * FROM products WHERE NOT hidden ORDER BY id'),
  ]);
  res.json({
    shipping,
    categories: cats.rows.map(c => ({ slug: c.slug, name: { en: c.name_en, bn: c.name_bn }, icon: c.icon, image: c.image })),
    products: prods.rows.map(productOut),
  });
}));

app.get('/api/products/:id', wrap(async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM products WHERE id=$1 AND NOT hidden', [Number(req.params.id) || 0]);
  if (!rows[0]) return res.status(404).json({ error: 'Product not found' });
  res.json(productOut(rows[0]));
}));

// Auth
app.post('/api/auth/signup', wrap(async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!trimmed(name, 100) || !isEmail(email) || !isPassword(password)) {
    return res.status(400).json({ error: 'Name, a valid email and a 6+ character password are required' });
  }
  const hash = await bcrypt.hash(password, 10);
  try {
    const { rows } = await pool.query(
      'INSERT INTO users (name, email, password_hash) VALUES ($1, lower($2), $3) RETURNING *',
      [trimmed(name, 100), email.trim(), hash]
    );
    res.status(201).json({ token: sign(rows[0]), user: userOut(rows[0]) });
  } catch (e) {
    if (e.code === '23505') return res.status(409).json({ error: 'An account with this email already exists' });
    throw e;
  }
}));

app.post('/api/auth/login', wrap(async (req, res) => {
  const { email, password } = req.body || {};
  const { rows } = await pool.query('SELECT * FROM users WHERE email = lower($1)', [String(email || '').trim()]);
  const u = rows[0];
  if (!u || !(await bcrypt.compare(String(password || ''), u.password_hash))) {
    return res.status(401).json({ error: 'Incorrect email or password' });
  }
  res.json({ token: sign(u), user: userOut(u) });
}));

app.get('/api/auth/me', requireUser, wrap(async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM users WHERE id=$1', [req.userId]);
  if (!rows[0]) return res.status(401).json({ error: 'Please sign in' });
  res.json(userOut(rows[0]));
}));

app.put('/api/auth/me', requireUser, wrap(async (req, res) => {
  const { name, phone, address, city } = req.body || {};
  const { rows } = await pool.query(
    `UPDATE users SET name=COALESCE(NULLIF($2,''), name), phone=COALESCE($3, phone), address=COALESCE($4, address), city=COALESCE($5, city)
     WHERE id=$1 RETURNING *`,
    [req.userId, trimmed(name, 100), trimmed(phone, 30), trimmed(address, 300), trimmed(city, 50)]
  );
  if (!rows[0]) return res.status(401).json({ error: 'Please sign in' });
  res.json(userOut(rows[0]));
}));

app.put('/api/auth/password', requireUser, wrap(async (req, res) => {
  const { current, next } = req.body || {};
  const { rows } = await pool.query('SELECT * FROM users WHERE id=$1', [req.userId]);
  if (!rows[0] || !(await bcrypt.compare(String(current || ''), rows[0].password_hash))) {
    return res.status(400).json({ error: 'Current password is incorrect' });
  }
  if (!isPassword(next)) return res.status(400).json({ error: 'New password must be at least 6 characters' });
  await pool.query('UPDATE users SET password_hash=$2 WHERE id=$1', [req.userId, await bcrypt.hash(next, 10)]);
  res.json({ ok: true });
}));

// Orders

// One line per product, 1 to 20 pieces each. Sorted by id so that two orders with the same products
// lock the rows in the same order and cannot block each other.
const cartLines = items => {
  const byId = new Map();
  for (const it of items) {
    const id = Math.trunc(Number(it?.id)) || 0;
    const qty = Math.max(1, Math.trunc(Number(it?.qty)) || 1);
    byId.set(id, Math.min(20, (byId.get(id) || 0) + qty));
  }
  return [...byId].map(([id, qty]) => ({ id, qty })).sort((a, b) => a.id - b.id);
};

const newOrderCode = async client => {
  for (;;) {
    const code = 'EM' + crypto.randomInt(100000, 1000000);
    const { rowCount } = await client.query('SELECT 1 FROM orders WHERE code=$1', [code]);
    if (!rowCount) return code;
  }
};

app.post('/api/orders', wrap(async (req, res) => {
  const { items, customer, payment } = req.body || {};
  if (!Array.isArray(items) || !items.length) return res.status(400).json({ error: 'Your cart is empty' });
  if (!customer || !customer.name || !customer.phone || !customer.address || !isEmail(customer.email)) {
    return res.status(400).json({ error: 'Please fill in your name, phone, email and address' });
  }

  const wanted = cartLines(items);
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const lines = [];
    for (const { id, qty } of wanted) {
      const { rows } = await client.query('SELECT * FROM products WHERE id=$1 AND NOT hidden FOR UPDATE', [id]);
      const p = rows[0];
      if (!p) throw Object.assign(new Error('A product in your cart no longer exists'), { status: 400 });
      if (p.stock < qty) throw Object.assign(new Error(`Only ${p.stock} left of ${p.name}`), { status: 409 });
      await client.query('UPDATE products SET stock = stock - $2 WHERE id=$1', [p.id, qty]);
      lines.push({ id: p.id, name: p.name, price: p.price, qty, image: p.images[0] });
    }
    const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
    const area = customer.area === 'inside' ? 'inside' : 'outside';
    const ship = shippingFor(subtotal, area);
    const code = await newOrderCode(client);
    const cust = {
      name: String(customer.name).slice(0, 100),
      email: String(customer.email).slice(0, 200),
      phone: String(customer.phone).slice(0, 30),
      address: String(customer.address).slice(0, 300),
      city: String(customer.city || 'Dhaka').slice(0, 50),
      area,
      note: String(customer.note || '').slice(0, 300),
    };
    const { rows } = await client.query(
      `INSERT INTO orders (code, user_id, customer, items, subtotal, shipping, total, payment)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
      [code, req.userId || null, cust, JSON.stringify(lines), subtotal, ship, subtotal + ship, String(payment || 'Cash on Delivery').slice(0, 40)]
    );
    await client.query('COMMIT');
    res.status(201).json(orderOut(rows[0]));
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
}));

app.get('/api/orders/mine', requireUser, wrap(async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM orders WHERE user_id=$1 ORDER BY created_at DESC', [req.userId]);
  res.json(rows.map(o => orderOut(o)));
}));

// Public tracking: no customer details are returned.
app.get('/api/orders/track/:code', wrap(async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM orders WHERE code=$1', [String(req.params.code).toUpperCase().replace('#', '')]);
  if (!rows[0]) return res.status(404).json({ error: 'Order not found' });
  res.json(orderOut(rows[0], { full: false }));
}));

// Admin: update order status (admin token, or the ADMIN_KEY header for scripts).
app.patch('/api/orders/:code/status', admin.requireAdmin, wrap(async (req, res) => {
  if (!ORDER_STATUSES.includes(req.body?.status)) return res.status(400).json({ error: `Status must be one of ${ORDER_STATUSES.join(', ')}` });
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows: found } = await client.query('SELECT * FROM orders WHERE code=$1 FOR UPDATE', [req.params.code]);
    if (!found[0]) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'Order not found' });
    }
    const was = found[0].status;
    const now = req.body.status;
    // Cancelling returns the items to stock; un-cancelling takes them out again.
    if ((was === 'Cancelled') !== (now === 'Cancelled')) {
      const sign = now === 'Cancelled' ? 1 : -1;
      for (const it of found[0].items) {
        await client.query('UPDATE products SET stock = stock + $2 WHERE id=$1', [it.id, sign * it.qty]);
      }
    }
    const { rows } = await client.query('UPDATE orders SET status=$2 WHERE code=$1 RETURNING *', [req.params.code, now]);
    await client.query('COMMIT');
    res.json(orderOut(rows[0]));
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
}));

// Newsletter & contact
app.post('/api/newsletter', wrap(async (req, res) => {
  if (!isEmail(req.body?.email)) return res.status(400).json({ error: 'Please enter a valid email' });
  await pool.query("INSERT INTO messages (kind, email) VALUES ('newsletter', $1)", [req.body.email.slice(0, 200)]);
  res.status(201).json({ ok: true });
}));

app.post('/api/contact', wrap(async (req, res) => {
  const { name, email, subject, message } = req.body || {};
  if (!name || !isEmail(email) || !message) return res.status(400).json({ error: 'Name, email and message are required' });
  await pool.query(
    "INSERT INTO messages (kind, name, email, subject, body) VALUES ('contact', $1, $2, $3, $4)",
    [String(name).slice(0, 100), email.slice(0, 200), String(subject || '').slice(0, 100), String(message).slice(0, 5000)]
  );
  res.status(201).json({ ok: true });
}));

app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }));

app.use((err, _req, res, _next) => {
  if (!err.status) console.error(err);
  res.status(err.status || 500).json({ error: err.status ? err.message : 'Something went wrong, please try again' });
});

async function start() {
  await migrate();
  await seed();
  return app.listen(PORT, () => console.log(`ElectroMart API listening on ${PORT}`));
}

if (require.main === module) {
  start().catch(e => {
    console.error('Failed to start:', e);
    process.exit(1);
  });
}

module.exports = { app, start };
