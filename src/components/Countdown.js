import React, { useEffect, useState } from 'react';

// Counts down to the end of the current day (the daily flash sale).
const endOfDay = () => {
  const d = new Date();
  d.setHours(23, 59, 59, 999);
  return d.getTime();
};

const split = ms => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { Hours: Math.floor(s / 3600), Minutes: Math.floor((s % 3600) / 60), Seconds: s % 60 };
};

export default function Countdown() {
  const [left, setLeft] = useState(() => split(endOfDay() - Date.now()));

  useEffect(() => {
    const t = setInterval(() => setLeft(split(endOfDay() - Date.now())), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="countdown">
      {Object.entries(left).map(([label, v]) => (
        <div key={label}>
          <strong>{String(v).padStart(2, '0')}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
