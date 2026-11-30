import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell';
import { useShop } from '../context/ShopContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const { login, notify } = useShop();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = e => {
    e.preventDefault();
    login(email);
    notify('Welcome back! You are signed in.');
    navigate(location.state?.from || '/profile');
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to your ElectroMart700 account">
      <form onSubmit={handleLogin} className="stack">
        <label>
          Email address
          <div className="input-icon">
            <i className="fa-regular fa-envelope" />
            <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
        </label>
        <label>
          Password
          <div className="input-icon">
            <i className="fa-solid fa-lock" />
            <input type={show ? 'text' : 'password'} placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} />
            <button type="button" className="peek" onClick={() => setShow(s => !s)} aria-label="Show password">
              <i className={`fa-regular ${show ? 'fa-eye-slash' : 'fa-eye'}`} />
            </button>
          </div>
        </label>
        <div className="row-between">
          <label className="check"><input type="checkbox" defaultChecked /> Remember me</label>
          <Link to="/forgot-password" className="link">Forgot password?</Link>
        </div>
        <button type="submit" className="btn btn-primary btn-lg btn-block">Sign In</button>
      </form>
      <div className="divider"><span>or continue with</span></div>
      <div className="social-auth">
        <button type="button" className="btn btn-outline"><i className="fa-brands fa-google" /> Google</button>
        <button type="button" className="btn btn-outline"><i className="fa-brands fa-facebook-f" /> Facebook</button>
      </div>
      <p className="auth-switch">Don't have an account? <Link to="/signup" className="link">Create one</Link></p>
    </AuthShell>
  );
}
