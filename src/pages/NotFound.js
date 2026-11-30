import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container not-found">
        <strong className="nf-code">404</strong>
        <h1>Page not found</h1>
        <p className="muted">Sorry, the page you're looking for doesn't exist or has been moved.</p>
        <div className="success-actions">
          <Link to="/" className="btn btn-primary"><i className="fa-solid fa-house" /> Go Home</Link>
          <Link to="/products" className="btn btn-outline">Browse Products</Link>
        </div>
      </div>
    </section>
  );
}
