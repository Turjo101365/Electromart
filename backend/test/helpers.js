// Starts the API on a free port against the database in DATABASE_URL.
process.env.ADMIN_KEY = 'test-admin-key';
const { app } = require('../server');
const { pool, migrate, seed } = require('../db');

let base;
let server;

exports.start = async () => {
  await migrate();
  await seed();
  server = app.listen(0);
  await new Promise(r => server.once('listening', r));
  base = `http://127.0.0.1:${server.address().port}`;
};
exports.stop = async () => {
  server.close();
  server.closeAllConnections();
  await pool.end();
};
exports.call = async (method, path, body, headers = {}) => {
  const res = await fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...headers },
    body: body && JSON.stringify(body),
  });
  return { status: res.status, body: await res.json() };
};
exports.asAdmin = async () => {
  const { body } = await exports.call('POST', '/api/admin/login', { key: 'test-admin-key' });
  return { Authorization: `Bearer ${body.token}` };
};
exports.customer = { name: 'Rahim', email: 'rahim@example.com', phone: '01700000000', address: 'Road 1', area: 'inside' };
exports.pool = pool;
