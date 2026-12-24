// =============================================
// Cancellation Policy Page Component
// =============================================

import React from 'react';
import '../../App.css';

export default function Cancellation() {
  return (
    <div className="cancellation-page section-padding" style={{ marginTop: '80px' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 style={{ fontSize: '32px', color: '#0A1F52', marginBottom: '20px' }}>Cancellation Policy</h1>
        <p style={{ color: '#666', fontSize: '12px', marginBottom: '20px' }}>Last Updated: July 2026</p>
        
        <div style={{ color: '#475569', fontSize: '15px', display: 'flex', flexDirection: 'column', gap: '20px', lineHeight: '1.7' }}>
          <p>
            Please review our cancellation deadlines and fees before rescheduling or cancelling your booking.
          </p>
          
          <h3 style={{ color: '#0A1F52', marginTop: '10px' }}>1. Cancellation Deadlines & Fees</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ backgroundColor: '#ebf0ff', color: '#0A1F52', textAlign: 'left' }}>
                <th style={{ padding: '12px', border: '1px solid #c2d1ff' }}>Cancellation Timeframe</th>
                <th style={{ padding: '12px', border: '1px solid #c2d1ff' }}>Cancellation Fee</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '12px', border: '1px solid #e2e8f0' }}>24 Hours or more before trip start</td>
                <td style={{ padding: '12px', border: '1px solid #e2e8f0', color: '#10b981', fontWeight: 600 }}>0% (Full Refund)</td>
              </tr>
              <tr>
                <td style={{ padding: '12px', border: '1px solid #e2e8f0' }}>12 to 24 Hours before trip start</td>
                <td style={{ padding: '12px', border: '1px solid #e2e8f0', color: '#f59e0b', fontWeight: 600 }}>25% of Base Fare</td>
              </tr>
              <tr>
                <td style={{ padding: '12px', border: '1px solid #e2e8f0' }}>Less than 12 Hours before trip start</td>
                <td style={{ padding: '12px', border: '1px solid #e2e8f0', color: '#ef4444', fontWeight: 600 }}>50% of Base Fare</td>
              </tr>
              <tr>
                <td style={{ padding: '12px', border: '1px solid #e2e8f0' }}>No-show (Driver arrived at pickup location)</td>
                <td style={{ padding: '12px', border: '1px solid #e2e8f0', color: '#ef4444', fontWeight: 600 }}>100% (No Refund)</td>
              </tr>
            </tbody>
          </table>

          <h3 style={{ color: '#0A1F52', marginTop: '20px' }}>2. How to Cancel</h3>
          <p>
            Customers can cancel bookings directly from their **Customer Portal** under **My Bookings**, or by contacting our 24/7 support line at <a href="tel:+919008882828" style={{ color: '#b8911f' }}>+91 90088 82828</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
