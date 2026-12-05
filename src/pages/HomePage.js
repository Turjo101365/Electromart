import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Countdown from '../components/Countdown';
import Dawn from '../components/Dawn';
import FaqList from '../components/FaqList';
import ProductCarousel from '../components/ProductCarousel';
import SectionHead from '../components/SectionHead';
import { useShop } from '../context/ShopContext';
import { faqGroups, testimonials } from '../i18n/content';
import { useLang } from '../i18n/LanguageContext';
import { brands, dealImage, heroSlides } from '../data/products';

const perks = [
  { icon: 'fa-certificate', key: 'perk.genuine' },
  { icon: 'fa-shield-halved', key: 'perk.warranty' },
  { icon: 'fa-truck-fast', key: 'perk.fast' },
  { icon: 'fa-hand-holding-dollar', key: 'perk.cod' },
];

const sections = ['smartphones', 'laptops', 'audio', 'gaming'];

export default function HomePage() {
  const { products, categories } = useShop();
  const { t, lang, pick, num } = useLang();
  const [slide, setSlide] = useState(0);
  const [review, setReview] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setSlide(s => (s + 1) % heroSlides.length), 6000);
    return () => clearInterval(timer);
  }, [slide]);

  useEffect(() => {
    const timer = setInterval(() => setReview(r => (r + 1) % 3), 7000);
    return () => clearInterval(timer);
  }, []);

  const current = heroSlides[slide];
  const words = t(`hero.${current.key}.title`).split(' ');
  const head = words.slice(0, -2).join(' ');
  const tail = words.slice(-2).join(' ');

  const deals = products.filter(p => p.oldPrice).sort((a, b) => b.oldPrice - b.price - (a.oldPrice - a.price));
  const ribbon = t('home.ribbon').split('|');
  const homeFaq = faqGroups[lang].flatMap(g => g.items).slice(0, 6);

  return (
    <div className="home">
      {/* HERO: dawn backdrop, text on the left, a rotating showcase card on the right */}
      <section className="hero">
        <Dawn />
        <div className="container hero-in">
          <div className="hero-text" key={`t${slide}`}>
            <span className="badge">{t(`hero.${current.key}.tag`)}</span>
            <h1>{head}{tail && <> <em>{tail}</em></>}</h1>
            <p className="lead">{t(`hero.${current.key}.text`)}</p>
            <div className="actions">
              <Link to={current.link} className="btn btn-primary btn-lg">
                {t('hero.cta')} <i className="fa-solid fa-arrow-right" />
              </Link>
              <Link to="/deals" className="btn btn-outline btn-lg">{t('nav.deals')}</Link>
            </div>
          </div>

          <figure className="showcase">
            <div className="showcase-head">
              <span className="mono">{t('hero.kicker')}</span>
              <span className="mono">{num(`0${slide + 1}`)} / {num(`0${heroSlides.length}`)}</span>
            </div>
            <div className="showcase-box">
              {heroSlides.map((s, i) => (
                <img key={s.key} src={s.image} alt="" className={i === slide ? 'active' : ''} loading={i ? 'lazy' : 'eager'} />
              ))}
              <span className="showcase-tag left">{t(`hero.${current.key}.tab`)}</span>
              <span className="showcase-tag right"><i className="fa-solid fa-truck-fast" /> {t('hero.ship')}</span>
            </div>
            <div className="hero-tabs">
              {heroSlides.map((s, i) => (
                <button key={s.key} className={i === slide ? 'active' : ''} onClick={() => setSlide(i)} aria-pressed={i === slide}>
                  <span>{num(`0${i + 1}`)}</span> {t(`hero.${s.key}.tab`)}
                  <i className="bar" />
                </button>
              ))}
            </div>
          </figure>
        </div>
      </section>

      {/* PERKS */}
      <section className="perks">
        <div className="container perks-grid">
          {perks.map(p => (
            <div className="perk" key={p.key}>
              <i className={`fa-solid ${p.icon}`} />
              <strong>{t(p.key)}</strong>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="band band-maroon">
        <div className="container">
          <SectionHead title={t('home.byCategory')} to="/categories" />
          <div className="cat-row">
            {categories.map(c => (
              <Link key={c.slug} to={`/products?category=${c.slug}`} className="cat-arch">
                <div className="arch-frame"><img src={c.image} alt={pick(c.name)} loading="lazy" /></div>
                <strong>{pick(c.name)}</strong>
                <small>({t('common.products', { n: products.filter(p => p.category === c.slug).length })})</small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PER-CATEGORY CAROUSELS, alternating maroon / cream */}
      {sections.map((slug, i) => (
        <React.Fragment key={slug}>
          {i === 2 && (
            <div className="ribbon">
              <div className="ribbon-track">
                {[...ribbon, ...ribbon, ...ribbon].map((r, k) => (
                  <span key={k}>{r}<i className="fa-solid fa-bolt" /></span>
                ))}
              </div>
            </div>
          )}
          <section className={`band ${i % 2 ? 'band-maroon' : 'band-cream'}`}>
            <div className="container">
              <SectionHead title={t(`home.sec.${slug}`)} subtitle={t(`home.sec.${slug}.sub`)} to={`/products?category=${slug}`} />
              <ProductCarousel products={products.filter(p => p.category === slug)} />
            </div>
          </section>
        </React.Fragment>
      ))}

      {/* FLASH SALE */}
      <section className="band band-cream">
        <div className="container">
          <div className="promo-banner" style={{ backgroundImage: `url(${dealImage})` }}>
            <div className="promo-content">
              <span className="pill"><i className="fa-solid fa-fire" /> {t('deals.tag')}</span>
              <h2>{t('home.flash')}</h2>
              <p>{t('home.flashText')}</p>
              <Countdown />
              <Link to="/deals" className="btn btn-gold btn-lg">{t('home.flashCta')} <i className="fa-solid fa-arrow-right" /></Link>
            </div>
          </div>
          <div className="spacer" />
          <SectionHead title={t('deals.biggest')} to="/deals" />
          <ProductCarousel products={deals} />
        </div>
      </section>

      {/* BRANDS */}
      <div className="ribbon ribbon-brands">
        <div className="ribbon-track">
          {[...brands, ...brands].map((b, k) => (
            <span key={k}>{b}<i className="fa-regular fa-circle" /></span>
          ))}
        </div>
      </div>

      {/* TESTIMONIALS */}
      <section className="band band-cream">
        <div className="container">
          <SectionHead title={t('home.reviews')} subtitle={t('home.reviewsSub')} />
          <div className="testimonial-grid">
            {testimonials[lang].map((r, i) => (
              <div key={r.name} className={`testimonial ${i === review ? 'active' : ''}`}>
                <i className="fa-solid fa-quote-left" />
                <div className="stars">{[1, 2, 3, 4, 5].map(k => <i key={k} className="fa-solid fa-star" />)}</div>
                <p>{r.text}</p>
                <div className="t-author">
                  <span className="avatar">{r.name.charAt(0)}</span>
                  <div><strong>{r.name}</strong><small>{r.role}</small></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="band band-pattern">
        <div className="container narrow">
          <SectionHead title={t('home.faq')} subtitle={t('home.faqSub')} />
          <FaqList items={homeFaq} dark defaultOpen={-1} />
          <div className="center-row">
            <Link to="/faq" className="pill-link">{t('common.viewAll')} <i className="fa-solid fa-angles-right" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
