// =============================================
// Floating WhatsApp Chat Button Component
// =============================================

import React from 'react';
import './WhatsAppButton.css';

export default function WhatsAppButton() {
  const whatsappNumber = '919008882828';
  const defaultMessage = 'Hello AB Travels South India, I would like to inquire about booking a vehicle.';
  const encodedMessage = encodeURIComponent(defaultMessage);
  const waUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

  return (
    <a
      href={waUrl}
      className="whatsapp-floating-btn"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <span className="wa-icon">💬</span>
      <span className="wa-text">WhatsApp Us</span>
    </a>
  );
}
