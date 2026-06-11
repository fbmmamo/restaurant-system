'use client';

import { useState } from 'react';
import { reservationService, Reservation } from '@/lib/services/reservationService';
import { useAuth } from '@/context/AuthContext';
import './reservations.css';

export default function ReservationsPage() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    phone: '',
    numberOfGuests: 2,
    reservationType: 'dine-in' as 'dine-in' | 'delivery',
    reservationDate: '',
    reservationTime: '',
    tableNumber: '',
    specialRequests: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      setError('Please log in to make a reservation');
      return;
    }

    if (!formData.customerName || !formData.email || !formData.phone) {
      setError('Please fill in all required fields');
      return;
    }

    if (!formData.reservationDate || !formData.reservationTime) {
      setError('Please select date and time');
      return;
    }

    setLoading(true);
    try {
      const reservationDateTime = new Date(
        `${formData.reservationDate}T${formData.reservationTime}`
      );

      const reservation: Reservation = {
        userId: user.uid,
        customerName: formData.customerName,
        email: formData.email,
        phone: formData.phone,
        numberOfGuests: parseInt(formData.numberOfGuests.toString()),
        reservationType: formData.reservationType,
        reservationDate: new (require('firebase/firestore').Timestamp)(
          Math.floor(reservationDateTime.getTime() / 1000),
          0
        ),
        tableNumber:
          formData.reservationType === 'dine-in'
            ? formData.tableNumber
            : undefined,
        specialRequests: formData.specialRequests,
        status: 'pending',
      };

      await reservationService.create(reservation);
      setSuccess(true);
      setFormData({
        customerName: '',
        email: '',
        phone: '',
        numberOfGuests: 2,
        reservationType: 'dine-in',
        reservationDate: '',
        reservationTime: '',
        tableNumber: '',
        specialRequests: '',
      });

      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (err) {
      setError('Failed to create reservation');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reservations-container">
      <div className="reservations-header">
        <h1>📅 Book a Table</h1>
        <p>Reserve your table at our restaurant</p>
      </div>

      {success && (
        <div className="success-message">
          ✅ Reservation confirmed! We look forward to serving you.
        </div>
      )}

      <form onSubmit={handleSubmit} className="reservation-form">
        <div className="form-group">
          <label>Full Name *</label>
          <input
            type="text"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Phone *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Reservation Type *</label>
          <select
            name="reservationType"
            value={formData.reservationType}
            onChange={handleChange}
          >
            <option value="dine-in">Dine In</option>
            <option value="delivery">Delivery</option>
          </select>
        </div>

        <div className="form-group">
          <label>Number of Guests *</label>
          <input
            type="number"
            name="numberOfGuests"
            min="1"
            max="20"
            value={formData.numberOfGuests}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Date *</label>
            <input
              type="date"
              name="reservationDate"
              value={formData.reservationDate}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Time *</label>
            <input
              type="time"
              name="reservationTime"
              value={formData.reservationTime}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {formData.reservationType === 'dine-in' && (
          <div className="form-group">
            <label>Table Number</label>
            <input
              type="text"
              name="tableNumber"
              value={formData.tableNumber}
              onChange={handleChange}
              placeholder="e.g., Table 5"
            />
          </div>
        )}

        <div className="form-group">
          <label>Special Requests</label>
          <textarea
            name="specialRequests"
            value={formData.specialRequests}
            onChange={handleChange}
            rows={4}
            placeholder="Any special requests or dietary requirements?"
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <button
          type="submit"
          className="submit-btn"
          disabled={loading}
        >
          {loading ? 'Booking...' : 'Book Table'}
        </button>
      </form>
    </div>
  );
}
