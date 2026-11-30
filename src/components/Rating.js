import React from 'react';
import { useLang } from '../i18n/LanguageContext';

export default function Rating({ value, count }) {
  const { num } = useLang();
  const stars = [1, 2, 3, 4, 5].map(i => {
    if (value >= i) return 'fa-solid fa-star';
    if (value >= i - 0.5) return 'fa-solid fa-star-half-stroke';
    return 'fa-regular fa-star';
  });
  return (
    <div className="rating" aria-label={`Rated ${value} out of 5`}>
      {stars.map((cls, i) => <i key={i} className={cls} />)}
      <span>{num(Number(value).toFixed(1))}{count !== undefined && ` (${num(count)})`}</span>
    </div>
  );
}
