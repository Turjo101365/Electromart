import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';
import { discountPercent } from '../data/products';
import Rating from './Rating';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWished } = useShop();
  const { t, num, formatPrice } = useLang();
  const off = discountPercent(product);
  const wished = isWished(product.id);

  return (
    <div className="product-card">
      <div className="product-media">
        <Link to={`/product/${product.id}`}>
          <img src={product.images[0]} alt={product.name} loading="lazy" />
        </Link>
        <div className="product-tags">
          {product.badge && <span className="tag">{t(`badge.${product.badge}`)}</span>}
          {off > 0 && <span className="tag tag-off">-{num(off)}%</span>}
        </div>
        <button className={`wish-btn ${wished ? 'active' : ''}`} onClick={() => toggleWishlist(product)} aria-label={t('nav.wishlist')}>
          <i className={`fa-${wished ? 'solid' : 'regular'} fa-heart`} />
        </button>
      </div>
      <div className="product-body">
        <span className="product-brand">{product.brand}</span>
        <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
        <Rating value={product.rating} count={product.reviews} />
        <div className="price">
          <strong>{formatPrice(product.price)}</strong>
          {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
        </div>
        <button className="add-btn" onClick={() => addToCart(product)} disabled={product.stock < 1}>
          <i className="fa-solid fa-basket-shopping" /> {t('common.addToCart')}
        </button>
      </div>
    </div>
  );
}
