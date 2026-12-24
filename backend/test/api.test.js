// Runs against a real PostgreSQL: DATABASE_URL must point to a database that may be written to.
const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
process.env.ADMIN_KEY = 'test-admin-key';
const { app } = require('../server');
const { pool, migrate, seed, shipping } = require('../db');

let base;
let server;
const call = async (method, path, body, headers = {}) => {
  const res = await fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...headers },
    body: body && JSON.stringify(body),
  });
  return { status: res.status, body: await res.json() };
};
const stockOf = async id => (await pool.query('SELECT stock FROM products WHERE id=$1', [id])).rows[0].stock;
const setStock = (id, n) => pool.query('UPDATE products SET stock=$2 WHERE id=$1', [id, n]);
const customer = { name: 'Rahim', email: 'rahim@example.com', phone: '01700000000', address: 'Road 1', area: 'inside' };
let a;
let b;

before(async () => {
  await migrate();
  await seed();
  [a, b] = (await pool.query('SELECT id FROM products ORDER BY id LIMIT 2')).rows.map(r => r.id);
  server = app.listen(0);
  await new Promise(r => server.once('listening', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(async () => {
  server.close();
  server.closeAllConnections();
  await pool.end();
});

test('the catalogue lists categories and products', async () => {
  const { status, body } = await call('GET', '/api/catalog');
  assert.equal(status, 200);
  assert.ok(body.categories.length > 0 && body.products.length > 0);
});

test('sign-up, sign-in, and what they refuse', async () => {
  const email = `user${Date.now()}@example.com`;
  const up = await call('POST', '/api/auth/signup', { name: 'Karim', email, password: 'secret1' });
  assert.equal(up.status, 201);
  assert.equal(up.body.user.password_hash, undefined);
  assert.equal((await call('POST', '/api/auth/signup', { name: 'K', email: email.toUpperCase(), password: 'secret1' })).status, 409);
  assert.equal((await call('POST', '/api/auth/login', { email, password: 'wrong' })).status, 401);
  assert.equal((await call('GET', '/api/auth/me')).status, 401);
  const me = await call('GET', '/api/auth/me', null, { Authorization: `Bearer ${up.body.token}` });
  assert.equal(me.body.email, email);
});

test('an order uses the database price and takes the items from stock', async () => {
  await setStock(a, 10);
  const { status, body } = await call('POST', '/api/orders', { items: [{ id: a, qty: 2, price: 1 }], customer });
  assert.equal(status, 201);
  const { rows } = await pool.query('SELECT price FROM products WHERE id=$1', [a]);
  assert.equal(body.subtotal, rows[0].price * 2);
  assert.equal(body.shipping, body.subtotal >= shipping.freeOver ? 0 : shipping.insideDhaka);
  assert.equal(await stockOf(a), 8);
});

test('the same product twice becomes one line of at most 20', async () => {
  await setStock(a, 100);
  const { body } = await call('POST', '/api/orders', { items: [{ id: a, qty: 15 }, { id: a, qty: 15.9 }], customer });
  assert.deepEqual(body.items.map(i => i.qty), [20]);
  assert.equal(await stockOf(a), 80);
});

test('an order that cannot be filled changes nothing', async () => {
  await setStock(a, 5);
  await setStock(b, 0);
  assert.equal((await call('POST', '/api/orders', { items: [{ id: a, qty: 1 }, { id: b, qty: 1 }], customer })).status, 409);
  assert.equal(await stockOf(a), 5);
});

test('the last pieces are sold once', async () => {
  await setStock(a, 3);
  const results = await Promise.all(Array.from({ length: 8 }, () => call('POST', '/api/orders', { items: [{ id: a, qty: 1 }], customer })));
  assert.equal(results.filter(r => r.status === 201).length, 3);
  assert.equal(await stockOf(a), 0);
});

test('orders with the same products in opposite order all succeed', async () => {
  await setStock(a, 100);
  await setStock(b, 100);
  const orders = Array.from({ length: 20 }, (_, i) => {
    const items = [{ id: a, qty: 1 }, { id: b, qty: 1 }];
    return call('POST', '/api/orders', { items: i % 2 ? items : items.reverse(), customer });
  });
  assert.deepEqual([...new Set((await Promise.all(orders)).map(r => r.status))], [201]);
});

test('tracking hides the customer, and cancelling returns the stock', async () => {
  await setStock(a, 10);
  const { body: order } = await call('POST', '/api/orders', { items: [{ id: a, qty: 4 }], customer });
  const tracked = await call('GET', `/api/orders/track/${order.id}`);
  assert.equal(tracked.body.customer, undefined);
  const path = `/api/orders/${order.id}/status`;
  assert.equal((await call('PATCH', path, { status: 'Cancelled' })).status, 401);
  assert.equal((await call('PATCH', path, { status: 'Cancelled' }, { 'x-admin-key': 'test-admin-key' })).status, 200);
  assert.equal(await stockOf(a), 10);
});

test('account forms with the wrong kind of value are refused, not a server error', async () => {
  const email = `form${Date.now()}@example.com`;
  for (const bad of [{ name: 5, email, password: 'secret1' }, { name: 'A', email, password: [1, 2, 3, 4, 5, 6] }, { name: '  ', email, password: 'secret1' }]) {
    assert.equal((await call('POST', '/api/auth/signup', bad)).status, 400);
  }
  const { body } = await call('POST', '/api/auth/signup', { name: ' Salma ', email, password: 'secret1' });
  assert.equal(body.user.name, 'Salma');
  const auth = { Authorization: `Bearer ${body.token}` };
  const saved = await call('PUT', '/api/auth/me', { phone: '0180', city: '', name: '' }, auth);
  assert.deepEqual([saved.body.name, saved.body.phone, saved.body.city], ['Salma', '0180', '']);
  await pool.query('DELETE FROM users WHERE id=$1', [body.user.id]);
  assert.equal((await call('PUT', '/api/auth/me', { phone: '1' }, auth)).status, 401);
});
