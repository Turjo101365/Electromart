import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { policies } from '../i18n/content';
import { useLang } from '../i18n/LanguageContext';

export default function Policy({ type }) {
  const { t, lang, num } = useLang();
  const p = policies[type][lang];
  const other = k => policies[k][lang].title;

  return (
    <>
      <PageHeader title={p.title} subtitle={t('pol.updated', { date: num('01/2025') })} />
      <section className="band band-cream">
        <div className="container policy-layout">
          <aside className="policy-nav card">
            <h4>{t('pol.onPage')}</h4>
            {p.sections.map(([h], i) => <a key={h} href={`#s${i}`}>{h}</a>)}
            <hr />
            <Link to="/privacy">{other('privacy')}</Link>
            <Link to="/terms">{other('terms')}</Link>
            <Link to="/shipping-returns">{other('shipping')}</Link>
          </aside>
          <article className="card prose">
            {p.sections.map(([h, body], i) => (
              <section key={h} id={`s${i}`}>
                <h2>{num(i + 1)}. {h}</h2>
                <p>{body}</p>
              </section>
            ))}
            <p className="muted"><Link to="/contact" className="link">{t('pol.questions')}</Link></p>
          </article>
        </div>
      </section>
    </>
  );
}
