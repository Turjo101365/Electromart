import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ProductCarousel from '../components/ProductCarousel';
import Rating from '../components/Rating';
import SectionHead from '../components/SectionHead';
import { useShop } from '../context/ShopContext';
import { sampleReviews } from '../i18n/content';
import { useLang } from '../i18n/LanguageContext';
import { discountPercent } from '../data/products';
import NotFound from './NotFound';

export default function ProductDetails() {
  const { id } = useParams();
  const { products, getProduct, getCategory, addToCart, toggleWishlist, isWished, rules } = useShop();
  const { t, pick, num, formatPrice, lang } = useLang();
  const product = getProduct(id);
  const navigate = useNavigate();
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
  const catName = pick(cat?.name) || '';
  const off = discountPercent(product);
  const related = products.filter(p => p.category === product.category && p.id !== product.id);
  const wished = isWished(product.id);

  return (
    <>
      <PageHeader
        title={product.name}
        crumbs={[{ label: t('nav.shop'), to: '/products' }, { label: catName, to: `/products?category=${product.category}` }, { label: product.name }]}
      />
      <section className="band band-cream">
        <div className="container pd-grid">
          <div className="pd-gallery">
            <div className="pd-main-img">
              {off > 0 && <span className="tag tag-off">-{num(off)}%</span>}
              <img src={product.images[active]} alt={product.name} />
            </div>
            {product.images.length > 1 && (
              <div className="pd-thumbs">
                {product.images.map((src, i) => (
                  <button key={src} className={i === active ? 'active' : ''} onClick={() => setActive(i)}>
                    <img src={src} alt={`${product.name} ${i + 1}`} />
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
                <i className="fa-solid fa-circle" /> {product.stock < 8 ? t('common.onlyLeft', { n: product.stock }) : t('common.inStock')}
              </span>
            </div>
            <div className="pd-price">
              <strong>{formatPrice(product.price)}</strong>
              {product.oldPrice && (
                <>
                  <s>{formatPrice(product.oldPrice)}</s>
                  <span className="save">{t('common.save', { amount: formatPrice(product.oldPrice - product.price) })}</span>
                </>
              )}
            </div>
            <p className="pd-desc">{pick(product.description)}</p>

            <ul className="pd-highlights">
              {Object.entries(product.specs).slice(0, 4).map(([k, v]) => (
                <li key={k}><span>{k}</span><strong>{v}</strong></li>
              ))}
            </ul>

            <div className="pd-actions">
              <div className="qty">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="-">−</button>
                <span>{num(qty)}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} aria-label="+">+</button>
              </div>
              <button className="btn btn-primary btn-lg" onClick={() => addToCart(product, qty)} disabled={product.stock < 1}>
                <i className="fa-solid fa-basket-shopping" /> {t('common.addToCart')}
              </button>
              <button
                className="btn btn-gold btn-lg"
                disabled={product.stock < 1}
                onClick={() => {
                  addToCart(product, qty);
                  navigate('/checkout');
                }}
              >
                {t('common.buyNow')}
              </button>
              <button className={`icon-btn outline ${wished ? 'wished' : ''}`} onClick={() => toggleWishlist(product)} aria-label={t('nav.wishlist')}>
                <i className={`fa-${wished ? 'solid' : 'regular'} fa-heart`} />
              </button>
            </div>

            <div className="pd-assurance">
              <div><i className="fa-solid fa-truck-fast" /> {t('pd.freeDelivery', { amount: formatPrice(rules.freeOver) })}</div>
              <div><i className="fa-solid fa-shield-halved" /> {t('pd.warranty')}</div>
              <div><i className="fa-solid fa-rotate-left" /> {t('pd.returns')}</div>
              <div><i className="fa-solid fa-credit-card" /> {t('pd.emi', { amount: formatPrice(Math.round(product.price / 12)) })}</div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="pd-tabs">
            <div className="tabs">
              {['description', 'specifications', 'reviews'].map(k => (
                <button key={k} className={tab === k ? 'active' : ''} onClick={() => setTab(k)}>
                  {t(`pd.${k}`)}
                  {k === 'reviews' && ` (${num(product.reviews)})`}
                </button>
              ))}
            </div>
            <div className="pd-tab-body">
              {tab === 'description' && (
                <div className="prose">
                  <p>{pick(product.description)}</p>
                  <p>{t('pd.sealed', { brand: product.brand })}</p>
                  <h4>{t('pd.inBox')}</h4>
                  <ul>
                    <li>{product.name}</li>
                    <li>{t('pd.box2')}</li>
                    <li>{t('pd.box3')}</li>
                  </ul>
                </div>
              )}
              {tab === 'specifications' && (
                <table className="spec-table">
                  <tbody>
                    <tr><th>{t('pd.brand')}</th><td>{product.brand}</td></tr>
                    <tr><th>{t('shop.category')}</th><td>{catName}</td></tr>
                    {Object.entries(product.specs).map(([k, v]) => (
                      <tr key={k}><th>{k}</th><td>{v}</td></tr>
                    ))}
                    <tr><th>{t('pd.warrantyRow')}</th><td>{t('pd.warrantyVal')}</td></tr>
                  </tbody>
                </table>
              )}
              {tab === 'reviews' && (
                <div className="reviews">
                  <div className="review-summary">
                    <strong>{num(product.rating.toFixed(1))}</strong>
                    <Rating value={product.rating} />
                    <span>{t('pd.basedOn', { n: product.reviews })}</span>
                  </div>
                  <div className="review-list">
                    {sampleReviews[lang].map(r => (
                      <div className="review" key={r.name}>
                        <div className="review-head">
                          <span className="avatar">{r.name.charAt(0)}</span>
                          <div>
                            <strong>{r.name}</strong> <small className="verified"><i className="fa-solid fa-circle-check" /> {t('pd.verified')}</small>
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
        <section className="band band-maroon">
          <div className="container">
            <SectionHead title={t('pd.related')} subtitle={t('pd.mayLike')} to={`/products?category=${product.category}`} />
            <ProductCarousel products={related} />
          </div>
        </section>
      )}
    </>
  );
}
