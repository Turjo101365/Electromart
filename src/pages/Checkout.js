import React, { useRef, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';

const payments = [
  { key: 'cod', label: 'co.cod', icon: 'fa-money-bill-wave', value: 'Cash on Delivery' },
  { key: 'bkash', label: null, name: 'bKash', icon: 'fa-mobile-screen', value: 'bKash' },
  { key: 'nagad', label: null, name: 'Nagad', icon: 'fa-mobile-screen', value: 'Nagad' },
  { key: 'card', label: 'co.card', icon: 'fa-credit-card', value: 'Card' },
];

export default function Checkout() {
  const { cartItems, subtotal, shippingFor, placeOrder, user, notify } = useShop();
  const { t, formatPrice, num } = useLang();
  const navigate = useNavigate();
  const placing = useRef(false);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: user?.city || 'Dhaka',
    area: !user?.city || user.city.toLowerCase() === 'dhaka' ? 'inside' : 'outside',
    note: '',
    payment: 'cod',
  });

  if (!cartItems.length && !placing.current) return <Navigate to="/cart" replace />;

  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const shipping = shippingFor(form.area);
  const method = payments.find(p => p.key === form.payment);
  const methodName = m => (m.label ? t(m.label) : m.name);

  const submit = async e => {
    e.preventDefault();
    setBusy(true);
    placing.current = true;
    try {
      const { payment, ...customer } = form;
      const order = await placeOrder({ customer, payment: method.value });
      navigate(`/order-success/${order.id}`);
    } catch (err) {
      placing.current = false;
      notify(err.network ? t('common.serverDown') : err.message, 'info');
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader title={t('co.title')} crumbs={[{ label: t('cart.title'), to: '/cart' }, { label: t('co.title') }]} />
      <section className="band band-cream">
        <form className="container cart-layout" onSubmit={submit}>
          <div className="checkout-main">
            {!user && (
              <div className="notice">
                <i className="fa-regular fa-user" /> {t('co.haveAccount')} <Link to="/login" state={{ from: '/checkout' }}>{t('nav.signin')}</Link> {t('co.signinFaster')}
              </div>
            )}
            <div className="card">
              <h3 className="card-title"><span className="step">{num(1)}</span> {t('co.shipping')}</h3>
              <div className="form-grid">
                <label>{t('co.name')}<input name="name" required value={form.name} onChange={change} /></label>
                <label>{t('co.phone')}<input name="phone" required value={form.phone} onChange={change} placeholder="01XXXXXXXXX" pattern="[0-9+\-\s]{11,16}" /></label>
                <label className="span-2">{t('co.email')}<input type="email" name="email" required value={form.email} onChange={change} placeholder="you@example.com" /></label>
                <div className="span-2 area-pick">
                  <span>{t('co.area')}</span>
                  <div>
                    {['inside', 'outside'].map(a => (
                      <label key={a} className={`pay-option ${form.area === a ? 'active' : ''}`}>
                        <input type="radio" name="area" value={a} checked={form.area === a} onChange={change} />
                        <i className={`fa-solid ${a === 'inside' ? 'fa-house' : 'fa-truck'}`} />
                        <span>{t(`popup.${a}`)}</span>
                        <b>{formatPrice(shippingFor(a))}</b>
                      </label>
                    ))}
                  </div>
                </div>
                <label>{t('co.city')}<input name="city" required value={form.city} onChange={change} /></label>
                <label>{t('co.address')}<input name="address" required value={form.address} onChange={change} placeholder={t('co.addressPh')} /></label>
                <label className="span-2">{t('co.note')}<input name="note" value={form.note} onChange={change} placeholder={t('co.notePh')} /></label>
              </div>
            </div>

            <div className="card">
              <h3 className="card-title"><span className="step">{num(2)}</span> {t('co.payment')}</h3>
              <div className="pay-options">
                {payments.map(p => (
                  <label key={p.key} className={`pay-option ${form.payment === p.key ? 'active' : ''}`}>
                    <input type="radio" name="payment" value={p.key} checked={form.payment === p.key} onChange={change} />
                    <i className={`fa-solid ${p.icon}`} />
                    <span>{methodName(p)}</span>
                  </label>
                ))}
              </div>
              {form.payment !== 'cod' && <p className="muted small">{t('co.redirect', { method: methodName(method) })}</p>}
            </div>
          </div>

          <aside className="card summary">
            <h3>{t('co.yourOrder')}</h3>
            <div className="mini-items">
              {cartItems.map(i => (
                <div className="mini-item" key={i.id}>
                  <div className="mini-thumb"><img src={i.images[0]} alt={i.name} /><span>{num(i.qty)}</span></div>
                  <span>{i.name}</span>
                  <strong>{formatPrice(i.price * i.qty)}</strong>
                </div>
              ))}
            </div>
            <div className="sum-row"><span>{t('common.subtotal')}</span><span>{formatPrice(subtotal)}</span></div>
            <div className="sum-row"><span>{t('common.delivery')}</span><span>{shipping ? formatPrice(shipping) : t('common.free')}</span></div>
            <div className="sum-row total"><span>{t('common.total')}</span><span>{formatPrice(subtotal + shipping)}</span></div>
            <button className="btn btn-primary btn-lg btn-block" type="submit" disabled={busy}>
              <i className="fa-solid fa-lock" /> {busy ? t('co.placing') : t('co.place')}
            </button>
            <p className="muted small center">{t('co.agree')}</p>
          </aside>
        </form>
      </section>
    </>
  );
}
