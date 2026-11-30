import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';

export default function Cart() {
  const { cartItems, updateQty, removeFromCart, subtotal, rules, notify } = useShop();
  const { t, num, formatPrice } = useLang();
  const [coupon, setCoupon] = useState('');
  const navigate = useNavigate();
  const remaining = rules.freeOver - subtotal;
  const free = remaining <= 0;

  if (!cartItems.length) {
    return (
      <>
        <PageHeader title={t('cart.title')} />
        <section className="band band-cream">
          <div className="container empty-state">
            <i className="fa-solid fa-basket-shopping" />
            <h3>{t('cart.empty')}</h3>
            <p>{t('cart.emptySub')}</p>
            <Link to="/products" className="btn btn-primary">{t('cart.start')}</Link>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHeader title={t('cart.title')} subtitle={t('cart.items', { n: cartItems.length })} />
      <section className="band band-cream">
        <div className="container cart-layout">
          <div className="card cart-items">
            {free ? (
              <div className="ship-progress done"><i className="fa-solid fa-truck-fast" /> {t('cart.unlocked')}</div>
            ) : (
              <div className="ship-progress">
                <p>{t('cart.more', { amount: formatPrice(remaining) })}</p>
                <div className="bar"><span style={{ width: `${(subtotal / rules.freeOver) * 100}%` }} /></div>
              </div>
            )}
            {cartItems.map(item => (
              <div className="cart-row" key={item.id}>
                <Link to={`/product/${item.id}`} className="cart-thumb"><img src={item.images[0]} alt={item.name} /></Link>
                <div className="cart-info">
                  <small className="product-brand">{item.brand}</small>
                  <Link to={`/product/${item.id}`}><strong>{item.name}</strong></Link>
                  <span className="muted">{t('cart.each', { price: formatPrice(item.price) })}</span>
                </div>
                <div className="qty">
                  <button onClick={() => updateQty(item.id, item.qty - 1)} aria-label="-">−</button>
                  <span>{num(item.qty)}</span>
                  <button onClick={() => updateQty(item.id, Math.min(item.stock, item.qty + 1))} aria-label="+">+</button>
                </div>
                <strong className="cart-line">{formatPrice(item.price * item.qty)}</strong>
                <button className="remove" onClick={() => removeFromCart(item.id)} aria-label="Remove">
                  <i className="fa-regular fa-trash-can" />
                </button>
              </div>
            ))}
            <Link to="/products" className="link-arrow"><i className="fa-solid fa-arrow-left" /> {t('cart.continue')}</Link>
          </div>

          <aside className="card summary">
            <h3>{t('cart.summary')}</h3>
            <div className="sum-row"><span>{t('common.subtotal')}</span><span>{formatPrice(subtotal)}</span></div>
            <div className="sum-row"><span>{t('common.delivery')}</span><span>{free ? t('common.free') : t('cart.deliveryCalc')}</span></div>
            <form
              className="coupon-form"
              onSubmit={e => {
                e.preventDefault();
                if (coupon.trim()) notify(t('cart.couponNote', { code: coupon.trim().toUpperCase() }), 'info');
              }}
            >
              <input placeholder={t('cart.coupon')} value={coupon} onChange={e => setCoupon(e.target.value)} />
              <button className="btn btn-outline btn-sm" type="submit">{t('cart.apply')}</button>
            </form>
            <div className="sum-row total"><span>{t('common.total')}</span><span>{formatPrice(subtotal)}</span></div>
            <button className="btn btn-primary btn-lg btn-block" onClick={() => navigate('/checkout')}>
              {t('cart.checkout')} <i className="fa-solid fa-arrow-right" />
            </button>
            <div className="secure-note"><i className="fa-solid fa-lock" /> {t('cart.secure')}</div>
          </aside>
        </div>
      </section>
    </>
  );
}
