import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import '../../App.css';

export default function Services() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.section-header', {
        y: 25,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('.services-grid .service-card', {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const services = [
    { title: 'Airport Pickup & Drop', icon: '✈️', desc: 'Punctual, reliable rides to and from airport terminals.', image: '/vehicles/toyota-innova.jpg' },
    { title: 'One Way Trips', icon: '➡️', desc: 'Affordable inter-city drops with a vehicle that fits your group.', image: '/vehicles/maruti-ertiga.jpg' },
    { title: 'Round Trips', icon: '🔄', desc: 'Comfortable return journeys for family visits and outstation travel.', image: '/vehicles/toyota-innova-crysta.jpg' },
    { title: 'Local Rental', icon: '📍', desc: 'Flexible local transport for errands, city visits and day travel.', image: '/vehicles/maruti-ertiga.jpg' },
    { title: 'Force Urbania', icon: '🚐', desc: 'Spacious AC Force Urbania for comfortable family and group journeys.', image: '/vehicles/force-traveller-luxury.jpg' }
  ];

  return (
    <div className="services-page section-padding" style={{ marginTop: '80px' }} ref={pageRef}>
      <div className="container">
        <div className="section-header">
          <h2>Affordable Transport Services</h2>
          <p>Simple, comfortable transport for local, airport, outstation and group travel.</p>
        </div>
        <div className="services-grid">
          {services.map(service => (
            <div key={service.title} className="service-card hover-lift">
              <img src={service.image} alt={service.title} className="service-img" />
              <div className="service-info" style={{ padding: '24px' }}>
                <h3 style={{ marginBottom: '10px' }}>{service.icon} {service.title}</h3>
                <p style={{ fontSize: '14px', color: '#666', marginBottom: '20px' }}>{service.desc}</p>
                <Link to="/book" className="btn btn-primary nav-btn w-full" style={{ textAlign: 'center' }}>Request a Booking</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
