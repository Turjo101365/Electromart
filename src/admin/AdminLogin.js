import React, { useState } from 'react';
import { useLang } from '../i18n/LanguageContext';

const ERRORS = { 401: 'admin.wrongKey', 429: 'admin.blocked', 503: 'admin.noKey' };

export default function AdminLogin({ onSignIn }) {
  const { t } = useLang();
  const [key, setKey] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async e => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await onSignIn(key);
    } catch (err) {
      setError(t(err.network ? 'common.serverDown' : ERRORS[err.status] || 'admin.failed'));
      setBusy(false);
    }
  };

  return (
    <form className="card stack admin-login" onSubmit={submit}>
      <h1>{t('admin.signin')}</h1>
      <p className="muted">{t('admin.signinSub')}</p>
      <label>
        {t('admin.key')}
        <input type="password" value={key} onChange={e => setKey(e.target.value)} autoComplete="current-password" required autoFocus />
      </label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="btn btn-primary btn-block" disabled={busy}>{busy ? t('auth.wait') : t('auth.signin')}</button>
    </form>
  );
}
