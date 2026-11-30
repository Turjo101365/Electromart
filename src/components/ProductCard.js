import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { discountPercent, formatPrice } from '../data/products';
import Rating from './Rating';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWished } = useShop();
  const off = discountPercent(product);
  const wished = isWished(product.id);

  return (
    <div className="product-card">
      <div className="product-media">
        <Link to={`/product/${product.id}`}>
          <img src={product.images[0]} alt={product.name} loading="lazy" />
        </Link>
        <div className="product-tags">
          {product.badge && <span className={`tag tag-${product.badge.toLowerCase().replace(' ', '-')}`}>{product.badge}</span>}
          {off > 0 && <span className="tag tag-off">-{off}%</span>}
        </div>
        <button
          className={`wish-btn ${wished ? 'active' : ''}`}
          onClick={() => toggleWishlist(product)}
          aria-label="Toggle wishlist"
        >
          <i className={`fa-${wished ? 'solid' : 'regular'} fa-heart`} />
        </button>
      </div>
      <div className="product-body">
        <span className="product-brand">{product.brand}</span>
        <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
        <Rating value={product.rating} count={product.reviews} />
        <div className="product-foot">
          <div className="price">
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
          </div>
          <button className="add-btn" onClick={() => addToCart(product)} aria-label="Add to cart">
            <i className="fa-solid fa-cart-plus" />
          </button>
        </div>
      </div>
    </div>
  );
}
