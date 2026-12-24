// =============================================
// Customer Dashboard Component
// =============================================

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../App.css';

export default function CustomerDashboard() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchMyBookings = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('/api/bookings/my', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await response.json();

        if (!response.ok) throw new Error(data.error || 'Failed to fetch bookings.');

        if (data.items) {
          setBookings(data.items);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMyBookings();
  }, [navigate]);

  const handleCancelBooking = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/bookings/${id}/cancel`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ reason: 'Cancelled by customer from dashboard' })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Cancellation failed.');
      }

      // Update state local list
      setBookings(bookings.map(b => b.id === id ? { ...b, status: 'cancelled' } : b));
      alert('Booking cancelled successfully.');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDownloadInvoice = (invoiceUrl) => {
    if (!invoiceUrl) {
      alert('Invoice PDF not generated yet. Verify payment status.');
      return;
    }
    // Trigger download
    window.open(invoiceUrl, '_blank');
  };

  return (
    <div className="customer-dashboard section-padding" style={{ marginTop: '80px' }}>
      <div className="container">
        <h1 style={{ fontSize: '32px', color: '#0A1F52', marginBottom: '10px' }}>Customer Portal</h1>
        <p style={{ color: '#666', marginBottom: '30px' }}>Welcome back, <strong>{user?.name}</strong>. Manage your travels, schedule rides, and trace payments.</p>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}><span className="loading-spinner"></span></div>
        ) : error ? (
          <div className="calc-error">{error}</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '30px' }}>
            {/* Bookings List */}
            <div>
              <h3 style={{ fontSize: '20px', color: '#1A3A8F', marginBottom: '15px' }}>My Bookings</h3>
              {bookings.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  {bookings.map(b => (
                    <div
                      key={b.id}
                      style={{
                        background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px',
                        padding: '20px', boxShadow: 'var(--shadow-sm)', transition: 'all 0.3s ease'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                        <span style={{ fontWeight: 700, color: '#0F2B6E' }}>{b.booking_id}</span>
                        <span
                          style={{
                            fontSize: '11px', fontWeight: 700, textTransform: 'uppercase',
                            padding: '3px 8px', borderRadius: '4px',
                            backgroundColor: b.status === 'confirmed' ? '#d1fae5' : b.status === 'pending' ? '#fef3c7' : '#fee2e2',
                            color: b.status === 'confirmed' ? '#065f46' : b.status === 'pending' ? '#92400e' : '#991b1b'
                          }}
                        >
                          {b.status}
                        </span>
                      </div>

                      <div style={{ fontSize: '13px', color: '#555', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px' }}>
                        <div>Pickup: <strong>{b.pickup_address}</strong></div>
                        <div>Date: <strong>{b.journey_date}</strong></div>
                        <div>Time: <strong>{b.journey_time}</strong></div>
                        <div>Fare: <strong>₹{b.total_amount}</strong></div>
                      </div>

                      <div style={{ display: 'flex', gap: '10px' }}>
                        {b.status === 'pending' && (
                          <button
                            onClick={() => navigate(`/payment/${b.id}`)}
                            className="btn btn-primary"
                            style={{ padding: '6px 14px', fontSize: '11px' }}
                          >
                            Pay Fares
                          </button>
                        )}
                        {b.status !== 'cancelled' && b.status !== 'completed' && (
                          <button
                            onClick={() => handleCancelBooking(b.id)}
                            className="btn btn-outline"
                            style={{ padding: '6px 14px', fontSize: '11px', borderColor: 'var(--error)', color: 'var(--error)' }}
                          >
                            Cancel
                          </button>
                        )}
                        {b.payment_status === 'paid' && b.invoice && (
                          <button
                            onClick={() => handleDownloadInvoice(b.invoice.pdf_url)}
                            className="btn btn-secondary"
                            style={{ padding: '6px 14px', fontSize: '11px' }}
                          >
                            PDF Invoice
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ padding: '40px', background: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                  No bookings found. <Link to="/book" style={{ color: 'var(--gold-500)', fontWeight: 600 }}>Book a ride now</Link>
                </div>
              )}
            </div>

            {/* Profile side panel */}
            <div style={{ background: '#ffffff', borderRadius: '24px', padding: '30px', border: '1px solid #e2e8f0', height: 'fit-content' }}>
              <h3 style={{ fontSize: '20px', color: '#1A3A8F', marginBottom: '20px' }}>My Account Profile</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', color: '#475569' }}>
                <div>Name: <strong>{user?.name}</strong></div>
                <div>Email: <strong>{user?.email}</strong></div>
                <div>Phone: <strong>{user?.phone}</strong></div>
                <div>Role Status: <strong style={{ textTransform: 'uppercase' }}>{user?.role}</strong></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
