import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext';

// Centered title + subtitle + gold underline, with an optional "view all" pill on the right.
export default function SectionHead({ title, subtitle, to }) {
  const { t } = useLang();
  return (
    <div className="section-head">
      <div className="section-title">
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
        <span className="gold-line" />
      </div>
      {to && (
        <Link to={to} className="pill-link">
          {t('common.viewAll')} <i className="fa-solid fa-angles-right" />
        </Link>
      )}
    </div>
  );
}
