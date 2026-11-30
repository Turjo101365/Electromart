import React from 'react';
import { Link } from 'react-router-dom';
import Countdown from '../components/Countdown';
import ProductCard from '../components/ProductCard';
import { discountPercent, products } from '../data/products';

const coupons = [
  { code: 'WELCOME10', text: '10% off your first order', note: 'Max ৳2,000' },
  { code: 'FREESHIP', text: 'Free delivery on any order', note: 'This week only' },
  { code: 'BKASH500', text: '৳500 off with bKash', note: 'Min. order ৳10,000' },
];

export default function Deals() {
  const deals = products.filter(p => p.oldPrice).sort((a, b) => discountPercent(b) - discountPercent(a));

  const copy = code => {
    try {
      navigator.clipboard.writeText(code);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <>
      <section className="deals-hero">
        <div className="container">
          <span className="eyebrow"><i className="fa-solid fa-bolt" /> Flash Sale</span>
          <h1>Today's Hottest Deals</h1>
          <p>Unbeatable prices on genuine electronics. New deals every day — prices reset at midnight.</p>
          <Countdown />
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="coupon-row">
            {coupons.map(c => (
              <div className="coupon" key={c.code}>
                <div>
                  <strong>{c.text}</strong>
                  <small>{c.note}</small>
                </div>
                <button onClick={() => copy(c.code)} title="Copy code">
                  {c.code} <i className="fa-regular fa-copy" />
                </button>
              </div>
            ))}
          </div>

          <div className="section-head">
            <div>
              <span className="kicker">{deals.length} deals live</span>
              <h2>Biggest Discounts</h2>
            </div>
            <Link to="/products?sale=1" className="link-arrow">Filter in shop <i className="fa-solid fa-arrow-right" /></Link>
          </div>
          <div className="product-grid">
            {deals.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>
    </>
  );
}
