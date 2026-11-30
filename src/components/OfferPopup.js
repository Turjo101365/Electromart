import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';

const KEY = 'em_offer_seen';

// Shown once per browser, a few seconds after the first visit.
export default function OfferPopup() {
  const [open, setOpen] = useState(false);
  const { rules } = useShop();
  const { t, formatPrice } = useLang();
  const navigate = useNavigate();

  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(KEY) === '1';
    } catch {
      /* ignore */
    }
    if (seen) return;
    const timer = setTimeout(() => setOpen(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(KEY, '1');
    } catch {
      /* ignore */
    }
  };

  if (!open) return null;
  const free = formatPrice(rules.freeOver);

  return (
    <div className="modal-backdrop" onClick={close}>
      <div className="offer-modal" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
        <div className="offer-top" />
        <button className="modal-close" onClick={close} aria-label="Close"><i className="fa-solid fa-xmark" /></button>
        <div className="offer-body">
          <span className="pill"><i className="fa-solid fa-circle" /> {t('popup.badge')}</span>
          <h2>
            {t('popup.title1', { amount: free })}
            <span>{t('popup.title2')}</span>
          </h2>
          <p>{t('popup.text', { amount: free })}</p>
          <div className="offer-row">
            <span><i className="fa-solid fa-house" /> {t('popup.inside')}</span>
            <span><s>{formatPrice(rules.insideDhaka)}</s> <i className="fa-solid fa-arrow-right" /> <b>{t('common.free')}</b></span>
          </div>
          <div className="offer-row">
            <span><i className="fa-solid fa-truck" /> {t('popup.outside')}</span>
            <span><s>{formatPrice(rules.outsideDhaka)}</s> <i className="fa-solid fa-arrow-right" /> <b>{t('common.free')}</b></span>
          </div>
          <div className="offer-note">{t('popup.note', { amount: free })}</div>
          <button
            className="btn btn-primary btn-lg btn-block"
            onClick={() => {
              close();
              navigate('/products');
            }}
          >
            {t('popup.cta')}
          </button>
          <button className="text-btn" onClick={close}>{t('popup.later')}</button>
          <small>{t('popup.foot')}</small>
        </div>
      </div>
    </div>
  );
}
