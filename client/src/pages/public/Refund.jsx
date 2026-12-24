// =============================================
// Refund Policy Page Component
// =============================================

import React from 'react';
import '../../App.css';

export default function Refund() {
  return (
    <div className="refund-page section-padding" style={{ marginTop: '80px' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 style={{ fontSize: '32px', color: '#0A1F52', marginBottom: '20px' }}>Refund Policy</h1>
        <p style={{ color: '#666', fontSize: '12px', marginBottom: '20px' }}>Last Updated: July 2026</p>
        
        <div style={{ color: '#475569', fontSize: '15px', display: 'flex', flexDirection: 'column', gap: '20px', lineHeight: '1.7' }}>
          <p>
            This policy outlines your entitlement to refunds on cancelled bookings with AB Travels South India.
          </p>
          
          <h3 style={{ color: '#0A1F52', marginTop: '10px' }}>1. Refund Processing Window</h3>
          <p>
            When a refund is approved, the funds are credited automatically back to the original source account (UPI, credit/debit card, or net banking) used during checkout.
          </p>

          <h3 style={{ color: '#0A1F52', marginTop: '10px' }}>2. Timeline</h3>
          <p>
            Refunds typically appear in your account within 3 to 5 business days, depending on standard bank processing rules. If the refund does not reflect within this period, contact us at <a href="mailto:refunds@abtravelssouthindia.com" style={{ color: '#b8911f' }}>refunds@abtravelssouthindia.com</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
