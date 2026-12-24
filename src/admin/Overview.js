import React, { useState } from 'react';
import { useLang } from '../i18n/LanguageContext';
import LoadState from './LoadState';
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
        <dl className="admin-tiles">
          <div><dt>{t('admin.revenue')}</dt><dd>{formatPrice(data.revenue)}</dd></div>
          <div><dt>{t('admin.orders')}</dt><dd>{num(data.orders)}</dd></div>
          <div><dt>{t('admin.average')}</dt><dd>{formatPrice(data.average)}</dd></div>
          <div><dt>{t('admin.waiting')}</dt><dd>{num(data.waiting)}</dd></div>
          <div><dt>{t('admin.cancelled')}</dt><dd>{num(data.cancelled)}</dd></div>
        </dl>
      )}
    </>
  );
}
