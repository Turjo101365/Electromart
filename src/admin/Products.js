import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';
import { useAdmin } from './AdminLayout';
import LoadState from './LoadState';
import useLoad from './useLoad';

// Stock is edited in the list; leaving the field or pressing Enter saves it
function StockField({ product, onSave }) {
  const { t } = useLang();
  const [value, setValue] = useState(String(product.stock));

  const save = () => {
    const stock = Number(value);
    if (value.trim() === '' || !Number.isInteger(stock) || stock < 0) return setValue(String(product.stock));
    if (stock !== product.stock) onSave({ stock });
  };

  return (
    <input type="number" min="0" step="1" value={value} aria-label={t('admin.stockOf', { name: product.name })}
      onChange={e => setValue(e.target.value)} onBlur={save} onKeyDown={e => e.key === 'Enter' && e.currentTarget.blur()} />
  );
}

export default function Products() {
  const { t, num, formatPrice, pick } = useLang();
  const { notify, getCategory } = useShop();
  const { call } = useAdmin();
  const { data, error, reload } = useLoad('/admin/products');
  const [q, setQ] = useState('');
  const [show, setShow] = useState('all');

  const save = async (product, change) => {
    try {
      await call(`/admin/products/${product.id}`, { method: 'PUT', body: change });
      notify(t('admin.productSaved', { name: product.name }));
    } catch (e) {
      notify(e.network ? t('common.serverDown') : e.message, 'info');
    }
    reload();
  };

  if (error || !data) return <LoadState error={error} reload={reload} />;

  const views = {
    all: () => true,
    low: p => p.stock <= 5 && !p.hidden,
    hidden: p => p.hidden,
  };
  const words = q.trim().toLowerCase();
  const found = data.filter(p => `${p.name} ${p.brand}`.toLowerCase().includes(words));
  const rows = found.filter(views[show]);

  return (
    <>
      <div className="row-between admin-head">
        <h1>{t('admin.products')}</h1>
        <div className="admin-actions">
          <input type="search" className="admin-search" value={q} onChange={e => setQ(e.target.value)}
            placeholder={t('admin.searchProducts')} aria-label={t('admin.searchProducts')} />
          <Link to="/admin/products/new" className="btn btn-primary">{t('admin.newProduct')}</Link>
        </div>
      </div>
      <div className="admin-filters" role="group" aria-label={t('admin.show')}>
        {Object.keys(views).map(v => (
          <button key={v} className={`chip ${show === v ? 'active' : ''}`} aria-pressed={show === v} onClick={() => setShow(v)}>
            {t(`admin.view.${v}`)} {num(found.filter(views[v]).length)}
          </button>
        ))}
      </div>
      {!rows.length && <p className="muted admin-none">{t('admin.noProducts')}</p>}
      <ul className="admin-list">
        {rows.map(p => (
          <li key={p.id} className={`admin-product ${p.hidden ? 'is-hidden' : ''}`}>
            <img src={p.images[0]} alt="" loading="lazy" width="56" height="56" />
            <span className="admin-product-name">
              <Link to={`/admin/products/${p.id}`} aria-label={`${t('admin.edit')}: ${p.name}`}>{p.name}</Link>
              <small>{p.brand} · {pick(getCategory(p.category)?.name) || p.category}</small>
            </span>
            <span className="admin-money">
              {formatPrice(p.price)}
              {p.oldPrice && <small><s>{formatPrice(p.oldPrice)}</s></small>}
            </span>
            <label className="admin-stock">
              <span>{t('admin.stock')}</span>
              <StockField key={p.stock} product={p} onSave={change => save(p, change)} />
            </label>
            <button className="btn btn-outline btn-sm" onClick={() => save(p, { hidden: !p.hidden })}>
              {t(p.hidden ? 'admin.unhide' : 'admin.hide')}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
