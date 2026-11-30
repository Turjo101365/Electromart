import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ProductCard from '../components/ProductCard';
import { categories, getCategory, products } from '../data/products';

const sorters = {
  popular: (a, b) => b.reviews - a.reviews,
  newest: (a, b) => b.id - a.id,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
};

const priceRanges = [
  { key: 'all', label: 'Any price', test: () => true },
  { key: 'u15', label: 'Under ৳15,000', test: p => p.price < 15000 },
  { key: '15-50', label: '৳15,000 – ৳50,000', test: p => p.price >= 15000 && p.price <= 50000 },
  { key: '50-150', label: '৳50,000 – ৳1,50,000', test: p => p.price > 50000 && p.price <= 150000 },
  { key: 'o150', label: 'Over ৳1,50,000', test: p => p.price > 150000 },
];

const allBrands = [...new Set(products.map(p => p.brand))].sort();

export default function Product() {
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const q = params.get('q') || '';
  const category = params.get('category') || 'all';
  const sort = params.get('sort') || 'popular';
  const price = params.get('price') || 'all';
  const brandSel = params.getAll('brand');
  const onSale = params.get('sale') === '1';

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

  const list = useMemo(() => {
    const range = priceRanges.find(r => r.key === price) || priceRanges[0];
    const term = q.toLowerCase();
    return products
      .filter(p => category === 'all' || p.category === category)
      .filter(p => !term || `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(term))
      .filter(range.test)
      .filter(p => !brandSel.length || brandSel.includes(p.brand))
      .filter(p => !onSale || p.oldPrice)
      .sort(sorters[sort] || sorters.popular);
  }, [q, category, sort, price, brandSel, onSale]);

  const cat = getCategory(category);
  const title = q ? `Results for "${q}"` : cat ? cat.name : 'All Products';

  return (
    <>
      <PageHeader
        title={title}
        subtitle="Genuine products, official warranty and fast delivery across Bangladesh."
        crumbs={[{ label: 'Shop', to: cat || q ? '/products' : undefined }, ...(cat ? [{ label: cat.name }] : [])]}
      />
      <section className="section section-tight">
        <div className="container shop-layout">
          <div className={`drawer-backdrop ${filtersOpen ? 'open' : ''} only-mobile`} onClick={() => setFiltersOpen(false)} />
          <aside className={`filters ${filtersOpen ? 'open' : ''}`}>
            <div className="filters-head">
              <h3><i className="fa-solid fa-sliders" /> Filters</h3>
              <button className="icon-btn only-mobile" onClick={() => setFiltersOpen(false)} aria-label="Close filters">
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            <div className="filter-group">
              <h4>Category</h4>
              <label className="radio">
                <input type="radio" checked={category === 'all'} onChange={() => set('category', 'all')} /> All categories
              </label>
              {categories.map(c => (
                <label className="radio" key={c.slug}>
                  <input type="radio" checked={category === c.slug} onChange={() => set('category', c.slug)} />
                  {c.name}
                  <small>{products.filter(p => p.category === c.slug).length}</small>
                </label>
              ))}
            </div>

            <div className="filter-group">
              <h4>Price</h4>
              {priceRanges.map(r => (
                <label className="radio" key={r.key}>
                  <input type="radio" checked={price === r.key} onChange={() => set('price', r.key)} /> {r.label}
                </label>
              ))}
            </div>

            <div className="filter-group">
              <h4>Brand</h4>
              <div className="brand-chips">
                {allBrands.map(b => (
                  <button key={b} className={`chip ${brandSel.includes(b) ? 'active' : ''}`} onClick={() => toggleBrand(b)}>{b}</button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <label className="switch">
                <input type="checkbox" checked={onSale} onChange={e => set('sale', e.target.checked ? '1' : '')} />
                <span /> On sale only
              </label>
            </div>

            <button className="btn btn-outline btn-block" onClick={() => setParams({}, { replace: true })}>Clear all filters</button>
          </aside>

          <div className="shop-main">
            <div className="shop-toolbar">
              <button className="btn btn-outline btn-sm only-mobile" onClick={() => setFiltersOpen(true)}>
                <i className="fa-solid fa-sliders" /> Filters
              </button>
              <p><strong>{list.length}</strong> products found</p>
              <div className="toolbar-right">
                <form
                  className="inline-search"
                  onSubmit={e => {
                    e.preventDefault();
                    set('q', e.target.elements.q.value.trim());
                  }}
                >
                  <i className="fa-solid fa-magnifying-glass" />
                  <input name="q" key={q} defaultValue={q} placeholder="Search..." />
                </form>
                <select value={sort} onChange={e => set('sort', e.target.value)} aria-label="Sort products">
                  <option value="popular">Most popular</option>
                  <option value="newest">Newest</option>
                  <option value="rating">Top rated</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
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
                <h3>No products match your filters</h3>
                <p>Try a different search term or clear some filters.</p>
                <button className="btn btn-primary" onClick={() => setParams({}, { replace: true })}>Reset filters</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
