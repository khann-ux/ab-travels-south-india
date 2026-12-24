// =============================================
// Packages Catalog Page
// =============================================

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../App.css';

export default function Packages() {
  const navigate = useNavigate();
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    fetch('/api/public/packages')
      .then(res => res.json())
      .then(data => setPackages(data))
      .catch(err => console.error('Error fetching packages:', err));
  }, []);

  const handleBookPackage = (pkg) => {
    navigate('/book', {
      state: {
        specialInstructions: `Booking inquiry for holiday package: ${pkg.title} (${pkg.destination})`
      }
    });
  };

  return (
    <div className="packages-page section-padding" style={{ marginTop: '80px' }}>
      <div className="container">
        <div className="section-header">
          <h2>Holiday Tour Packages</h2>
          <p>Explore our curated holiday packages. Custom tour itineraries managed with luxury private transport.</p>
        </div>

        <div className="destinations-grid">
          {packages.length > 0 ? (
            packages.map(p => (
              <div key={p.id} className="destination-card" style={{ height: '420px' }}>
                <img src={p.image_url} alt={p.title} className="destination-img" />
                <div className="destination-overlay" style={{ height: '70%' }}>
                  <h3>{p.title}</h3>
                  <p style={{ color: 'var(--gold-300)', fontWeight: 600, fontSize: '13px' }}>📍 {p.destination}</p>
                  <p style={{ fontSize: '12px', opacity: 0.9, display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {p.description}
                  </p>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px', marginBottom: '10px' }}>
                    <span style={{ fontSize: '13px', color: '#fff', background: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: '4px' }}>
                      ⏱️ {p.duration}
                    </span>
                    <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--gold-400)' }}>
                      ₹{p.price} <small style={{ fontSize: '10px', color: '#fff', fontWeight: 400 }}>onwards</small>
                    </span>
                  </div>

                  <button onClick={() => handleBookPackage(p)} className="btn btn-primary nav-btn w-full">
                    Book Package
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div style={{ textAlign: 'center', gridColumn: '1 / -1', padding: '40px', color: '#666' }}>
              No holiday packages listed at this time. Contact our desk to design a custom trip.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
