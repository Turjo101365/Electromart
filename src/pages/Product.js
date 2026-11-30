import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ProductCard from '../components/ProductCard';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';

const sorters = {
  popular: (a, b) => b.reviews - a.reviews,
  newest: (a, b) => b.id - a.id,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
};

const priceRanges = [
  { key: 'all', test: () => true },
  { key: 'u15', test: p => p.price < 15000 },
  { key: '15-50', test: p => p.price >= 15000 && p.price <= 50000 },
  { key: '50-150', test: p => p.price > 50000 && p.price <= 150000 },
  { key: 'o150', test: p => p.price > 150000 },
];

export default function Product() {
  const { products, categories, getCategory } = useShop();
  const { t, pick, formatPrice } = useLang();
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const q = params.get('q') || '';
  const category = params.get('category') || 'all';
  const sort = params.get('sort') || 'popular';
  const price = params.get('price') || 'all';
  const brandSel = params.getAll('brand');
  const onSale = params.get('sale') === '1';
  const allBrands = useMemo(() => [...new Set(products.map(p => p.brand))].sort(), [products]);

  const rangeLabel = key =>
    ({
      all: t('shop.anyPrice'),
      u15: t('shop.under', { a: formatPrice(15000) }),
      '15-50': t('shop.between', { a: formatPrice(15000), b: formatPrice(50000) }),
      '50-150': t('shop.between', { a: formatPrice(50000), b: formatPrice(150000) }),
      o150: t('shop.over', { a: formatPrice(150000) }),
    })[key];

  const set = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'all') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const toggleBrand = b => {
    const next = new URLSearchParams(params);
    const cur = next.getAll('brand');
    next.delete('brand');
    (cur.includes(b) ? cur.filter(x => x !== b) : [...cur, b]).forEach(x => next.append('brand', x));
    setParams(next, { replace: true });
  };

  const brandKey = brandSel.join(',');
  const list = useMemo(() => {
    const range = priceRanges.find(r => r.key === price) || priceRanges[0];
    const term = q.toLowerCase();
    const brandsWanted = brandKey ? brandKey.split(',') : [];
    return products
      .filter(p => category === 'all' || p.category === category)
      .filter(p => {
        if (!term) return true;
        const cat = categories.find(c => c.slug === p.category);
        return `${p.name} ${p.brand} ${p.category} ${cat?.name.bn || ''}`.toLowerCase().includes(term);
      })
      .filter(range.test)
      .filter(p => !brandsWanted.length || brandsWanted.includes(p.brand))
      .filter(p => !onSale || p.oldPrice)
      .sort(sorters[sort] || sorters.popular);
  }, [products, categories, q, category, sort, price, brandKey, onSale]);

  const cat = getCategory(category);
  const title = q ? t('shop.results', { q }) : cat ? pick(cat.name) : t('shop.title');

  return (
    <>
      <PageHeader
        title={title}
        subtitle={t('shop.sub')}
        crumbs={[{ label: t('nav.shop'), to: cat || q ? '/products' : undefined }, ...(cat ? [{ label: pick(cat.name) }] : [])]}
      />
      <section className="band band-cream">
        <div className="container shop-layout">
          <div className={`drawer-backdrop ${filtersOpen ? 'open' : ''} only-mobile`} onClick={() => setFiltersOpen(false)} />
          <aside className={`filters ${filtersOpen ? 'open' : ''}`}>
            <div className="filters-head">
              <h3><i className="fa-solid fa-sliders" /> {t('shop.filters')}</h3>
              <button className="icon-btn only-mobile" onClick={() => setFiltersOpen(false)} aria-label="Close">
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            <div className="filter-group">
              <h4>{t('shop.category')}</h4>
              <label className="radio">
                <input type="radio" checked={category === 'all'} onChange={() => set('category', 'all')} /> {t('shop.allCategories')}
              </label>
              {categories.map(c => (
                <label className="radio" key={c.slug}>
                  <input type="radio" checked={category === c.slug} onChange={() => set('category', c.slug)} />
                  {pick(c.name)}
                </label>
              ))}
            </div>

            <div className="filter-group">
              <h4>{t('shop.price')}</h4>
              {priceRanges.map(r => (
                <label className="radio" key={r.key}>
                  <input type="radio" checked={price === r.key} onChange={() => set('price', r.key)} /> {rangeLabel(r.key)}
                </label>
              ))}
            </div>

            <div className="filter-group">
              <h4>{t('shop.brand')}</h4>
              <div className="brand-chips">
                {allBrands.map(b => (
                  <button key={b} className={`chip ${brandSel.includes(b) ? 'active' : ''}`} onClick={() => toggleBrand(b)}>{b}</button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <label className="switch">
                <input type="checkbox" checked={onSale} onChange={e => set('sale', e.target.checked ? '1' : '')} />
                <span /> {t('shop.onSale')}
              </label>
            </div>

            <button className="btn btn-outline btn-block" onClick={() => setParams({}, { replace: true })}>{t('shop.clear')}</button>
          </aside>

          <div className="shop-main">
            <div className="shop-toolbar">
              <button className="btn btn-outline btn-sm only-mobile" onClick={() => setFiltersOpen(true)}>
                <i className="fa-solid fa-sliders" /> {t('shop.filters')}
              </button>
              <p>{t('shop.found', { n: list.length })}</p>
              <div className="toolbar-right">
                <form
                  className="inline-search"
                  onSubmit={e => {
                    e.preventDefault();
                    set('q', e.target.elements.q.value.trim());
                  }}
                >
                  <i className="fa-solid fa-magnifying-glass" />
                  <input name="q" key={q} defaultValue={q} placeholder={t('shop.search')} />
                </form>
                <select value={sort} onChange={e => set('sort', e.target.value)} aria-label="Sort">
                  <option value="popular">{t('shop.sort.popular')}</option>
                  <option value="newest">{t('shop.sort.newest')}</option>
                  <option value="rating">{t('shop.sort.rating')}</option>
                  <option value="price-asc">{t('shop.sort.priceAsc')}</option>
                  <option value="price-desc">{t('shop.sort.priceDesc')}</option>
                </select>
              </div>
            </div>

            {list.length ? (
              <div className="product-grid grid-3">
                {list.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            ) : (
              <div className="empty-state">
                <i className="fa-solid fa-magnifying-glass" />
                <h3>{t('shop.empty')}</h3>
                <p>{t('shop.emptySub')}</p>
                <button className="btn btn-primary" onClick={() => setParams({}, { replace: true })}>{t('shop.reset')}</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
