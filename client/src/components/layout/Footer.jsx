// =============================================
// Footer Component
// =============================================

import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="container footer-grid">
          {/* Col 1 - Brand Info */}
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo">
              <span className="logo-ab">AB</span>
              <span className="logo-title">TRAVELS SOUTH INDIA</span>
            </Link>
            <p className="brand-desc">
              Affordable, safe and comfortable rides across South India. Choose clean cars and travellers for local, airport and outstation journeys.
            </p>
            <p className="brand-proprietor" style={{ fontSize: '13px', color: '#b8911f', marginTop: '10px', fontWeight: 'bold' }}>
              Proprietor: Imtiyaz Khan
            </p>
            <div className="social-icons">
              <a href="#" className="social-link" aria-label="Facebook">FB</a>
              <a href="#" className="social-link" aria-label="Twitter">TW</a>
              <a href="#" className="social-link" aria-label="Instagram">IG</a>
              <a href="#" className="social-link" aria-label="LinkedIn">LI</a>
            </div>
          </div>

          {/* Col 2 - Quick Links */}
          <div className="footer-col">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Our Services</Link></li>
              <li><Link to="/vehicles">Vehicle Fleet</Link></li>
              <li><Link to="/gallery">Photo Gallery</Link></li>
            </ul>
          </div>

          {/* Col 3 - Booking Services */}
          <div className="footer-col">
            <h3 className="footer-title">Our Services</h3>
            <ul className="footer-links">
              <li><Link to="/services/airport-transfer">Airport Pickup & Drop</Link></li>
              <li><Link to="/services/outstation">Outstation Trips</Link></li>
              <li><Link to="/services/local-tour">Local City Tours</Link></li>
              <li><Link to="/services/tempo-traveller">Tempo Traveller Booking</Link></li>
              <li><Link to="/services/bus-booking">Bus & Coach Rentals</Link></li>
            </ul>
          </div>

          {/* Col 4 - Contact Info */}
          <div className="footer-col">
            <h3 className="footer-title">Get In Touch</h3>
            <ul className="footer-contact">
              <li>
                <span className="icon">📍</span>
                <span className="text">
                  <a
                    href="https://maps.app.goo.gl/WkRTVitjJYk26o88A"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'inherit', textDecoration: 'none' }}
                  >
                    11, 1st Main Road, Opp. SBI Bank, Anand Nagar, Bangalore 560024
                    <span style={{ color: 'var(--gold-400)', fontSize: '12px', display: 'block', marginTop: '4px', textDecoration: 'underline' }}>
                      📍 Open Google Maps Location ↗
                    </span>
                  </a>
                </span>
              </li>
              <li>
                <span className="icon">📞</span>
                <span className="text">
                  <a href="tel:+919008882828">+91 90088 82828</a><br />
                  <a href="tel:+919845986768">+91 98459 86768</a>
                </span>
              </li>
              <li>
                <span className="icon">✉️</span>
                <span className="text"><a href="mailto:info@abtravelssouthindia.com">info@abtravelssouthindia.com</a></span>
              </li>
              <li>
                <span className="icon">⏰</span>
                <span className="text">24/7 Booking Support Available</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-flex">
          <p className="copyright">
            &copy; {currentYear} <strong>AB Travels South India</strong>. All Rights Reserved.
          </p>
          <div className="footer-legal-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms & Conditions</Link>
            <Link to="/refund-policy">Refund Policy</Link>
            <Link to="/cancellation-policy">Cancellation Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
