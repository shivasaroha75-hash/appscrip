

import "./index.css";
import { Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer-container">
      {/* 📨 Newsletter */}
      <div className="newsletter-section">
        <h3>BE THE FIRST TO KNOW</h3>
        <p>Sign up for updates from mettà muse.</p>
        <div className="subscribe-box">
          <input type="email" placeholder="Enter your e-mail..." />
          <button>SUBSCRIBE</button>
        </div>
      </div>

      {/* 🧭 Footer Links */}
      <div className="footer-links">
        <div className="footer-column">
          <h4>mettà muse</h4>
          <ul>
            <li>About Us</li>
            <li>Stories</li>
            <li>Artisans</li>
            <li>Boutiques</li>
            <li>Contact Us</li>
            <li>EU Compliances Docs</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li>Orders & Shipping</li>
            <li>Join/Login as a Seller</li>
            <li>Payment & Pricing</li>
            <li>Return & Refunds</li>
            <li>FAQs</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        <div className="footer-column contact-column">
          <h4>Contact Us</h4>
          <p>+44 221 133 5360</p>
          <p>customercare@mettamuse.com</p>
          <h4>Currency</h4>
          <p>🌐 USD</p>
          <small>
            Transactions will be completed in Euros and a currency reference is
            available on hover.
          </small>
        </div>
      </div>

      {/* 🌐 Social + Payment */}
      <div className="footer-bottom">
        <div className="social-icons">
          <Instagram className="icon" />
          <Linkedin className="icon" />
        </div>
        <div className="payment-icons">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg"
            alt="Visa"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/a/a4/Mastercard_2019_logo.svg"
            alt="Mastercard"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/5/5e/PayPal_Logo.svg"
            alt="PayPal"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/3/30/Google_Pay_Logo.svg"
            alt="GPay"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
            alt="ApplePay"
          />
        </div>
      </div>

      {/* ⚡ Copyright */}
      <div className="copyright">
        <p>Copyright © 2025 mettà muse. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
