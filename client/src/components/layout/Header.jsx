// =============================================
// Header Component — Navigation
// =============================================

import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Header.css';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const navigate = useNavigate();
  const location = useLocation();

  // Get user from localStorage
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 50);

      if (currentY <= 80) {
        setHidden(false);
      } else if (currentY > lastScrollY.current + 6) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 6) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
    setHidden(false);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <header className={`site-header ${scrolled ? 'header-scrolled' : ''} ${hidden && !isOpen ? 'header-hidden' : ''}`}>
      <div className="header-container">
        <Link to="/" className="logo-section">
          <span className="logo-ab">AB</span>
          <div className="logo-text">
            <span className="logo-title">AB Travels</span>
            <span className="logo-tagline">South India</span>
          </div>
        </Link>

        {/* Mobile menu toggle */}
        <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Navigation">
          <span className={`bar ${isOpen ? 'open' : ''}`}></span>
          <span className={`bar ${isOpen ? 'open' : ''}`}></span>
          <span className={`bar ${isOpen ? 'open' : ''}`}></span>
        </button>

        {/* Navigation links */}
        <nav className={`nav-menu ${isOpen ? 'nav-open' : ''}`}>
          <div className="nav-links-group">
            <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
            <Link to="/services" className={`nav-link ${location.pathname === '/services' ? 'active' : ''}`}>Services</Link>
            <Link to="/vehicles" className={`nav-link ${location.pathname === '/vehicles' ? 'active' : ''}`}>Fleet</Link>
            <Link to="/gallery" className={`nav-link ${location.pathname === '/gallery' ? 'active' : ''}`}>Gallery</Link>
            <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}>Contact</Link>
          </div>

          <div className="nav-auth-buttons">
            <a href="tel:+919008882828" className="header-phone-link" title="Call Us 24/7">
              <span className="phone-dot" aria-hidden="true"></span>
              <span className="phone-number">+91 90088 82828</span>
            </a>
            {user ? (
              <>
                <Link to={user.role === 'customer' ? '/my/dashboard' : '/admin/dashboard'} className="btn btn-secondary nav-btn">
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="btn btn-outline nav-btn logout-btn">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link-login">Sign in</Link>
                <Link to="/book" className="btn btn-primary nav-btn">Book a Ride</Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
