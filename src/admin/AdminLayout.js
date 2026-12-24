import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { api } from '../api';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';
import AdminLogin from './AdminLogin';
import '../styles/admin.css';

const KEY = 'em_admin';
const AdminContext = createContext(null);
export const useAdmin = () => useContext(AdminContext);

const PAGES = [
  { to: '/admin', end: true, icon: 'fa-chart-column', label: 'admin.overview' },
  { to: '/admin/orders', icon: 'fa-box', label: 'admin.orders' },
  { to: '/admin/products', icon: 'fa-tags', label: 'admin.products' },
  { to: '/admin/messages', icon: 'fa-envelope', label: 'admin.messages' },
];

const readToken = () => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY));
    return saved && new Date(saved.expiresAt) > new Date() ? saved.token : null;
  } catch {
    return null;
  }
};

// The frame of every admin page. The session lives in this tab only and ends when the tab is closed.
export default function AdminLayout() {
  const { t, lang, toggle } = useLang();
  const { toasts } = useShop();
  const [token, setToken] = useState(readToken);

  const signIn = async key => {
    const session = await api('/admin/login', { method: 'POST', body: { key } });
    try {
      sessionStorage.setItem(KEY, JSON.stringify(session));
    } catch {
      /* storage unavailable: signed in until the page is reloaded */
    }
    setToken(session.token);
  };

  const signOut = useCallback(() => {
    try {
      sessionStorage.removeItem(KEY);
    } catch {
      /* storage unavailable */
    }
    setToken(null);
  }, []);

  // Calls the admin API; an expired session leads back to the sign-in form
  const call = useCallback(
    async (path, options) => {
      try {
        return await api(path, { ...options, token });
      } catch (e) {
        if (e.status === 401) signOut();
        throw e;
      }
    },
    [token, signOut]
  );
  const value = useMemo(() => ({ call }), [call]);

  return (
    <div className="admin">
      <header className="admin-top">
        <Link to="/admin" className="admin-brand"><i className="fa-solid fa-bolt" /> ElectroMart <span>{t('admin.title')}</span></Link>
        {token && (
          <nav aria-label={t('admin.title')}>
            {PAGES.map(p => (
              <NavLink key={p.to} to={p.to} end={p.end}><i className={`fa-solid ${p.icon}`} /> {t(p.label)}</NavLink>
            ))}
          </nav>
        )}
        <div className="admin-tools">
          <button className="chip" onClick={toggle}>{lang === 'bn' ? 'English' : 'বাংলা'}</button>
          <Link to="/" className="chip">{t('admin.toShop')}</Link>
          {token && <button className="chip" onClick={signOut}>{t('nav.signout')}</button>}
        </div>
      </header>
      <main className="admin-main">
        {token ? <AdminContext.Provider value={value}><Outlet /></AdminContext.Provider> : <AdminLogin onSignIn={signIn} />}
      </main>
      <div className="toasts" role="status">
        {toasts.map(x => <div key={x.id} className={`toast toast-${x.type}`}>{x.message}</div>)}
      </div>
    </div>
  );
}
