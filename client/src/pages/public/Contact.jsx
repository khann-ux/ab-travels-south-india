// =============================================
// Contact Page Component
// =============================================

import React, { useState } from 'react';
import '../../App.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const response = await fetch('/api/public/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();

      if (!response.ok) throw new Error(data.error || 'Failed to submit form.');

      setSuccessMsg(data.message);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page section-padding" style={{ marginTop: '80px' }}>
      <div className="container">
        <div className="section-header">
          <h2>Contact Us</h2>
          <p>Have questions about bookings, prices, or customized travel routes? Get in touch with our team.</p>
        </div>

        <div className="contact-layout">
          {/* Contact details */}
          <div className="contact-info-panel">
            <h3 style={{ fontSize: '24px', color: '#1A3A8F', marginBottom: '10px' }}>Office HeadQuarters</h3>
            <p style={{ color: '#666', marginBottom: '20px' }}>Visit our office or call us anytime. Our support is active 24 hours.</p>

            <div className="contact-detail-item">
              <span className="contact-icon">📍</span>
              <div className="contact-text">
                <h4>Physical Address</h4>
                <p>11, 1st Main Road, Opp. SBI Bank, Anand Nagar, Bangalore 560024</p>
                <a
                  href="https://maps.app.goo.gl/WkRTVitjJYk26o88A"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', marginTop: '6px', color: '#1A3A8F', fontWeight: '600', fontSize: '13px', textDecoration: 'underline' }}
                >
                  📍 Open Live Location on Google Maps ↗
                </a>
                <p style={{ marginTop: '5px', fontSize: '13px', color: '#b8911f', fontWeight: 'bold' }}>Proprietor: Imtiyaz Khan</p>
              </div>
            </div>

            <div className="contact-detail-item">
              <span className="contact-icon">📞</span>
              <div className="contact-text">
                <h4>Phone Numbers</h4>
                <p>
                  <a href="tel:+919008882828">+91 90088 82828</a><br />
                  <a href="tel:+919845986768">+91 98459 86768</a>
                </p>
              </div>
            </div>

            <div className="contact-detail-item">
              <span className="contact-icon">✉️</span>
              <div className="contact-text">
                <h4>Business Email</h4>
                <p><a href="mailto:info@abtravelssouthindia.com">info@abtravelssouthindia.com</a></p>
              </div>
            </div>

            <div className="contact-detail-item">
              <span className="contact-icon">⏰</span>
              <div className="contact-text">
                <h4>Business Hours</h4>
                <p>Booking office: 9:00 AM - 9:00 PM<br />Cab dispatch operations: 24/7</p>
              </div>
            </div>

            <div className="map-embed" style={{ marginTop: '20px', height: '300px' }}>
              <iframe
                title="Office Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9268686167814!2d77.5919095!3d12.9767471!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1672f13f1c1f%3A0x7d97637dbec9a0f4!2sBangalore%20General%20Post%20Office!5e0!3m2!1sen!2sin!4v1692342562471!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
            <a
              href="https://maps.app.goo.gl/WkRTVitjJYk26o88A"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '12px', width: '100%', textDecoration: 'none' }}
            >
              📍 Open in Google Maps / Get Directions ↗
            </a>
          </div>

          {/* Form wrapper */}
          <div style={{ background: '#ffffff', padding: '40px', borderRadius: '24px', boxShadow: 'var(--shadow-md)' }}>
            <h3 style={{ fontSize: '24px', color: '#1A3A8F', marginBottom: '20px' }}>Send Us A Message</h3>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-input"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    className="form-input"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    className="form-input"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Subject</label>
                <input
                  type="text"
                  name="subject"
                  className="form-input"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  name="message"
                  className="form-input"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              {errorMsg && <div className="calc-error animate-fade-in" style={{ marginBottom: '20px' }}>{errorMsg}</div>}
              {successMsg && <div className="booking-success-msg animate-fade-in" style={{ marginBottom: '20px' }}>{successMsg}</div>}

              <button type="submit" className="btn btn-primary w-full pulse-gold-button font-bold" disabled={loading}>
                {loading ? <span className="loading-spinner"></span> : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
