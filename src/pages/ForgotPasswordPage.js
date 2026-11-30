import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthShell from '../components/AuthShell';
import { useLang } from '../i18n/LanguageContext';

// Note: sending reset emails needs an email provider; this page only collects the address for now.
export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const { t } = useLang();

  return (
    <AuthShell title={sent ? t('auth.checkInbox') : t('auth.forgotTitle')} subtitle={sent ? undefined : t('auth.forgotSub')}>
      {sent ? (
        <div className="stack">
          <div className="notice success">
            <i className="fa-regular fa-envelope-open" />
            <span>{t('auth.sent', { email })}</span>
          </div>
          <button className="btn btn-outline btn-block" onClick={() => setSent(false)}>{t('auth.otherEmail')}</button>
          <Link to="/login" className="btn btn-primary btn-block">{t('auth.back')}</Link>
        </div>
      ) : (
        <form
          className="stack"
          onSubmit={e => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <label>
            {t('auth.email')}
            <div className="input-icon">
              <i className="fa-regular fa-envelope" />
              <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
          </label>
          <button type="submit" className="btn btn-primary btn-lg btn-block">{t('auth.sendLink')}</button>
          <Link to="/login" className="link center"><i className="fa-solid fa-arrow-left" /> {t('auth.back')}</Link>
        </form>
      )}
    </AuthShell>
  );
}
