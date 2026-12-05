import React from 'react';
import Logo from '../img/logo.svg';
import { useLang } from '../i18n/LanguageContext';
import Dawn from './Dawn';

export default function AuthShell({ title, subtitle, children }) {
  const { t } = useLang();
  return (
    <section className="auth-section">
      <div className="container">
        <div className="auth-card">
          <div className="auth-side">
            <Dawn />
            <img src={Logo} alt="ElectroMart" className="auth-logo" />
            <h2>{t('auth.sideTitle')}</h2>
            <ul>
              {[1, 2, 3, 4].map(i => (
                <li key={i}><i className="fa-solid fa-circle-check" /> {t(`auth.side${i}`)}</li>
              ))}
            </ul>
          </div>
          <div className="auth-form">
            <h1>{title}</h1>
            {subtitle && <p className="muted">{subtitle}</p>}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
