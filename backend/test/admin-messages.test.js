const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const { start, stop, call, asAdmin, pool } = require('./helpers');

let admin;
before(async () => {
  await start();
  admin = await asAdmin();
});
after(stop);

const inbox = async () => (await call('GET', '/api/admin/messages', null, admin)).body;

test('a contact message arrives in the inbox and can be marked as answered', async () => {
  const subject = `Question ${Date.now()}`;
  const sent = await call('POST', '/api/contact', { name: 'Rahim', email: 'rahim@example.com', subject, message: 'Is it in stock?' });
  assert.ok(sent.status < 300);

  const before = await inbox();
  const mine = before.messages.find(m => m.subject === subject);
  assert.deepEqual([mine.name, mine.body, mine.answered], ['Rahim', 'Is it in stock?', false]);

  assert.equal((await call('PATCH', `/api/admin/messages/${mine.id}`, { answered: true }, admin)).status, 200);
  const later = await inbox();
  assert.equal(later.waiting, before.waiting - 1);
  assert.equal(later.messages.find(m => m.subject === subject).answered, true);
});

test('newsletter sign-ups are not messages', async () => {
  const email = `news${Date.now()}@example.com`;
  await call('POST', '/api/newsletter', { email });
  assert.ok(!(await inbox()).messages.some(m => m.email === email));
  const { rows } = await pool.query("SELECT id FROM messages WHERE kind='newsletter' LIMIT 1");
  assert.equal((await call('PATCH', `/api/admin/messages/${rows[0].id}`, { answered: true }, admin)).status, 404);
});

test('wrong requests and visitors are refused', async () => {
  assert.equal((await call('PATCH', '/api/admin/messages/1', { answered: 'yes' }, admin)).status, 400);
  assert.equal((await call('PATCH', '/api/admin/messages/abc', { answered: true }, admin)).status, 404);
  assert.equal((await call('GET', '/api/admin/messages')).status, 401);
});
