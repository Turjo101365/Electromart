import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const { login, notify } = useShop();
  const { t } = useLang();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async e => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await login(email, password);
      notify(t('toast.signedIn'));
      navigate(location.state?.from || '/profile');
    } catch (err) {
      setError(err.network ? t('common.serverDown') : err.message);
      setBusy(false);
    }
  };

  return (
    <AuthShell title={t('auth.welcome')} subtitle={t('auth.welcomeSub')}>
      <form onSubmit={handleLogin} className="stack">
        <label>
          {t('auth.email')}
          <div className="input-icon">
            <i className="fa-regular fa-envelope" />
            <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
        </label>
        <label>
          {t('auth.password')}
          <div className="input-icon">
            <i className="fa-solid fa-lock" />
            <input type={show ? 'text' : 'password'} placeholder={t('auth.passwordPh')} value={password} onChange={e => setPassword(e.target.value)} required />
            <button type="button" className="peek" onClick={() => setShow(s => !s)} aria-label="Show password">
              <i className={`fa-regular ${show ? 'fa-eye-slash' : 'fa-eye'}`} />
            </button>
          </div>
        </label>
        <div className="row-between">
          <label className="check"><input type="checkbox" defaultChecked /> {t('auth.remember')}</label>
          <Link to="/forgot-password" className="link">{t('auth.forgot')}</Link>
        </div>
        {error && <p className="form-error"><i className="fa-solid fa-circle-exclamation" /> {error}</p>}
        <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={busy}>{busy ? t('auth.wait') : t('auth.signin')}</button>
      </form>
      <p className="auth-switch">{t('auth.noAccount')} <Link to="/signup" className="link">{t('auth.createOne')}</Link></p>
    </AuthShell>
  );
}
