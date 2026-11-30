import React from 'react';
import Logo from '../img/LOGO.png';

export default function AuthShell({ title, subtitle, children }) {
  return (
    <section className="auth-section">
      <div className="container">
        <div className="auth-card">
          <div className="auth-side">
            <img src={Logo} alt="ElectroMart700" className="auth-logo" />
            <h2>Your one-stop shop for genuine electronics</h2>
            <ul>
              <li><i className="fa-solid fa-circle-check" /> Track orders in real time</li>
              <li><i className="fa-solid fa-circle-check" /> Save items to your wishlist</li>
              <li><i className="fa-solid fa-circle-check" /> Member-only deals & early access</li>
              <li><i className="fa-solid fa-circle-check" /> Faster checkout every time</li>
            </ul>
          </div>
          <div className="auth-form">
            <h1>{title}</h1>
            {subtitle && <p className="muted">{subtitle}</p>}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
