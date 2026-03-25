import React, { createContext, useState, useEffect } from 'react';

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('fooddash_orders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('fooddash_orders', JSON.stringify(orders));
  }, [orders]);

  const placeOrder = (items, total, address, paymentMethod, customerName) => {
    const restaurantId = items.length > 0 ? items[0].restaurantId : null;
    const newOrder = {
      id: `ORD-${Date.now()}`,
      items,
      total,
      address,
      paymentMethod,
      customerName,
      restaurantId,
      status: 'Preparing',
      date: new Date().toISOString()
    };
    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  return (
    <OrderContext.Provider value={{ orders, placeOrder }}>
      {children}
    </OrderContext.Provider>
  );
};
