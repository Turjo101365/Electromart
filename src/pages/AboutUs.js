import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { aboutImage } from '../data/products';

const values = [
  { icon: 'fa-certificate', title: '100% Genuine', text: 'Every product comes from authorised distributors with an official warranty — never grey-market.' },
  { icon: 'fa-hand-holding-dollar', title: 'Fair Pricing', text: 'We compare prices daily so you always get the best value, plus EMI and seasonal deals.' },
  { icon: 'fa-truck-fast', title: 'Fast Delivery', text: 'Same-day delivery in Dhaka and 2–3 day delivery to all 64 districts of Bangladesh.' },
  { icon: 'fa-heart', title: 'Customer First', text: 'Real people offering honest advice before and after you buy. Your satisfaction is our metric.' },
];

const team = [
  { name: 'Ayesha Siddiqua', role: 'Founder & CEO' },
  { name: 'Mahir Chowdhury', role: 'Head of Technology' },
  { name: 'Nabila Karim', role: 'Customer Experience Lead' },
  { name: 'Sakib Hossain', role: 'Operations Manager' },
];

const milestones = [
  { year: '2018', text: 'Started as a small gadget shop in Dhanmondi, Dhaka.' },
  { year: '2020', text: 'Launched online store and nationwide delivery.' },
  { year: '2022', text: 'Became official partner of 12 global brands.' },
  { year: '2025', text: 'Crossed 50,000 happy customers across Bangladesh.' },
];

export default function AboutUs() {
  return (
    <>
      <PageHeader title="About ElectroMart700" subtitle="Bringing the world's best technology closer to you since 2018." />

      <section className="section">
        <div className="container about-grid">
          <div className="about-img">
            <img src={aboutImage} alt="The ElectroMart700 team at work" />
            <div className="about-badge"><strong>7+</strong><span>Years of trust</span></div>
          </div>
          <div>
            <span className="kicker">Our story</span>
            <h2>Built by tech lovers, for tech lovers</h2>
            <p className="muted">
              ElectroMart700 began with a simple idea: buying electronics in Bangladesh should be easy, honest and enjoyable. Too many people were
              paying high prices for products with questionable origins and no real after-sales support.
            </p>
            <p className="muted">
              Today we're one of the country's fastest-growing electronics retailers, offering thousands of genuine products from Apple, Samsung,
              Sony, Dell and more — with transparent pricing, flexible payments and a support team that actually picks up the phone.
            </p>
            <div className="about-stats">
              <div><strong>50K+</strong><span>Customers</span></div>
              <div><strong>2,000+</strong><span>Products</span></div>
              <div><strong>64</strong><span>Districts served</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head center">
            <div>
              <span className="kicker">What we stand for</span>
              <h2>Our Values</h2>
            </div>
          </div>
          <div className="value-grid">
            {values.map(v => (
              <div className="value-card" key={v.title}>
                <span className="value-icon"><i className={`fa-solid ${v.icon}`} /></span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head center">
            <div>
              <span className="kicker">Our journey</span>
              <h2>Milestones</h2>
            </div>
          </div>
          <div className="milestones">
            {milestones.map(m => (
              <div className="milestone" key={m.year}>
                <strong>{m.year}</strong>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head center">
            <div>
              <span className="kicker">The people</span>
              <h2>Meet Our Team</h2>
            </div>
          </div>
          <div className="team-grid">
            {team.map(t => (
              <div className="team-card" key={t.name}>
                <span className="avatar xxl">{t.name.split(' ').map(w => w[0]).join('')}</span>
                <h3>{t.name}</h3>
                <p>{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>Ready to upgrade your tech?</h2>
              <p>Explore thousands of genuine products with official warranty.</p>
            </div>
            <div className="cta-actions">
              <Link to="/products" className="btn btn-primary btn-lg">Shop Now</Link>
              <Link to="/contact" className="btn btn-ghost btn-lg">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
