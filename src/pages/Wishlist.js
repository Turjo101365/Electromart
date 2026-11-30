import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ProductCard from '../components/ProductCard';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';

export default function Wishlist() {
  const { wishlist, addToCart, getProduct } = useShop();
  const { t } = useLang();
  const items = wishlist.map(getProduct).filter(Boolean);

  return (
    <>
      <PageHeader title={t('wish.title')} subtitle={items.length ? t('wish.saved', { n: items.length }) : undefined} />
      <section className="band band-cream">
        <div className="container">
          {items.length ? (
            <>
              <div className="wish-toolbar">
                <button className="btn btn-primary" onClick={() => items.forEach(p => addToCart(p))}>
                  <i className="fa-solid fa-basket-shopping" /> {t('wish.addAll')}
                </button>
              </div>
              <div className="product-grid">
                {items.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <i className="fa-regular fa-heart" />
              <h3>{t('wish.empty')}</h3>
              <p>{t('wish.emptySub')}</p>
              <Link to="/products" className="btn btn-primary">{t('wish.discover')}</Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
