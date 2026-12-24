// =============================================
// Central Router Settings
// =============================================

import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Public pages
import Home from './pages/public/Home';
import Services from './pages/public/Services';
import Vehicles from './pages/public/Vehicles';
import Contact from './pages/public/Contact';
import Gallery from './pages/public/Gallery';
import FAQ from './pages/public/FAQ';
import About from './pages/public/About';
import Privacy from './pages/public/Privacy';
import Terms from './pages/public/Terms';
import Refund from './pages/public/Refund';
import Cancellation from './pages/public/Cancellation';
import Login from './pages/public/Login';
import Register from './pages/public/Register';

// Customer & Admin Booking sheets
import BookingForm from './components/booking/BookingForm';
import CustomerDashboard from './pages/customer/CustomerDashboard';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageVehicles from './pages/admin/ManageVehicles';
import ManageDrivers from './pages/admin/ManageDrivers';

export default function AppRouter() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/vehicles" element={<Vehicles />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/about" element={<About />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/refund-policy" element={<Refund />} />
      <Route path="/cancellation-policy" element={<Cancellation />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Booking request */}
      <Route path="/book" element={<div className="section-padding" style={{ marginTop: '80px' }}><div className="container"><BookingForm /></div></div>} />

      {/* Portals */}
      <Route path="/my/dashboard" element={<CustomerDashboard />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/vehicles" element={<ManageVehicles />} />
      <Route path="/admin/drivers" element={<ManageDrivers />} />
    </Routes>
  );
}
