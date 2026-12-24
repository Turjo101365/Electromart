import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';
import { useAdmin } from './AdminLayout';
import LoadState from './LoadState';
import useLoad from './useLoad';

const toForm = p => ({
  name: p?.name || '',
  brand: p?.brand || '',
  category: p?.category || '',
  price: p ? String(p.price) : '',
  oldPrice: p?.oldPrice ? String(p.oldPrice) : '',
  stock: p ? String(p.stock) : '',
  images: (p?.images || []).join('\n'),
  en: p?.description?.en || '',
  bn: p?.description?.bn || '',
  featured: Boolean(p?.featured),
});

const toBody = f => ({
  name: f.name,
  brand: f.brand,
  category: f.category,
  price: Number(f.price),
  oldPrice: f.oldPrice === '' ? null : Number(f.oldPrice),
  stock: Number(f.stock),
  images: f.images.split('\n').map(x => x.trim()).filter(Boolean),
  description: { en: f.en, bn: f.bn },
  featured: f.featured,
});

// Only what the owner changed is sent, so a sale made meanwhile does not get its stock put back
const changes = (before, after) =>
  Object.fromEntries(Object.entries(after).filter(([k, v]) => JSON.stringify(v) !== JSON.stringify(before[k])));

function Form({ product }) {
  const { t, pick } = useLang();
  const { categories, notify } = useShop();
  const { call } = useAdmin();
  const navigate = useNavigate();
  const [form, setForm] = useState(() => toForm(product));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const set = key => e => setForm(f => ({ ...f, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const firstImage = toBody(form).images[0];

  const submit = async e => {
    e.preventDefault();
    const body = product ? changes(toBody(toForm(product)), toBody(form)) : toBody(form);
    if (product && !Object.keys(body).length) return navigate('/admin/products');
    setBusy(true);
    setError('');
    try {
      await call(product ? `/admin/products/${product.id}` : '/admin/products', { method: product ? 'PUT' : 'POST', body });
      notify(t('admin.productSaved', { name: form.name }));
      navigate('/admin/products');
    } catch (err) {
      setError(err.network ? t('common.serverDown') : err.message);
      setBusy(false);
    }
  };

  return (
    <form className="admin-form" onSubmit={submit}>
      <div className="form-grid">
        <label>{t('admin.name')}<input value={form.name} onChange={set('name')} maxLength={120} required /></label>
        <label>{t('admin.brand')}<input value={form.brand} onChange={set('brand')} maxLength={60} required /></label>
        <label>
          {t('admin.category')}
          <select value={form.category} onChange={set('category')} required>
            <option value="">{t('admin.choose')}</option>
            {categories.map(c => <option key={c.slug} value={c.slug}>{pick(c.name)}</option>)}
          </select>
        </label>
        <label>{t('admin.stock')}<input type="number" min="0" step="1" value={form.stock} onChange={set('stock')} required /></label>
        <label>{t('admin.price')}<input type="number" min="1" step="1" value={form.price} onChange={set('price')} required /></label>
        <label>{t('admin.oldPrice')}<input type="number" min="1" step="1" value={form.oldPrice} onChange={set('oldPrice')} /></label>
        <label className="span-2">
          {t('admin.images')}
          <textarea rows={3} value={form.images} onChange={set('images')} placeholder="https://" required />
          <small className="muted">{t('admin.imagesHelp')}</small>
        </label>
        {firstImage?.startsWith('https://') && <img className="span-2 admin-preview" key={firstImage} src={firstImage} alt={t('admin.preview')} />}
        <label>{t('admin.descEn')}<textarea rows={5} value={form.en} onChange={set('en')} maxLength={2000} /></label>
        <label>{t('admin.descBn')}<textarea rows={5} value={form.bn} onChange={set('bn')} maxLength={2000} lang="bn" /></label>
        <label className="check span-2"><input type="checkbox" checked={form.featured} onChange={set('featured')} /> {t('admin.featured')}</label>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="admin-actions">
        <button className="btn btn-primary" disabled={busy}>{busy ? t('auth.wait') : t('admin.save')}</button>
        <button type="button" className="btn btn-outline" onClick={() => navigate('/admin/products')}>{t('admin.back')}</button>
      </div>
    </form>
  );
}

function EditProduct({ id }) {
  const { t } = useLang();
  const { data, error, reload } = useLoad('/admin/products');
  if (error || !data) return <LoadState error={error} reload={reload} />;
  const product = data.find(p => p.id === Number(id));
  return product ? <Form product={product} /> : <p className="muted">{t('admin.noProducts')}</p>;
}

export default function ProductForm() {
  const { id } = useParams();
  const { t } = useLang();
  return (
    <>
      <div className="admin-head"><h1>{t(id ? 'admin.editProduct' : 'admin.newProduct')}</h1></div>
      {id ? <EditProduct key={id} id={id} /> : <Form />}
    </>
  );
}
