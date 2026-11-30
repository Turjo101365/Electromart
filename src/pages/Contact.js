import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useShop } from '../context/ShopContext';

const channels = [
  { icon: 'fa-phone', title: 'Call us', lines: ['+880 1700-000700', 'Sat – Thu, 10am – 9pm'], href: 'tel:+8801700000700' },
  { icon: 'fa-envelope', title: 'Email us', lines: ['support@electromart700.com', 'Reply within 24 hours'], href: 'mailto:support@electromart700.com' },
  { icon: 'fa-location-dot', title: 'Visit our store', lines: ['House 12, Road 7, Dhanmondi', 'Dhaka 1205, Bangladesh'] },
  { icon: 'fa-comments', title: 'Live chat', lines: ['Chat with our experts', 'Average reply: 2 minutes'] },
];

export default function Contact() {
  const { notify } = useShop();
  const [form, setForm] = useState({ name: '', email: '', subject: 'General enquiry', message: '' });
  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  return (
    <>
      <PageHeader title="Contact Us" subtitle="Questions about a product or an order? We're here to help." />
      <section className="section section-tight">
        <div className="container">
          <div className="channel-grid">
            {channels.map(c => {
              const Tag = c.href ? 'a' : 'div';
              return (
                <Tag className="channel" key={c.title} {...(c.href ? { href: c.href } : {})}>
                  <span className="value-icon"><i className={`fa-solid ${c.icon}`} /></span>
                  <h3>{c.title}</h3>
                  {c.lines.map(l => <p key={l}>{l}</p>)}
                </Tag>
              );
            })}
          </div>

          <div className="contact-grid">
            <form
              className="card"
              onSubmit={e => {
                e.preventDefault();
                notify(`Thanks ${form.name.split(' ')[0]}! We'll get back to you shortly.`);
                setForm({ name: '', email: '', subject: 'General enquiry', message: '' });
              }}
            >
              <h3>Send us a message</h3>
              <p className="muted small">Fill in the form and our team will respond within one business day.</p>
              <div className="form-grid">
                <label>Your name<input name="name" required value={form.name} onChange={change} placeholder="Full name" /></label>
                <label>Email<input type="email" name="email" required value={form.email} onChange={change} placeholder="you@example.com" /></label>
                <label className="span-2">Subject
                  <select name="subject" value={form.subject} onChange={change}>
                    <option>General enquiry</option>
                    <option>Order support</option>
                    <option>Returns & warranty</option>
                    <option>Corporate / bulk orders</option>
                  </select>
                </label>
                <label className="span-2">Message<textarea name="message" rows={5} required value={form.message} onChange={change} placeholder="How can we help?" /></label>
              </div>
              <button className="btn btn-primary btn-lg" type="submit"><i className="fa-regular fa-paper-plane" /> Send Message</button>
            </form>

            <div className="map-card">
              <iframe
                title="ElectroMart700 store location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=90.365%2C23.735%2C90.39%2C23.752&layer=mapnik&marker=23.7436%2C90.3772"
                loading="lazy"
              />
              <div className="map-info">
                <strong>Need quick answers?</strong>
                <p>Most questions about delivery, payment and returns are answered in our <Link to="/faq" className="link">FAQ</Link>.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
