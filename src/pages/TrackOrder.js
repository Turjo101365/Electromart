import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { api } from '../api';
import { useLang } from '../i18n/LanguageContext';

const steps = [
  { key: 'placed', icon: 'fa-receipt' },
  { key: 'Confirmed', icon: 'fa-clipboard-check' },
  { key: 'Shipped', icon: 'fa-truck' },
  { key: 'Out for delivery', icon: 'fa-motorcycle' },
  { key: 'Delivered', icon: 'fa-house-circle-check' },
];
const stepIndex = { Processing: 0, Confirmed: 1, Shipped: 2, 'Out for delivery': 3, Delivered: 4 };

export default function TrackOrder() {
  const [params, setParams] = useSearchParams();
  const { t, num, formatPrice } = useLang();
  const [input, setInput] = useState(params.get('id') || '');
  const [state, setState] = useState({ loading: false, order: null, error: null });
  const id = (params.get('id') || '').replace('#', '').trim().toUpperCase();

  useEffect(() => {
    if (!id) return setState({ loading: false, order: null, error: null });
    setState({ loading: true, order: null, error: null });
    api(`/orders/track/${encodeURIComponent(id)}`)
      .then(order => setState({ loading: false, order, error: null }))
      .catch(e => setState({ loading: false, order: null, error: e.network ? 'network' : 'notfound' }));
  }, [id]);

  const { order } = state;
  const progress = order ? stepIndex[order.status] ?? 0 : 0;

  return (
    <>
      <PageHeader title={t('track.title')} subtitle={t('track.sub')} />
      <section className="band band-cream">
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
              <input placeholder={t('track.ph')} value={input} onChange={e => setInput(e.target.value)} />
            </div>
            <button className="btn btn-primary" type="submit">{t('track.btn')}</button>
          </form>

          {state.loading && <p className="center muted">{t('common.loading')}</p>}

          {state.error && (
            <div className="empty-state">
              <i className="fa-solid fa-box-open" />
              <h3>{state.error === 'network' ? t('common.serverDown') : t('track.notFound', { id })}</h3>
              <p>{t('track.notFoundSub')} <Link to="/contact" className="link">{t('nav.contact')}</Link></p>
            </div>
          )}

          {order && (
            <div className="card">
              <div className="row-between">
                <div>
                  <h3>#{order.id} <span className={`status s-${order.status.split(' ')[0].toLowerCase()}`}>{t(`status.${order.status}`)}</span></h3>
                  <p className="muted small">{t('track.placed', { date: num(new Date(order.date).toLocaleString('en-GB')) })}</p>
                </div>
                <strong className="big-price">{formatPrice(order.total)}</strong>
              </div>
              {order.status !== 'Cancelled' && (
                <ol className="timeline">
                  {steps.map((s, i) => (
                    <li key={s.key} className={i <= progress ? 'done' : ''}>
                      <span><i className={`fa-solid ${s.icon}`} /></span>
                      <small>{s.key === 'placed' ? t('step.placed') : t(`status.${s.key}`)}</small>
                    </li>
                  ))}
                </ol>
              )}
              <div className="mini-items">
                {order.items.map(i => (
                  <div className="mini-item" key={i.id}>
                    <div className="mini-thumb"><img src={i.image} alt={i.name} /><span>{num(i.qty)}</span></div>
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
