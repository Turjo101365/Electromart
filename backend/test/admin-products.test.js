const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const { start, stop, call, asAdmin, customer, pool } = require('./helpers');
const { seed } = require('../db');

let admin;
const fan = { name: 'Desk Fan', brand: 'Walton', category: 'audio', price: 1500, stock: 4, images: ['https://example.com/fan.jpg'] };
const add = extra => call('POST', '/api/admin/products', { ...fan, ...extra }, admin);
const change = (id, body) => call('PUT', `/api/admin/products/${id}`, body, admin);
const inShop = async id => (await call('GET', '/api/catalog')).body.products.find(p => p.id === id);

before(async () => {
  await start();
  admin = await asAdmin();
});
after(stop);

test('a new product appears in the shop and can be ordered', async () => {
  const { status, body } = await add({ description: { en: 'Quiet', bn: 'নীরব' }, oldPrice: 1800 });
  assert.equal(status, 201);
  assert.ok(body.id >= 1000);
  assert.deepEqual([(await inShop(body.id)).description.bn, body.oldPrice, body.hidden], ['নীরব', 1800, false]);
  const order = await call('POST', '/api/orders', { items: [{ id: body.id, qty: 2 }], customer });
  assert.equal(order.body.subtotal, 3000);
});

test('products added at the same time get different ids', async () => {
  const ids = (await Promise.all([add(), add(), add(), add()])).map(r => r.body.id);
  assert.equal(new Set(ids).size, 4);
});

test('incomplete or wrong products are refused with a reason', async () => {
  for (const bad of [{ name: ' ' }, { brand: 5 }, { category: 'cars' }, { price: 0 }, { price: 10.5 }, { price: '100' }, { stock: -1 }, { images: [] }, { images: ['http://insecure.example/x.jpg'] }, { oldPrice: 'x' }]) {
    const { status, body } = await add(bad);
    assert.equal(status, 400, JSON.stringify(bad));
    assert.ok(body.error);
  }
});

test('a changed price survives a restart, an untouched product still follows the catalogue file', async () => {
  const [one, two] = (await pool.query('SELECT id FROM products WHERE id < 1000 ORDER BY id LIMIT 2')).rows.map(r => r.id);
  await change(one, { price: 77777 });
  await pool.query('UPDATE products SET price=1 WHERE id=$1', [two]);
  await seed();
  assert.equal((await inShop(one)).price, 77777);
  assert.notEqual((await inShop(two)).price, 1);
  await pool.query('UPDATE products SET edited_at=NULL WHERE id=$1', [one]);
  await seed();
});

test('changing only the stock leaves the rest to the catalogue file', async () => {
  const id = (await pool.query('SELECT id FROM products WHERE id < 1000 AND edited_at IS NULL ORDER BY id DESC LIMIT 1')).rows[0].id;
  assert.equal((await change(id, { stock: 42 })).body.stock, 42);
  assert.equal((await pool.query('SELECT edited_at FROM products WHERE id=$1', [id])).rows[0].edited_at, null);
});

test('a hidden product leaves the shop but stays in the admin list', async () => {
  const { body } = await add();
  await change(body.id, { hidden: true });
  assert.equal(await inShop(body.id), undefined);
  assert.equal((await call('GET', `/api/products/${body.id}`)).status, 404);
  assert.equal((await call('POST', '/api/orders', { items: [{ id: body.id, qty: 1 }], customer })).status, 400);
  const list = (await call('GET', '/api/admin/products', null, admin)).body;
  assert.equal(list.find(p => p.id === body.id).hidden, true);
});

test('unknown products and visitors', async () => {
  assert.equal((await change(999999, { price: 5 })).status, 404);
  assert.equal((await change(1, {})).status, 400);
  assert.equal((await call('GET', '/api/admin/products')).status, 401);
});
