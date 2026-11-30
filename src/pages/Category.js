import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';

export default function Category() {
  const { products, categories } = useShop();
  const { t, pick, formatPrice } = useLang();
  return (
    <>
      <PageHeader title={t('cat.title')} subtitle={t('cat.sub')} />
      <section className="band band-maroon">
        <div className="container category-list">
          {categories.map(c => {
            const items = products.filter(p => p.category === c.slug);
            const from = items.length ? Math.min(...items.map(p => p.price)) : 0;
            return (
              <Link key={c.slug} to={`/products?category=${c.slug}`} className="cat-arch big">
                <div className="arch-frame"><img src={c.image} alt={pick(c.name)} loading="lazy" /></div>
                <strong><i className={`fa-solid ${c.icon}`} /> {pick(c.name)}</strong>
                <small>{t('cat.from', { n: items.length, price: formatPrice(from) })}</small>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
