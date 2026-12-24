// =============================================
// Manage Drivers Component (Admin panel)
// =============================================

import React, { useState, useEffect } from 'react';
import '../../App.css';

export default function ManageDrivers() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    license_number: '',
    salary: '',
    status: 'active',
    address: ''
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchDrivers();
  }, []);

  const fetchDrivers = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/drivers', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.items) setDrivers(data.items);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSaveDriver = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const url = editId ? `/api/drivers/${editId}` : '/api/drivers';
    const method = editId ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed to save driver.');

      alert(editId ? 'Driver details updated!' : 'Driver added successfully!');
      setForm({ name: '', phone: '', license_number: '', salary: '', status: 'active', address: '' });
      setEditId(null);
      fetchDrivers();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (d) => {
    setEditId(d.id);
    setForm({
      name: d.name, phone: d.phone, license_number: d.license_number,
      salary: d.salary, status: d.status, address: d.address || ''
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this driver?')) return;
    const token = localStorage.getItem('token');

    try {
      const res = await fetch(`/api/drivers/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Failed to delete driver.');
      alert('Driver removed.');
      fetchDrivers();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="manage-drivers section-padding" style={{ marginTop: '80px' }}>
      <div className="container">
        <h1 style={{ fontSize: '32px', color: '#0A1F52', marginBottom: '30px' }}>Manage Driver Roster</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '40px' }}>
          {/* List of drivers */}
          <div>
            <h3 style={{ fontSize: '20px', color: '#1A3A8F', marginBottom: '15px' }}>Active Driver List</h3>
            {loading ? (
              <div><span className="loading-spinner"></span></div>
            ) : error ? (
              <div className="calc-error">{error}</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {drivers.map(d => (
                  <div
                    key={d.id}
                    style={{
                      background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px',
                      padding: '20px', display: 'flex', justifycontent: 'space-between', alignItems: 'center'
                    }}
                  >
                    <div>
                      <h4 style={{ fontSize: '18px', color: '#0F2B6E' }}>{d.name}</h4>
                      <div style={{ fontSize: '13px', color: '#666', marginTop: '5px' }}>
                        Phone: {d.phone} | License: {d.license_number} | Status: <strong style={{ color: d.status === 'active' ? 'var(--success)' : 'var(--error)' }}>{d.status.toUpperCase()}</strong>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button onClick={() => handleEdit(d)} className="btn btn-outline" style={{ padding: '6px 14px', fontSize: '11px' }}>
                        Edit
                      </button>
                      <button onClick={() => handleDelete(d.id)} className="btn btn-outline" style={{ padding: '6px 14px', fontSize: '11px', borderColor: 'var(--error)', color: 'var(--error)' }}>
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Form */}
          <div style={{ background: '#ffffff', padding: '30px', borderRadius: '24px', border: '1px solid #e2e8f0', height: 'fit-content' }}>
            <h3 style={{ fontSize: '20px', color: '#1A3A8F', marginBottom: '20px' }}>
              {editId ? 'Modify Driver File' : 'Register New Driver'}
            </h3>
            <form onSubmit={handleSaveDriver}>
              <div className="form-group">
                <label className="form-label">Driver Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-input"
                  value={form.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  className="form-input"
                  value={form.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">License Number</label>
                  <input
                    type="text"
                    name="license_number"
                    className="form-input"
                    value={form.license_number}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Salary (₹)</label>
                  <input
                    type="number"
                    name="salary"
                    className="form-input"
                    value={form.salary}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Availability Status</label>
                <select name="status" className="form-input" value={form.status} onChange={handleInputChange}>
                  <option value="active">Active & Available</option>
                  <option value="inactive">Inactive / Suspended</option>
                  <option value="on_trip">On Active Journey</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Physical Address</label>
                <textarea
                  name="address"
                  className="form-input"
                  rows="3"
                  value={form.address}
                  onChange={handleInputChange}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary w-full pulse-gold-button font-bold">
                {editId ? 'Save Details' : 'Register Driver'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
