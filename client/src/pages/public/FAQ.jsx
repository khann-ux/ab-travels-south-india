// =============================================
// FAQ Page Component — Interactive Accordions
// =============================================

import React, { useState, useEffect } from 'react';
import '../../App.css';

export default function FAQ() {
  const [faqs, setFaqs] = useState([]);
  const [activeId, setActiveId] = useState(null);

  const defaultFaqs = [
    {
      id: 1,
      question: 'How do I book a vehicle on AB Travels South India?',
      answer: 'Select your service type (One Way, Round Trip, Local, Airport, etc.), pick your preferred vehicle, fill out the booking form details, and proceed to make a UPI or card payment to instantly confirm.',
      category: 'General'
    },
    {
      id: 2,
      question: 'Are there any hidden charges like toll tax or driver night fees?',
      answer: 'None. Fare estimates include GST, driver allowances, and mileage costs. State permits and toll taxes are billed transparently or collected based on actual route tolls.',
      category: 'Billing'
    },
    {
      id: 3,
      question: 'What is your cancellation and refund policy?',
      answer: 'Cancel up to 24 hours prior to trip start for free. Full refunds are processed automatically back to your payment account within 3 to 5 business days.',
      category: 'Cancellation'
    }
  ];

  useEffect(() => {
    fetch('/api/public/faqs')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) setFaqs(data);
        else setFaqs(defaultFaqs);
      })
      .catch(() => setFaqs(defaultFaqs));
  }, []);

  const toggleAccordion = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <div className="faq-page section-padding" style={{ marginTop: '80px' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="section-header">
          <h2>Frequently Asked Questions</h2>
          <p>Find answers to common questions about booking, payments, cancellation policies, and fleet operations.</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {faqs.map(faq => (
            <div
              key={faq.id}
              style={{
                background: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0',
                overflow: 'hidden', transition: 'all 0.3s ease'
              }}
            >
              <button
                onClick={() => toggleAccordion(faq.id)}
                style={{
                  width: '100%', padding: '20px', textAlign: 'left', background: 'none',
                  border: 'none', display: 'flex', justifyContent: 'space-between',
                  alignItems: 'center', cursor: 'pointer', outline: 'none'
                }}
              >
                <span style={{ fontSize: '16px', fontWeight: 600, color: '#0A1F52' }}>
                  {faq.question}
                </span>
                <span style={{ fontSize: '18px', color: '#b8911f' }}>
                  {activeId === faq.id ? '−' : '+'}
                </span>
              </button>

              {activeId === faq.id && (
                <div style={{ padding: '0 20px 20px', fontSize: '14px', color: '#475569', lineHeight: 1.6 }} className="animate-fade-in">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
