import React, { useContext, useState } from 'react';
import { UserContext } from '../context/UserContext';
import './Profile.css';

const Profile = () => {
  const { user, updateProfile } = useContext(UserContext);
  const [formData, setFormData] = useState({
    name: user.name || '',
    phone: user.phone || '',
    address: user.address || ''
  });
  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="page-enter-active">
      <div className="container py-8 max-w-2xl mx-auto">
        <h1 className="page-title mb-6">My Profile</h1>
        <div className="card p-6">
          <form onSubmit={handleSubmit} className="profile-form">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input 
                type="text" 
                id="name"
                name="name" 
                value={formData.name} 
                onChange={handleChange}
                placeholder="John Doe"
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input 
                type="tel" 
                id="phone"
                name="phone" 
                value={formData.phone} 
                onChange={handleChange}
                placeholder="+1 234 567 8900"
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label htmlFor="address">Delivery Address</label>
              <textarea 
                id="address"
                name="address" 
                value={formData.address} 
                onChange={handleChange}
                placeholder="123 Main St, Apt 4B, New York, NY 10001"
                className="form-input"
                rows="4"
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary mt-4">Save Profile</button>
            {isSaved && <p className="text-success mt-2">Profile saved successfully!</p>}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
