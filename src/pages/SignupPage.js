import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell';
import { useShop } from '../context/ShopContext';

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const { login, notify } = useShop();
  const navigate = useNavigate();

  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const strength = [/.{8,}/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter(r => r.test(form.password)).length;

  const handleSignup = e => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setError('Passwords do not match');
      return;
    }
    setError('');
    login(form.email, form.name);
    notify('Account created! Welcome to ElectroMart700.');
    navigate('/profile');
  };

  return (
    <AuthShell title="Create your account" subtitle="Join 50,000+ happy shoppers in under a minute">
      <form onSubmit={handleSignup} className="stack">
        <label>
          Full name
          <div className="input-icon">
            <i className="fa-regular fa-user" />
            <input name="name" placeholder="Your name" value={form.name} onChange={change} required />
          </div>
        </label>
        <label>
          Email address
          <div className="input-icon">
            <i className="fa-regular fa-envelope" />
            <input type="email" name="email" placeholder="you@example.com" value={form.email} onChange={change} required />
          </div>
        </label>
        <label>
          Password
          <div className="input-icon">
            <i className="fa-solid fa-lock" />
            <input type="password" name="password" placeholder="At least 6 characters" value={form.password} onChange={change} required minLength={6} />
          </div>
          {form.password && (
            <div className={`strength s${strength}`}>
              <span /><span /><span /><span />
              <small>{['Weak', 'Weak', 'Fair', 'Good', 'Strong'][strength]}</small>
            </div>
          )}
        </label>
        <label>
          Confirm password
          <div className="input-icon">
            <i className="fa-solid fa-lock" />
            <input type="password" name="confirm" placeholder="Repeat password" value={form.confirm} onChange={change} required />
          </div>
        </label>
        {error && <p className="form-error"><i className="fa-solid fa-circle-exclamation" /> {error}</p>}
        <label className="check">
          <input type="checkbox" required /> I agree to the <Link to="/terms" className="link">Terms</Link> and <Link to="/privacy" className="link">Privacy Policy</Link>
        </label>
        <button type="submit" className="btn btn-primary btn-lg btn-block">Create Account</button>
      </form>
      <p className="auth-switch">Already have an account? <Link to="/login" className="link">Sign in</Link></p>
    </AuthShell>
  );
}
