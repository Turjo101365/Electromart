import React, { useRef, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useShop } from '../context/ShopContext';
import { formatPrice } from '../data/products';

const payments = [
  { key: 'cod', label: 'Cash on Delivery', icon: 'fa-money-bill-wave' },
  { key: 'bkash', label: 'bKash', icon: 'fa-mobile-screen' },
  { key: 'nagad', label: 'Nagad', icon: 'fa-mobile-screen' },
  { key: 'card', label: 'Credit / Debit Card', icon: 'fa-credit-card' },
];

const cities = ['Dhaka', 'Chattogram', 'Sylhet', 'Rajshahi', 'Khulna', 'Barishal', 'Rangpur', 'Mymensingh'];

export default function Checkout() {
  const { cartItems, subtotal, shipping, placeOrder, user } = useShop();
  const navigate = useNavigate();
  const placing = useRef(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: user?.city || 'Dhaka',
    note: '',
    payment: 'cod',
  });

  if (!cartItems.length && !placing.current) return <Navigate to="/cart" replace />;

  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = e => {
    e.preventDefault();
    placing.current = true;
    const order = placeOrder({ customer: form, payment: payments.find(p => p.key === form.payment).label });
    navigate(`/order-success/${order.id}`);
  };

  return (
    <>
      <PageHeader title="Checkout" crumbs={[{ label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />
      <section className="section section-tight">
        <form className="container cart-layout" onSubmit={submit}>
          <div className="checkout-main">
            {!user && (
              <div className="notice">
                <i className="fa-regular fa-user" /> Have an account? <Link to="/login">Sign in</Link> for faster checkout.
              </div>
            )}
            <div className="card">
              <h3 className="card-title"><span className="step">1</span> Shipping details</h3>
              <div className="form-grid">
                <label>Full name<input name="name" required value={form.name} onChange={change} placeholder="Your full name" /></label>
                <label>Phone<input name="phone" required value={form.phone} onChange={change} placeholder="01XXXXXXXXX" pattern="[0-9+\-\s]{11,16}" /></label>
                <label className="span-2">Email<input type="email" name="email" required value={form.email} onChange={change} placeholder="you@example.com" /></label>
                <label className="span-2">Address<input name="address" required value={form.address} onChange={change} placeholder="House, road, area" /></label>
                <label>City
                  <select name="city" value={form.city} onChange={change}>
                    {cities.map(c => <option key={c}>{c}</option>)}
                  </select>
                </label>
                <label>Order note (optional)<input name="note" value={form.note} onChange={change} placeholder="Delivery instructions" /></label>
              </div>
            </div>

            <div className="card">
              <h3 className="card-title"><span className="step">2</span> Payment method</h3>
              <div className="pay-options">
                {payments.map(p => (
                  <label key={p.key} className={`pay-option ${form.payment === p.key ? 'active' : ''}`}>
                    <input type="radio" name="payment" value={p.key} checked={form.payment === p.key} onChange={change} />
                    <i className={`fa-solid ${p.icon}`} />
                    <span>{p.label}</span>
                  </label>
                ))}
              </div>
              {form.payment !== 'cod' && (
                <p className="muted small">You'll be redirected to complete the {payments.find(p => p.key === form.payment).label} payment securely after placing the order.</p>
              )}
            </div>
          </div>

          <aside className="card summary">
            <h3>Your Order</h3>
            <div className="mini-items">
              {cartItems.map(i => (
                <div className="mini-item" key={i.id}>
                  <div className="mini-thumb"><img src={i.images[0]} alt={i.name} /><span>{i.qty}</span></div>
                  <span>{i.name}</span>
                  <strong>{formatPrice(i.price * i.qty)}</strong>
                </div>
              ))}
            </div>
            <div className="sum-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="sum-row"><span>Delivery</span><span>{shipping ? formatPrice(shipping) : 'Free'}</span></div>
            <div className="sum-row total"><span>Total</span><span>{formatPrice(subtotal + shipping)}</span></div>
            <button className="btn btn-primary btn-lg btn-block" type="submit">
              <i className="fa-solid fa-lock" /> Place Order
            </button>
            <p className="muted small center">By placing your order you agree to our <Link to="/terms">Terms</Link> and <Link to="/privacy">Privacy Policy</Link>.</p>
          </aside>
        </form>
      </section>
    </>
  );
}
