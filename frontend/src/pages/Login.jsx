import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import { User, Store } from 'lucide-react';
import { restaurants } from '../data/mockData';
import './Login.css';

const Login = () => {
  const { login } = useContext(UserContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('customer');

  // Customer State
  const [customerName, setCustomerName] = useState('');
  const [customerContact, setCustomerContact] = useState('');

  // Owner State
  const [ownerRestaurantId, setOwnerRestaurantId] = useState(restaurants[0]?.id || '');
  const [ownerPassword, setOwnerPassword] = useState('');

  const handleCustomerLogin = (e) => {
    e.preventDefault();
    if (!customerName || !customerContact) return;
    
    login({
      role: 'customer',
      name: customerName,
      contact: customerContact,
      address: '123 Main St, Cityville'
    });
    navigate('/');
  };

  const handleOwnerLogin = (e) => {
    e.preventDefault();
    if (ownerPassword !== 'admin123') {
      alert('Invalid password. Hint: admin123');
      return;
    }
    const selectedRest = restaurants.find(r => r.id === Number(ownerRestaurantId));
    if (selectedRest) {
      login({
        role: 'owner',
        name: `Owner of ${selectedRest.name}`,
        restaurantId: selectedRest.id,
        restaurantName: selectedRest.name,
      });
      navigate('/dashboard');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container page-enter-active">
        <h1 className="login-title">Welcome to FoodDash</h1>
        <p className="login-subtitle">Please login to continue</p>
        
        <div className="login-tabs">
          <button 
            type="button"
            className={`tab-btn ${activeTab === 'customer' ? 'active' : ''}`}
            onClick={() => setActiveTab('customer')}
          >
            <User size={20} /> Customer
          </button>
          <button 
            type="button"
            className={`tab-btn ${activeTab === 'owner' ? 'active' : ''}`}
            onClick={() => setActiveTab('owner')}
          >
            <Store size={20} /> Restaurant Owner
          </button>
        </div>

        {activeTab === 'customer' ? (
          <form className="login-form" onSubmit={handleCustomerLogin}>
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="e.g. John Doe"
                value={customerName}
                onChange={e => setCustomerName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Phone or Email</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="e.g. 123-456-7890"
                value={customerContact}
                onChange={e => setCustomerContact(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: '1rem' }}>
              Login as Customer
            </button>
          </form>
        ) : (
          <form className="login-form" onSubmit={handleOwnerLogin}>
            <div className="form-group">
              <label>Select Restaurant</label>
              <select 
                className="form-input"
                value={ownerRestaurantId}
                onChange={e => setOwnerRestaurantId(e.target.value)}
              >
                {restaurants.map(r => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Password</label>
              <input 
                type="password" 
                className="form-input" 
                placeholder="Hint: admin123"
                value={ownerPassword}
                onChange={e => setOwnerPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: '1rem', background: '#334155', borderColor: '#334155' }}>
              Login to Dashboard
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
