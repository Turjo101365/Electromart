const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const { start, stop, call, asAdmin, customer, pool } = require('./helpers');

let admin;
let product;

before(async () => {
  await start();
  admin = await asAdmin();
  product = (await pool.query('SELECT id, price FROM products WHERE id < 1000 ORDER BY id DESC LIMIT 1')).rows[0];
  await pool.query('UPDATE products SET stock=1000 WHERE id=$1', [product.id]);
});
after(stop);

const summary = async (days = 7) => (await call('GET', `/api/admin/summary?days=${days}`, null, admin)).body;
const buy = async qty => (await call('POST', '/api/orders', { items: [{ id: product.id, qty }], customer })).body;

test('new orders raise the sales, and cancelling takes them out again', async () => {
  const earlier = await summary();
  const order = await buy(3);
  const now = await summary();
  assert.equal(now.orders, earlier.orders + 1);
  assert.equal(now.revenue, earlier.revenue + order.total);
  assert.equal(now.daily.at(-1).revenue, earlier.daily.at(-1).revenue + order.total);

  await call('PATCH', `/api/orders/${order.id}/status`, { status: 'Cancelled' }, admin);
  const later = await summary();
  assert.deepEqual([later.revenue, later.orders, later.cancelled], [earlier.revenue, earlier.orders, earlier.cancelled + 1]);
});

test('there is one entry per day, also for days without orders', async () => {
  const { daily } = await summary(30);
  assert.equal(daily.length, 30);
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date());
  assert.equal(daily.at(-1).day, today);
});

test('orders before the period are left out, and days follow the Dhaka calendar', async () => {
  const order = await buy(1);
  const counted = (await summary(7)).orders;
  await pool.query("UPDATE orders SET created_at = now() - interval '20 days' WHERE code=$1", [order.id]);
  assert.equal((await summary(7)).orders, counted - 1);

  // 19:00 UTC is already the next day in Dhaka
  await pool.query("UPDATE orders SET created_at = ((now() AT TIME ZONE 'UTC')::date - 3 + time '19:00') AT TIME ZONE 'UTC' WHERE code=$1", [order.id]);
  const { rows } = await pool.query("SELECT to_char((created_at + interval '6 hours') AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS day FROM orders WHERE code=$1", [order.id]);
  const day = (await summary(7)).daily.find(d => d.day === rows[0].day);
  assert.ok(day.orders >= 1);
});

test('best sellers and low stock', async () => {
  for (let i = 0; i < 10; i += 1) await buy(20);
  // The list holds ten products, so leftovers of other tests must not push this one out
  await pool.query('UPDATE products SET stock=50 WHERE stock <= 5');
  await pool.query('UPDATE products SET stock=2 WHERE id=$1', [product.id]);
  const { topProducts, lowStock } = await summary();
  const best = topProducts.find(p => p.id === product.id);
  assert.ok(topProducts.every((p, i) => i === 0 || topProducts[i - 1].sold >= p.sold));
  assert.equal(best.revenue, best.sold * product.price);
  assert.ok(lowStock.some(p => p.id === product.id && p.stock === 2));

  await pool.query('UPDATE products SET hidden=TRUE WHERE id=$1', [product.id]);
  assert.ok(!(await summary()).lowStock.some(p => p.id === product.id));
  await pool.query('UPDATE products SET hidden=FALSE WHERE id=$1', [product.id]);
});

test('an unknown period falls back to 30 days', async () => {
  assert.equal((await summary('9999')).days, 30);
});
