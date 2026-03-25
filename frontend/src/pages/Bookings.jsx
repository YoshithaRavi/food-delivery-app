import React, { useContext } from 'react';
import { Calendar } from 'lucide-react';
import { BookingContext } from '../context/BookingContext';
import { UserContext } from '../context/UserContext';
import './Bookings.css';

const Bookings = () => {
  const { bookings } = useContext(BookingContext);
  const { user } = useContext(UserContext);
  const myBookings = bookings.filter(b => b.customerName === user?.name || !b.customerName);

  return (
    <div className="page-enter-active">
      <div className="container py-8 max-w-4xl mx-auto">
        <h1 className="page-title mb-6">My Bookings</h1>
        {myBookings.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon" style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
              <Calendar size={64} />
            </div>
            <h3 className="empty-title">No table bookings</h3>
            <p className="empty-desc">You haven't reserved any tables for dine-out yet.</p>
          </div>
        ) : (
          <div className="bookings-list">
            {myBookings.map(booking => (
              <div key={booking.id} className="booking-card">
                <div className="booking-header">
                  <h3 className="booking-restaurant">{booking.restaurantName}</h3>
                  <span className={`booking-status status-${booking.status.toLowerCase()}`}>
                    {booking.status}
                  </span>
                </div>
                <div className="booking-details">
                  <div className="booking-detail">
                    <span className="detail-label">Booking ID:</span>
                    <span className="detail-value">{booking.id}</span>
                  </div>
                  <div className="booking-detail">
                    <span className="detail-label">Date:</span>
                    <span className="detail-value">{new Date(booking.date).toLocaleDateString()}</span>
                  </div>
                  <div className="booking-detail">
                    <span className="detail-label">Time:</span>
                    <span className="detail-value">{booking.time}</span>
                  </div>
                  <div className="booking-detail">
                    <span className="detail-label">Guests:</span>
                    <span className="detail-value">{booking.guests} People</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Bookings;
