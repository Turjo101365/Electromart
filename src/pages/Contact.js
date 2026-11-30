import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { api } from '../api';
import { useShop } from '../context/ShopContext';
import { useLang } from '../i18n/LanguageContext';
import { WHATSAPP } from '../data/products';

const empty = { name: '', email: '', subject: 'ct.s1', message: '' };

export default function Contact() {
  const { notify } = useShop();
  const { t, num } = useLang();
  const [form, setForm] = useState(empty);
  const [busy, setBusy] = useState(false);
  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const channels = [
    { icon: 'fa-solid fa-phone', title: t('ct.call'), lines: [num('01700-000700'), t('ct.hours')], href: 'tel:+8801700000700' },
    { icon: 'fa-solid fa-envelope', title: t('ct.emailUs'), lines: ['support@electromart700.com', t('ct.reply')], href: 'mailto:support@electromart700.com' },
    { icon: 'fa-solid fa-location-dot', title: t('ct.visit'), lines: [t('ct.addr1'), t('ct.addr2')] },
    { icon: 'fa-brands fa-whatsapp', title: t('ct.whatsapp'), lines: [t('ct.whatsappSub'), num('01700-000700')], href: WHATSAPP },
  ];

  const submit = async e => {
    e.preventDefault();
    setBusy(true);
    try {
      await api('/contact', { method: 'POST', body: { ...form, subject: t(form.subject) } });
      notify(t('toast.messageSent'));
      setForm(empty);
    } catch (err) {
      notify(err.network ? t('common.serverDown') : err.message, 'info');
    }
    setBusy(false);
  };

  return (
    <>
      <PageHeader title={t('ct.title')} subtitle={t('ct.sub')} />
      <section className="band band-cream">
        <div className="container">
          <div className="channel-grid">
            {channels.map(c => {
              const Tag = c.href ? 'a' : 'div';
              return (
                <Tag className="channel" key={c.title} {...(c.href ? { href: c.href } : {})}>
                  <span className="value-icon"><i className={c.icon} /></span>
                  <h3>{c.title}</h3>
                  {c.lines.map(l => <p key={l}>{l}</p>)}
                </Tag>
              );
            })}
          </div>

          <div className="contact-grid">
            <form className="card" onSubmit={submit}>
              <h3>{t('ct.send')}</h3>
              <p className="muted small">{t('ct.sendSub')}</p>
              <div className="form-grid">
                <label>{t('ct.name')}<input name="name" required value={form.name} onChange={change} /></label>
                <label>{t('co.email')}<input type="email" name="email" required value={form.email} onChange={change} placeholder="you@example.com" /></label>
                <label className="span-2">{t('ct.subject')}
                  <select name="subject" value={form.subject} onChange={change}>
                    {['ct.s1', 'ct.s2', 'ct.s3', 'ct.s4'].map(k => <option key={k} value={k}>{t(k)}</option>)}
                  </select>
                </label>
                <label className="span-2">{t('ct.message')}<textarea name="message" rows={5} required value={form.message} onChange={change} placeholder={t('ct.messagePh')} /></label>
              </div>
              <button className="btn btn-primary btn-lg" type="submit" disabled={busy}><i className="fa-regular fa-paper-plane" /> {t('ct.btn')}</button>
            </form>

            <div className="map-card">
              <iframe
                title="ElectroMart700"
                src="https://www.openstreetmap.org/export/embed.html?bbox=90.365%2C23.735%2C90.39%2C23.752&layer=mapnik&marker=23.7436%2C90.3772"
                loading="lazy"
              />
              <div className="map-info">
                <strong>{t('ct.quick')}</strong>
                <p>{t('ct.quickSub')} <Link to="/faq" className="link">{t('nav.faq')}</Link></p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
