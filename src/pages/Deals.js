import React from 'react';
import Countdown from '../components/Countdown';
import Dawn from '../components/Dawn';
import ProductCard from '../components/ProductCard';
import SectionHead from '../components/SectionHead';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';
import { discountPercent } from '../data/products';

export default function Deals() {
  const { products, notify } = useShop();
  const { t, formatPrice } = useLang();
  const deals = products.filter(p => p.oldPrice).sort((a, b) => discountPercent(b) - discountPercent(a));

  const coupons = [
    { code: 'WELCOME10', text: t('coupon.1'), note: t('coupon.1n', { amount: formatPrice(2000) }) },
    { code: 'FREESHIP', text: t('coupon.2'), note: t('coupon.2n') },
    { code: 'BKASH500', text: t('coupon.3', { amount: formatPrice(500) }), note: t('coupon.3n', { min: formatPrice(10000) }) },
  ];

  const copy = code => {
    try {
      navigator.clipboard.writeText(code);
    } catch {
      /* clipboard unavailable */
    }
    notify(t('toast.copied', { code }), 'info');
  };

  return (
    <>
      <section className="deals-hero">
        <Dawn />
        <div className="container">
          <span className="pill"><i className="fa-solid fa-bolt" /> {t('deals.tag')}</span>
          <h1>{t('deals.title')}</h1>
          <p>{t('deals.sub')}</p>
          <Countdown />
        </div>
      </section>

      <section className="band band-cream">
        <div className="container">
          <div className="coupon-row">
            {coupons.map(c => (
              <div className="coupon" key={c.code}>
                <div>
                  <strong>{c.text}</strong>
                  <small>{c.note}</small>
                </div>
                <button onClick={() => copy(c.code)}>{c.code} <i className="fa-regular fa-copy" /></button>
              </div>
            ))}
          </div>
          <SectionHead title={t('deals.biggest')} subtitle={t('deals.live', { n: deals.length })} to="/products?sale=1" />
          <div className="product-grid">
            {deals.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>
    </>
  );
}
