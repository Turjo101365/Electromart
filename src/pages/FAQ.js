import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const groups = [
  {
    title: 'Orders & Payment',
    items: [
      ['How do I place an order?', 'Browse our shop, add products to your cart and click "Proceed to Checkout". Enter your shipping details, choose a payment method and confirm. You will receive an order ID instantly.'],
      ['What payment methods do you accept?', 'We accept Cash on Delivery, bKash, Nagad, and all major Visa, Mastercard and American Express credit/debit cards.'],
      ['Do you offer EMI?', 'Yes. 0% EMI for up to 12 months is available on orders over ৳10,000 with credit cards from our 12 partner banks.'],
      ['Can I cancel my order?', 'You can cancel any order free of charge before it is shipped. Just contact our support team with your order ID.'],
    ],
  },
  {
    title: 'Shipping & Delivery',
    items: [
      ['How long does delivery take?', 'Same-day or next-day delivery inside Dhaka, and 2–3 working days to anywhere else in Bangladesh.'],
      ['How much does delivery cost?', 'Delivery is free on orders above ৳5,000. Otherwise a flat fee of ৳120 applies nationwide.'],
      ['How can I track my order?', <>Use our <Link to="/track-order" className="link">Track Order</Link> page with the order ID from your confirmation email.</>],
    ],
  },
  {
    title: 'Returns & Warranty',
    items: [
      ['What is your return policy?', 'Unused products in original packaging can be returned within 7 days of delivery. Defective items are replaced free of charge.'],
      ['Are your products genuine?', 'Absolutely. Every product is sourced from authorised distributors and comes with an official brand warranty.'],
      ['How do I claim warranty?', 'Bring the product and invoice to our store or the brand\'s service centre, or contact us and we will arrange pickup.'],
    ],
  },
];

export default function FAQ() {
  const [open, setOpen] = useState('0-0');

  return (
    <>
      <PageHeader title="Frequently Asked Questions" subtitle="Quick answers about orders, payments, delivery and returns." />
      <section className="section section-tight">
        <div className="container narrow">
          {groups.map((g, gi) => (
            <div className="faq-group" key={g.title}>
              <h2>{g.title}</h2>
              {g.items.map(([q, a], i) => {
                const key = `${gi}-${i}`;
                const isOpen = open === key;
                return (
                  <div className={`faq-item ${isOpen ? 'open' : ''}`} key={key}>
                    <button onClick={() => setOpen(isOpen ? '' : key)}>
                      {q}
                      <i className="fa-solid fa-plus" />
                    </button>
                    <div className="faq-answer"><p>{a}</p></div>
                  </div>
                );
              })}
            </div>
          ))}
          <div className="cta-band small">
            <div>
              <h3>Still have questions?</h3>
              <p>Our support team is happy to help.</p>
            </div>
            <Link to="/contact" className="btn btn-primary">Contact Support</Link>
          </div>
        </div>
      </section>
    </>
  );
}
