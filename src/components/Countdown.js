import React, { useEffect, useState } from 'react';
import { useLang } from '../i18n/LanguageContext';

// Counts down to the end of the current day (the daily flash sale).
const endOfDay = () => {
  const d = new Date();
  d.setHours(23, 59, 59, 999);
  return d.getTime();
};

const split = ms => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { hours: Math.floor(s / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 };
};

export default function Countdown() {
  const { t, num } = useLang();
  const [left, setLeft] = useState(() => split(endOfDay() - Date.now()));

  useEffect(() => {
    const timer = setInterval(() => setLeft(split(endOfDay() - Date.now())), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="countdown">
      {Object.entries(left).map(([label, v]) => (
        <div key={label}>
          <strong>{num(String(v).padStart(2, '0'))}</strong>
          <span>{t(`cd.${label}`)}</span>
        </div>
      ))}
    </div>
  );
}
