import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../img/LOGO.png';
import { useShop } from '../context/ShopContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const { notify } = useShop();

  const subscribe = e => {
    e.preventDefault();
    notify(`Subscribed with ${email}. Welcome aboard!`);
    setEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-newsletter">
          <div>
            <h3>Get exclusive deals in your inbox</h3>
            <p>Join 25,000+ subscribers. New launches, flash sales and tech tips — no spam.</p>
          </div>
          <form onSubmit={subscribe}>
            <input type="email" required placeholder="Your email address" value={email} onChange={e => setEmail(e.target.value)} />
            <button className="btn btn-primary" type="submit">Subscribe</button>
          </form>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand brand-light">
              <img src={Logo} alt="ElectroMart700" />
              <span>Electro<b>Mart</b><small>700</small></span>
            </Link>
            <p>Bangladesh's trusted destination for genuine electronics, gadgets and accessories — with official warranty and fast nationwide delivery.</p>
            <div className="socials">
              <a href="https://facebook.com" aria-label="Facebook"><i className="fa-brands fa-facebook-f" /></a>
              <a href="https://instagram.com" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a>
              <a href="https://youtube.com" aria-label="YouTube"><i className="fa-brands fa-youtube" /></a>
              <a href="https://x.com" aria-label="X"><i className="fa-brands fa-x-twitter" /></a>
            </div>
          </div>

          <div>
            <h4>Shop</h4>
            <ul>
              <li><Link to="/products">All Products</Link></li>
              <li><Link to="/categories">Categories</Link></li>
              <li><Link to="/deals">Today's Deals</Link></li>
              <li><Link to="/products?sort=newest">New Arrivals</Link></li>
              <li><Link to="/wishlist">Wishlist</Link></li>
            </ul>
          </div>

          <div>
            <h4>Customer Care</h4>
            <ul>
              <li><Link to="/profile">My Account</Link></li>
              <li><Link to="/track-order">Track Order</Link></li>
              <li><Link to="/shipping-returns">Shipping & Returns</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms & Conditions</Link></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Get in Touch</h4>
            <p><i className="fa-solid fa-location-dot" /> House 12, Road 7, Dhanmondi, Dhaka 1205</p>
            <p><i className="fa-solid fa-phone" /> +880 1700-000700</p>
            <p><i className="fa-regular fa-envelope" /> support@electromart700.com</p>
            <p><i className="fa-regular fa-clock" /> Sat – Thu, 10am – 9pm</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} ElectroMart700. All rights reserved.</p>
          <div className="payments">
            <span>We accept</span>
            <i className="fa-brands fa-cc-visa" />
            <i className="fa-brands fa-cc-mastercard" />
            <i className="fa-brands fa-cc-amex" />
            <b className="pay-chip">bKash</b>
            <b className="pay-chip">Nagad</b>
            <b className="pay-chip">COD</b>
          </div>
        </div>
      </div>
    </footer>
  );
}
