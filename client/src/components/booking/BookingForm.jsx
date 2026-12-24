// =============================================
// Booking Form Component
// =============================================

import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './BookingForm.css';

export default function BookingForm({ selectedVehicle: propSelectedVehicle }) {
  const location = useLocation();
  const selectedVehicle = propSelectedVehicle || location.state?.selectedVehicle || null;
  const [vehicles, setVehicles] = useState([]);
  const [vehiclesLoading, setVehiclesLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Form Fields
  const [formData, setFormData] = useState({
    customer_name: '',
    customer_phone: '',
    customer_email: '',
    service_type: 'one_way',
    vehicle_id: '',
    pickup_address: '',
    drop_address: '',
    journey_date: '',
    journey_time: '',
    return_date: '',
    passengers: 1,
    distance_km: '',
    special_instructions: ''
  });

  useEffect(() => {
    // Check if customer logged in
    const userStr = localStorage.getItem('user');
    if (userStr) {
      const user = JSON.parse(userStr);
      setFormData(prev => ({
        ...prev,
        customer_name: user.name || '',
        customer_phone: user.phone || '',
        customer_email: user.email || ''
      }));
    }

    // Fetch vehicles
    setVehiclesLoading(true);
    fetch('/api/vehicles')
      .then(res => {
        if (!res.ok) throw new Error('Unable to load vehicles.');
        return res.json();
      })
      .then(data => {
        if (data.items && data.items.length > 0) {
          setVehicles(data.items);
          setFormData(prev => ({
            ...prev,
            vehicle_id: prev.vehicle_id || (selectedVehicle ? selectedVehicle.id : data.items[0].id)
          }));
        }
      })
      .catch(err => {
        console.error('Error fetching vehicles:', err);
        setError('Could not load vehicles. Please make sure the backend server is running.');
      })
      .finally(() => setVehiclesLoading(false));
  }, [selectedVehicle]);

  useEffect(() => {
    if (selectedVehicle) {
      setFormData(prev => ({
        ...prev,
        vehicle_id: selectedVehicle.id,
        service_type: 'one_way'
      }));
    }
  }, [selectedVehicle]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const vehicleName = (vehicle) => (
    vehicle.name.toLowerCase().includes('tempo') && Number(vehicle.seats) <= 12
      ? 'Force Urbania'
      : vehicle.name
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const token = localStorage.getItem('token');
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const payload = {
        ...formData,
        distance_km: formData.distance_km || 0
      };

      const bookingRes = await fetch('/api/bookings', {
        method: 'POST',
        headers,
        body: JSON.stringify(payload)
      });

      const bookingData = await bookingRes.json();
      if (!bookingRes.ok) throw new Error(bookingData.error || 'Booking creation failed.');

      const chosenVehicle = vehicles.find(v => v.id === Number(formData.vehicle_id));
      const vehicleTitle = chosenVehicle ? vehicleName(chosenVehicle) : 'Vehicle';

      // Format WhatsApp details message
      const waText = 
        `*🚖 NEW BOOKING REQUEST — AB TOURS AND TRAVELS*\n\n` +
        `📌 *Booking ID:* ${bookingData.booking.booking_id}\n` +
        `👤 *Customer Name:* ${formData.customer_name}\n` +
        `📞 *Phone:* ${formData.customer_phone}\n` +
        `${formData.customer_email ? `✉️ *Email:* ${formData.customer_email}\n` : ''}` +
        `🚗 *Vehicle:* ${vehicleTitle}\n` +
        `🗺️ *Service:* ${formData.service_type.replace(/_/g, ' ').toUpperCase()}\n` +
        `📍 *Pickup:* ${formData.pickup_address}\n` +
        `${formData.drop_address ? `🏁 *Drop:* ${formData.drop_address}\n` : ''}` +
        `📅 *Date & Time:* ${formData.journey_date} at ${formData.journey_time}\n` +
        `${formData.return_date ? `🔄 *Return Date:* ${formData.return_date}\n` : ''}` +
        `👥 *Passengers:* ${formData.passengers}\n` +
        `${bookingData.booking.total_amount ? `💰 *Total Estimated Fare:* ₹${bookingData.booking.total_amount}\n` : ''}` +
        `${formData.special_instructions ? `📝 *Special Requests:* ${formData.special_instructions}\n` : ''}\n` +
        `_Please confirm availability and driver dispatch._`;

      const waUrl = `https://wa.me/919008882828?text=${encodeURIComponent(waText)}`;

      // Store in state to display confirmation view
      setConfirmedBooking({
        booking: bookingData.booking,
        vehicleTitle,
        waUrl
      });

      // Automatically launch WhatsApp in new window
      try {
        window.open(waUrl, '_blank');
      } catch (e) {
        console.warn('Popup blocked, customer can click WhatsApp button', e);
      }

      setMessage(`Thank you! Your booking request (${bookingData.booking.booking_id}) has been created successfully.`);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (confirmedBooking) {
    const b = confirmedBooking.booking;
    return (
      <div className="booking-form-container confirmation-card-wrapper animate-fade-in-up">
        <div className="confirmation-header">
          <div className="confirmation-badge-icon">✅</div>
          <h2 style={{ color: 'var(--primary-700)', marginBottom: '8px', fontSize: '28px' }}>
            Booking Confirmed!
          </h2>
          <p style={{ color: 'var(--gray-600)', fontSize: '15px' }}>
            Your booking request has been registered under ID:
          </p>
          <div className="booking-id-pill">{b.booking_id}</div>
        </div>

        <div className="confirmation-details-box">
          <h4 style={{ color: 'var(--primary-600)', marginBottom: '16px', borderBottom: '1px solid #eee', paddingBottom: '8px' }}>
            Trip Summary
          </h4>
          <div className="summary-row">
            <span>Customer Name:</span>
            <strong>{b.customer_name}</strong>
          </div>
          <div className="summary-row">
            <span>Phone:</span>
            <strong>{b.customer_phone}</strong>
          </div>
          <div className="summary-row">
            <span>Selected Vehicle:</span>
            <strong>{confirmedBooking.vehicleTitle}</strong>
          </div>
          <div className="summary-row">
            <span>Service:</span>
            <strong>{b.service_type.replace(/_/g, ' ').toUpperCase()}</strong>
          </div>
          <div className="summary-row">
            <span>Pickup:</span>
            <strong>{b.pickup_address}</strong>
          </div>
          {b.drop_address && (
            <div className="summary-row">
              <span>Drop:</span>
              <strong>{b.drop_address}</strong>
            </div>
          )}
          <div className="summary-row">
            <span>Date & Time:</span>
            <strong>{b.journey_date} at {b.journey_time}</strong>
          </div>
          {b.total_amount > 0 && (
            <div className="summary-row summary-total">
              <span>Estimated Fare:</span>
              <strong style={{ color: 'var(--primary-700)', fontSize: '18px' }}>₹{b.total_amount}</strong>
            </div>
          )}
        </div>

        <div className="whatsapp-action-panel" style={{ marginTop: '24px', textAlign: 'center' }}>
          <p style={{ fontSize: '14px', color: '#555', marginBottom: '14px' }}>
            📱 Booking details have been generated for our 24/7 WhatsApp dispatch desk:
          </p>
          <a
            href={confirmedBooking.waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp-confirm"
          >
            <span>💬</span> Send Details to WhatsApp (+91 90088 82828)
          </a>
          <div style={{ marginTop: '20px' }}>
            <button
              onClick={() => {
                setConfirmedBooking(null);
                setMessage(null);
              }}
              className="btn btn-outline"
              style={{ fontSize: '13px' }}
            >
              ← Book Another Ride
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-form-container">
      <form onSubmit={handleSubmit} className="booking-form">
        <h3 className="form-section-title">Contact Information</h3>
        <div className="form-grid-2">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="customer_name"
              className="form-input"
              value={formData.customer_name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input
              type="tel"
              name="customer_phone"
              className="form-input"
              value={formData.customer_phone}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Email Address (Optional)</label>
          <input
            type="email"
            name="customer_email"
            className="form-input"
            value={formData.customer_email}
            onChange={handleChange}
          />
        </div>

        <h3 className="form-section-title">Trip Details</h3>
        <div className="form-grid-2">
          <div className="form-group">
            <label className="form-label">Service Type</label>
            <select
              name="service_type"
              className="form-input"
              value={formData.service_type}
              onChange={handleChange}
            >
              <option value="one_way">One Way</option>
              <option value="round_trip">Round Trip</option>
              <option value="airport_pickup">Airport Pickup</option>
              <option value="airport_drop">Airport Drop</option>
              <option value="local_tour">Local City Tour</option>
              <option value="outstation">Outstation Trip</option>
              <option value="tempo">Tempo Traveller Booking</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Select Vehicle</label>
            <select
              name="vehicle_id"
              className="form-input"
              value={formData.vehicle_id}
              onChange={handleChange}
              disabled={vehiclesLoading || vehicles.length === 0}
              required
            >
              {vehiclesLoading ? (
                <option value="">Loading vehicles...</option>
              ) : vehicles.length === 0 ? (
                <option value="">No vehicles available</option>
              ) : (
                vehicles.map(v => (
                  <option key={v.id} value={v.id}>
                    {vehicleName(v)} ({v.seats} seats) - ₹{v.price_per_km}/km
                  </option>
                ))
              )}
            </select>
          </div>
        </div>

        <div className="form-grid-2">
          <div className="form-group">
            <label className="form-label">Pickup Address</label>
            <input
              type="text"
              name="pickup_address"
              className="form-input"
              placeholder="Full address or Airport/Terminal"
              value={formData.pickup_address}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Drop Address</label>
            <input
              type="text"
              name="drop_address"
              className="form-input"
              placeholder="Destination Address"
              value={formData.drop_address}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-grid-3">
          <div className="form-group">
            <label className="form-label">Journey Date</label>
            <input
              type="date"
              name="journey_date"
              className="form-input"
              value={formData.journey_date}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Journey Time</label>
            <input
              type="time"
              name="journey_time"
              className="form-input"
              value={formData.journey_time}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Return Date (Optional)</label>
            <input
              type="date"
              name="return_date"
              className="form-input"
              value={formData.return_date}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-grid-3">
          <div className="form-group">
            <label className="form-label">Passengers</label>
            <input
              type="number"
              name="passengers"
              className="form-input"
              value={formData.passengers}
              onChange={handleChange}
              min="1"
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Special Instructions</label>
          <textarea
            name="special_instructions"
            className="form-input form-textarea"
            placeholder="Any specific requests, infant seats, extra luggage info, etc."
            value={formData.special_instructions}
            onChange={handleChange}
            rows="3"
          ></textarea>
        </div>

        {error && <div className="booking-error-msg">{error}</div>}
        {message && <div className="booking-success-msg">{message}</div>}

        <button type="submit" className="btn btn-primary w-full pulse-gold-button font-bold" disabled={loading}>
          {loading ? <span className="loading-spinner"></span> : 'Send Booking Request'}
        </button>
      </form>
    </div>
  );
}
