import React, { useEffect, useState } from 'react';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';
import { useAdmin } from './AdminLayout';
import LoadState from './LoadState';
import useLoad from './useLoad';

const STATUSES = ['Processing', 'Confirmed', 'Shipped', 'Out for delivery', 'Delivered', 'Cancelled'];

export default function Orders() {
  const { t, num, lang, formatPrice } = useLang();
  const { notify } = useShop();
  const { call } = useAdmin();
  const [typed, setTyped] = useState('');
  const [filter, setFilter] = useState({ q: '', status: '', page: 1 });
  const [openId, setOpenId] = useState(null);
  const [saving, setSaving] = useState(null);
  const { data, error, reload } = useLoad(`/admin/orders?${new URLSearchParams(filter)}`);

  // Search a moment after the last key
  useEffect(() => {
    const timer = setTimeout(() => setFilter(f => (f.q === typed ? f : { ...f, q: typed, page: 1 })), 300);
    return () => clearTimeout(timer);
  }, [typed]);

  const changeStatus = async (order, status) => {
    if (status === 'Cancelled' && !window.confirm(t('admin.confirmCancel', { id: order.id }))) return;
    setSaving(order.id);
    try {
      await call(`/orders/${order.id}/status`, { method: 'PATCH', body: { status } });
      notify(t('admin.statusSaved', { id: order.id }));
    } catch (e) {
      notify(e.network ? t('common.serverDown') : e.message, 'info');
    }
    setSaving(null);
    reload();
  };

  const date = v => new Date(v).toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const all = data ? Object.values(data.byStatus).reduce((a, b) => a + b, 0) : 0;
  const statusChip = (value, label, count) => (
    <button key={value} className={`chip ${filter.status === value ? 'active' : ''}`} aria-pressed={filter.status === value}
      onClick={() => setFilter(f => ({ ...f, status: value, page: 1 }))}>
      {label} {num(count)}
    </button>
  );

  return (
    <>
      <div className="row-between admin-head">
        <h1>{t('admin.orders')}</h1>
        <input type="search" className="admin-search" value={typed} onChange={e => setTyped(e.target.value)}
          placeholder={t('admin.searchOrders')} aria-label={t('admin.searchOrders')} />
      </div>
      {error || !data ? (
        <LoadState error={error} reload={reload} />
      ) : (
        <>
          <div className="admin-filters" role="group" aria-label={t('admin.status')}>
            {statusChip('', t('admin.all'), all)}
            {STATUSES.map(s => statusChip(s, t(`status.${s}`), data.byStatus[s]))}
          </div>
          {!data.orders.length && <p className="muted admin-none">{t('admin.noOrders')}</p>}
          <ul className="admin-list">
            {data.orders.map(o => (
              <li key={o.id}>
                <div className="admin-order">
                  <button className="admin-order-open" aria-expanded={openId === o.id} onClick={() => setOpenId(openId === o.id ? null : o.id)}>
                    <i className={`fa-solid fa-chevron-${openId === o.id ? 'down' : 'right'}`} aria-hidden="true" />
                    <span><strong>#{o.id}</strong><small>{date(o.date)}</small></span>
                    <span>{o.customer.name}<small>{o.customer.phone}</small></span>
                    <strong className="admin-money">{formatPrice(o.total)}</strong>
                  </button>
                  <select value={o.status} disabled={saving === o.id} aria-label={t('admin.statusOf', { id: o.id })} onChange={e => changeStatus(o, e.target.value)}>
                    {STATUSES.map(s => <option key={s} value={s}>{t(`status.${s}`)}</option>)}
                  </select>
                </div>
                {openId === o.id && (
                  <div className="admin-order-more">
                    <ul>
                      {o.items.map(i => (
                        <li key={i.id}><span>{i.name} × {num(i.qty)}</span><span>{formatPrice(i.price * i.qty)}</span></li>
                      ))}
                      <li className="muted"><span>{t('common.delivery')}</span><span>{o.shipping ? formatPrice(o.shipping) : t('common.free')}</span></li>
                    </ul>
                    <address>
                      <strong>{o.customer.name}</strong>
                      <span>{[o.customer.address, o.customer.city].filter(Boolean).join(', ')}</span>
                      <a href={`tel:${o.customer.phone}`}>{o.customer.phone}</a>
                      {o.customer.email && <a href={`mailto:${o.customer.email}`}>{o.customer.email}</a>}
                      <span className="muted">{t('admin.payment')}: {o.payment}</span>
                    </address>
                  </div>
                )}
              </li>
            ))}
          </ul>
          {data.pages > 1 && (
            <div className="admin-pages">
              <button className="btn btn-outline btn-sm" disabled={data.page <= 1} onClick={() => setFilter(f => ({ ...f, page: data.page - 1 }))}>{t('admin.newer')}</button>
              <span>{t('admin.pageOf', { a: data.page, b: data.pages })}</span>
              <button className="btn btn-outline btn-sm" disabled={data.page >= data.pages} onClick={() => setFilter(f => ({ ...f, page: data.page + 1 }))}>{t('admin.older')}</button>
            </div>
          )}
        </>
      )}
    </>
  );
}
