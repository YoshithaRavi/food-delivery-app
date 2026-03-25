import React, { useContext } from 'react';
import { Star, Plus, Heart } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { FavoriteContext } from '../context/FavoriteContext';
import './FoodCard.css';

const FoodCard = ({ food, restaurantId }) => {
  const { addToCart } = useContext(CartContext);
  const { isFavoriteFood, toggleFavoriteFood } = useContext(FavoriteContext);
  const isFav = isFavoriteFood(food.id);

  return (
    <div className="food-card">
      <div className="card-image-wrapper">
        <img src={food.image} alt={food.name} className="card-image" loading="lazy" />
        <span className={`category-badge ${food.category.toLowerCase()}`}>
          {food.category}
        </span>
        <button 
          className={`favorite-btn ${isFav ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavoriteFood(food.id);
          }}
          aria-label="Toggle favorite"
        >
          <Heart size={20} fill={isFav ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="card-content">
        <div className="card-header">
          <h3 className="card-title">{food.name}</h3>
          <div 
            className="card-rating" 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              alert(`Thanks for rating ${food.name}!`);
            }}
            style={{ cursor: 'pointer' }}
            title="Rate this item"
          >
            <Star className="star-icon" size={16} fill="currentColor" />
            <span>{food.rating}</span>
          </div>
        </div>
        <div className="card-footer">
          <span className="card-price">${food.price.toFixed(2)}</span>
          <button className="btn-icon add-btn" onClick={() => addToCart({ ...food, restaurantId })} aria-label="Add to cart">
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
