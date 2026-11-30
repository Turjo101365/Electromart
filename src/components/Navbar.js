import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import Logo from '../img/LOGO.png';
import { useShop } from '../context/ShopContext';
import { categories } from '../data/products';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Shop' },
  { to: '/categories', label: 'Categories' },
  { to: '/deals', label: 'Deals' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { cartCount, wishlist, user, logout } = useShop();
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setUserOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const onSearch = e => {
    e.preventDefault();
    navigate(`/products${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
  };

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span><i className="fa-solid fa-truck-fast" /> Free delivery on orders over ৳5,000</span>
          <div className="topbar-links">
            <Link to="/track-order"><i className="fa-solid fa-location-dot" /> Track Order</Link>
            <Link to="/faq"><i className="fa-regular fa-circle-question" /> Help</Link>
            <a href="tel:+8801700000700"><i className="fa-solid fa-phone" /> +880 1700-000700</a>
          </div>
        </div>
      </div>

      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-main">
          <button className="icon-btn menu-toggle" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
            <i className="fa-solid fa-bars" />
          </button>

          <Link to="/" className="brand">
            <img src={Logo} alt="ElectroMart700" />
            <span>Electro<b>Mart</b><small>700</small></span>
          </Link>

          <form className="header-search" onSubmit={onSearch}>
            <i className="fa-solid fa-magnifying-glass" />
            <input
              type="search"
              placeholder="Search phones, laptops, headphones..."
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>

          <div className="header-icons">
            <Link to="/wishlist" className="icon-btn" aria-label="Wishlist">
              <i className="fa-regular fa-heart" />
              {wishlist.length > 0 && <span className="count">{wishlist.length}</span>}
            </Link>
            <Link to="/cart" className="icon-btn" aria-label="Cart">
              <i className="fa-solid fa-bag-shopping" />
              {cartCount > 0 && <span className="count">{cartCount}</span>}
            </Link>
            <div className="user-menu">
              <button className="icon-btn user-btn" onClick={() => setUserOpen(o => !o)} aria-label="Account">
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
                      <Link to="/profile"><i className="fa-regular fa-user" /> My Account</Link>
                      <Link to="/profile?tab=orders"><i className="fa-solid fa-box" /> My Orders</Link>
                      <Link to="/wishlist"><i className="fa-regular fa-heart" /> Wishlist</Link>
                      <button onClick={logout}><i className="fa-solid fa-arrow-right-from-bracket" /> Sign out</button>
                    </>
                  ) : (
                    <>
                      <div className="dropdown-head">
                        <strong>Welcome!</strong>
                        <small>Sign in for the best experience</small>
                      </div>
                      <Link to="/login" className="btn btn-primary btn-sm btn-block">Sign In</Link>
                      <Link to="/signup" className="btn btn-outline btn-sm btn-block">Create Account</Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <nav className="main-nav">
          <div className="container main-nav-inner">
            <div className="nav-cats">
              <button className="nav-cats-btn">
                <i className="fa-solid fa-grip" /> All Categories <i className="fa-solid fa-chevron-down" />
              </button>
              <div className="nav-cats-menu">
                {categories.map(c => (
                  <Link key={c.slug} to={`/products?category=${c.slug}`}>
                    <i className={`fa-solid ${c.icon}`} /> {c.name}
                  </Link>
                ))}
              </div>
            </div>
            <ul>
              {links.map(l => (
                <li key={l.to}>
                  <NavLink to={l.to} end={l.end}>{l.label}</NavLink>
                </li>
              ))}
            </ul>
            <Link to="/deals" className="nav-promo"><i className="fa-solid fa-bolt" /> Flash Sale — up to 30% off</Link>
          </div>
        </nav>
      </header>

      <div className={`drawer-backdrop ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)} />
      <aside className={`drawer ${menuOpen ? 'open' : ''}`}>
        <div className="drawer-head">
          <Link to="/" className="brand">
            <img src={Logo} alt="ElectroMart700" />
            <span>Electro<b>Mart</b><small>700</small></span>
          </Link>
          <button className="icon-btn" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
            <i className="fa-solid fa-xmark" />
          </button>
        </div>
        <form className="header-search drawer-search" onSubmit={onSearch}>
          <i className="fa-solid fa-magnifying-glass" />
          <input type="search" placeholder="Search products..." value={query} onChange={e => setQuery(e.target.value)} />
        </form>
        <ul className="drawer-links">
          {links.map(l => (
            <li key={l.to}><NavLink to={l.to} end={l.end}>{l.label}</NavLink></li>
          ))}
          <li><NavLink to="/wishlist">Wishlist</NavLink></li>
          <li><NavLink to="/track-order">Track Order</NavLink></li>
          <li><NavLink to="/faq">FAQ</NavLink></li>
        </ul>
        <div className="drawer-foot">
          {user ? (
            <Link to="/profile" className="btn btn-primary btn-block">My Account</Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-primary btn-block">Sign In</Link>
              <Link to="/signup" className="btn btn-outline btn-block">Create Account</Link>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
