import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ProductCard from '../components/ProductCard';
import { useShop } from '../context/ShopContext';
import { getProduct } from '../data/products';

export default function Wishlist() {
  const { wishlist, addToCart } = useShop();
  const items = wishlist.map(getProduct).filter(Boolean);

  return (
    <>
      <PageHeader title="My Wishlist" subtitle={items.length ? `${items.length} saved item${items.length > 1 ? 's' : ''}` : undefined} />
      <section className="section section-tight">
        <div className="container">
          {items.length ? (
            <>
              <div className="wish-toolbar">
                <button className="btn btn-primary" onClick={() => items.forEach(p => addToCart(p))}>
                  <i className="fa-solid fa-cart-plus" /> Add all to cart
                </button>
              </div>
              <div className="product-grid">
                {items.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <i className="fa-regular fa-heart" />
              <h3>Your wishlist is empty</h3>
              <p>Tap the heart on any product to save it for later.</p>
              <Link to="/products" className="btn btn-primary">Discover Products</Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
