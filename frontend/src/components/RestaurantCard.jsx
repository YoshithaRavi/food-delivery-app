import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, Heart } from 'lucide-react';
import { FavoriteContext } from '../context/FavoriteContext';
import './RestaurantCard.css';

const RestaurantCard = ({ restaurant }) => {
  const { isFavoriteRestaurant, toggleFavoriteRestaurant } = useContext(FavoriteContext);
  const isFav = isFavoriteRestaurant(restaurant.id);
  const navigate = useNavigate();

  return (
    <div 
      className="restaurant-card" 
      onClick={() => navigate(`/restaurant/${restaurant.id}`)}
      style={{ cursor: 'pointer' }}
    >
      <div className="card-image-wrapper">
        <img src={restaurant.image} alt={restaurant.name} className="card-image" loading="lazy" />
        <button 
          className={`favorite-btn ${isFav ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavoriteRestaurant(restaurant.id);
          }}
          aria-label="Toggle favorite"
        >
          <Heart size={20} fill={isFav ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="card-content">
        <div className="card-header">
          <h3 className="card-title">{restaurant.name}</h3>
          <div 
            className="card-rating"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              alert(`Thanks for rating ${restaurant.name}!`);
            }}
            style={{ cursor: 'pointer' }}
            title="Rate this restaurant"
          >
            <Star className="star-icon" size={16} fill="currentColor" />
            <span>{restaurant.rating}</span>
          </div>
        </div>
        <div className="card-footer">
          <span className="restaurant-meta">Explore Menu &rarr;</span>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;
