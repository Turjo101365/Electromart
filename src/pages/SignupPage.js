import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { signup, notify } = useShop();
  const { t } = useLang();
  const navigate = useNavigate();

  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const strength = [/.{8,}/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter(r => r.test(form.password)).length;

  const handleSignup = async e => {
    e.preventDefault();
    if (form.password !== form.confirm) return setError(t('auth.mismatch'));
    setError('');
    setBusy(true);
    try {
      await signup(form.name, form.email, form.password);
      notify(t('toast.signedUp'));
      navigate('/profile');
    } catch (err) {
      setError(err.network ? t('common.serverDown') : err.message);
      setBusy(false);
    }
  };

  return (
    <AuthShell title={t('auth.createTitle')} subtitle={t('auth.createSub')}>
      <form onSubmit={handleSignup} className="stack">
        <label>
          {t('auth.name')}
          <div className="input-icon">
            <i className="fa-regular fa-user" />
            <input name="name" placeholder={t('auth.namePh')} value={form.name} onChange={change} required />
          </div>
        </label>
        <label>
          {t('auth.email')}
          <div className="input-icon">
            <i className="fa-regular fa-envelope" />
            <input type="email" name="email" placeholder="you@example.com" value={form.email} onChange={change} required />
          </div>
        </label>
        <label>
          {t('auth.password')}
          <div className="input-icon">
            <i className="fa-solid fa-lock" />
            <input type="password" name="password" placeholder={t('auth.min6')} value={form.password} onChange={change} required minLength={6} />
          </div>
          {form.password && (
            <div className={`strength s${strength}`}>
              <span /><span /><span /><span />
              <small>{t('auth.strength').split('|')[strength]}</small>
            </div>
          )}
        </label>
        <label>
          {t('auth.confirm')}
          <div className="input-icon">
            <i className="fa-solid fa-lock" />
            <input type="password" name="confirm" placeholder={t('auth.confirmPh')} value={form.confirm} onChange={change} required />
          </div>
        </label>
        {error && <p className="form-error"><i className="fa-solid fa-circle-exclamation" /> {error}</p>}
        <label className="check">
          <input type="checkbox" required /> <Link to="/terms" className="link">{t('auth.agree')}</Link>
        </label>
        <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={busy}>{busy ? t('auth.wait') : t('auth.create')}</button>
      </form>
      <p className="auth-switch">{t('auth.haveAccount')} <Link to="/login" className="link">{t('auth.signin')}</Link></p>
    </AuthShell>
  );
}
