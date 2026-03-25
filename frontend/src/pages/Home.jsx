import React, { useState, useMemo, useEffect } from 'react';
import { Search } from 'lucide-react';
import RestaurantCard from '../components/RestaurantCard';
import './Home.css';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [restaurants, setRestaurants] = useState([]);

  // 🔥 FETCH FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:5000/restaurants")
      .then(res => res.json())
      .then(data => setRestaurants(data))
      .catch(err => console.error(err));
  }, []);

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter(restaurant => {
      const matchesRestaurantName = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase());

      // ⚠️ backend does NOT have menu inside restaurant
      return matchesRestaurantName;
    });
  }, [searchTerm, restaurants]);

  return (
    <div className="home-page page-enter-active">
      <div className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Delicious Food,<br />
              <span className="text-primary">Delivered to You</span>
            </h1>
            <p className="hero-subtitle">
              Choose from our wide variety of dishes and get them delivered hot and fresh to your doorstep in minutes.
            </p>
            <div className="hero-actions">
              <a href="#restaurants" className="btn btn-large">
                Explore Restaurants
              </a>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop"
              alt="Delicious food"
              className="hero-image"
            />
          </div>
        </div>
      </div>

      <section id="restaurants" className="restaurants-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Restaurants</h2>
            <div className="search-bar-container">
              <Search className="search-icon" size={20} />
              <input
                type="text"
                placeholder="Search restaurants..."
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {filteredRestaurants.length > 0 ? (
            <div className="restaurants-grid">
              {filteredRestaurants.map(restaurant => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3 className="empty-title">No restaurants found</h3>
              <p className="empty-desc">Try a different search</p>
              <button
                className="btn btn-outline empty-btn"
                onClick={() => setSearchTerm('')}
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;