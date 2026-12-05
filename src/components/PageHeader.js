import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext';
import Dawn from './Dawn';

export default function PageHeader({ title, subtitle, crumbs = [] }) {
  const { t } = useLang();
  const trail = crumbs.length ? crumbs : [{ label: title }];
  return (
    <section className="page-header">
      <Dawn />
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">{t('common.home')}</Link>
          {trail.map(c => (
            <React.Fragment key={c.label}>
              <i className="fa-solid fa-chevron-right" />
              {c.to ? <Link to={c.to}>{c.label}</Link> : <span>{c.label}</span>}
            </React.Fragment>
          ))}
        </nav>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        <span className="gold-line" />
      </div>
    </section>
  );
}
