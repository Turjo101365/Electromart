import React, { useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';

const tabs = [
  { key: 'overview', icon: 'fa-gauge' },
  { key: 'orders', icon: 'fa-box' },
  { key: 'details', icon: 'fa-user-pen' },
  { key: 'security', icon: 'fa-shield-halved' },
];

export default function UserProfilePage() {
  const { user, orders, wishlist, cartCount, logout, updateUser, changePassword, notify } = useShop();
  const { t, num, formatPrice } = useLang();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') || 'overview';
  const [form, setForm] = useState(() => ({ name: user?.name || '', phone: user?.phone || '', address: user?.address || '', city: user?.city || '' }));
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' });

  if (!user) return <Navigate to="/login" replace state={{ from: '/profile' }} />;

  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const totalSpent = orders.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0);
  const fail = err => notify(err.network ? t('common.serverDown') : err.message, 'info');

  const saveProfile = async e => {
    e.preventDefault();
    try {
      await updateUser(form);
      notify(t('toast.profileSaved'));
    } catch (err) {
      fail(err);
    }
  };

  const savePassword = async e => {
    e.preventDefault();
    if (pw.next !== pw.confirm) return notify(t('auth.mismatch'), 'info');
    try {
      await changePassword(pw.current, pw.next);
      setPw({ current: '', next: '', confirm: '' });
      notify(t('toast.passwordSaved'));
    } catch (err) {
      fail(err);
    }
  };

  const tabLabel = { overview: 'acc.overview', orders: 'acc.orders', details: 'acc.details', security: 'acc.security' };

  const OrdersTable = ({ list }) =>
    !list.length ? (
      <div className="empty-state small">
        <i className="fa-solid fa-box-open" />
        <p>{t('acc.noOrders')}</p>
        <Link to="/products" className="btn btn-primary btn-sm">{t('cart.start')}</Link>
      </div>
    ) : (
      <div className="table-wrap">
        <table className="orders-table">
          <thead>
            <tr><th>{t('acc.order')}</th><th>{t('acc.date')}</th><th>{t('acc.items')}</th><th>{t('acc.status')}</th><th>{t('common.total')}</th><th /></tr>
          </thead>
          <tbody>
            {list.map(o => (
              <tr key={o.id}>
                <td><strong>#{o.id}</strong></td>
                <td>{num(new Date(o.date).toLocaleDateString('en-GB'))}</td>
                <td>{num(o.items.reduce((s, i) => s + i.qty, 0))}</td>
                <td><span className={`status s-${o.status.split(' ')[0].toLowerCase()}`}>{t(`status.${o.status}`)}</span></td>
                <td>{formatPrice(o.total)}</td>
                <td><Link className="link" to={`/track-order?id=${o.id}`}>{t('track.btn')}</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );

  return (
    <>
      <PageHeader title={t('acc.title')} />
      <section className="band band-cream">
        <div className="container account-layout">
          <aside className="card account-side">
            <div className="account-user">
              <span className="avatar xl">{user.name.charAt(0).toUpperCase()}</span>
              <strong>{user.name}</strong>
              <small>{user.email}</small>
            </div>
            <nav>
              {tabs.map(x => (
                <button key={x.key} className={tab === x.key ? 'active' : ''} onClick={() => setParams({ tab: x.key })}>
                  <i className={`fa-solid ${x.icon}`} /> {t(tabLabel[x.key])}
                </button>
              ))}
              <Link to="/wishlist"><i className="fa-regular fa-heart" /> {t('nav.wishlist')}</Link>
              <button onClick={logout}><i className="fa-solid fa-arrow-right-from-bracket" /> {t('nav.signout')}</button>
            </nav>
          </aside>

          <div className="account-main">
            {tab === 'overview' && (
              <>
                <div className="card welcome-card">
                  <h2>{t('acc.hello', { name: user.name.split(' ')[0] })}</h2>
                  <p>{t('acc.helloSub')}</p>
                </div>
                <div className="stat-grid">
                  <div className="stat"><i className="fa-solid fa-box" /><strong>{num(orders.length)}</strong><span>{t('acc.statOrders')}</span></div>
                  <div className="stat"><i className="fa-regular fa-heart" /><strong>{num(wishlist.length)}</strong><span>{t('acc.statWish')}</span></div>
                  <div className="stat"><i className="fa-solid fa-basket-shopping" /><strong>{num(cartCount)}</strong><span>{t('acc.statCart')}</span></div>
                  <div className="stat"><i className="fa-solid fa-wallet" /><strong>{formatPrice(totalSpent)}</strong><span>{t('acc.statSpent')}</span></div>
                </div>
                <div className="card">
                  <div className="row-between">
                    <h3>{t('acc.recent')}</h3>
                    <button className="link" onClick={() => setParams({ tab: 'orders' })}>{t('common.viewAll')}</button>
                  </div>
                  <OrdersTable list={orders.slice(0, 3)} />
                </div>
              </>
            )}

            {tab === 'orders' && (
              <div className="card">
                <h3>{t('acc.history')}</h3>
                <OrdersTable list={orders} />
              </div>
            )}

            {tab === 'details' && (
              <form className="card" onSubmit={saveProfile}>
                <h3>{t('acc.details')}</h3>
                <div className="form-grid">
                  <label>{t('co.name')}<input name="name" value={form.name} onChange={change} required /></label>
                  <label>{t('co.email')}<input value={user.email} disabled /></label>
                  <label>{t('co.phone')}<input name="phone" value={form.phone} onChange={change} placeholder="01XXXXXXXXX" /></label>
                  <label>{t('co.city')}<input name="city" value={form.city} onChange={change} /></label>
                  <label className="span-2">{t('acc.defaultAddress')}<input name="address" value={form.address} onChange={change} placeholder={t('co.addressPh')} /></label>
                </div>
                <button className="btn btn-primary" type="submit">{t('acc.saveChanges')}</button>
              </form>
            )}

            {tab === 'security' && (
              <form className="card" onSubmit={savePassword}>
                <h3>{t('acc.changePassword')}</h3>
                <div className="form-grid">
                  <label className="span-2">{t('acc.current')}<input type="password" required value={pw.current} onChange={e => setPw({ ...pw, current: e.target.value })} /></label>
                  <label>{t('acc.new')}<input type="password" required minLength={6} value={pw.next} onChange={e => setPw({ ...pw, next: e.target.value })} /></label>
                  <label>{t('acc.confirmNew')}<input type="password" required minLength={6} value={pw.confirm} onChange={e => setPw({ ...pw, confirm: e.target.value })} /></label>
                </div>
                <button className="btn btn-primary" type="submit">{t('acc.update')}</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
