// =============================================
// Privacy Policy Page Component
// =============================================

import React from 'react';
import '../../App.css';

export default function Privacy() {
  return (
    <div className="privacy-page section-padding" style={{ marginTop: '80px' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 style={{ fontSize: '32px', color: '#0A1F52', marginBottom: '20px' }}>Privacy Policy</h1>
        <p style={{ color: '#666', fontSize: '12px', marginBottom: '20px' }}>Last Updated: July 2026</p>
        
        <div style={{ color: '#475569', fontSize: '15px', display: 'flex', flexDirection: 'column', gap: '20px', lineHeight: '1.7' }}>
          <p>
            At AB Travels South India, we value the security of your private data. This document outlines what details we compile when you use our website, book services, or submit inquiries.
          </p>
          
          <h3 style={{ color: '#0A1F52', marginTop: '10px' }}>1. Data Collection</h3>
          <p>
            We process input fields when you submit bookings, contact us, or register profiles. This includes your name, email, phone number, pickup/drop coordinates, and travel schedules.
          </p>

          <h3 style={{ color: '#0A1F52', marginTop: '10px' }}>2. Data Safety</h3>
          <p>
            All network communication takes place over HTTPS. Payment transactions are processed securely through Razorpay APIs. No raw credit card, net banking, or UPI pins are ever logged or saved on our servers.
          </p>

          <h3 style={{ color: '#0A1F52', marginTop: '10px' }}>3. Contact Information</h3>
          <p>
            If you have questions about data safety practices or want to request profile cleanup, contact us at <a href="mailto:info@abtravelssouthindia.com" style={{ color: '#b8911f' }}>info@abtravelssouthindia.com</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
