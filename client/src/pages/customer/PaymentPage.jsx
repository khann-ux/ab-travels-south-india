// =============================================
// Payment Checkout Page Component — Razorpay Integration
// =============================================

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../../App.css';

export default function PaymentPage() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const fetchBookingDetails = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers = {};
        if (token) headers['Authorization'] = `Bearer ${token}`;

        const response = await fetch(`/api/bookings/${bookingId}`, { headers });
        const data = await response.json();

        if (!response.ok) throw new Error(data.error || 'Failed to load booking.');
        setBooking(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBookingDetails();
  }, [bookingId]);

  // Load Razorpay JS SDK dynamically
  const loadRazorpaySDK = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    setProcessing(true);
    setError(null);

    try {
      // 1. Load SDK
      const sdkLoaded = await loadRazorpaySDK();
      if (!sdkLoaded) {
        throw new Error('Razorpay SDK failed to load. Are you connected to the internet?');
      }

      // 2. Create Order
      const token = localStorage.getItem('token');
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const orderRes = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers,
        body: JSON.stringify({ booking_id: booking.id })
      });
      const orderData = await orderRes.json();

      if (!orderRes.ok) throw new Error(orderData.error || 'Failed to create payment order.');

      // 3. Open Checkout popup modal
      const options = {
        key: orderData.key_id,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'AB Travels South India',
        description: `Booking ID: ${orderData.booking_id}`,
        order_id: orderData.order_id,
        prefill: {
          name: orderData.prefill.name,
          email: orderData.prefill.email,
          contact: orderData.prefill.contact
        },
        theme: {
          color: '#0F2B6E'
        },
        handler: async function (response) {
          try {
            // Verify payment on backend
            const verifyRes = await fetch('/api/payments/verify', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                ...(token && { 'Authorization': `Bearer ${token}` })
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature
              })
            });
            const verifyData = await verifyRes.json();

            if (!verifyRes.ok) throw new Error(verifyData.error || 'Signature verification failed.');

            alert('Payment Verified Successfully! Booking status is now Confirmed.');
            navigate('/my/dashboard');
          } catch (e) {
            alert(`Payment verification failed: ${e.message}`);
          }
        }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

    } catch (err) {
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="payment-page section-padding" style={{ marginTop: '80px', display: 'flex', justifyContent: 'center' }}>
      <div style={{ background: '#ffffff', padding: '40px', borderRadius: '24px', boxShadow: 'var(--shadow-md)', width: '100%', maxWidth: '600px' }}>
        <h2 style={{ fontSize: '28px', color: '#0F2B6E', marginBottom: '20px', textAlign: 'center' }}>Secure Payment Checkout</h2>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}><span className="loading-spinner"></span></div>
        ) : error ? (
          <div className="calc-error" style={{ marginBottom: '20px' }}>{error}</div>
        ) : (
          <div>
            <div style={{ background: '#ebf0ff', padding: '20px', borderRadius: '12px', marginBottom: '25px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Booking Reference:</span>
                <strong>{booking.booking_id}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Pickup Coordinates:</span>
                <strong>{booking.pickup_address}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Journey Scheduled:</span>
                <strong>{booking.journey_date} at {booking.journey_time}</strong>
              </div>
            </div>

            <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '20px', marginBottom: '30px' }}>
              <h3 style={{ fontSize: '18px', color: '#0F2B6E', marginBottom: '15px' }}>Invoice Summary</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '8px' }}>
                <span>Base Fare:</span>
                <span>₹{booking.base_fare}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '8px' }}>
                <span>Driver Charges:</span>
                <span>₹{booking.driver_charges}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '8px' }}>
                <span>GST (5%):</span>
                <span>₹{booking.gst_amount}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 700, marginTop: '15px', paddingTop: '15px', borderTop: '1px dashed #e2e8f0' }}>
                <span>Payable Amount:</span>
                <span style={{ color: '#059669' }}>₹{booking.total_amount}</span>
              </div>
            </div>

            <button
              onClick={handlePayment}
              className="btn btn-primary w-full pulse-gold-button font-bold"
              style={{ padding: '16px' }}
              disabled={processing}
            >
              {processing ? <span className="loading-spinner"></span> : 'Pay with UPI / GPay / QR / Cards'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
