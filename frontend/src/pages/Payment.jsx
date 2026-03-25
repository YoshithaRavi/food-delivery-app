import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { OrderContext } from '../context/OrderContext';
import { UserContext } from '../context/UserContext';
import './Payment.css';

const Payment = () => {
  const { cartItems, cartTotal, clearCart } = useContext(CartContext);
  const { placeOrder } = useContext(OrderContext);
  const { user, updateProfile } = useContext(UserContext);
  const navigate = useNavigate();

  const [address, setAddress] = useState(user.address || '');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/cart');
    }
  }, [cartItems, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!address.trim()) {
      alert("Please provide a delivery address.");
      return;
    }

    if (!user.address) {
      updateProfile({ address });
    }

    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      placeOrder(cartItems, cartTotal + 2.99, address, paymentMethod, user.name);
      clearCart();
      navigate('/success');
    }, 2000);
  };

  if (cartItems.length === 0) return null;

  return (
    <div className="page-enter-active">
      <div className="container py-8 max-w-2xl mx-auto">
        <h1 className="page-title mb-6">Checkout</h1>
        <div className="payment-card">
          <form onSubmit={handleSubmit} className="payment-form">
            <div className="form-group">
              <label htmlFor="address">Delivery Address</label>
              <textarea 
                id="address"
                value={address} 
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter complete delivery address"
                className="form-input"
                rows="3"
                required
              ></textarea>
            </div>

            <div className="payment-methods">
              <h3 className="methods-title">Payment Method</h3>
              <div className="radio-group">
                <label className={`radio-label ${paymentMethod === 'UPI' ? 'selected' : ''}`}>
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="UPI" 
                    checked={paymentMethod === 'UPI'} 
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  UPI / Wallet
                </label>
                <label className={`radio-label ${paymentMethod === 'Card' ? 'selected' : ''}`}>
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="Card" 
                    checked={paymentMethod === 'Card'} 
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  Credit / Debit Card
                </label>
                <label className={`radio-label ${paymentMethod === 'Cash on Delivery' ? 'selected' : ''}`}>
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="Cash on Delivery" 
                    checked={paymentMethod === 'Cash on Delivery'} 
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  Cash on Delivery
                </label>
              </div>
            </div>

            <div className="order-summary-mini">
              <div className="summary-row">
                <span>Total Amount to Pay</span>
                <span className="total-amount">${(cartTotal + 2.99).toFixed(2)}</span>
              </div>
            </div>

            <button 
              type="submit" 
              className={`btn btn-primary btn-full ${isProcessing ? 'processing' : ''}`}
              disabled={isProcessing}
            >
              {isProcessing ? 'Processing Payment...' : `Pay ${(cartTotal + 2.99).toFixed(2)}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Payment;
