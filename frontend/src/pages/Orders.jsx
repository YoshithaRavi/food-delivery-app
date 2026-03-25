import React, { useContext } from 'react';
import { ListOrdered } from 'lucide-react';
import { OrderContext } from '../context/OrderContext';
import { UserContext } from '../context/UserContext';
import './Orders.css';

const Orders = () => {
  const { orders } = useContext(OrderContext);
  const { user } = useContext(UserContext);
  const myOrders = orders.filter(o => o.customerName === user?.name || !o.customerName);

  return (
    <div className="page-enter-active">
      <div className="container py-8 max-w-4xl mx-auto">
        <h1 className="page-title mb-6">My Orders</h1>
        {myOrders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon" style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
              <ListOrdered size={64} />
            </div>
            <h3 className="empty-title">No orders yet</h3>
            <p className="empty-desc">You haven't placed any food delivery orders yet.</p>
          </div>
        ) : (
          <div className="orders-list">
            {myOrders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div>
                    <span className="order-id">Order ID: {order.id}</span>
                    <span className="order-date">{new Date(order.date).toLocaleString()}</span>
                  </div>
                  <span className={`order-status status-${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </div>
                <div className="order-items">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="order-item">
                      <span className="item-qty">{item.quantity}x</span>
                      <span className="item-name">{item.name}</span>
                      <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="order-footer">
                  <div className="order-method">Paid via: {order.paymentMethod}</div>
                  <div className="order-total">Total: ${order.total.toFixed(2)}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
