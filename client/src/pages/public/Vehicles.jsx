// =============================================
// Vehicles Fleet Catalog Page
// =============================================

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import '../../App.css';

export default function Vehicles() {
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [filter, setFilter] = useState('all');
  const pageRef = useRef(null);

  useEffect(() => {
    fetch('/api/vehicles')
      .then(res => res.json())
      .then(data => {
        if (data.items) {
          setVehicles(data.items);
        }
      })
      .catch(err => console.error('Error fetching vehicles:', err));
  }, []);

  const filteredVehicles = filter === 'all'
    ? vehicles
    : vehicles.filter(v => v.type === filter);

  useEffect(() => {
    if (filteredVehicles.length === 0) return;
    const ctx = gsap.context(() => {
      gsap.from('.fleet-grid .vehicle-card', {
        y: 35,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, pageRef);

    return () => ctx.revert();
  }, [filter, vehicles.length]);

  const handleBookNow = (vehicle) => {
    navigate('/book', { state: { selectedVehicle: vehicle } });
  };

  const vehicleImage = (vehicle) => {
    if (vehicle.image_url && vehicle.image_url.startsWith('/vehicles/')) return vehicle.image_url;
    const name = vehicle.name.toLowerCase();
    if (name.includes('dzire') || name.includes('swift')) return '/vehicles/maruti-dzire.jpg';
    if (name.includes('etios')) return '/vehicles/toyota-etios.jpg';
    if (name.includes('ertiga')) return '/vehicles/maruti-ertiga.jpg';
    if (name.includes('crysta')) return '/vehicles/toyota-innova-crysta.jpg';
    if (name.includes('innova')) return '/vehicles/toyota-innova.jpg';
    if (name.includes('tempo') || name.includes('traveller')) return vehicle.seats >= 17 ? '/vehicles/force-traveller.jpg' : '/vehicles/force-traveller-luxury.jpg';
    return vehicle.image_url;
  };

  const vehicleName = (vehicle) => {
    const name = vehicle.name.toLowerCase();
    return name.includes('tempo') && Number(vehicle.seats) <= 12 ? 'Force Urbania' : vehicle.name;
  };

  return (
    <div className="vehicles-page section-padding" style={{ marginTop: '80px' }} ref={pageRef}>
      <div className="container">
        <div className="section-header">
          <h2>Our Premium Fleet</h2>
          <p>Choose a clean, comfortable vehicle for an affordable journey.</p>
        </div>

        {/* Filter Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '40px', flexWrap: 'wrap' }}>
          {['all', 'sedan', 'suv', 'muv', 'tempo'].map(category => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`btn ${filter === category ? 'btn-primary' : 'btn-outline'}`}
              style={{ padding: '8px 20px', fontSize: '12px' }}
            >
              {category.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Fleet Grid */}
        <div className="fleet-grid">
          {filteredVehicles.length > 0 ? (
            filteredVehicles.map(v => (
              <div key={v.id} className="vehicle-card hover-lift">
                <div className="vehicle-img-wrapper">
                  <img src={vehicleImage(v)} alt={v.name} className="vehicle-card-img" />
                </div>
                <div className="vehicle-card-body">
                  <div className="vehicle-card-header">
                    <h3 className="vehicle-card-title">{vehicleName(v)}</h3>
                    <span className="vehicle-card-type">{v.type}</span>
                  </div>

                  <p style={{ fontSize: '13px', color: '#666', marginBottom: '15px' }}>{v.description}</p>

                  <div className="vehicle-specs-grid">
                    <div className="spec-item">
                      <span className="spec-icon">👥</span>
                      <span>{v.seats} Seats</span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-icon">💼</span>
                      <span>{v.luggage_capacity || 'N/A'}</span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-icon">❄️</span>
                      <span>Air Conditioned</span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-icon">🛡️</span>
                      <span>GPS Enabled</span>
                    </div>
                  </div>

                  <div className="vehicle-price-info">
                    <div className="price-tag">
                      <span className="price-label">Rate Starts At</span>
                      <span className="price-value" style={{ color: 'var(--primary-700)', fontWeight: 'bold', fontSize: '18px' }}>
                        ₹{v.price_per_km} <span style={{ fontSize: '12px', fontWeight: 'normal', color: '#666' }}>/ km</span>
                      </span>
                    </div>
                    <button onClick={() => handleBookNow(v)} className="btn btn-primary font-bold">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div style={{ textAlign: 'center', gridColumn: '1 / -1', padding: '40px', color: '#666' }}>
              No vehicles available in this category.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
