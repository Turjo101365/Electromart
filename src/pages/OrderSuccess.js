import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';

export default function OrderSuccess() {
  const { id } = useParams();
  const { recentOrders, orders } = useShop();
  const { t, num, formatPrice } = useLang();
  const order = [...recentOrders, ...orders].find(o => o.id === id);

  return (
    <section className="band band-cream">
      <div className="container narrow">
        <div className="card success-card">
          <div className="success-icon"><i className="fa-solid fa-check" /></div>
          <h1>{t('ok.title')}</h1>
          <p className="muted">{t('ok.text', { id, email: order?.customer?.email || '—' })}</p>

          {order && (
            <div className="order-recap">
              {order.items.map(i => (
                <div className="mini-item" key={i.id}>
                  <div className="mini-thumb"><img src={i.image} alt={i.name} /><span>{num(i.qty)}</span></div>
                  <span>{i.name}</span>
                  <strong>{formatPrice(i.price * i.qty)}</strong>
                </div>
              ))}
              <div className="sum-row"><span>{t('ok.payment')}</span><span>{order.payment}</span></div>
              {order.customer && (
                <div className="sum-row"><span>{t('ok.deliverTo')}</span><span>{order.customer.address}, {order.customer.city}</span></div>
              )}
              <div className="sum-row"><span>{t('common.delivery')}</span><span>{order.shipping ? formatPrice(order.shipping) : t('common.free')}</span></div>
              <div className="sum-row total"><span>{t('common.total')}</span><span>{formatPrice(order.total)}</span></div>
            </div>
          )}

          <div className="success-actions">
            <Link to={`/track-order?id=${id}`} className="btn btn-outline"><i className="fa-solid fa-location-dot" /> {t('ok.track')}</Link>
            <Link to="/products" className="btn btn-primary">{t('ok.continue')}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
