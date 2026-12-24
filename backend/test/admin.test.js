const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const { start, stop, call, asAdmin } = require('./helpers');

let admin;
before(async () => {
  await start();
  admin = await asAdmin();
});
after(stop);

test('the admin API needs an admin token', async () => {
  const { body: shopper } = await call('POST', '/api/auth/signup', { name: 'S', email: `s${Date.now()}@example.com`, password: 'secret1' });
  assert.equal((await call('GET', '/api/admin/me')).status, 401);
  assert.equal((await call('GET', '/api/admin/me', null, { Authorization: `Bearer ${shopper.token}` })).status, 401);
  assert.equal((await call('GET', '/api/admin/me', null, admin)).status, 200);
  assert.equal((await call('GET', '/api/admin/me', null, { 'x-admin-key': 'test-admin-key' })).status, 200);
});

test('an admin token is not a customer session', async () => {
  assert.equal((await call('GET', '/api/auth/me', null, admin)).status, 401);
});

test('guessing the key is stopped after five tries', async () => {
  for (let i = 0; i < 5; i += 1) assert.equal((await call('POST', '/api/admin/login', { key: `guess${i}` })).status, 401);
  assert.equal((await call('POST', '/api/admin/login', { key: 'test-admin-key' })).status, 429);
});
