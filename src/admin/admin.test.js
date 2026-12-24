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
  const summary = { days: 30, orders: 12, revenue: 45000, average: 3750, waiting: 4, cancelled: 1, daily: [], topProducts: [], lowStock: [] };
  global.fetch = jest.fn(url => {
    if (url.endsWith('/admin/login')) return reply(200, { token: 'tok', expiresAt: new Date(Date.now() + 1e6).toISOString() });
    if (url.includes('/admin/summary')) return reply(200, summary);
    return reply(500, {});
  });
  render(<App />);
  await signIn();
  expect(await screen.findByText('৳45,000')).toBeInTheDocument();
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
