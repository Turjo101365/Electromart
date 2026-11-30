import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { categories, formatPrice, products } from '../data/products';

export default function Category() {
  return (
    <>
      <PageHeader title="Shop by Category" subtitle="Find exactly what you need from our carefully curated collections." />
      <section className="section section-tight">
        <div className="container category-list">
          {categories.map(c => {
            const items = products.filter(p => p.category === c.slug);
            const from = Math.min(...items.map(p => p.price));
            return (
              <Link key={c.slug} to={`/products?category=${c.slug}`} className="category-tile">
                <img src={c.image} alt={c.name} loading="lazy" />
                <div className="category-tile-overlay">
                  <span className="cat-icon"><i className={`fa-solid ${c.icon}`} /></span>
                  <h3>{c.name}</h3>
                  <p>{items.length} products · from {formatPrice(from)}</p>
                  <span className="link-arrow light">Shop now <i className="fa-solid fa-arrow-right" /></span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
