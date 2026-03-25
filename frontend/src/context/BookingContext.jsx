import React, { createContext, useState, useEffect } from 'react';

export const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('fooddash_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('fooddash_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const addBooking = (restaurantId, restaurantName, guests, date, time, customerName) => {
    const newBooking = {
      id: `BKG-${Date.now()}`,
      restaurantId,
      restaurantName,
      guests,
      date,
      time,
      customerName,
      status: 'Confirmed'
    };
    setBookings(prev => [newBooking, ...prev]);
    return newBooking;
  };

  return (
    <BookingContext.Provider value={{ bookings, addBooking }}>
      {children}
    </BookingContext.Provider>
  );
};
