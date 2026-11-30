import React, { useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useShop } from '../context/ShopContext';
import { formatPrice } from '../data/products';

const tabs = [
  { key: 'overview', label: 'Overview', icon: 'fa-gauge' },
  { key: 'orders', label: 'My Orders', icon: 'fa-box' },
  { key: 'details', label: 'Account Details', icon: 'fa-user-pen' },
  { key: 'security', label: 'Security', icon: 'fa-shield-halved' },
];

const fmtDate = iso => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export default function UserProfilePage() {
  const { user, orders, wishlist, cartCount, logout, updateUser, notify } = useShop();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') || 'overview';
  const [form, setForm] = useState(() => ({
    name: user?.name || '', email: user?.email || '', phone: user?.phone || '', address: user?.address || '', city: user?.city || '',
  }));

  if (!user) return <Navigate to="/login" replace state={{ from: '/profile' }} />;

  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const totalSpent = orders.reduce((s, o) => s + o.total, 0);

  return (
    <>
      <PageHeader title="My Account" />
      <section className="section section-tight">
        <div className="container account-layout">
          <aside className="card account-side">
            <div className="account-user">
              <span className="avatar xl">{user.name.charAt(0).toUpperCase()}</span>
              <strong>{user.name}</strong>
              <small>{user.email}</small>
            </div>
            <nav>
              {tabs.map(t => (
                <button key={t.key} className={tab === t.key ? 'active' : ''} onClick={() => setParams({ tab: t.key })}>
                  <i className={`fa-solid ${t.icon}`} /> {t.label}
                </button>
              ))}
              <Link to="/wishlist"><i className="fa-regular fa-heart" /> Wishlist</Link>
              <button onClick={logout}><i className="fa-solid fa-arrow-right-from-bracket" /> Sign out</button>
            </nav>
          </aside>

          <div className="account-main">
            {tab === 'overview' && (
              <>
                <div className="card welcome-card">
                  <h2>Hello, {user.name.split(' ')[0]} 👋</h2>
                  <p className="muted">From your dashboard you can view recent orders, manage your shipping address and edit your account details.</p>
                </div>
                <div className="stat-grid">
                  <div className="stat"><i className="fa-solid fa-box" /><strong>{orders.length}</strong><span>Orders</span></div>
                  <div className="stat"><i className="fa-regular fa-heart" /><strong>{wishlist.length}</strong><span>Wishlist</span></div>
                  <div className="stat"><i className="fa-solid fa-bag-shopping" /><strong>{cartCount}</strong><span>In cart</span></div>
                  <div className="stat"><i className="fa-solid fa-wallet" /><strong>{formatPrice(totalSpent)}</strong><span>Total spent</span></div>
                </div>
                <div className="card">
                  <div className="row-between"><h3>Recent orders</h3><button className="link" onClick={() => setParams({ tab: 'orders' })}>View all</button></div>
                  <OrdersTable orders={orders.slice(0, 3)} />
                </div>
              </>
            )}

            {tab === 'orders' && (
              <div className="card">
                <h3>Order history</h3>
                <OrdersTable orders={orders} />
              </div>
            )}

            {tab === 'details' && (
              <form
                className="card"
                onSubmit={e => {
                  e.preventDefault();
                  updateUser(form);
                  notify('Profile updated successfully');
                }}
              >
                <h3>Account details</h3>
                <div className="form-grid">
                  <label>Full name<input name="name" value={form.name} onChange={change} required /></label>
                  <label>Email<input type="email" name="email" value={form.email} onChange={change} required /></label>
                  <label>Phone<input name="phone" value={form.phone} onChange={change} placeholder="01XXXXXXXXX" /></label>
                  <label>City<input name="city" value={form.city} onChange={change} /></label>
                  <label className="span-2">Default address<input name="address" value={form.address} onChange={change} placeholder="House, road, area" /></label>
                </div>
                <button className="btn btn-primary" type="submit">Save changes</button>
              </form>
            )}

            {tab === 'security' && (
              <form
                className="card"
                onSubmit={e => {
                  e.preventDefault();
                  e.target.reset();
                  notify('Password updated');
                }}
              >
                <h3>Change password</h3>
                <div className="form-grid">
                  <label className="span-2">Current password<input type="password" required /></label>
                  <label>New password<input type="password" required minLength={6} /></label>
                  <label>Confirm new password<input type="password" required minLength={6} /></label>
                </div>
                <button className="btn btn-primary" type="submit">Update password</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function OrdersTable({ orders }) {
  if (!orders.length) {
    return (
      <div className="empty-state small">
        <i className="fa-solid fa-box-open" />
        <p>You haven't placed any orders yet.</p>
        <Link to="/products" className="btn btn-primary btn-sm">Start shopping</Link>
      </div>
    );
  }
  return (
    <div className="table-wrap">
      <table className="orders-table">
        <thead>
          <tr><th>Order</th><th>Date</th><th>Items</th><th>Status</th><th>Total</th><th /></tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td><strong>#{o.id}</strong></td>
              <td>{fmtDate(o.date)}</td>
              <td>{o.items.reduce((s, i) => s + i.qty, 0)}</td>
              <td><span className={`status ${o.status.toLowerCase()}`}>{o.status}</span></td>
              <td>{formatPrice(o.total)}</td>
              <td><Link className="link" to={`/track-order?id=${o.id}`}>Track</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
