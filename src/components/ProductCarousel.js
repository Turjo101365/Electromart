import React, { useEffect, useRef, useState } from 'react';
import ProductCard from './ProductCard';

// Horizontally scrolling row of product cards with arrows and page dots.
export default function ProductCarousel({ products }) {
  const track = useRef(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      setPages(Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth - 0.05)));
      setPage(Math.round(el.scrollLeft / el.clientWidth));
    };
    measure();
    el.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      el.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [products]);

  const go = dir => track.current?.scrollBy({ left: dir * track.current.clientWidth, behavior: 'smooth' });

  return (
    <div className="carousel">
      <button className="car-arrow prev" onClick={() => go(-1)} aria-label="Previous" disabled={page === 0}>
        <i className="fa-solid fa-chevron-left" />
      </button>
      <div className="car-track" ref={track}>
        {products.map(p => (
          <div className="car-item" key={p.id}><ProductCard product={p} /></div>
        ))}
      </div>
      <button className="car-arrow next" onClick={() => go(1)} aria-label="Next" disabled={page >= pages - 1}>
        <i className="fa-solid fa-chevron-right" />
      </button>
      {pages > 1 && (
        <div className="car-dots">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              className={i === page ? 'active' : ''}
              aria-label={`Page ${i + 1}`}
              onClick={() => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: 'smooth' })}
            />
          ))}
        </div>
      )}
    </div>
  );
}
