import React, { useContext } from 'react';
import { OrderContext } from '../context/OrderContext';
import { BookingContext } from '../context/BookingContext';
import { UserContext } from '../context/UserContext';
import { Clock, CheckCircle, Package, Users } from 'lucide-react';
import './OwnerDashboard.css';

const OwnerDashboard = () => {
  const { orders } = useContext(OrderContext);
  const { bookings } = useContext(BookingContext);
  const { user } = useContext(UserContext);

  const myOrders = orders.filter(o => o.restaurantId === user?.restaurantId);
  const myBookings = bookings.filter(b => b.restaurantId === user?.restaurantId);

  // Simple stats
  const totalRevenue = myOrders.reduce((sum, order) => sum + order.total, 0);
  const activeOrders = myOrders.filter(o => o.status !== 'Delivered').length;

  return (
    <div className="dashboard-page page-enter-active">
      <div className="container py-8">
        <h1 className="page-title mb-8">{user?.restaurantName || 'Restaurant'} - Dashboard</h1>
        
        <div className="stats-grid mb-8">
          <div className="stat-card">
            <Package className="stat-icon" />
            <div className="stat-info">
              <h3>Total Orders</h3>
              <p>{myOrders.length}</p>
            </div>
          </div>
          <div className="stat-card">
            <Clock className="stat-icon warning" />
            <div className="stat-info">
              <h3>Active Orders</h3>
              <p>{activeOrders}</p>
            </div>
          </div>
          <div className="stat-card">
            <CheckCircle className="stat-icon success" />
            <div className="stat-info">
              <h3>Revenue</h3>
              <p>₹{totalRevenue.toFixed(2)}</p>
            </div>
          </div>
          <div className="stat-card">
            <Users className="stat-icon primary" />
            <div className="stat-info">
              <h3>Total Bookings</h3>
              <p>{myBookings.length}</p>
            </div>
          </div>
        </div>

        <div className="dashboard-sections">
          <section className="dashboard-section">
            <h2>Recent Orders</h2>
            {myOrders.length === 0 ? (
              <p className="empty-msg">No orders received yet.</p>
            ) : (
              <div className="table-responsive">
                <table className="dashboard-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Items</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myOrders.map(order => (
                      <tr key={order.id}>
                        <td>{order.id}</td>
                        <td>{order.items.length} items</td>
                        <td>₹{order.total.toFixed(2)}</td>
                        <td>
                          <span className={`status-badge ${order.status.toLowerCase().replace(' ', '-')}`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="dashboard-section">
            <h2>Table Bookings</h2>
            {myBookings.length === 0 ? (
              <p className="empty-msg">No bookings received yet.</p>
            ) : (
              <div className="table-responsive">
                <table className="dashboard-table">
                  <thead>
                    <tr>
                      <th>Booking ID</th>
                      <th>Restaurant</th>
                      <th>Guests</th>
                      <th>Date / Time</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myBookings.map(booking => (
                      <tr key={booking.id}>
                        <td>{booking.id}</td>
                        <td>{booking.restaurantName}</td>
                        <td>{booking.guests} People</td>
                        <td>{booking.date} at {booking.time}</td>
                        <td>
                          <span className={`status-badge ${booking.status.toLowerCase()}`}>
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;
