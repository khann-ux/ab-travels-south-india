// =============================================
// Manage Vehicles Component (Admin panel)
// =============================================

import React, { useState, useEffect } from 'react';
import '../../App.css';

export default function ManageVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    name: '',
    type: 'sedan',
    seats: 4,
    price_per_km: '',
    min_charge: '',
    driver_allowance: 300,
    night_charges: 250,
    waiting_charges: 100,
    description: '',
    image_url: ''
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const res = await fetch('/api/vehicles');
      const data = await res.json();
      if (data.items) setVehicles(data.items);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSaveVehicle = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const url = editId ? `/api/vehicles/${editId}` : '/api/vehicles';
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

      if (!res.ok) throw new Error(data.error || 'Failed to save vehicle.');

      alert(editId ? 'Vehicle updated!' : 'Vehicle added successfully!');
      setForm({
        name: '', type: 'sedan', seats: 4, price_per_km: '',
        min_charge: '', driver_allowance: 300, night_charges: 250,
        waiting_charges: 100, description: '', image_url: ''
      });
      setEditId(null);
      fetchVehicles();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (v) => {
    setEditId(v.id);
    setForm({
      name: v.name, type: v.type, seats: v.seats, price_per_km: v.price_per_km,
      min_charge: v.min_charge, driver_allowance: v.driver_allowance,
      night_charges: v.night_charges, waiting_charges: v.waiting_charges,
      description: v.description || '', image_url: v.image_url || ''
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this vehicle?')) return;
    const token = localStorage.getItem('token');

    try {
      const res = await fetch(`/api/vehicles/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Deletion failed.');
      alert('Vehicle deleted successfully.');
      fetchVehicles();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="manage-vehicles section-padding" style={{ marginTop: '80px' }}>
      <div className="container">
        <h1 style={{ fontSize: '32px', color: '#0A1F52', marginBottom: '30px' }}>Manage Vehicles Catalogue</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '40px' }}>
          {/* List of vehicles */}
          <div>
            <h3 style={{ fontSize: '20px', color: '#1A3A8F', marginBottom: '15px' }}>Current Fleet Inventory</h3>
            {loading ? (
              <div><span className="loading-spinner"></span></div>
            ) : error ? (
              <div className="calc-error">{error}</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {vehicles.map(v => (
                  <div
                    key={v.id}
                    style={{
                      background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px',
                      padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                    }}
                  >
                    <div>
                      <h4 style={{ fontSize: '18px', color: '#0F2B6E' }}>{v.name}</h4>
                      <div style={{ fontSize: '13px', color: '#666', marginTop: '5px' }}>
                        Type: <span style={{ textTransform: 'uppercase' }}>{v.type}</span> | Seats: {v.seats} | Rate: <strong>₹{v.price_per_km}/KM</strong>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button onClick={() => handleEdit(v)} className="btn btn-outline" style={{ padding: '6px 14px', fontSize: '11px' }}>
                        Edit
                      </button>
                      <button onClick={() => handleDelete(v.id)} className="btn btn-outline" style={{ padding: '6px 14px', fontSize: '11px', borderColor: 'var(--error)', color: 'var(--error)' }}>
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Create/Edit Vehicle Form */}
          <div style={{ background: '#ffffff', padding: '30px', borderRadius: '24px', border: '1px solid #e2e8f0', height: 'fit-content' }}>
            <h3 style={{ fontSize: '20px', color: '#1A3A8F', marginBottom: '20px' }}>
              {editId ? 'Modify Fleet Item' : 'Add New Vehicle'}
            </h3>
            <form onSubmit={handleSaveVehicle}>
              <div className="form-group">
                <label className="form-label">Vehicle Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-input"
                  placeholder="e.g. Innova Crysta"
                  value={form.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">Type</label>
                  <select name="type" className="form-input" value={form.type} onChange={handleInputChange}>
                    <option value="sedan">Sedan</option>
                    <option value="suv">SUV</option>
                    <option value="muv">MUV</option>
                    <option value="tempo">Tempo Traveller</option>
                    <option value="bus">Coach Bus</option>
                    <option value="luxury">Luxury Premium</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Seats count</label>
                  <input
                    type="number"
                    name="seats"
                    className="form-input"
                    value={form.seats}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">Rate / KM (₹)</label>
                  <input
                    type="number"
                    name="price_per_km"
                    className="form-input"
                    value={form.price_per_km}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Min Charge (₹)</label>
                  <input
                    type="number"
                    name="min_charge"
                    className="form-input"
                    value={form.min_charge}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Vehicle Image URL</label>
                <input
                  type="text"
                  name="image_url"
                  className="form-input"
                  placeholder="Paste URL or upload image"
                  value={form.image_url}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  name="description"
                  className="form-input"
                  rows="3"
                  value={form.description}
                  onChange={handleInputChange}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary w-full pulse-gold-button font-bold">
                {editId ? 'Save Changes' : 'Add Vehicle'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
