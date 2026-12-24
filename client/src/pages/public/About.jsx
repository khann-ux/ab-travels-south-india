// =============================================
// About Us Page Component
// =============================================

import React from 'react';
import '../../App.css';

export default function About() {
  return (
    <div className="about-page section-padding" style={{ marginTop: '80px' }}>
      <div className="container">
        <div className="section-header">
          <h2>About AB Travels South India</h2>
          <p>Delivering premium car rentals, tourist coaches, outstation excursions, and business logistics since 2012.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '40px', alignItems: 'center', marginBottom: '60px' }}>
          <div>
            <h3 style={{ fontSize: '28px', color: '#0F2B6E', marginBottom: '20px' }}>Our Mission</h3>
            <p style={{ color: '#475569', fontSize: '15px', marginBottom: '15px', lineHeight: '1.7' }}>
              At AB Travels South India, we aim to deliver optimal transport solutions. Our fleet consists of pristine, thoroughly cleaned vehicles ranging from economy sedans to spacious SUVs and group coaches, backed by veteran professional drivers.
            </p>
            <p style={{ color: '#475569', fontSize: '15px', lineHeight: '1.7' }}>
              We prioritize safety, comfort, transparent flat rates, and clockwork punctuality to guarantee peace of mind for every single trip, whether it's an airport drop or a 7-day outstation tour of Himachal or Rajasthan.
            </p>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=600&q=80"
              alt="About AB Travels South India"
              style={{ borderRadius: '24px', boxShadow: 'var(--shadow-md)', width: '100%' }}
            />
          </div>
        </div>

        {/* Stats segment */}
        <div style={{ background: 'var(--gradient-luxury)', borderRadius: '24px', padding: '40px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', textAlign: 'center', color: '#fff' }}>
          <div>
            <div style={{ fontSize: '40px', fontWeight: 700, color: 'var(--gold-400)' }}>12+</div>
            <div style={{ fontSize: '14px', textTransform: 'uppercase', color: '#e2e8f0' }}>Years in Service</div>
          </div>
          <div>
            <div style={{ fontSize: '40px', fontWeight: 700, color: 'var(--gold-400)' }}>15,000+</div>
            <div style={{ fontSize: '14px', textTransform: 'uppercase', color: '#e2e8f0' }}>Happy Clients</div>
          </div>
          <div>
            <div style={{ fontSize: '40px', fontWeight: 700, color: 'var(--gold-400)' }}>50+</div>
            <div style={{ fontSize: '14px', textTransform: 'uppercase', color: '#e2e8f0' }}>Verified Drivers</div>
          </div>
        </div>
      </div>
    </div>
  );
}
