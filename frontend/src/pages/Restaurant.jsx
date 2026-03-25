import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';
import FoodCard from '../components/FoodCard';
import MenuFilters from '../components/MenuFilters';
import BookingModal from '../components/BookingModal';
import { restaurants } from '../data/mockData';
import './Restaurant.css';

const Restaurant = () => {
  const { id } = useParams();
  const restaurant = restaurants.find(r => r.id === parseInt(id));

  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredFoods = useMemo(() => {
    if (!restaurant) return [];
    return restaurant.menu.filter(food => {
      const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = category === 'All' || food.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [restaurant, searchTerm, category]);

  if (!restaurant) {
    return (
      <div className="restaurant-page page-enter-active">
        <div className="container py-8">
          <div className="empty-state">
            <h3 className="empty-title">Restaurant not found</h3>
            <Link to="/" className="btn btn-primary mt-4">Back to Home</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="restaurant-page page-enter-active">
      <div className="restaurant-banner">
        <img src={restaurant.image} alt={restaurant.name} className="restaurant-banner-image" />
        <div className="restaurant-banner-overlay"></div>
        <div className="container restaurant-banner-content">
          <Link to="/" className="back-link">
            <ArrowLeft size={20} /> Back to Restaurants
          </Link>
          <h1 className="restaurant-title">{restaurant.name}</h1>
          <div className="flex items-center gap-4 mt-2">
            <div className="restaurant-rating">
              <Star className="star-icon" size={20} fill="currentColor" />
              <span>{restaurant.rating} Rating</span>
            </div>
            <button 
              className="btn btn-outline" 
              style={{ borderColor: 'white', color: 'white' }}
              onClick={() => setIsModalOpen(true)}
            >
              Book Table
            </button>
          </div>
        </div>
      </div>

      <div className="container py-8">
        <div className="menu-header">
          <h2 className="section-title">Menu</h2>
        </div>
        
        <MenuFilters 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm}
          category={category}
          setCategory={setCategory}
        />

        {filteredFoods.length > 0 ? (
          <div className="food-grid">
            {filteredFoods.map(food => (
              <FoodCard key={food.id} food={food} restaurantId={restaurant.id} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3 className="empty-title">No matching items found</h3>
            <p className="empty-desc">We couldn't find any food matching your search criteria in this restaurant.</p>
            <button 
              className="btn btn-outline empty-btn"
              onClick={() => {
                setSearchTerm('');
                setCategory('All');
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {isModalOpen && (
        <BookingModal 
          restaurant={restaurant} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}
    </div>
  );
};

export default Restaurant;
