import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { FREE_SHIPPING_MIN, useShop } from '../context/ShopContext';
import { formatPrice } from '../data/products';

export default function Cart() {
  const { cartItems, updateQty, removeFromCart, subtotal, shipping, notify } = useShop();
  const [coupon, setCoupon] = useState('');
  const navigate = useNavigate();
  const remaining = FREE_SHIPPING_MIN - subtotal;

  if (!cartItems.length) {
    return (
      <>
        <PageHeader title="Shopping Cart" />
        <section className="section">
          <div className="container empty-state">
            <i className="fa-solid fa-bag-shopping" />
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added anything yet. Explore our latest products.</p>
            <Link to="/products" className="btn btn-primary">Start Shopping</Link>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHeader title="Shopping Cart" subtitle={`${cartItems.length} item${cartItems.length > 1 ? 's' : ''} in your cart`} />
      <section className="section section-tight">
        <div className="container cart-layout">
          <div className="card cart-items">
            {remaining > 0 ? (
              <div className="ship-progress">
                <p>Add <strong>{formatPrice(remaining)}</strong> more for <strong>free delivery</strong></p>
                <div className="bar"><span style={{ width: `${(subtotal / FREE_SHIPPING_MIN) * 100}%` }} /></div>
              </div>
            ) : (
              <div className="ship-progress done"><i className="fa-solid fa-truck-fast" /> You've unlocked <strong>free delivery!</strong></div>
            )}
            {cartItems.map(item => (
              <div className="cart-row" key={item.id}>
                <Link to={`/product/${item.id}`} className="cart-thumb"><img src={item.images[0]} alt={item.name} /></Link>
                <div className="cart-info">
                  <small className="product-brand">{item.brand}</small>
                  <Link to={`/product/${item.id}`}><strong>{item.name}</strong></Link>
                  <span className="muted">{formatPrice(item.price)} each</span>
                </div>
                <div className="qty">
                  <button onClick={() => updateQty(item.id, item.qty - 1)} aria-label="Decrease">−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, Math.min(item.stock, item.qty + 1))} aria-label="Increase">+</button>
                </div>
                <strong className="cart-line">{formatPrice(item.price * item.qty)}</strong>
                <button className="remove" onClick={() => removeFromCart(item.id)} aria-label="Remove item">
                  <i className="fa-regular fa-trash-can" />
                </button>
              </div>
            ))}
            <Link to="/products" className="link-arrow"><i className="fa-solid fa-arrow-left" /> Continue shopping</Link>
          </div>

          <aside className="card summary">
            <h3>Order Summary</h3>
            <div className="sum-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="sum-row"><span>Delivery</span><span>{shipping ? formatPrice(shipping) : 'Free'}</span></div>
            <form
              className="coupon-form"
              onSubmit={e => {
                e.preventDefault();
                notify(coupon ? `Coupon "${coupon.toUpperCase()}" will be applied at checkout` : 'Enter a coupon code', 'info');
              }}
            >
              <input placeholder="Coupon code" value={coupon} onChange={e => setCoupon(e.target.value)} />
              <button className="btn btn-outline btn-sm" type="submit">Apply</button>
            </form>
            <div className="sum-row total"><span>Total</span><span>{formatPrice(subtotal + shipping)}</span></div>
            <button className="btn btn-primary btn-lg btn-block" onClick={() => navigate('/checkout')}>
              Proceed to Checkout <i className="fa-solid fa-arrow-right" />
            </button>
            <div className="secure-note"><i className="fa-solid fa-lock" /> Secure checkout · bKash · Nagad · Cards · COD</div>
          </aside>
        </div>
      </section>
    </>
  );
}
