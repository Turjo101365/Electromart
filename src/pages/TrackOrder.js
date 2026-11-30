import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useShop } from '../context/ShopContext';
import { formatPrice } from '../data/products';

const steps = [
  { label: 'Order placed', icon: 'fa-receipt' },
  { label: 'Processing', icon: 'fa-gears' },
  { label: 'Shipped', icon: 'fa-truck' },
  { label: 'Out for delivery', icon: 'fa-motorcycle' },
  { label: 'Delivered', icon: 'fa-house-circle-check' },
];

export default function TrackOrder() {
  const [params, setParams] = useSearchParams();
  const { orders } = useShop();
  const [input, setInput] = useState(params.get('id') || '');
  const id = (params.get('id') || '').replace('#', '').toUpperCase();
  const order = id && orders.find(o => o.id === id);

  // Demo progress: orders advance one step for every hour since they were placed.
  const progress = order ? Math.min(steps.length - 1, 1 + Math.floor((Date.now() - new Date(order.date)) / 3600000)) : 0;

  return (
    <>
      <PageHeader title="Track Your Order" subtitle="Enter your order ID to see real-time delivery status." />
      <section className="section section-tight">
        <div className="container narrow">
          <form
            className="card track-form"
            onSubmit={e => {
              e.preventDefault();
              setParams(input.trim() ? { id: input.trim() } : {});
            }}
          >
            <div className="input-icon">
              <i className="fa-solid fa-hashtag" />
              <input placeholder="Order ID, e.g. EM123456" value={input} onChange={e => setInput(e.target.value)} />
            </div>
            <button className="btn btn-primary" type="submit">Track</button>
          </form>

          {id && !order && (
            <div className="empty-state">
              <i className="fa-solid fa-box-open" />
              <h3>We couldn't find order #{id}</h3>
              <p>Please check the ID in your confirmation email, or <Link to="/contact" className="link">contact support</Link>.</p>
            </div>
          )}

          {order && (
            <div className="card">
              <div className="row-between">
                <div>
                  <h3>Order #{order.id}</h3>
                  <p className="muted small">Placed on {new Date(order.date).toLocaleString('en-GB')}</p>
                </div>
                <strong className="big-price">{formatPrice(order.total)}</strong>
              </div>
              <ol className="timeline">
                {steps.map((s, i) => (
                  <li key={s.label} className={i <= progress ? 'done' : ''}>
                    <span><i className={`fa-solid ${s.icon}`} /></span>
                    <small>{s.label}</small>
                  </li>
                ))}
              </ol>
              <div className="mini-items">
                {order.items.map(i => (
                  <div className="mini-item" key={i.id}>
                    <div className="mini-thumb"><img src={i.image} alt={i.name} /><span>{i.qty}</span></div>
                    <span>{i.name}</span>
                    <strong>{formatPrice(i.price * i.qty)}</strong>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
