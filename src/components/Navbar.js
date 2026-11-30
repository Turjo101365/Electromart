import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import Logo from '../img/LOGO.png';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';

const links = [
  { to: '/', key: 'nav.home', end: true },
  { to: '/products', key: 'nav.shop' },
  { to: '/categories', key: 'nav.categories' },
  { to: '/about', key: 'nav.about' },
  { to: '/contact', key: 'nav.contact' },
  { to: '/deals', key: 'nav.deals', hot: true },
];

export default function Navbar() {
  const { cartCount, wishlist, user, logout, categories, rules } = useShop();
  const { t, lang, toggle, pick, formatPrice } = useLang();
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setUserOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const onSearch = e => {
    e.preventDefault();
    navigate(`/products${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
  };

  const LangSwitch = ({ className = '' }) => (
    <button className={`lang-switch ${className}`} onClick={toggle} aria-label="Switch language">
      <span className={lang === 'bn' ? 'on' : ''}>বাং</span>
      <span className={lang === 'en' ? 'on' : ''}>EN</span>
    </button>
  );

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span><i className="fa-solid fa-truck-fast" /> {t('top.delivery', { amount: formatPrice(rules.freeOver) })}</span>
          <div className="topbar-links">
            <Link to="/track-order"><i className="fa-solid fa-location-dot" /> {t('nav.track')}</Link>
            <Link to="/faq"><i className="fa-regular fa-circle-question" /> {t('top.help')}</Link>
            <a href="tel:+8801700000700"><i className="fa-solid fa-phone" /> 01700-000700</a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-main">
          <div className="header-left">
            <button className="icon-btn menu-toggle" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
              <i className="fa-solid fa-bars-staggered" />
            </button>
            <Link to="/" className="brand">
              <img src={Logo} alt="ElectroMart700" />
              <span>ElectroMart<b>700</b></span>
            </Link>
          </div>

          <nav className="main-nav">
            <ul>
              {links.map(l => (
                <li key={l.to}>
                  <NavLink to={l.to} end={l.end}>
                    {t(l.key)}
                    {l.hot && <span className="hot">{t('nav.hot')}</span>}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-icons">
            <LangSwitch className="hide-sm" />
            <button className="icon-btn" aria-label="Search" onClick={() => setSearchOpen(o => !o)}>
              <i className="fa-solid fa-magnifying-glass" />
            </button>
            <Link to="/wishlist" className="icon-btn hide-xs" aria-label={t('nav.wishlist')}>
              <i className="fa-regular fa-heart" />
              {wishlist.length > 0 && <span className="count">{wishlist.length}</span>}
            </Link>
            <div className="user-menu">
              <button className="icon-btn" onClick={() => setUserOpen(o => !o)} aria-label={t('nav.account')}>
                {user ? <span className="avatar">{user.name.charAt(0).toUpperCase()}</span> : <i className="fa-regular fa-user" />}
              </button>
              {userOpen && (
                <div className="dropdown">
                  {user ? (
                    <>
                      <div className="dropdown-head">
                        <strong>{user.name}</strong>
                        <small>{user.email}</small>
                      </div>
                      <Link to="/profile"><i className="fa-regular fa-user" /> {t('nav.account')}</Link>
                      <Link to="/profile?tab=orders"><i className="fa-solid fa-box" /> {t('nav.orders')}</Link>
                      <Link to="/wishlist"><i className="fa-regular fa-heart" /> {t('nav.wishlist')}</Link>
                      <button onClick={logout}><i className="fa-solid fa-arrow-right-from-bracket" /> {t('nav.signout')}</button>
                    </>
                  ) : (
                    <>
                      <div className="dropdown-head">
                        <strong>{t('nav.welcome')}</strong>
                        <small>{t('nav.welcomeSub')}</small>
                      </div>
                      <Link to="/login" className="btn btn-primary btn-sm btn-block">{t('nav.signin')}</Link>
                      <Link to="/signup" className="btn btn-outline btn-sm btn-block">{t('nav.signup')}</Link>
                    </>
                  )}
                </div>
              )}
            </div>
            <Link to="/cart" className="icon-btn cart-icon" aria-label={t('nav.cart')}>
              <i className="fa-solid fa-basket-shopping" />
              <span className="count">{cartCount}</span>
            </Link>
          </div>
        </div>

        <div className={`search-panel ${searchOpen ? 'open' : ''}`}>
          <form className="container search-form" onSubmit={onSearch}>
            <i className="fa-solid fa-magnifying-glass" />
            <input ref={searchRef} type="search" placeholder={t('nav.search')} value={query} onChange={e => setQuery(e.target.value)} />
            <button type="submit" className="btn btn-primary btn-sm">{t('shop.search').replace('...', '')}</button>
          </form>
        </div>
      </header>

      <div className={`drawer-backdrop ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)} />
      <aside className={`drawer ${menuOpen ? 'open' : ''}`}>
        <div className="drawer-head">
          <Link to="/" className="brand">
            <img src={Logo} alt="ElectroMart700" />
            <span>ElectroMart<b>700</b></span>
          </Link>
          <button className="icon-btn" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
            <i className="fa-solid fa-xmark" />
          </button>
        </div>
        <LangSwitch className="drawer-lang" />
        <form className="drawer-search" onSubmit={onSearch}>
          <i className="fa-solid fa-magnifying-glass" />
          <input type="search" placeholder={t('nav.searchShort')} value={query} onChange={e => setQuery(e.target.value)} />
        </form>
        <ul className="drawer-links">
          {links.map(l => (
            <li key={l.to}><NavLink to={l.to} end={l.end}>{t(l.key)}{l.hot && <span className="hot">{t('nav.hot')}</span>}</NavLink></li>
          ))}
          <li><NavLink to="/wishlist">{t('nav.wishlist')}</NavLink></li>
          <li><NavLink to="/track-order">{t('nav.track')}</NavLink></li>
          <li><NavLink to="/faq">{t('nav.faq')}</NavLink></li>
        </ul>
        <div className="drawer-cats">
          <h4>{t('nav.allCategories')}</h4>
          {categories.map(c => (
            <Link key={c.slug} to={`/products?category=${c.slug}`}>
              <i className={`fa-solid ${c.icon}`} /> {pick(c.name)}
            </Link>
          ))}
        </div>
        <div className="drawer-foot">
          {user ? (
            <Link to="/profile" className="btn btn-primary btn-block">{t('nav.account')}</Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-primary btn-block">{t('nav.signin')}</Link>
              <Link to="/signup" className="btn btn-outline btn-block">{t('nav.signup')}</Link>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
