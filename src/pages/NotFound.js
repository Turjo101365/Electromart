import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext';

export default function NotFound() {
  const { t, num } = useLang();
  return (
    <section className="band band-cream">
      <div className="container not-found">
        <strong className="nf-code">{num(404)}</strong>
        <h1>{t('nf.title')}</h1>
        <p className="muted">{t('nf.text')}</p>
        <div className="success-actions">
          <Link to="/" className="btn btn-primary"><i className="fa-solid fa-house" /> {t('nf.home')}</Link>
          <Link to="/products" className="btn btn-outline">{t('nf.browse')}</Link>
        </div>
      </div>
    </section>
  );
}
