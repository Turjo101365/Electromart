import React, { useState } from 'react';
import { useLang } from '../i18n/LanguageContext';
import LoadState from './LoadState';
import SalesChart from './SalesChart';
import useLoad from './useLoad';

const PERIODS = [7, 30, 90];

export default function Overview() {
  const { t, num, formatPrice } = useLang();
  const [days, setDays] = useState(30);
  const { data, error, reload } = useLoad(`/admin/summary?days=${days}`);

  return (
    <>
      <div className="row-between admin-head">
        <h1>{t('admin.overview')}</h1>
        <div className="admin-filters" role="group" aria-label={t('admin.period')}>
          {PERIODS.map(d => (
            <button key={d} className={`chip ${d === days ? 'active' : ''}`} aria-pressed={d === days} onClick={() => setDays(d)}>
              {t('admin.lastDays', { n: d })}
            </button>
          ))}
        </div>
      </div>
      {error || !data ? (
        <LoadState error={error} reload={reload} />
      ) : (
        <>
          <dl className="admin-tiles">
            <div><dt>{t('admin.revenue')}</dt><dd>{formatPrice(data.revenue)}</dd></div>
            <div><dt>{t('admin.orders')}</dt><dd>{num(data.orders)}</dd></div>
            <div><dt>{t('admin.average')}</dt><dd>{formatPrice(data.average)}</dd></div>
            <div><dt>{t('admin.waiting')}</dt><dd>{num(data.waiting)}</dd></div>
            <div><dt>{t('admin.cancelled')}</dt><dd>{num(data.cancelled)}</dd></div>
          </dl>
          <SalesChart daily={data.daily} />
          <div className="admin-two">
            <section>
              <h2>{t('admin.top')}</h2>
              {!data.topProducts.length && <p className="muted">{t('admin.noSales')}</p>}
              <ol className="admin-rows">
                {data.topProducts.map(p => (
                  <li key={p.id}><span>{p.name}</span><span className="muted">{t('admin.sold', { n: p.sold })}</span><strong>{formatPrice(p.revenue)}</strong></li>
                ))}
              </ol>
            </section>
            <section>
              <h2>{t('admin.low')}</h2>
              {!data.lowStock.length && <p className="muted">{t('admin.enough')}</p>}
              <ul className="admin-rows">
                {data.lowStock.map(p => (
                  <li key={p.id}><span>{p.name}</span><strong className={p.stock > 0 ? '' : 'admin-out'}>{p.stock > 0 ? t('admin.left', { n: p.stock }) : t('admin.out')}</strong></li>
                ))}
              </ul>
            </section>
          </div>
        </>
      )}
    </>
  );
}
