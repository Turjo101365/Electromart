import React from 'react';
import { Link } from 'react-router-dom';
import FaqList from '../components/FaqList';
import PageHeader from '../components/PageHeader';
import { faqGroups } from '../i18n/content';
import { useLang } from '../i18n/LanguageContext';

export default function FAQ() {
  const { t, lang } = useLang();
  return (
    <>
      <PageHeader title={t('faq.title')} subtitle={t('faq.sub')} />
      <section className="band band-cream">
        <div className="container narrow">
          {faqGroups[lang].map((g, i) => (
            <div className="faq-group" key={g.title}>
              <h2>{g.title}</h2>
              <FaqList items={g.items} defaultOpen={i === 0 ? 0 : -1} />
            </div>
          ))}
          <div className="cta-band small">
            <div>
              <h3>{t('faq.still')}</h3>
              <p>{t('faq.stillSub')}</p>
            </div>
            <Link to="/contact" className="btn btn-gold">{t('faq.contact')}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
