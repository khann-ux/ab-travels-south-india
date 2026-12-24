// =============================================
// Terms and Conditions Page Component
// =============================================

import React from 'react';
import '../../App.css';

export default function Terms() {
  return (
    <div className="terms-page section-padding" style={{ marginTop: '80px' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 style={{ fontSize: '32px', color: '#0A1F52', marginBottom: '20px' }}>Terms & Conditions</h1>
        <p style={{ color: '#666', fontSize: '12px', marginBottom: '20px' }}>Last Updated: July 2026</p>
        
        <div style={{ color: '#475569', fontSize: '15px', display: 'flex', flexDirection: 'column', gap: '20px', lineHeight: '1.7' }}>
          <p>
            By booking a ride or package through AB Travels South India, you agree to comply with the rules outlined below.
          </p>
          
          <h3 style={{ color: '#0A1F52', marginTop: '10px' }}>1. Fare Estimates & Toll Taxes</h3>
          <p>
            Estimated fares do not include state border taxes, parkings, or route toll fees unless explicitly stated otherwise. All such fees are to be settled directly at toll plazas or added to your final checkout invoice based on actual state rules.
          </p>

          <h3 style={{ color: '#0A1F52', marginTop: '10px' }}>2. Driver Daily Allowance Limits</h3>
          <p>
            Driver allowances cover basic boarding. A single day shift allows for a maximum of 12 hours of driving. For overnight travel, night charges apply if driving continues past 10:00 PM.
          </p>

          <h3 style={{ color: '#0A1F52', marginTop: '10px' }}>3. Passenger and Baggage Limits</h3>
          <p>
            Every vehicle category has a maximum passenger and suitcase capacity limit. Drivers reserve the right to refuse transport if luggage exceeds load capacity or passengers exceed registration limits.
          </p>
        </div>
      </div>
    </div>
  );
}
