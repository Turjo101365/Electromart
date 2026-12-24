import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from '../App';

const reply = (status, body) => Promise.resolve({ ok: status < 400, status, json: () => Promise.resolve(body) });

beforeEach(() => {
  sessionStorage.clear();
  localStorage.setItem('em_lang', 'en');
  window.history.pushState({}, '', '/admin');
});

const signIn = async () => {
  fireEvent.change(await screen.findByLabelText('Admin key'), { target: { value: 'abc' } });
  fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));
};

test('a wrong key keeps the panel closed and says why', async () => {
  global.fetch = jest.fn(() => reply(401, { error: 'Wrong admin key' }));
  render(<App />);
  await signIn();
  expect(await screen.findByText('That key is not right.')).toBeInTheDocument();
  expect(sessionStorage.getItem('em_admin')).toBeNull();
});

test('after signing in the numbers are loaded with the session token', async () => {
  const summary = { days: 30, orders: 12, revenue: 45000, average: 3750, waiting: 4, cancelled: 1, daily: [{ day: '2026-01-04', orders: 0, revenue: 0 }, { day: '2026-01-05', orders: 12, revenue: 45000 }],
    topProducts: [{ id: 1, name: 'Desk Fan', sold: 9, revenue: 13500 }], lowStock: [{ id: 2, name: 'Kettle', stock: 0 }] };
  global.fetch = jest.fn(url => {
    if (url.endsWith('/admin/login')) return reply(200, { token: 'tok', expiresAt: new Date(Date.now() + 1e6).toISOString() });
    if (url.includes('/admin/summary')) return reply(200, summary);
    return reply(500, {});
  });
  render(<App />);
  await signIn();
  expect((await screen.findAllByText('৳45,000')).length).toBe(2); // the tile and the table
  expect(screen.getByText('9 sold')).toBeInTheDocument();
  expect(screen.getByText('Sold out')).toBeInTheDocument();
  fireEvent.keyDown(screen.getByRole('img', { name: 'Sales per day' }), { key: 'ArrowLeft' });
  expect(screen.getByText(/5 Jan · 12 orders/)).toBeInTheDocument();
  const [, options] = global.fetch.mock.calls.find(([url]) => url.includes('/admin/summary'));
  expect(options.headers.Authorization).toBe('Bearer tok');
});

test('an expired session leads back to the sign-in form', async () => {
  sessionStorage.setItem('em_admin', JSON.stringify({ token: 'old', expiresAt: new Date(Date.now() + 1e6).toISOString() }));
  global.fetch = jest.fn(() => reply(401, {}));
  render(<App />);
  expect(await screen.findByLabelText('Admin key')).toBeInTheDocument();
  await waitFor(() => expect(sessionStorage.getItem('em_admin')).toBeNull());
});

test('an order is opened and its status changed', async () => {
  sessionStorage.setItem('em_admin', JSON.stringify({ token: 'tok', expiresAt: new Date(Date.now() + 1e6).toISOString() }));
  window.history.pushState({}, '', '/admin/orders');
  const order = {
    id: 'EM1', date: '2026-01-05T10:00:00Z', status: 'Processing', payment: 'Cash', shipping: 60, total: 1060,
    items: [{ id: 1, name: 'Desk Fan', qty: 2, price: 500 }], customer: { name: 'Rahim', phone: '01700000000', address: 'Road 5', city: 'Dhaka' },
  };
  const byStatus = { Processing: 1, Confirmed: 0, Shipped: 0, 'Out for delivery': 0, Delivered: 0, Cancelled: 0 };
  global.fetch = jest.fn(url => (url.includes('/admin/orders') ? reply(200, { orders: [order], page: 1, pages: 1, total: 1, byStatus }) : reply(url.includes('/catalog') ? 500 : 200, {})));
  render(<App />);
  fireEvent.click(await screen.findByRole('button', { name: /#EM1/ }));
  expect(screen.getByText('Road 5, Dhaka')).toBeInTheDocument();
  expect(screen.getByText('Desk Fan × 2')).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText('Status of order EM1'), { target: { value: 'Shipped' } });
  expect(await screen.findByText('Order EM1 updated')).toBeInTheDocument();
  const [, options] = global.fetch.mock.calls.find(([url]) => url.endsWith('/orders/EM1/status'));
  expect([options.method, options.body]).toEqual(['PATCH', '{"status":"Shipped"}']);
});

test('stock is changed in the product list, and a wrong number is put back', async () => {
  sessionStorage.setItem('em_admin', JSON.stringify({ token: 'tok', expiresAt: new Date(Date.now() + 1e6).toISOString() }));
  window.history.pushState({}, '', '/admin/products');
  const products = [
    { id: 1, name: 'Desk Fan', brand: 'Walton', category: 'audio', price: 1500, stock: 3, hidden: false, images: ['x'] },
    { id: 2, name: 'Kettle', brand: 'Miyako', category: 'audio', price: 900, stock: 30, hidden: true, images: ['x'] },
  ];
  global.fetch = jest.fn(url => (url.includes('/admin/products') ? reply(200, products) : reply(500, {})));
  render(<App />);
  const field = await screen.findByLabelText('Stock of Desk Fan');
  const saved = () => global.fetch.mock.calls.filter(([, o]) => o.method === 'PUT').map(([url, o]) => [url.split('/').pop(), o.body]);

  fireEvent.change(field, { target: { value: '-4' } });
  fireEvent.blur(field);
  expect(field).toHaveValue(3);
  expect(saved()).toEqual([]);

  fireEvent.change(field, { target: { value: '12' } });
  fireEvent.blur(field);
  expect(await screen.findByText('Desk Fan saved')).toBeInTheDocument();
  expect(saved()).toEqual([['1', '{"stock":12}']]);

  fireEvent.click(screen.getByRole('button', { name: 'Hidden 1' }));
  expect(screen.queryByText('Desk Fan')).toBeNull();
  expect(screen.getByRole('button', { name: 'Show in shop' })).toBeInTheDocument();
});

test('editing a product sends only what was changed', async () => {
  sessionStorage.setItem('em_admin', JSON.stringify({ token: 'tok', expiresAt: new Date(Date.now() + 1e6).toISOString() }));
  window.history.pushState({}, '', '/admin/products/7');
  const product = {
    id: 7, name: 'Desk Fan', brand: 'Walton', category: 'audio', price: 1500, oldPrice: null, stock: 3, hidden: false,
    images: ['https://example.com/a.jpg'], description: { en: 'Quiet', bn: '' }, featured: false,
  };
  global.fetch = jest.fn(url => (url.includes('/admin/products') ? reply(200, [product]) : reply(500, {})));
  render(<App />);
  fireEvent.change(await screen.findByLabelText('Price (৳)'), { target: { value: '1400' } });
  fireEvent.change(screen.getByLabelText('Old price (৳), if on offer'), { target: { value: '1500' } });
  fireEvent.click(screen.getByRole('button', { name: 'Save' }));
  expect(await screen.findByText('Desk Fan saved')).toBeInTheDocument();
  const put = global.fetch.mock.calls.find(([, o]) => o.method === 'PUT');
  expect(put[0]).toMatch(/\/admin\/products\/7$/);
  expect(JSON.parse(put[1].body)).toEqual({ price: 1400, oldPrice: 1500 });
});

test('a message is marked as answered', async () => {
  sessionStorage.setItem('em_admin', JSON.stringify({ token: 'tok', expiresAt: new Date(Date.now() + 1e6).toISOString() }));
  window.history.pushState({}, '', '/admin/messages');
  const message = { id: 5, name: 'Rahim', email: 'rahim@example.com', subject: 'Stock?', body: 'Is it there?', createdAt: '2026-01-05T10:00:00Z' };
  let answered = false;
  global.fetch = jest.fn((url, o) => {
    if (o.method === 'PATCH') ({ answered } = JSON.parse(o.body));
    return url.includes('/admin/messages') ? reply(200, { messages: [{ ...message, answered }], waiting: answered ? 0 : 1 }) : reply(500, {});
  });
  render(<App />);
  expect(await screen.findByText('1 unanswered')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Reply by email' })).toHaveAttribute('href', 'mailto:rahim@example.com?subject=Re%3A%20Stock%3F');
  fireEvent.click(screen.getByRole('button', { name: 'Mark as answered' }));
  expect(await screen.findByText('0 unanswered')).toBeInTheDocument();
});
