import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import CartItem from '../components/CartItem';
import { CartContext } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cartItems, cartTotal } = useContext(CartContext);
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    navigate('/payment');
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page page-enter-active">
        <div className="container py-8 cart-empty">
          <div className="empty-cart-icon">
            <ShoppingBag size={64} />
          </div>
          <h2 className="empty-title">Your cart is empty</h2>
          <p className="empty-desc">Looks like you haven't added anything to your cart yet.</p>
          <Link to="/" className="btn">
            Browse Restaurants
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page page-enter-active">
      <div className="container py-8">
        <h1 className="page-title mb-6">Your Cart</h1>
        <div className="cart-layout">
          <div className="cart-items-section">
            {cartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
          <div className="cart-summary-section">
            <div className="summary-card">
              <h3 className="summary-title">Order Summary</h3>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Fee</span>
                <span>$2.99</span>
              </div>
              <div className="summary-divider"></div>
              <div className="summary-row total-row">
                <span>Total</span>
                <span>${(cartTotal + 2.99).toFixed(2)}</span>
              </div>
              <button className="btn btn-full place-order-btn" onClick={handlePlaceOrder}>
                Proceed to Payment <ArrowRight size={20} className="ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
