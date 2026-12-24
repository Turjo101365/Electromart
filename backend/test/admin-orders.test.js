const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const { start, stop, call, asAdmin, customer, pool } = require('./helpers');

let admin;
let productId;

before(async () => {
  await start();
  admin = await asAdmin();
  productId = (await pool.query('SELECT id FROM products ORDER BY id LIMIT 1')).rows[0].id;
  await pool.query('UPDATE products SET stock=1000 WHERE id=$1', [productId]);
});
after(stop);

const place = async name => {
  const { body } = await call('POST', '/api/orders', { items: [{ id: productId, qty: 1 }], customer: { ...customer, name } });
  return body;
};
const list = (q, extra = '') => call('GET', `/api/admin/orders?q=${encodeURIComponent(q)}${extra}`, null, admin);

test('orders are searched, filtered and counted', async () => {
  const mark = `Buyer ${Date.now()}`;
  const first = await place(`${mark} A`);
  const second = await place(`${mark} B`);
  await call('PATCH', `/api/orders/${first.id}/status`, { status: 'Shipped' }, admin);

  const all = (await list(mark)).body;
  assert.deepEqual(all.orders.map(o => o.id), [second.id, first.id]);
  assert.equal(all.orders[0].customer.phone, customer.phone);
  assert.deepEqual([all.byStatus.Processing, all.byStatus.Shipped, all.total], [1, 1, 2]);

  const shipped = (await list(mark, '&status=Shipped')).body;
  assert.deepEqual([shipped.orders.map(o => o.id), shipped.total, shipped.byStatus.Processing], [[first.id], 1, 1]);
  assert.equal((await list(mark, '&status=Lost')).status, 400);
  assert.equal((await list(`#${first.id}`)).body.total, 1);
});

test('percent signs in a search are ordinary characters', async () => {
  await place('Plain name');
  assert.equal((await list('%%')).body.total, 0);
});

test('one order is shown with its customer, unknown ones are 404', async () => {
  const order = await place('Single');
  assert.equal((await call('GET', `/api/admin/orders/${order.id.toLowerCase()}`, null, admin)).body.customer.name, 'Single');
  assert.equal((await call('GET', '/api/admin/orders/EM000000', null, admin)).status, 404);
});

test('long lists come in pages of 20', async () => {
  const mark = `Page${Date.now()}`;
  await Promise.all(Array.from({ length: 23 }, () => place(mark)));
  const one = (await list(mark)).body;
  const two = (await list(mark, '&page=2')).body;
  assert.deepEqual([one.orders.length, two.orders.length, one.pages, one.total], [20, 3, 2, 23]);
  assert.equal(new Set([...one.orders, ...two.orders].map(o => o.id)).size, 23);
});

test('the list is closed to visitors', async () => {
  assert.equal((await call('GET', '/api/admin/orders')).status, 401);
});
