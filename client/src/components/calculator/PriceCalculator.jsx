// =============================================
// Price Calculator Widget Component
// =============================================

import React, { useState, useEffect } from 'react';
import './PriceCalculator.css';

export default function PriceCalculator({ selectedVehicleId, onPriceCalculated }) {
  const [vehicles, setVehicles] = useState([]);
  const [vehicleId, setVehicleId] = useState(selectedVehicleId || '');
  const [distance, setDistance] = useState('');
  const [days, setDays] = useState(1);
  const [tripType, setTripType] = useState('one_way');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // Load vehicles list for dropdown
  useEffect(() => {
    fetch('/api/vehicles')
      .then(res => res.json())
      .then(data => {
        if (data.items) {
          setVehicles(data.items);
          if (!vehicleId && data.items.length > 0) {
            setVehicleId(data.items[0].id);
          }
        }
      })
      .catch(err => console.error('Error fetching vehicles:', err));
  }, []);

  // Sync prop vehicle selection
  useEffect(() => {
    if (selectedVehicleId) {
      setVehicleId(selectedVehicleId);
    }
  }, [selectedVehicleId]);

  const handleCalculate = async (e) => {
    e.preventDefault();
    if (!vehicleId || !distance) {
      setError('Please select a vehicle and enter distance.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/bookings/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vehicle_id: vehicleId,
          distance_km: distance,
          return_date: tripType === 'round_trip' ? new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString().split('T')[0] : null,
          journey_date: new Date().toISOString().split('T')[0]
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Calculation failed.');

      setResult(data);
      if (onPriceCalculated) {
        onPriceCalculated(data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="calculator-card">
      <h3 className="calculator-title">Instant Fare Estimator</h3>
      <form onSubmit={handleCalculate} className="calculator-form">
        <div className="form-group">
          <label className="form-label">Select Vehicle</label>
          <select
            className="form-input"
            value={vehicleId}
            onChange={(e) => setVehicleId(e.target.value)}
          >
            {vehicles.map(v => (
              <option key={v.id} value={v.id}>
                {v.name} (₹{v.price_per_km}/km)
              </option>
            ))}
          </select>
        </div>

        <div className="form-row-grid">
          <div className="form-group">
            <label className="form-label">Trip Type</label>
            <select
              className="form-input"
              value={tripType}
              onChange={(e) => {
                setTripType(e.target.value);
                if (e.target.value === 'one_way') setDays(1);
              }}
            >
              <option value="one_way">One Way</option>
              <option value="round_trip">Round Trip / Outstation</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Est. Distance (KM)</label>
            <input
              type="number"
              className="form-input"
              placeholder="e.g. 150"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              min="1"
            />
          </div>
        </div>

        {tripType === 'round_trip' && (
          <div className="form-group animate-fade-in">
            <label className="form-label">Trip Duration (Days)</label>
            <input
              type="number"
              className="form-input"
              value={days}
              onChange={(e) => setDays(Math.max(1, e.target.value))}
              min="1"
            />
          </div>
        )}

        <button type="submit" className="btn btn-primary w-full pulse-gold-button font-bold" disabled={loading}>
          {loading ? <span className="loading-spinner"></span> : 'Calculate Fares'}
        </button>
      </form>

      {error && <div className="calc-error animate-fade-in">{error}</div>}

      {result && (
        <div className="calculator-results animate-fade-in">
          <h4 className="results-header">Estimated Fare Breakdown</h4>
          <div className="results-list">
            <div className="result-item">
              <span>Base Fare ({result.distance_km} KM)</span>
              <span>₹{result.base_fare}</span>
            </div>
            <div className="result-item">
              <span>Driver Allowance ({result.days} Days)</span>
              <span>₹{result.driver_charges}</span>
            </div>
            <div className="result-item">
              <span>GST (5%)</span>
              <span>₹{result.gst_amount}</span>
            </div>
            {result.min_charge_applied && (
              <div className="min-charge-tag">
                ⚠️ Minimum charge rule applied
              </div>
            )}
            <div className="result-total">
              <span>Total Estimated Amount</span>
              <span className="grand-total">₹{result.total_amount}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
