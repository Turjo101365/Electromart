import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../img/LOGO.png';
import { api } from '../api';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const { notify } = useShop();
  const { t, num } = useLang();

  const subscribe = async e => {
    e.preventDefault();
    try {
      await api('/newsletter', { method: 'POST', body: { email } });
      notify(t('toast.subscribed'));
      setEmail('');
    } catch (err) {
      notify(err.network ? t('common.serverDown') : err.message, 'info');
    }
  };

  return (
    <footer className="site-footer">
      <div className="scallop" aria-hidden="true" />
      <div className="container">
        <div className="footer-newsletter">
          <div>
            <h3>{t('ft.newsTitle')}</h3>
            <p>{t('ft.newsSub')}</p>
          </div>
          <form onSubmit={subscribe}>
            <input type="email" required placeholder={t('ft.emailPh')} value={email} onChange={e => setEmail(e.target.value)} />
            <button className="btn btn-gold" type="submit">{t('ft.subscribe')}</button>
          </form>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand">
              <img src={Logo} alt="ElectroMart700" />
              <span>ElectroMart<b>700</b></span>
            </Link>
            <a href="tel:+8801700000700" className="footer-phone">{num('01700-000700')}</a>
            <p>{t('ft.address')}</p>
            <p>support@electromart700.com</p>
            <div className="socials">
              <a href="https://facebook.com" aria-label="Facebook"><i className="fa-brands fa-facebook-f" /></a>
              <a href="https://instagram.com" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a>
              <a href="https://youtube.com" aria-label="YouTube"><i className="fa-brands fa-youtube" /></a>
            </div>
          </div>

          <div>
            <h4>{t('ft.links')}</h4>
            <ul>
              <li><Link to="/">{t('nav.home')}</Link></li>
              <li><Link to="/products">{t('nav.shop')}</Link></li>
              <li><Link to="/about">{t('nav.about')}</Link></li>
              <li><Link to="/deals">{t('nav.deals')}</Link></li>
              <li><Link to="/contact">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          <div>
            <h4>{t('ft.support')}</h4>
            <ul>
              <li><Link to="/privacy">{t('ft.privacy')}</Link></li>
              <li><Link to="/terms">{t('ft.terms')}</Link></li>
              <li><Link to="/shipping-returns">{t('ft.shipping')}</Link></li>
              <li><Link to="/faq">{t('nav.faq')}</Link></li>
            </ul>
          </div>

          <div>
            <h4>{t('ft.customer')}</h4>
            <ul>
              <li><Link to="/profile">{t('nav.account')}</Link></li>
              <li><Link to="/track-order">{t('nav.track')}</Link></li>
              <li><Link to="/wishlist">{t('nav.wishlist')}</Link></li>
              <li><Link to="/cart">{t('nav.cart')}</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {num(new Date().getFullYear())} ElectroMart700. {t('ft.rights')}</p>
          <div className="payments">
            <span>{t('ft.accept')}</span>
            <b className="pay-chip">bKash</b>
            <b className="pay-chip">Nagad</b>
            <i className="fa-brands fa-cc-visa" />
            <i className="fa-brands fa-cc-mastercard" />
            <b className="pay-chip">COD</b>
          </div>
        </div>
      </div>
    </footer>
  );
}
