import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import logoImg from '../assets/ruthra_logo.png';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <div className="footer-brand-logo">
              <img src={logoImg} alt="Ruthra Assam Tea" className="footer-logo-img" />
            </div>
            <p className="footer-brand-desc">
              "Garden Fresh Feel In Every Sip"
              <br />
              Every Morning, Every Sip, Pure Joy. Ruthra brings the refreshing character of Assam tea to your everyday cup.
            </p>
            <div className="social-icons-row">
              <a href="#facebook" className="social-icon-btn" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="#instagram" className="social-icon-btn" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#twitter" className="social-icon-btn" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="#youtube" className="social-icon-btn" aria-label="YouTube">
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="footer-column-title">Quick Links</h4>
            <ul className="footer-nav-list">
              <li>
                <Link to="/" className="footer-nav-link">Home</Link>
              </li>
              <li>
                <Link to="/about" className="footer-nav-link">About Us</Link>
              </li>
              <li>
                <Link to="/products" className="footer-nav-link">Products</Link>
              </li>
              <li>
                <Link to="/gallery" className="footer-nav-link">Gallery</Link>
              </li>
              <li>
                <Link to="/why-ruthra" className="footer-nav-link">Why Ruthra</Link>
              </li>
              <li>
                <Link to="/contact" className="footer-nav-link">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="footer-column-title">Our Collection</h4>
            <ul className="footer-nav-list">
              <li>
                <Link to="/products/ruthra-assam-blend-red" className="footer-nav-link">Ruthra Assam Blend Tea</Link>
              </li>
              <li>
                <Link to="/products/ruthra-assam-blended-hotel-special" className="footer-nav-link">Hotel Special Blend</Link>
              </li>
              <li>
                <Link to="/products/ruthra-assam-blended-home-special" className="footer-nav-link">Home Special Blend</Link>
              </li>
              <li>
                <Link to="/products/ruthra-assam-premium-white" className="footer-nav-link">Ruthra Premium Tea</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="footer-column-title">Contact Us</h4>
            <div className="footer-contact-item">
              <FaMapMarkerAlt className="footer-contact-icon" />
              <span>
                <strong>RUTHRA ENTERPRISES</strong><br />
                1/31, Uthukuli Road, Chengapalli,<br />
                Uthukuli Block, Tirupur - 638812,<br />
                Tamil Nadu, India
              </span>
            </div>
            <div className="footer-contact-item">
              <FaPhoneAlt className="footer-contact-icon" />
              <span><strong>+91 96597 84836</strong> (WhatsApp)<br />+91 79048 87077</span>
            </div>
            <div className="footer-contact-item">
              <FaEnvelope className="footer-contact-icon" />
              <span>ruthratea@gmail.com</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Ruthra Enterprises. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
