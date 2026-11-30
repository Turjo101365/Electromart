import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { formatPrice } from '../data/products';

export default function OrderSuccess() {
  const { id } = useParams();
  const { orders } = useShop();
  const order = orders.find(o => o.id === id);

  return (
    <section className="section">
      <div className="container narrow">
        <div className="card success-card">
          <div className="success-icon"><i className="fa-solid fa-check" /></div>
          <h1>Thank you for your order!</h1>
          <p className="muted">
            Your order <strong>#{id}</strong> has been placed successfully. A confirmation has been sent to {order?.customer?.email || 'your email'}.
          </p>

          {order && (
            <div className="order-recap">
              {order.items.map(i => (
                <div className="mini-item" key={i.id}>
                  <div className="mini-thumb"><img src={i.image} alt={i.name} /><span>{i.qty}</span></div>
                  <span>{i.name}</span>
                  <strong>{formatPrice(i.price * i.qty)}</strong>
                </div>
              ))}
              <div className="sum-row"><span>Payment</span><span>{order.payment}</span></div>
              <div className="sum-row"><span>Deliver to</span><span>{order.customer.address}, {order.customer.city}</span></div>
              <div className="sum-row total"><span>Total</span><span>{formatPrice(order.total)}</span></div>
            </div>
          )}

          <div className="success-actions">
            <Link to={`/track-order?id=${id}`} className="btn btn-outline"><i className="fa-solid fa-location-dot" /> Track Order</Link>
            <Link to="/products" className="btn btn-primary">Continue Shopping</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
