import React, { useState } from 'react';

// Accordion of [question, answer] pairs.
export default function FaqList({ items, dark = false, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`faq-list ${dark ? 'dark' : ''}`}>
      {items.map(([q, a], i) => (
        <div className={`faq-item ${open === i ? 'open' : ''}`} key={q}>
          <button onClick={() => setOpen(open === i ? -1 : i)}>
            {q}
            <i className="fa-solid fa-plus" />
          </button>
          <div className="faq-answer"><p>{a}</p></div>
        </div>
      ))}
    </div>
  );
}
