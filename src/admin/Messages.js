import React from 'react';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';
import { useAdmin } from './AdminLayout';
import LoadState from './LoadState';
import useLoad from './useLoad';

export default function Messages() {
  const { t, lang } = useLang();
  const { notify } = useShop();
  const { call } = useAdmin();
  const { data, error, reload } = useLoad('/admin/messages');

  const mark = async m => {
    try {
      await call(`/admin/messages/${m.id}`, { method: 'PATCH', body: { answered: !m.answered } });
    } catch (e) {
      notify(e.network ? t('common.serverDown') : e.message, 'info');
    }
    reload();
  };

  if (error || !data) return <LoadState error={error} reload={reload} />;
  const date = v => new Date(v).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <>
      <div className="row-between admin-head">
        <h1>{t('admin.messages')}</h1>
        <p className="muted">{t('admin.unanswered', { n: data.waiting })}</p>
      </div>
      {!data.messages.length && <p className="muted">{t('admin.noMessages')}</p>}
      <ul className="admin-list">
        {data.messages.map(m => (
          <li key={m.id} className={`admin-message ${m.answered ? 'is-answered' : ''}`}>
            <div className="row-between">
              <strong>{m.subject || t('admin.noSubject')}</strong>
              <small>{date(m.createdAt)}</small>
            </div>
            <p>{m.body}</p>
            <div className="row-between">
              <span className="muted">{m.name} · {m.email}</span>
              <span className="admin-actions">
                <a className="btn btn-outline btn-sm" href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject || 'ElectroMart'}`)}`}>{t('admin.reply')}</a>
                <button className="btn btn-outline btn-sm" onClick={() => mark(m)}>{t(m.answered ? 'admin.reopen' : 'admin.markAnswered')}</button>
              </span>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
