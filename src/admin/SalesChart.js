import React, { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n/LanguageContext';

const H = 240;
const LEFT = 64;
const BOTTOM = 26;
const TOP = 12;

// A round number at or above the largest day, so the grid lines have readable labels
const niceMax = v => {
  if (v <= 0) return 1000;
  const unit = 10 ** Math.floor(Math.log10(v));
  return [1, 2, 4, 5, 10].map(n => n * unit).find(n => n >= v);
};

const bar = (x, y, w, h) => {
  const r = Math.min(4, w / 2, h);
  return `M${x} ${y + h}V${y + r}Q${x} ${y} ${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h}Z`;
};

// Sales per day as bars. Every day can be read by pointing at it, with the arrow keys, or in the table below.
export default function SalesChart({ daily }) {
  const { t, num, lang, formatPrice } = useLang();
  const [active, setActive] = useState(null);
  const box = useRef(null);
  const [W, setW] = useState(720);

  // Drawn at its real width, so the labels keep their size on a phone
  useEffect(() => {
    const measure = () => setW(box.current?.clientWidth || 720);
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const max = niceMax(Math.max(...daily.map(d => d.revenue)));
  const step = (W - LEFT) / daily.length;
  const width = Math.min(24, Math.max(2, step - 2));
  const y = v => TOP + (H - TOP - BOTTOM) * (1 - v / max);
  const locale = lang === 'bn' ? 'bn-BD' : 'en-GB';
  const day = v => new Date(`${v}T00:00:00Z`).toLocaleDateString(locale, { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const short = v => `৳${num(new Intl.NumberFormat('en-IN', { notation: 'compact', maximumFractionDigits: 1 }).format(v))}`;
  const every = Math.ceil(daily.length / Math.min(8, Math.floor(W / 90)));
  const shown = active === null ? null : daily[active];

  const onKey = e => {
    const move = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!move) return;
    e.preventDefault();
    setActive(i => Math.min(daily.length - 1, Math.max(0, i === null ? daily.length - 1 : i + move)));
  };

  return (
    <section className="admin-panel" ref={box}>
      <div className="row-between">
        <h2>{t('admin.salesByDay')}</h2>
        <p className="admin-readout" aria-live="polite">
          {shown ? <><strong>{formatPrice(shown.revenue)}</strong> {day(shown.day)} · {t('admin.nOrders', { n: shown.orders })}</> : <span className="muted">{t('admin.pointAtDay')}</span>}
        </p>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="admin-chart" role="img" aria-label={t('admin.salesByDay')} tabIndex={0}
        onKeyDown={onKey} onBlur={() => setActive(null)} onPointerLeave={() => setActive(null)}>
        {[0, 0.5, 1].map(part => (
          <g key={part}>
            <line x1={LEFT} x2={W} y1={y(max * part)} y2={y(max * part)} className={part ? 'grid' : 'base'} />
            <text x={LEFT - 10} y={y(max * part) + 4} textAnchor="end">{short(max * part)}</text>
          </g>
        ))}
        {daily.map((d, i) => {
          const x = LEFT + step * i + (step - width) / 2;
          return (
            <g key={d.day} className={active === null || active === i ? '' : 'dim'}>
              {d.revenue > 0 && <path d={bar(x, y(d.revenue), width, y(0) - y(d.revenue))} />}
              {(daily.length - 1 - i) % every === 0 && <text x={x + width / 2} y={H - 6} textAnchor={i === daily.length - 1 ? 'end' : 'middle'}>{day(d.day)}</text>}
              <rect x={LEFT + step * i} y={0} width={step} height={H - BOTTOM} onPointerEnter={() => setActive(i)} onPointerDown={() => setActive(i)} />
            </g>
          );
        })}
      </svg>
      <details>
        <summary>{t('admin.asTable')}</summary>
        <div className="table-wrap admin-table">
          <table className="orders-table">
            <thead><tr><th>{t('admin.day')}</th><th>{t('admin.orders')}</th><th>{t('admin.revenue')}</th></tr></thead>
            <tbody>
              {[...daily].reverse().map(d => <tr key={d.day}><td>{day(d.day)}</td><td>{num(d.orders)}</td><td>{formatPrice(d.revenue)}</td></tr>)}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
