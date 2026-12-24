// =============================================
// Admin Dashboard Component
// =============================================

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }

        const response = await fetch('/api/admin/dashboard/stats', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await response.json();

        if (!response.ok) throw new Error(data.error || 'Failed to fetch dashboard statistics.');

        setStats(data.stats);
        setRecentBookings(data.recentBookings || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminStats();
  }, [navigate]);

  const handleExportExcel = () => {
    const token = localStorage.getItem('token');
    window.open(`/api/admin/reports/export/excel?token=${token}`, '_blank');
  };

  return (
    <div className="admin-dashboard section-padding" style={{ marginTop: '80px' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <div>
            <h1 style={{ fontSize: '32px', color: '#0A1F52' }}>Admin Dashboard</h1>
            <p style={{ color: '#666' }}>Manage fleet options, driver rosters, bookings schedules, and payment verification reports.</p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={handleExportExcel} className="btn btn-outline" style={{ fontSize: '12px' }}>
              Export Bookings (Excel)
            </button>
            <Link to="/admin/vehicles" className="btn btn-primary" style={{ fontSize: '12px' }}>
              Manage Vehicles
            </Link>
            <Link to="/admin/drivers" className="btn btn-secondary" style={{ fontSize: '12px' }}>
              Manage Drivers
            </Link>
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}><span className="loading-spinner"></span></div>
        ) : error ? (
          <div className="calc-error">{error}</div>
        ) : (
          <div>
            {/* Stats Dashboard Grid */}
            <div className="admin-stats-grid">
              <div className="stat-box-card">
                <h3>Total Bookings</h3>
                <div className="num-count">{stats.bookings.total}</div>
              </div>
              <div className="stat-box-card">
                <h3>Pending Actions</h3>
                <div className="num-count" style={{ color: 'var(--warning)' }}>{stats.bookings.pending}</div>
              </div>
              <div className="stat-box-card">
                <h3>Confirmed Trips</h3>
                <div className="num-count" style={{ color: 'var(--success)' }}>{stats.bookings.confirmed}</div>
              </div>
              <div className="stat-box-card">
                <h3>Active Fleet</h3>
                <div className="num-count" style={{ color: 'var(--info)' }}>{stats.items.vehicles}</div>
              </div>
            </div>

            {/* Recent Bookings table */}
            <div style={{ background: '#ffffff', borderRadius: '24px', padding: '30px', border: '1px solid #e2e8f0', marginTop: '40px' }}>
              <h3 style={{ fontSize: '20px', color: '#1A3A8F', marginBottom: '20px' }}>Recent Booking Inquiries</h3>
              <div style={{ overflowX: 'auto' }}>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Booking ID</th>
                      <th>Customer</th>
                      <th>Phone</th>
                      <th>Date</th>
                      <th>Service</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentBookings.map(b => (
                      <tr key={b.id}>
                        <td><strong>{b.booking_id}</strong></td>
                        <td>{b.customer_name}</td>
                        <td>{b.customer_phone}</td>
                        <td>{b.journey_date}</td>
                        <td style={{ textTransform: 'uppercase', fontSize: '11px' }}>{b.service_type.replace(/_/g, ' ')}</td>
                        <td><strong>₹{b.total_amount}</strong></td>
                        <td>
                          <span
                            style={{
                              fontSize: '11px', fontWeight: 700, textTransform: 'uppercase',
                              padding: '2px 6px', borderRadius: '4px',
                              backgroundColor: b.status === 'confirmed' ? '#d1fae5' : b.status === 'pending' ? '#fef3c7' : '#fee2e2',
                              color: b.status === 'confirmed' ? '#065f46' : b.status === 'pending' ? '#92400e' : '#991b1b'
                            }}
                          >
                            {b.status}
                          </span>
                        </td>
                        <td>
                          <Link to={`/admin/bookings/${b.id}`} style={{ color: 'var(--gold-500)', fontWeight: 600, fontSize: '13px' }}>
                            Details
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
