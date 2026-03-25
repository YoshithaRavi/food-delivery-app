import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { BookingContext } from '../context/BookingContext';
import { UserContext } from '../context/UserContext';
import './BookingModal.css';

const BookingModal = ({ restaurant, onClose }) => {
  const { addBooking } = useContext(BookingContext);
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: 2
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.date || !formData.time) return;
    
    addBooking(
      restaurant.id,
      restaurant.name,
      formData.guests,
      formData.date,
      formData.time,
      user?.name || 'Guest'
    );
    
    onClose();
    navigate('/bookings');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Book a Table</h2>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            <X size={24} />
          </button>
        </div>
        <p className="modal-subtitle">Reserve your spot at {restaurant.name}</p>
        
        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input 
              type="date" 
              id="date" 
              name="date" 
              value={formData.date} 
              onChange={handleChange} 
              className="form-input"
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="time">Time</label>
            <input 
              type="time" 
              id="time" 
              name="time" 
              value={formData.time} 
              onChange={handleChange} 
              className="form-input"
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="guests">Number of Guests</label>
            <select 
              id="guests" 
              name="guests" 
              value={formData.guests} 
              onChange={handleChange} 
              className="form-input"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
              ))}
            </select>
          </div>
          
          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Confirm Booking</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
