import React from 'react';
import { Link } from 'react-router-dom';

export default function PageHeader({ title, subtitle, crumbs = [] }) {
  return (
    <section className="page-header">
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map(c => (
            <React.Fragment key={c.label}>
              <i className="fa-solid fa-chevron-right" />
              {c.to ? <Link to={c.to}>{c.label}</Link> : <span>{c.label}</span>}
            </React.Fragment>
          ))}
          {!crumbs.length && (
            <>
              <i className="fa-solid fa-chevron-right" />
              <span>{title}</span>
            </>
          )}
        </nav>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}
