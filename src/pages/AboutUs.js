import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SectionHead from '../components/SectionHead';
import { useLang } from '../i18n/LanguageContext';
import { aboutImage } from '../data/products';

const values = [
  { icon: 'fa-certificate', n: 1 },
  { icon: 'fa-hand-holding-dollar', n: 2 },
  { icon: 'fa-truck-fast', n: 3 },
  { icon: 'fa-heart', n: 4 },
];

const team = [
  { name: { en: 'Ayesha Siddiqua', bn: 'আয়েশা সিদ্দিকা' }, role: { en: 'Founder & CEO', bn: 'প্রতিষ্ঠাতা ও সিইও' } },
  { name: { en: 'Mahir Chowdhury', bn: 'মাহির চৌধুরী' }, role: { en: 'Head of Technology', bn: 'প্রযুক্তি প্রধান' } },
  { name: { en: 'Nabila Karim', bn: 'নাবিলা করিম' }, role: { en: 'Customer Experience Lead', bn: 'কাস্টমার এক্সপেরিয়েন্স লিড' } },
  { name: { en: 'Sakib Hossain', bn: 'সাকিব হোসেন' }, role: { en: 'Operations Manager', bn: 'অপারেশনস ম্যানেজার' } },
];

export default function AboutUs() {
  const { t, num, pick } = useLang();
  return (
    <>
      <PageHeader title={t('about.title')} subtitle={t('about.sub')} />

      <section className="band band-cream">
        <div className="container about-grid">
          <div className="about-img">
            <img src={aboutImage} alt="ElectroMart700" />
            <div className="about-badge"><strong>{num('7+')}</strong><span>{t('about.years')}</span></div>
          </div>
          <div>
            <span className="kicker">{t('about.story')}</span>
            <h2>{t('about.storyTitle')}</h2>
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
            <div className="about-stats">
              <div><strong>{num('50K+')}</strong><span>{t('about.customers')}</span></div>
              <div><strong>{num('2,000+')}</strong><span>{t('about.productsStat')}</span></div>
              <div><strong>{num(64)}</strong><span>{t('about.districts')}</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="band band-maroon">
        <div className="container">
          <SectionHead title={t('about.values')} />
          <div className="value-grid">
            {values.map(v => (
              <div className="value-card" key={v.n}>
                <span className="value-icon"><i className={`fa-solid ${v.icon}`} /></span>
                <h3>{t(`about.v${v.n}`)}</h3>
                <p>{t(`about.v${v.n}t`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-cream">
        <div className="container">
          <SectionHead title={t('about.journey')} />
          <div className="milestones">
            {['2018', '2020', '2022', '2025'].map((y, i) => (
              <div className="milestone" key={y}>
                <strong>{num(y)}</strong>
                <p>{t(`about.m${i + 1}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-maroon">
        <div className="container">
          <SectionHead title={t('about.team')} />
          <div className="team-grid">
            {team.map(m => (
              <div className="team-card" key={m.name.en}>
                <span className="avatar xxl">{m.name.en.split(' ').map(w => w[0]).join('')}</span>
                <h3>{pick(m.name)}</h3>
                <p>{pick(m.role)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-cream">
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>{t('about.ctaTitle')}</h2>
              <p>{t('about.ctaText')}</p>
            </div>
            <div className="cta-actions">
              <Link to="/products" className="btn btn-gold btn-lg">{t('common.shopNow')}</Link>
              <Link to="/contact" className="btn btn-ghost btn-lg">{t('nav.contact')}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
