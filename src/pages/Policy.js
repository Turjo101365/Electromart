import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const policies = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'January 2025',
    sections: [
      ['Information we collect', 'We collect the information you provide when creating an account or placing an order — such as your name, email, phone number and delivery address — along with basic usage data that helps us improve the website.'],
      ['How we use your information', 'Your information is used to process and deliver orders, provide customer support, send order updates and, if you opt in, share offers and newsletters. We never sell your personal data.'],
      ['Payment security', 'Payments are processed by certified payment partners (bKash, Nagad and card gateways). ElectroMart700 never stores your full card details.'],
      ['Cookies', 'We use cookies and local storage to keep you signed in, remember your cart and understand how the site is used. You can disable cookies in your browser settings.'],
      ['Your rights', 'You can view, update or delete your personal information at any time from your account page or by contacting support@electromart700.com.'],
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'January 2025',
    sections: [
      ['Acceptance of terms', 'By using ElectroMart700 you agree to these terms. Please read them carefully before placing an order.'],
      ['Products & pricing', 'We make every effort to display accurate product information and prices. In the rare case of a pricing error, we will contact you before processing your order.'],
      ['Orders', 'An order is confirmed once you receive a confirmation from us. We reserve the right to cancel orders in cases of suspected fraud or stock unavailability, with a full refund.'],
      ['Warranty', 'Products carry the manufacturer\'s official warranty. Warranty does not cover physical damage, liquid damage or unauthorised repairs.'],
      ['Limitation of liability', 'ElectroMart700 is not liable for indirect or consequential losses arising from the use of products purchased on our website.'],
      ['Governing law', 'These terms are governed by the laws of the People\'s Republic of Bangladesh.'],
    ],
  },
  shipping: {
    title: 'Shipping & Returns',
    updated: 'January 2025',
    sections: [
      ['Delivery times', 'Inside Dhaka: same day for orders before 2pm, otherwise next day. Outside Dhaka: 2–3 working days via our courier partners.'],
      ['Delivery charges', 'Free delivery on orders above ৳5,000. A flat ৳120 delivery fee applies to smaller orders anywhere in Bangladesh.'],
      ['Inspecting your order', 'Please check the package in front of the delivery person. If the box is damaged or tampered with, you may refuse the delivery.'],
      ['Returns', 'Unused items in original sealed packaging may be returned within 7 days of delivery for a full refund or exchange.'],
      ['Defective products', 'If a product is defective on arrival, contact us within 48 hours and we will replace it at no cost, including pickup.'],
      ['Refunds', 'Approved refunds are processed within 5–7 working days to your original payment method or via bKash/Nagad.'],
    ],
  },
};

export default function Policy({ type }) {
  const p = policies[type];
  return (
    <>
      <PageHeader title={p.title} subtitle={`Last updated: ${p.updated}`} />
      <section className="section section-tight">
        <div className="container policy-layout">
          <aside className="policy-nav card">
            <h4>On this page</h4>
            {p.sections.map(([h], i) => <a key={h} href={`#s${i}`}>{h}</a>)}
            <hr />
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms & Conditions</Link>
            <Link to="/shipping-returns">Shipping & Returns</Link>
          </aside>
          <article className="card prose">
            {p.sections.map(([h, t], i) => (
              <section key={h} id={`s${i}`}>
                <h2>{i + 1}. {h}</h2>
                <p>{t}</p>
              </section>
            ))}
            <p className="muted">Questions? <Link to="/contact" className="link">Contact us</Link> anytime.</p>
          </article>
        </div>
      </section>
    </>
  );
}
