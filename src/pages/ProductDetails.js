import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ProductCard from '../components/ProductCard';
import Rating from '../components/Rating';
import { useShop } from '../context/ShopContext';
import { discountPercent, formatPrice, getCategory, getProduct, products } from '../data/products';
import NotFound from './NotFound';

const sampleReviews = [
  { name: 'Sadia R.', rating: 5, date: '2 weeks ago', text: 'Exactly as described. Delivered in a sealed box with the official warranty card. Very happy!' },
  { name: 'Imran K.', rating: 5, date: '1 month ago', text: 'Great price compared to other shops and super fast delivery inside Dhaka.' },
  { name: 'Mahmud H.', rating: 4, date: '1 month ago', text: 'Excellent product. Packaging could be a bit better, but customer support was very helpful.' },
];

export default function ProductDetails() {
  const { id } = useParams();
  const product = getProduct(id);
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWished } = useShop();
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('description');

  useEffect(() => {
    setActive(0);
    setQty(1);
    setTab('description');
  }, [id]);

  if (!product) return <NotFound />;

  const cat = getCategory(product.category);
  const off = discountPercent(product);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const wished = isWished(product.id);

  return (
    <>
      <PageHeader
        title={product.name}
        crumbs={[{ label: 'Shop', to: '/products' }, { label: cat.name, to: `/products?category=${cat.slug}` }, { label: product.name }]}
      />
      <section className="section section-tight">
        <div className="container pd-grid">
          <div className="pd-gallery">
            <div className="pd-main-img">
              {off > 0 && <span className="tag tag-off">-{off}%</span>}
              <img src={product.images[active]} alt={product.name} />
            </div>
            {product.images.length > 1 && (
              <div className="pd-thumbs">
                {product.images.map((src, i) => (
                  <button key={src} className={i === active ? 'active' : ''} onClick={() => setActive(i)}>
                    <img src={src} alt={`${product.name} view ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pd-info">
            <span className="product-brand">{product.brand}</span>
            <h2>{product.name}</h2>
            <div className="pd-meta">
              <Rating value={product.rating} count={product.reviews} />
              <span className={`stock ${product.stock < 8 ? 'low' : ''}`}>
                <i className="fa-solid fa-circle" /> {product.stock < 8 ? `Only ${product.stock} left` : 'In stock'}
              </span>
            </div>
            <div className="pd-price">
              <strong>{formatPrice(product.price)}</strong>
              {product.oldPrice && (
                <>
                  <s>{formatPrice(product.oldPrice)}</s>
                  <span className="save">Save {formatPrice(product.oldPrice - product.price)}</span>
                </>
              )}
            </div>
            <p className="pd-desc">{product.description}</p>

            <ul className="pd-highlights">
              {Object.entries(product.specs).slice(0, 4).map(([k, v]) => (
                <li key={k}><span>{k}</span><strong>{v}</strong></li>
              ))}
            </ul>

            <div className="pd-actions">
              <div className="qty">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Decrease">−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} aria-label="Increase">+</button>
              </div>
              <button className="btn btn-primary btn-lg" onClick={() => addToCart(product, qty)}>
                <i className="fa-solid fa-cart-plus" /> Add to Cart
              </button>
              <button
                className="btn btn-dark btn-lg"
                onClick={() => {
                  addToCart(product, qty);
                  navigate('/checkout');
                }}
              >
                Buy Now
              </button>
              <button className={`icon-btn outline ${wished ? 'wished' : ''}`} onClick={() => toggleWishlist(product)} aria-label="Wishlist">
                <i className={`fa-${wished ? 'solid' : 'regular'} fa-heart`} />
              </button>
            </div>

            <div className="pd-assurance">
              <div><i className="fa-solid fa-truck-fast" /> Free delivery over ৳5,000</div>
              <div><i className="fa-solid fa-shield-halved" /> 1 year official warranty</div>
              <div><i className="fa-solid fa-rotate-left" /> 7-day easy returns</div>
              <div><i className="fa-solid fa-credit-card" /> EMI from {formatPrice(Math.round(product.price / 12))}/mo</div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="pd-tabs">
            <div className="tabs">
              {['description', 'specifications', 'reviews'].map(t => (
                <button key={t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                  {t === 'reviews' && ` (${product.reviews})`}
                </button>
              ))}
            </div>
            <div className="pd-tab-body">
              {tab === 'description' && (
                <div className="prose">
                  <p>{product.description}</p>
                  <p>
                    Every {product.brand} product sold by ElectroMart700 is sourced from authorised distributors and comes in its original sealed
                    packaging. We inspect each order before dispatch and include the official warranty card, so you can buy with complete confidence.
                  </p>
                  <h4>What's in the box</h4>
                  <ul>
                    <li>{product.name}</li>
                    <li>Quick start guide & warranty card</li>
                    <li>Charging / connection cable (where applicable)</li>
                  </ul>
                </div>
              )}
              {tab === 'specifications' && (
                <table className="spec-table">
                  <tbody>
                    <tr><th>Brand</th><td>{product.brand}</td></tr>
                    <tr><th>Category</th><td>{cat.name}</td></tr>
                    {Object.entries(product.specs).map(([k, v]) => (
                      <tr key={k}><th>{k}</th><td>{v}</td></tr>
                    ))}
                    <tr><th>Warranty</th><td>1 year official</td></tr>
                  </tbody>
                </table>
              )}
              {tab === 'reviews' && (
                <div className="reviews">
                  <div className="review-summary">
                    <strong>{product.rating.toFixed(1)}</strong>
                    <Rating value={product.rating} />
                    <span>Based on {product.reviews} reviews</span>
                  </div>
                  <div className="review-list">
                    {sampleReviews.map(r => (
                      <div className="review" key={r.name}>
                        <div className="review-head">
                          <span className="avatar">{r.name.charAt(0)}</span>
                          <div>
                            <strong>{r.name}</strong> <small className="verified"><i className="fa-solid fa-circle-check" /> Verified buyer</small>
                            <Rating value={r.rating} />
                          </div>
                          <small className="muted">{r.date}</small>
                        </div>
                        <p>{r.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="kicker">You may also like</span>
                <h2>Related Products</h2>
              </div>
              <Link to={`/products?category=${cat.slug}`} className="link-arrow">More in {cat.name} <i className="fa-solid fa-arrow-right" /></Link>
            </div>
            <div className="product-grid">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
