import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Countdown from '../components/Countdown';
import { brands, categories, dealImage, heroImage, products } from '../data/products';

const perks = [
  { icon: 'fa-truck-fast', title: 'Fast Delivery', text: 'Same-day in Dhaka, 2–3 days nationwide' },
  { icon: 'fa-shield-halved', title: 'Official Warranty', text: '100% genuine products with warranty' },
  { icon: 'fa-rotate-left', title: '7-Day Returns', text: 'Hassle-free returns and replacements' },
  { icon: 'fa-headset', title: '24/7 Support', text: 'Real people, ready to help anytime' },
];

const testimonials = [
  { name: 'Tanvir Ahmed', role: 'Software Engineer, Dhaka', text: 'Ordered a MacBook Air in the morning and it arrived the same evening — sealed box, official warranty. Best experience I have had buying electronics online.', rating: 5 },
  { name: 'Nusrat Jahan', role: 'Content Creator, Chattogram', text: 'The Sony headphones were cheaper than anywhere else and support helped me pick the right camera too. Very professional team.', rating: 5 },
  { name: 'Rafiq Hasan', role: 'Student, Sylhet', text: 'Paid with bKash, tracked my PS5 the whole way and got it in two days. Packaging was excellent. Will definitely order again.', rating: 5 },
];

const tabs = [
  { key: 'featured', label: 'Featured', filter: p => p.featured },
  { key: 'new', label: 'New Arrivals', filter: p => p.badge === 'New' || p.id > 18 },
  { key: 'top', label: 'Top Rated', filter: p => p.rating >= 4.8 },
];

export default function HomePage() {
  const [tab, setTab] = useState('featured');
  const [slide, setSlide] = useState(0);
  const shown = products.filter(tabs.find(t => t.key === tab).filter).slice(0, 8);
  const deals = products.filter(p => p.oldPrice).sort((a, b) => b.oldPrice - b.price - (a.oldPrice - a.price)).slice(0, 4);

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-glow" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow"><i className="fa-solid fa-bolt" /> New season. New tech.</span>
            <h1>
              Power up your life with <span className="grad">premium electronics</span>
            </h1>
            <p>
              Genuine smartphones, laptops, audio and gaming gear from the world's top brands — delivered fast across Bangladesh with official warranty.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary btn-lg">Shop Now <i className="fa-solid fa-arrow-right" /></Link>
              <Link to="/deals" className="btn btn-ghost btn-lg"><i className="fa-solid fa-fire" /> View Deals</Link>
            </div>
            <div className="hero-stats">
              <div><strong>50K+</strong><span>Happy customers</span></div>
              <div><strong>2,000+</strong><span>Products</span></div>
              <div><strong>4.9<i className="fa-solid fa-star" /></strong><span>Average rating</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-img">
              <img src={heroImage} alt="Latest gadgets on a desk" />
            </div>
            <div className="float-card fc-1">
              <i className="fa-solid fa-shield-halved" />
              <div><strong>Official Warranty</strong><small>On every product</small></div>
            </div>
            <div className="float-card fc-2">
              <i className="fa-solid fa-tag" />
              <div><strong>Up to 30% Off</strong><small>Flash sale live now</small></div>
            </div>
          </div>
        </div>
      </section>

      {/* PERKS */}
      <section className="perks">
        <div className="container perks-grid">
          {perks.map(p => (
            <div className="perk" key={p.title}>
              <i className={`fa-solid ${p.icon}`} />
              <div>
                <strong>{p.title}</strong>
                <span>{p.text}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">Browse</span>
              <h2>Shop by Category</h2>
            </div>
            <Link to="/categories" className="link-arrow">All categories <i className="fa-solid fa-arrow-right" /></Link>
          </div>
          <div className="cat-grid">
            {categories.map(c => (
              <Link key={c.slug} to={`/products?category=${c.slug}`} className="cat-card">
                <div className="cat-img"><img src={c.image} alt={c.name} loading="lazy" /></div>
                <div className="cat-info">
                  <i className={`fa-solid ${c.icon}`} />
                  <strong>{c.name}</strong>
                  <small>{products.filter(p => p.category === c.slug).length} products</small>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">Handpicked</span>
              <h2>Trending Products</h2>
            </div>
            <div className="tabs">
              {tabs.map(t => (
                <button key={t.key} className={tab === t.key ? 'active' : ''} onClick={() => setTab(t.key)}>{t.label}</button>
              ))}
            </div>
          </div>
          <div className="product-grid">
            {shown.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
          <div className="center-row">
            <Link to="/products" className="btn btn-outline">View all products <i className="fa-solid fa-arrow-right" /></Link>
          </div>
        </div>
      </section>

      {/* PROMO BANNER */}
      <section className="section">
        <div className="container">
          <div className="promo-banner" style={{ backgroundImage: `url(${dealImage})` }}>
            <div className="promo-content">
              <span className="eyebrow"><i className="fa-solid fa-fire" /> Limited time</span>
              <h2>Mega Flash Sale</h2>
              <p>Save up to 30% on top phones, laptops and audio gear. Ends soon — don't miss out.</p>
              <Countdown />
              <Link to="/deals" className="btn btn-primary btn-lg">Grab the Deals <i className="fa-solid fa-arrow-right" /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* DEALS */}
      <section className="section section-tight">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">Save big</span>
              <h2>Deals of the Day</h2>
            </div>
            <Link to="/deals" className="link-arrow">See all deals <i className="fa-solid fa-arrow-right" /></Link>
          </div>
          <div className="product-grid">
            {deals.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section className="brands">
        <div className="container">
          <p>Official partner of the world's leading brands</p>
        </div>
        <div className="marquee">
          <div className="marquee-track">
            {[...brands, ...brands].map((b, i) => <span key={i}>{b}</span>)}
          </div>
        </div>
      </section>

      {/* WHY US + TESTIMONIALS */}
      <section className="section">
        <div className="container why-grid">
          <div>
            <span className="kicker">Why ElectroMart700</span>
            <h2>Tech shopping, the way it should be</h2>
            <p className="muted">
              Since 2018 we have helped over 50,000 customers find the right gadget at the right price. Every product is sourced from
              authorised distributors, inspected before dispatch and backed by our friendly support team.
            </p>
            <ul className="checklist">
              <li><i className="fa-solid fa-circle-check" /> 100% authentic, sealed-box products</li>
              <li><i className="fa-solid fa-circle-check" /> EMI available on 12 partner banks</li>
              <li><i className="fa-solid fa-circle-check" /> Cash on delivery, bKash, Nagad & cards</li>
              <li><i className="fa-solid fa-circle-check" /> Expert advice before you buy</li>
            </ul>
            <Link to="/about" className="btn btn-dark">Learn more about us</Link>
          </div>
          <div className="testimonial-box">
            <i className="fa-solid fa-quote-left quote-mark" />
            {testimonials.map((t, i) => (
              <div key={t.name} className={`testimonial ${i === slide ? 'active' : ''}`}>
                <div className="stars">{Array.from({ length: t.rating }).map((_, k) => <i key={k} className="fa-solid fa-star" />)}</div>
                <p>"{t.text}"</p>
                <div className="t-author">
                  <span className="avatar lg">{t.name.charAt(0)}</span>
                  <div><strong>{t.name}</strong><small>{t.role}</small></div>
                </div>
              </div>
            ))}
            <div className="dots">
              {testimonials.map((t, i) => (
                <button key={t.name} className={i === slide ? 'active' : ''} onClick={() => setSlide(i)} aria-label={`Show review ${i + 1}`} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
