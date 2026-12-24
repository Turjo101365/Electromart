import React from 'react';
import { useLang } from '../i18n/LanguageContext';

// What a page shows until its data is there, or when loading failed
export default function LoadState({ error, reload }) {
  const { t } = useLang();
  if (!error) return <p className="muted" role="status">{t('common.loading')}</p>;
  return (
    <div className="notice" role="alert">
      {t(error.network ? 'common.serverDown' : 'admin.failed')}
      <button className="btn btn-outline btn-sm" onClick={reload}>{t('admin.retry')}</button>
    </div>
  );
}
