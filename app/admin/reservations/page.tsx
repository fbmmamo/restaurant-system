'use client';

import { useState, useEffect } from 'react';
import { Reservation, reservationService } from '@/lib/services/reservationService';
import './reservations-mgmt.css';

export default function AdminReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      const data = await reservationService.getAll();
      setReservations(data.reverse()); // Most recent first
    } catch (error) {
      console.error('Error fetching reservations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (
    id: string,
    newStatus: Reservation['status']
  ) => {
    try {
      await reservationService.update(id, { status: newStatus });
      fetchReservations();
    } catch (error) {
      console.error('Error updating reservation:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Cancel this reservation?')) {
      try {
        await reservationService.delete(id);
        fetchReservations();
      } catch (error) {
        console.error('Error deleting reservation:', error);
      }
    }
  };

  const filteredReservations =
    filterStatus === 'all'
      ? reservations
      : reservations.filter((res) => res.status === filterStatus);

  if (loading) return <div className="loading">Loading reservations...</div>;

  return (
    <div className="reservations-mgmt-container">
      <div className="reservations-mgmt-header">
        <h1>📅 Reservations Management</h1>
      </div>

      <div className="filter-buttons">
        {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map(
          (status) => (
            <button
              key={status}
              className={`filter-btn ${filterStatus === status ? 'active' : ''}`}
              onClick={() => setFilterStatus(status)}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          )
        )}
      </div>

      <div className="reservations-list">
        {filteredReservations.length === 0 ? (
          <p className="no-reservations">No reservations with this status</p>
        ) : (
          filteredReservations.map((reservation) => (
            <div key={reservation.id} className="reservation-card">
              <div className="res-header">
                <div>
                  <h3>{reservation.customerName}</h3>
                  <p className="res-date">
                    {reservation.reservationDate
                      ?.toDate?.()
                      .toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                  </p>
                </div>
                <select
                  className={`status-select ${reservation.status}`}
                  value={reservation.status}
                  onChange={(e) =>
                    handleStatusChange(
                      reservation.id!,
                      e.target.value as Reservation['status']
                    )
                  }
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div className="res-details">
                <div className="detail">
                  <strong>👥 Guests:</strong> {reservation.numberOfGuests}
                </div>
                <div className="detail">
                  <strong>📞 Phone:</strong> {reservation.phone}
                </div>
                <div className="detail">
                  <strong>📧 Email:</strong> {reservation.email}
                </div>
                <div className="detail">
                  <strong>🍽️ Type:</strong> {reservation.reservationType}
                </div>
                {reservation.tableNumber && (
                  <div className="detail">
                    <strong>🪑 Table:</strong> {reservation.tableNumber}
                  </div>
                )}
              </div>

              {reservation.specialRequests && (
                <div className="special-requests">
                  <strong>📝 Special Requests:</strong>
                  <p>{reservation.specialRequests}</p>
                </div>
              )}

              <button
                className="delete-btn"
                onClick={() => reservation.id && handleDelete(reservation.id)}
              >
                Cancel Reservation
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
